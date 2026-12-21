import assert from 'node:assert/strict';

const { shouldCheckAdminSessionOnLoad } = await import('./auth-state.ts');

assert.equal(shouldCheckAdminSessionOnLoad('/'), true);
assert.equal(shouldCheckAdminSessionOnLoad('/htd'), true);
assert.equal(shouldCheckAdminSessionOnLoad('/htd/login'), true);

