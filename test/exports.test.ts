import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

// The package imports itself by name, so these tests go through the `exports` map in package.json.
import ALL_EPSGS from 'epsg-index-2';
import EPSG_4326 from 'epsg-index-2/4326';

test('a single EPSG definition can be imported', () => {
  assert.equal(EPSG_4326.code, 4326);
  assert.equal(EPSG_4326.name, 'WGS 84');
});

test('all EPSG definitions can be imported', () => {
  assert.deepEqual(ALL_EPSGS[4326], EPSG_4326);
});

test('every grid can be imported', async () => {
  const grids = await readdir(join(import.meta.dirname, '..', 'grids'));
  assert.notEqual(grids.length, 0);

  for (const grid of grids) {
    const path = fileURLToPath(import.meta.resolve(`epsg-index-2/grids/${grid}`));
    assert.ok(existsSync(path), `${grid} resolves to ${path}, which does not exist`);
  }
});
