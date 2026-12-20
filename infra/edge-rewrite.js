// CloudFront Function (viewer-request) for the static Next.js export (trailingSlash: true).
// - www.talhatasova.com/* -> 301 https://talhatasova.com/*
// - /blog/x/  -> /blog/x/index.html (S3 has no directory indexes)
// - /blog/x   -> 301 /blog/x/ (except extensionless OG images)
function handler(event) {
  var req = event.request;
  var host = req.headers.host ? req.headers.host.value : "";

  if (host === "www.talhatasova.com") {
    return redirect("https://talhatasova.com" + req.uri);
  }

  var uri = req.uri;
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

function redirect(location) {
  return {
    statusCode: 301,
    statusDescription: "Moved Permanently",
    headers: { location: { value: location } },
  };
}
