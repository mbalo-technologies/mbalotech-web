// Stands in for Resend during tests. GET /messages returns everything it received.
import { createServer } from "node:http";

const messages = [];

createServer((request, response) => {
  response.setHeader("Content-Type", "application/json");
  if (request.method !== "POST") return response.end(JSON.stringify(messages));
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    const message = JSON.parse(body);
    if (message.subject.includes("FAIL")) response.statusCode = 500;
    else messages.push(message);
    response.end("{}");
  });
}).listen(3102);
