"use client";

import { useEffect, useState } from "react";

// Cloud Resume Challenge counter: POST /api/visits (CloudFront -> API Gateway -> Lambda -> DynamoDB).
export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visits", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setCount(d.count))
      .catch(() => {}); // counter is decorative; never break the page
  }, []);

  if (count === null) return null;
  return (
    <span className="font-mono tabular-nums">{count.toLocaleString("en-US")} visits</span>
  );
}
