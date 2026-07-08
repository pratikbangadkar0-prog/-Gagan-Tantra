import http.server
import socketserver
import os
import socket

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def get_ip_address():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        # doesn't even have to be reachable
        s.connect(('10.255.255.255', 1))
        IP = s.getsockname()[0]
    except Exception:
        IP = '127.0.0.1'
    finally:
        s.close()
    return IP

if __name__ == '__main__':
    os.chdir(DIRECTORY)
    
    # Enable socket re-use to avoid 'address already in use' errors on restart
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(("", PORT), MyHandler) as httpd:
        local_ip = get_ip_address()
        print("\n==================================================")
        print("          GAGAN TANTRA AGRI-INTELLIGENCE           ")
        print("==================================================")
        print(f"Server is running locally at:   http://localhost:{PORT}")
        print(f"Access on your local network:  http://{local_ip}:{PORT}")
        print("Press Ctrl+C to stop the server.")
        print("==================================================\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server. Goodbye!")
