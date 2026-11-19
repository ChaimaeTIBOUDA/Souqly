import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
 
 const html = await readFile(new URL("./public/index.html", import.meta.url), "utf8");
 const doc = new JSDOM(html).window.document;
 console.log("titre de l'onglet :", doc.title);
 console.log("langue :", doc.documentElement.lang, "· encodage :", doc.characterSet);
 console.log("enfants de body :", [...doc.body.children].map(e => e.tagName).join(", "));