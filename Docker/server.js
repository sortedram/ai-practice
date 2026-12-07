const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node.js inside Docker!\n");
});

server.listen(3002, "0.0.0.0", () => {
  console.log("Node server running on port 3000...");
});