'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const STORE_DATA = {
  name: 'CITGO Express Mart & Drive-Thru',
  updatedAt: new Date().toISOString(),
  fuel: [
    { id: 'regular', name: 'Regular', octane: '87', cash: 3.199, credit: 3.299, badge: 'TriCLEAN®' },
    { id: 'plus', name: 'Plus', octane: '89', cash: 3.599, credit: 3.699, badge: 'TriCLEAN®' },
    { id: 'super', name: 'Super', octane: '93', cash: 3.999, credit: 4.099, badge: 'TOP TIER™' },
    { id: 'diesel', name: 'Diesel', octane: 'ULSD', cash: 3.649, credit: 3.749, badge: 'High-Flow' },
  ],
  hours: {
    fuel: 'Open 24 Hours',
    market: 'Open 24 Hours',
    driveThru: '5:00 AM – 11:00 PM Daily',
    carWash: '6:00 AM – 10:00 PM Daily',
  },
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-cache',
  });
  res.end(body);
}

function serveStatic(req, res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const resolvedPath = path.resolve(PUBLIC_DIR, `.${safePath}`);

  if (!resolvedPath.startsWith(PUBLIC_DIR + path.sep) && resolvedPath !== PUBLIC_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(resolvedPath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = ['.html', '.css', '.js'].includes(ext)
      ? 'no-cache'
      : 'public, max-age=3600';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    });

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(resolvedPath);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      res.end('Internal Server Error');
    });
    stream.pipe(res);
  });
}

function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  if (pathname === '/favicon.ico') {
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400',
    });
    res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 88"><polygon points="50,2 2,86 98,86" fill="#FFFFFF"/><polygon points="50,6 6,83 50,57" fill="#F47920"/><polygon points="50,6 94,83 50,57" fill="#B5121B"/><polygon points="6,83 94,83 50,57" fill="#E31837"/></svg>');
    return;
  }

  if (pathname === '/health') {
    sendJson(res, 200, { status: 'ok' });
    return;
  }

  if (pathname === '/api/store') {
    sendJson(res, 200, { ...STORE_DATA, updatedAt: new Date().toISOString() });
    return;
  }

  serveStatic(req, res, pathname);
}

if (require.main === module) {
  const server = http.createServer(handleRequest);
  server.listen(PORT, HOST, () => {
    console.log(`CITGO Express Mart server listening on http://localhost:${PORT}`);
  });
}

module.exports = handleRequest;
