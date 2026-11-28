import { createServer } from "node:http";
import handler from "../api/contact.js";

const server = createServer(async (req, res) => {
  res.status = function (code) {
    this.statusCode = code;
    return this;
  };

  res.json = function (data) {
    this.setHeader("Content-Type", "application/json");
    this.end(JSON.stringify(data));
  };

  if (req.url !== "/api/contact") {
    return res.status(404).json({ error: "Not found." });
  }

  try {
    let body = "";

    for await (const chunk of req) {
      body += chunk;

      if (Buffer.byteLength(body) > 16384) {
        return res.status(413).json({
          error: "Request too large."
        });
      }
    }

    req.body = body ? JSON.parse(body) : {};

    await handler(req, res);
  } catch {
    res.status(400).json({
      error: "Invalid request."
    });
  }
});

server.listen(3001, "127.0.0.1", () => {
  console.log("Contact API running at http://127.0.0.1:3001");
});
