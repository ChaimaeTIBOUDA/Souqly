
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

const RACINE = fileURLToPath(new URL("./public/", import.meta.url));

export async function app(req, res) {
  const chemin = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const fichier = path.join(RACINE, chemin === "/" ? "index.html" : chemin);

  if (!fichier.startsWith(RACINE)) {
    res.writeHead(403);
    return res.end("Interdit");
  }

  try {
    const contenu = await readFile(fichier);
    res.writeHead(200, {
      "Content-Type": TYPES[path.extname(fichier)] ?? "application/octet-stream"
    });
    res.end(contenu);
  } catch {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    res.end("Introuvable : " + chemin);
  }
}
