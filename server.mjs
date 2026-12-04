import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const page = join(root, "jigsaw.html");
const photo = join(root, "photo.jpg");
const port = Number(process.env.PORT ?? 5173);

createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
  const file = pathname === "/photo.jpg" ? photo : pathname === "/" || pathname === "/index.html" ? page : null;
  if (!file) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found.");
    return;
  }
  try {
    const content = await readFile(file);
    response.writeHead(200, {
      "content-type": file === photo ? "image/jpeg" : "text/html; charset=utf-8",
      "cache-control": "no-store"
    });
    response.end(content);
  } catch {
    response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    response.end("Could not read the demo page.");
  }
}).listen(port, "127.0.0.1", () => console.log(`Portal demo listening at http://127.0.0.1:${port}`));
