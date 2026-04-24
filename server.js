// server.js
const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Serveur HTTP pour servir les fichiers HTML, CSS, JS
const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';

  const ext = String(path.extname(filePath)).toLowerCase();
  const contentType = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
  }[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Erreur serveur');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

// Serveur WebSocket
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('✅ Client connecté');

  ws.send('Bienvenue depuis le serveur WebSocket !');

  ws.on('message', (message) => {
    console.log('📩 Message reçu du client :', message);
  });
});

// Démarrage serveur
server.listen(5500, () => {
  console.log('🌐 Serveur démarré sur http://127.0.0.1:5500');
});