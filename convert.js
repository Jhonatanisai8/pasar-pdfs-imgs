const { pdfToPng } = require('pdf-to-png-converter');
const fs = require('fs');
const path = require('path');

async function convertPdfToImages(pdfPath) {
    try {
        if (!fs.existsSync(pdfPath)) {
            console.error(`Error: File not found at ${pdfPath}`);
            return;
        }

        const outputDir = path.join(__dirname, 'output');
        console.log(`Converting ${pdfPath}...`);
        
        // This library handles the conversion and saving the files automatically
        const pngPages = await pdfToPng(pdfPath, {
            outputFolder: outputDir
        });

        console.log(`Successfully converted ${pngPages.length} pages.`);
        console.log(`Images saved in: ${outputDir}`);
        console.log('Conversion completed successfully!');
    } catch (error) {
        console.error('An error occurred during conversion:', error);
    }
}

// Get PDF path from command line arguments
const args = process.argv.slice(2);
if (args.length === 0) {
    console.log('Usage: node convert.js <path-to-pdf>');
    console.log('Example: node convert.js sample.pdf');
} else {
    convertPdfToImages(args[0]);
}
