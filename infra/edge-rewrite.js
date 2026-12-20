// CloudFront Function (viewer-request) for the static Next.js export (trailingSlash: true).
// - www.talhatasova.com/* -> 301 https://talhatasova.com/*
// - /blog/x/  -> /blog/x/index.html (S3 has no directory indexes)
// - /blog/x   -> 301 /blog/x/ (except extensionless OG images)
function handler(event) {
  var req = event.request;
  var host = req.headers.host ? req.headers.host.value : "";
  // Collapse leading slashes/backslashes: "//evil.com/x" must never become a
  // protocol-relative Location header (open redirect).
  var uri = req.uri.replace(/^[\/\\]+/, "/");

  if (host === "www.talhatasova.com") {
    return redirect(uri);
  }

  if (uri.endsWith("/")) {
    req.uri = uri + "index.html";
    return req;
  }

  var last = uri.split("/").pop();
  if (last.indexOf(".") === -1 && last !== "opengraph-image") {
    return redirect(uri + "/");
  }
  return req;
}

// Always absolute on our own host, so the target can't be steered off-site.
function redirect(path) {
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: { location: { value: "https://talhatasova.com" + path } },
  };
}
