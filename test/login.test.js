const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { callEndpoint, createSession } = require('../src/lib/collector');

const versions = [
  ['bundled initializer', 'var v,init=run(()=>{v="1234abcd56"});const body={bundleVersion:v,requests:[]};'],
  ['inline version', 'const body={bundleVersion:"1234abcd56",requests:[]};']
];

for (const [format, script] of versions) {
  test('Direct login and frontend version from ' + format, async (t) => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'schulmanager-login-'));
    t.after(() => fs.rm(dir, { recursive: true, force: true }));
    const config = {
      baseUrl: 'https://schulmanager.test',
      userAgent: 'watcher-test',
      playwrightTimeoutMs: 1000,
      username: 'test-user',
      password: 'test-password',
      studentId: '1',
      stateDir: dir,
      logsDir: dir
    };
    const requests = [];
    const replies = new Map([
      ['/', '<script src="static/main-EXAMPLE.js"></script>'],
      ['/static/main-EXAMPLE.js', 'import "./chunk-EXAMPLE.js";'],
      ['/static/chunk-EXAMPLE.js', script]
    ]);
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      const pathname = new URL(url).pathname;
      requests.push(pathname);
      if (pathname === '/api/login') {
        assert.equal(options.method, 'POST');
        assert.deepEqual(JSON.parse(options.body), {
          emailOrUsername: config.username,
          password: config.password,
          mobileApp: false,
          institutionId: null
        });
        return Response.json({ jwt: 'test-token', user: { id: 1 } });
      }
      assert.ok(replies.has(pathname), 'Unexpected request: ' + pathname);
      return new Response(replies.get(pathname));
    });

    const session = await createSession(config);

    assert.equal(session.bundleInfo.version, '1234abcd56');
    assert.deepEqual(requests, ['/api/login', ...replies.keys()]);
  });
}

for (const status of [401, 403]) {
  test('An expired session is reported without refreshing the frontend (' + status + ')', async (t) => {
    const config = {
      baseUrl: 'https://schulmanager.test',
      userAgent: 'watcher-test',
      playwrightTimeoutMs: 1000
    };
    const session = { token: 'expired-test-token', bundleInfo: { version: '1234abcd56' } };
    const requests = [];
    t.mock.method(globalThis, 'fetch', async (url, options) => {
      requests.push(new URL(url).pathname);
      assert.equal(options.headers.Authorization, 'Bearer expired-test-token');
      return Response.json({ results: [{ status }] });
    });

    await assert.rejects(callEndpoint(config, session, 'homework', 'list'), { httpStatus: status });
    assert.deepEqual(requests, ['/api/calls']);
    assert.equal(session.bundleRefreshed, undefined);
  });
}
