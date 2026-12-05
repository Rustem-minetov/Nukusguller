import gzip
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote

ROOT_DIR = Path(__file__).resolve().parent.parent
ALLOWED_ROOT_FILES = {
    "/": "index.html",
    "/index.html": "index.html",
    "/styles.css": "styles.css",
    "/app.js": "app.js",
}
MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".woff2": "font/woff2",
    ".svg": "image/svg+xml",
}
COMPRESSIBLE = {".html", ".css", ".js", ".svg"}


class SafeStaticHandler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def do_GET(self) -> None:
        raw_path = unquote(self.path.split("?", 1)[0])
        target: Path | None = None
        is_asset = False

        if raw_path in ALLOWED_ROOT_FILES:
            target = ROOT_DIR / ALLOWED_ROOT_FILES[raw_path]
        elif raw_path.startswith("/assets/"):
            rel = raw_path[len("/assets/"):]
            candidate = (ROOT_DIR / "assets" / rel).resolve()
            assets_root = (ROOT_DIR / "assets").resolve()
            if candidate.is_file() and candidate.parent == assets_root:
                target = candidate
                is_asset = True

        if not target or not target.is_file():
            body = b"Not Found"
            self.send_response(404)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return

        data = target.read_bytes()
        ext = target.suffix.lower()
        ctype = MIME_TYPES.get(ext, "application/octet-stream")
        accept_enc = self.headers.get("Accept-Encoding", "")

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        if ext in COMPRESSIBLE and "gzip" in accept_enc:
            data = gzip.compress(data, compresslevel=6)
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "public, max-age=86400" if is_asset else "no-cache")
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, format: str, *args) -> None:
        return


def main() -> None:
    server = ThreadingHTTPServer(("127.0.0.1", 8765), SafeStaticHandler)
    print("Safe static server listening on http://127.0.0.1:8765 (HTTP/1.1 + gzip)", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
