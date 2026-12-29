#!/usr/bin/env python3
"""Servidor local de desenvolvimento do Fênix Tube.

O GitHub Pages usa o 404.html como fallback para rotas como /watch/meu-video.
Este servidor faz o mesmo com index.html, sem cache, para testar o site localmente.

Uso:
    python tools/dev_server.py [porta]
"""
from __future__ import annotations

import http.server
import os
import sys
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_PORT = 8137
STATIC_PREFIXES = ("assets/", "data/", "media/", "tools/")
STATIC_FILES = {"favicon.svg", "404.html", "README.md", ".nojekyll"}


class FenixTubeHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        super().end_headers()

    def _resolve(self) -> str:
        rel = urllib.parse.unquote(urllib.parse.urlsplit(self.path).path).lstrip("/")
        rel = rel.replace("\\", "/")
        candidate = os.path.normpath(os.path.join(ROOT, rel))
        if not candidate.startswith(ROOT):
            return ""
        return candidate

    def _route(self):
        parsed = urllib.parse.urlsplit(self.path)
        rel = urllib.parse.unquote(parsed.path).lstrip("/")
        candidate = self._resolve()

        if rel and candidate and os.path.isfile(candidate):
            return  # arquivo real (html, css, js, json, mídia...)
        if rel == "":
            self.path = "/index.html"
            return
        if rel.startswith(STATIC_PREFIXES) or rel in STATIC_FILES:
            return  # deixa o handler devolver 404 para arquivos estáticos ausentes
        # Rota da SPA: entrega o app e deixa o roteador decidir a tela.
        self.path = "/index.html"

    def do_GET(self):
        self._route()
        super().do_GET()

    def do_HEAD(self):
        self._route()
        super().do_HEAD()

    def log_message(self, fmt, *args):
        sys.stderr.write("[dev] %s - %s\n" % (self.address_string(), fmt % args))


class ReusableServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    server = ReusableServer(("127.0.0.1", port), FenixTubeHandler)
    print(f"Fênix Tube (dev) em http://127.0.0.1:{port}/ — Ctrl+C para parar", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
