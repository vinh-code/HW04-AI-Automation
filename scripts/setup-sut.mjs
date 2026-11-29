import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve('.sut/eshop-sut');
const commit = '85af3ba875c88283615e22cb108f13e2fccaf0e9';
if (!existsSync(root)) {
  execFileSync('git', ['clone', 'https://github.com/ttbhanh/eshop-sut.git', root], { stdio: 'inherit' });
  execFileSync('git', ['checkout', '--detach', commit], { cwd: root, stdio: 'inherit' });
}
for (const app of ['backend', 'frontend-web', 'frontend-admin']) {
  if (!existsSync(resolve(root, app, 'node_modules'))) {
    execFileSync('npm', ['ci'], { cwd: resolve(root, app), stdio: 'inherit' });
  }
}
