// node --test "infra/*.test.js"  — runs the CloudFront Function locally against sample requests.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

const ctx = {};
vm.runInNewContext(fs.readFileSync(__dirname + "/edge-rewrite.js", "utf8"), ctx);
const run = (uri, host = "talhatasova.com") =>
  ctx.handler({ request: { uri, headers: { host: { value: host } } } });

test("directory URIs get index.html", () => {
  assert.equal(run("/").uri, "/index.html");
  assert.equal(run("/blog/x/").uri, "/blog/x/index.html");
});

test("files and OG images pass through", () => {
  assert.equal(run("/_next/static/a.js").uri, "/_next/static/a.js");
  assert.equal(run("/opengraph-image").uri, "/opengraph-image");
});

test("missing trailing slash redirects", () => {
  assert.equal(run("/blog").headers.location.value, "https://talhatasova.com/blog/");
});

test("no open redirect via protocol-relative paths", () => {
  for (const uri of ["//evil.com/x", "///evil.com/x", "/\\evil.com/x"]) {
    assert.equal(run(uri).headers.location.value, "https://talhatasova.com/evil.com/x/");
  }
});

test("www redirects to apex", () => {
  const r = run("/blog/", "www.talhatasova.com");
  assert.equal(r.statusCode, 301);
  assert.equal(r.headers.location.value, "https://talhatasova.com/blog/");
});
