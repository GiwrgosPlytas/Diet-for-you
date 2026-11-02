#!/usr/bin/env python3
"""Serve the Diet for You app locally and open it in the default browser."""

import functools
import http.server
import os
import socketserver
import webbrowser
from pathlib import Path

PORT = 8000
ROOT = Path(__file__).resolve().parent


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        # Keep the console clean while serving the app.
        return


def main() -> None:
    os.chdir(ROOT)
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
    url = f"http://127.0.0.1:{PORT}/index.html"

    print(f"Serving Diet for You at {url}")
    print("Press Ctrl+C to stop the server.")

    try:
        webbrowser.open(url)
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
