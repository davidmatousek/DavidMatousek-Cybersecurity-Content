// AI Coding Agent Security: allowlist proxy for Gemini CLI's -proxied sandbox
// profiles. v1.0, December 2026. License: MIT. See README.md.
// It allows HTTPS (CONNECT on port 443) only to the hosts below and their
// subdomains, and refuses everything else. Gemini CLI's own API calls go
// through it too, so keep googleapis.com on the list.
import http from "node:http";
import net from "node:net";

const ALLOWED = [
  "googleapis.com",        // Gemini API. Required.
  "github.com",
  "registry.npmjs.org",
  "pypi.org",
  "files.pythonhosted.org",
];
const PORT = 8877;         // the -proxied profiles allow only this port

const allowed = (host) => ALLOWED.some((d) => host === d || host.endsWith("." + d));

const server = http.createServer((req, res) => {
  res.writeHead(403);
  res.end("Only HTTPS is allowed through this proxy.\n");
});

server.on("connect", (req, client, head) => {
  const [host, port] = req.url.split(":");
  if (port !== "443" || !allowed(host)) {
    console.error(`blocked ${req.url}`);
    client.end("HTTP/1.1 403 Forbidden\r\n\r\n");
    return;
  }
  const upstream = net.connect(443, host, () => {
    client.write("HTTP/1.1 200 Connection Established\r\n\r\n");
    upstream.write(head);
    upstream.pipe(client);
    client.pipe(upstream);
  });
  upstream.on("error", () => client.destroy());
  client.on("error", () => upstream.destroy());
});

server.listen(PORT, "::", () => console.error(`allowlist proxy on port ${PORT}`));
