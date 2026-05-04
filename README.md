# PDF to Image Converter (Windows Optimized)

This script converts all pages of a PDF file into individual PNG images. It has been specifically optimized to work on Windows without requiring complex build tools.

## Setup

1. Make sure you have Node.js installed.
2. The dependencies are already installed and patched for Windows compatibility.

## Usage

Run the following command in your terminal:

```powershell
node convert.js "ruta/a/tu/archivo.pdf"
```

## Features
- **Zero Build Tools**: Uses `@napi-rs/canvas` which works out of the box on Windows.
- **Automatic Output Directory**: Creates an `output` folder if it doesn't exist.
- **High Performance**: Renders pages using PDF.js and native canvas bindings.
