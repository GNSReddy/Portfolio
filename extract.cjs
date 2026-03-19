const fs = require('fs');
const { PDFParse } = require('pdf-parse');

let dataBuffer = fs.readFileSync('public/General_CV_GNSR.pdf');

async function extract() {
    try {
        const parser = new PDFParse({ data: dataBuffer });
        const result = await parser.getText();
        fs.writeFileSync('resume_text.txt', result.text);
        console.log("Success");
    } catch (err) {
        console.error(err);
    }
}
extract();
