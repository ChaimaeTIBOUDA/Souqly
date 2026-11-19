import http from "node:http";
import { app } from "./statique.js";

const s = http.createServer(app).listen(0);
const base = `http://localhost:${s.address().port}`;

for (const chemin of ["/", "/a-propos.html", "/absent.html", "/../package.json"]) {
  const r = await fetch(base + chemin);
  console.log(
    chemin.padEnd(18),
    r.status,
    r.headers.get("content-type")
  );
}

s.close();