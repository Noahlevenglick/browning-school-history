#!/usr/bin/env bash
set -e

# The Browning School Archive - Install Script
# Sets up a local development environment

echo "========================================"
echo "  The Browning School Archive - Setup"
echo "========================================"
echo ""

# Check for a suitable local server
start_server() {
    if command -v python3 &>/dev/null; then
        echo "Starting server with Python 3..."
        echo "Open http://localhost:8000 in your browser"
        echo "Press Ctrl+C to stop."
        python3 -m http.server 8000
    elif command -v python &>/dev/null; then
        echo "Starting server with Python 2..."
        echo "Open http://localhost:8000 in your browser"
        echo "Press Ctrl+C to stop."
        python -m SimpleHTTPServer 8000
    elif command -v npx &>/dev/null; then
        echo "Starting server with npx serve..."
        echo "Open the URL shown below in your browser"
        echo "Press Ctrl+C to stop."
        npx serve .
    elif command -v php &>/dev/null; then
        echo "Starting server with PHP..."
        echo "Open http://localhost:8000 in your browser"
        echo "Press Ctrl+C to stop."
        php -S localhost:8000
    else
        echo "No suitable local server found."
        echo ""
        echo "Please install one of the following to serve the project:"
        echo "  - Python 3:  https://www.python.org/downloads/"
        echo "  - Node.js:   https://nodejs.org/"
        echo "  - PHP:       https://www.php.net/downloads"
        echo ""
        echo "Then open index.html directly in your browser as a fallback."
        exit 1
    fi
}

# Ensure we're in the project directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "Project directory: $SCRIPT_DIR"
echo ""

# Verify key project files are present
MISSING=0
for f in index.html style.css script.js; do
    if [ ! -f "$f" ]; then
        echo "Warning: Expected file '$f' not found."
        MISSING=1
    fi
done

if [ "$MISSING" -eq 1 ]; then
    echo ""
    echo "Some project files are missing. Please ensure you have cloned the"
    echo "full repository before running this script."
    exit 1
fi

echo "All project files found."
echo ""
start_server
