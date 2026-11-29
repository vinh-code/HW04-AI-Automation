const { createRequire } = require('node:module');
const { resolve } = require('node:path');
const fixtures = require('../data/coupon-fixtures.json');

const backend = resolve(process.argv[2]);
const requireFromSut = createRequire(resolve(backend, 'package.json'));
const sqlite = requireFromSut('sqlite3');
const db = new sqlite.Database(resolve(backend, 'database.sqlite'));

db.serialize(() => {
  const insert = db.prepare(
    'INSERT INTO products (id, name, price, description, category_id) VALUES (?, ?, ?, ?, 1)'
  );
  for (const product of fixtures) {
    insert.run(product.productId, product.productName, product.total, 'HW04 coupon test fixture');
  }
  insert.finalize();
});
db.close();
