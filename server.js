import http from "node:http";

http.createServer((req, res) => res.end("TEST tiny 3")).listen(process.env.PORT || 3000);
