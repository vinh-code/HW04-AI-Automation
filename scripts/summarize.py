"""Build case and defect summaries from one complete Playwright execution."""
from collections import Counter
import json
from pathlib import Path
import shutil


ROOT = Path("evidence/runs")
FEATURES = ("FR-01", "FR-09", "FR-15")
BROWSERS = ("chromium", "firefox", "webkit")


def load(path):
    return json.loads(Path(path).read_text())


def input_manifest():
    manifest = load(ROOT / "manifest.json")
    expected = {(feature, browser) for feature in FEATURES for browser in BROWSERS}
    actual = {(row["feature"], row["browser"]) for row in manifest}
    if actual != expected or len(manifest) != 9:
        raise ValueError("Nine distinct feature–browser runs are required.")
    return manifest


def collect(manifest):
    executions = {}
    for run in manifest:
        directory = run["directory"]
        report = load(Path("test-results") / f"{directory}.json")
        if report["errors"] or not (ROOT / directory / "index.html").is_file():
            raise ValueError(f"Incomplete execution: {directory}")
        if report["config"]["metadata"]["Run by"] != "23120202":
            raise ValueError(f"Student ID was missing from {directory}")
        if report["config"]["metadata"]["Started at (ISO)"] != run["startedAt"]:
            raise ValueError(f"Report timestamp differs from manifest for {directory}")
        for suite in report["suites"]:
            for spec in suite["specs"]:
                result, = spec["tests"][0]["results"]
                case_id = spec["title"].split()[0]
                executions[case_id, run["browser"]] = result
    return executions


def write_summary(manifest, executions):
    run_lines = [
        "# Báo cáo HTML theo tính năng và trình duyệt", "",
        "Mở link HTML rồi bấm Metadata để thấy MSSV và thời điểm ISO ngay trong báo cáo.", "",
        "| Tính năng | Trình duyệt | Bắt đầu (UTC, ISO 8601) | Pass | Fail | Báo cáo |",
        "| --- | --- | --- | ---: | ---: | --- |",
    ]
    for run in manifest:
        run_lines.append(
            f"| {run['feature']} | {run['browser']} | {run['startedAt']} | "
            f"{run['passed']} | {run['failed']} | [Mở HTML]({run['directory']}/index.html#?show-metadata-other) |"
        )
    (ROOT / "README.md").write_text("\n".join(run_lines) + "\n")

    lines = [
        "# Danh mục test case và kết quả", "",
        "PASS và FAIL là kết quả assertion của từng trình duyệt.", "",
    ]
    for feature in FEATURES:
        lines.extend([
            f"## {feature}", "",
            "| Ca | Nguồn từ HW02 hoặc phần mở rộng | Kịch bản | Chromium | Firefox | WebKit |",
            "| --- | --- | --- | --- | --- | --- |",
        ])
        for case in load(Path("data") / f"{feature.lower()}.json"):
            status = " | ".join(executions[case["id"], browser]["status"].upper() for browser in BROWSERS)
            lines.append(f"| {case['id']} | {case['source']} | {case['title']} | {status} |")
        lines.append("")
    Path("docs/TEST_CASES.md").write_text("\n".join(lines))


def write_bugs(executions):
    bugs = load("docs/defects.json")
    known = {case for bug in bugs for case in bug["cases"]}
    observed = {case for (case, _), result in executions.items() if result["status"] == "failed"}
    if observed != known or any(
        executions[case, browser]["status"] != "failed" for case in known for browser in BROWSERS
    ):
        raise ValueError(f"Review discrepant cases before classifying defects: {sorted(observed ^ known)}")

    folder = Path("evidence/bugs")
    folder.mkdir(parents=True, exist_ok=True)
    lines = [
        "# Báo cáo lỗi EShop", "",
        "Các lỗi dưới đây xuất hiện trên Chromium, Firefox và WebKit ở lượt chạy chính thức.",
        "Ảnh được đính kèm tự động khi assertion thất bại. Link GitHub Issues sẽ được điền sau khi đăng.", "",
    ]
    for bug in bugs:
        lines.extend([
            f"## {bug['id']} · {bug['title']}", "",
            f"- **Mức độ** {bug['severity']}",
            f"- **Ca thất bại** {', '.join(bug['cases'])}",
            f"- **Thao tác** {bug['steps']}",
            f"- **Mong đợi** {bug['expected']}",
            f"- **Thực tế** {bug['actual']}", "",
        ])
        names = []
        for case in bug["cases"]:
            image, = [attachment["path"] for attachment in executions[case, "chromium"]["attachments"]
                      if attachment["name"] == "screenshot"]
            target = f"{bug['id']}-{case}.png"
            shutil.copyfile(image, folder / target)
            names.append(target)
        lines.append(f"![Ảnh chạy thật cho {bug['cases'][0]}]({names[0]})")
        for case, name in zip(bug["cases"][1:], names[1:]):
            lines.append(f"- [Ảnh {case}]({name})")
        lines.append("")
    (folder / "BUG_REPORT.md").write_text("\n".join(lines))


if __name__ == "__main__":
    manifest = input_manifest()
    results = collect(manifest)
    expected = sum(len(load(Path("data") / f"{feature.lower()}.json")) for feature in FEATURES) * len(BROWSERS)
    summary = Counter(result["status"] for result in results.values())
    if len(results) != expected or set(summary) - {"passed", "failed"}:
        raise ValueError(f"Unexpected execution status or count: {dict(summary)}")
    write_summary(manifest, results)
    write_bugs(results)
    print(f"{len(results)} executions, {summary['passed']} passed, {summary['failed']} failed")
