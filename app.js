// app.js
const { createServer } = require("http");
const next = require("next");
const path = require("path");

// 1️⃣ On pointe vers la racine de votre projet
const projectDir = path.resolve(__dirname);

// 2️⃣ Mode dev ou prod ?
//    En prod, NODE_ENV doit être "production"
const dev = process.env.NODE_ENV !== "production";

// 3️⃣ On prépare Next
const app = next({ dev, dir: projectDir });
const handle = app.getRequestHandler();

// 4️⃣ Port sur lequel CloudLinux (Passenger) écoute
const port = parseInt(process.env.PORT, 10) || 3000;

// 5️⃣ On lance le serveur HTTP
app
  .prepare()
  .then(() => {
    createServer((req, res) => {
      // Laisse Next gérer TOUTES les requêtes
      handle(req, res);
    }).listen(port, (err) => {
      if (err) throw err;
      console.log(`🚀 Next.js ready on http://localhost:${port} (dev=${dev})`);
    });
  })
  .catch((err) => {
    console.error("❌ Error starting server:", err);
    process.exit(1);
  });
