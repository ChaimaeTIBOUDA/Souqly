// Une application web = une fonction (requête, réponse)
export function app(req, res) {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });
    res.end(`
      <!DOCTYPE html>
      <html lang='fr'>
      <head>
        <meta charset='utf-8'>
        <title>A propos . Souqly</title>
      </head>
      <body>
        <h1>A propos de Souqly</h1>
        <p>Souqly réunit les artistes du Maroc</p>
        <h2>Nos catégories</h2>
        <ul>
          <li>Poterie</li>
          <li>Tapis</li>
          <li>Maroquinerie</li>
        </ul>
      </body>
      </html>
    `);

  } else if (req.url === "/api/statut") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.end(JSON.stringify({
      application: "Souqly",
      etat: "en construction"
    }));
  }
    else if (req.method === "GET" && req.url === "/api/produit") {
      res.writeHead(200, {
        "Content-Type": "application/json"
      });
      res.end(JSON.stringify({
           nom: "Tajine en terre cuite", prix: 180, ville: "Safi" 
        
      }));
    }

   else {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    res.end("Page introuvable");
  }
}