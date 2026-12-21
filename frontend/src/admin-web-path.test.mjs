import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [app, login, layout, adminLayout, adminMenu] = await Promise.all([
  readFile(new URL('./App.tsx', import.meta.url), 'utf8'),
  readFile(new URL('./pages/Login.tsx', import.meta.url), 'utf8'),
  readFile(new URL('./pages/Layout.tsx', import.meta.url), 'utf8'),
  readFile(new URL('./pages/admin/AdminLayout.tsx', import.meta.url), 'utf8'),
  readFile(new URL('./pages/admin/adminMenu.tsx', import.meta.url), 'utf8'),
]);

assert.match(app, /<Route path="\/htd" element=\{<AdminLayout \/>\}>/);
assert.match(app, /<Route path="\/htd\/login" element=\{<Login \/>\}/);
assert.doesNotMatch(app, /<Route path="\/(?:admin|admin\/login|login)"/);
assert.match(login, /startsWith\('\/htd'\).*'\/htd'/s);
assert.match(layout, /navigate\("\/htd"\)/);
assert.match(adminLayout, /navigate\("\/htd\/login"/);
assert.match(adminMenu, /path: '\/htd'/);
assert.doesNotMatch(adminMenu, /['"]\/admin(?:\/|['"])/);
