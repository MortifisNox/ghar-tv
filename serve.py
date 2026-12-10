"""Test server: serves the TV page on the local network and prints logs the TV sends back."""
import http.server, socketserver, sys, time, os

os.chdir(os.path.dirname(os.path.abspath(__file__)))

class H(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == "/log":
            n = int(self.headers.get("Content-Length", 0) or 0)
            msg = self.rfile.read(n).decode("utf-8", "replace")
            print(time.strftime("%H:%M:%S"), self.client_address[0], "|", msg, flush=True)
            self.send_response(204); self.end_headers()
        else:
            self.send_response(404); self.end_headers()
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def log_message(self, fmt, *args):
        if self.command == "GET":
            print(time.strftime("%H:%M:%S"), self.client_address[0], "GET", self.path, flush=True)

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
socketserver.ThreadingTCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("0.0.0.0", port), H) as s:
    print("serving on port", port, flush=True)
    s.serve_forever()
