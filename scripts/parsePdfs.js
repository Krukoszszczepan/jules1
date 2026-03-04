const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

async function extractText(filename) {
    const filePath = path.join(__dirname, '..', 'public', 'kodeksy', filename);
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        return data.text;
    } catch (err) {
        console.error(`Błąd z plikiem ${filename}:`, err);
        return null;
    }
}

async function processPdf(filename, outname) {
    console.log(`Przetwarzanie: ${filename}...`);
    const text = await extractText(filename);
    if (text) {
        const outPath = path.join(__dirname, '..', 'src', 'data', outname);

        // Upewnij się że folder istnieje
        const dir = path.dirname(outPath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        // Pozbądź się nadmiaru białych znaków, ale zachowaj strukturę artykułów.
        // Prostota = czeszemy wielokrotne enter.
        const cleanText = text.replace(/\n\s*\n/g, '\n\n').trim();

        fs.writeFileSync(outPath, cleanText, 'utf-8');
        console.log(`✅ Zapisano pomyślnie do: ${outPath}`);
    }
}

async function main() {
    await processPdf('kodeks karny.pdf', 'kk.txt');
    await processPdf('kodeks postepowania karnego.pdf', 'kpk.txt');
}

main();
