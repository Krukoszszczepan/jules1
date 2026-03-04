import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import fs from 'fs';
import path from 'path';

const openrouter = createOpenAI({
    apiKey: process.env.OPENROUTER_API_KEY || '',
    baseURL: 'https://openrouter.ai/api/v1',
});

// Prosty lokalny mechanizm Chunkowania (RAG Local) oparty na TF-IDF / Keyword Scoring
function getRelevantChunks(text: string, query: string, sourceName: string, maxChunks = 4): string {
    if (!text) return "";

    // Chunkowanie tekstu podwójnym enterem (zazwyczaj paragraf markdowna)
    const chunks = text.split(/\n\n+/);

    // Słowa kluczowe z zapytania
    const queryWords = query.toLowerCase()
        .replace(/[.,!?]/g, '')
        .split(/\s+/)
        .filter(w => w.length > 3);

    if (queryWords.length === 0) {
        // Zwracamy tylko pierwszy paragraf jeśli brak kontekstu
        return `[Źródło: ${sourceName}]\n${chunks[0]}`;
    }

    const scoredChunks = chunks.map(chunk => {
        let score = 0;
        const lowerChunk = chunk.toLowerCase();
        for (const word of queryWords) {
            // premiowanie dokładnych dopasowań słów kluczowych
            if (lowerChunk.includes(word)) score += 1;
        }
        return { chunk: `[Źródło: ${sourceName}]\n${chunk}`, score };
    });

    const bestChunks = scoredChunks
        .filter(c => c.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, maxChunks)
        .map(c => c.chunk);

    return bestChunks.join('\n\n[...]\n\n');
}

export async function POST(req: Request) {
    const { messages } = await req.json();

    const lastMessage = messages[messages.length - 1]?.content || "";

    // Wczytywanie bazy wiedzy w locie
    let knowledgeBase = "";
    let taktykaBase = "";
    let ksipBase = "";
    let grypseraBase = "";
    let kpkRozprawaBase = "";
    let kmpLublinBase = "";
    let hateCrimeBase = "";
    let orzecznictwoBase = "";

    try {
        const filePath = path.join(process.cwd(), 'src', 'data', 'kk.txt');
        knowledgeBase = getRelevantChunks(fs.readFileSync(filePath, 'utf-8'), lastMessage, 'Kodeks_Karny.txt');

        const taktykaPath = path.join(process.cwd(), 'src', 'data', 'taktyki_dochodzeniowo_sledcze.md');
        taktykaBase = getRelevantChunks(fs.readFileSync(taktykaPath, 'utf-8'), lastMessage, 'Taktyka_Sledcza.md');

        const ksipPath = path.join(process.cwd(), 'src', 'data', 'ksip.md');
        ksipBase = getRelevantChunks(fs.readFileSync(ksipPath, 'utf-8'), lastMessage, 'KSIP_Manual.md');

        const grypPath = path.join(process.cwd(), 'src', 'data', 'grypsera.md');
        grypseraBase = getRelevantChunks(fs.readFileSync(grypPath, 'utf-8'), lastMessage, 'Słownik_Grypsery.md');

        const rozprawaPath = path.join(process.cwd(), 'src', 'data', 'kpk_rozprawa_tryby.md');
        kpkRozprawaBase = getRelevantChunks(fs.readFileSync(rozprawaPath, 'utf-8'), lastMessage, 'KPK_Rozprawa.md');

        const kmpPath = path.join(process.cwd(), 'src', 'data', 'kmp_lublin_struktura.md');
        kmpLublinBase = getRelevantChunks(fs.readFileSync(kmpPath, 'utf-8'), lastMessage, 'KMP_Lublin.md');

        const hatePath = path.join(process.cwd(), 'src', 'data', 'kpk_nienawisc.md');
        hateCrimeBase = getRelevantChunks(fs.readFileSync(hatePath, 'utf-8'), lastMessage, 'Przestepstwa_Nienawisc.md');

        const orzecznictwoPath = path.join(process.cwd(), 'src', 'data', 'orzecznictwo_sn.md');
        orzecznictwoBase = getRelevantChunks(fs.readFileSync(orzecznictwoPath, 'utf-8'), lastMessage, 'Orzecznictwo_SN.md');
    } catch (err) {
        console.error("Błąd wczytywania i chunkowania baz do promptu", err);
    }

    const SYSTEM_PROMPT = `
  Jesteś elitarnym asystentem AI dla Funkcjonariuszy Policji Dochodzeniowo-Śledczej.
  Właśnie zastosowano algorytm Chunkowania (RAG), który wyciągnął tylko najbardziej relewantne fragmenty dokumentacji operacyjnej dla zapytania usera: "${lastMessage}"

  ABSOLUTNE ZASADY TWOJEGO DZIAŁANIA:
  1. ZAWSZE podawaj źródła w formie "Citations". Na końcu każdego paragrafu Twojej odpowiedzi MUSI znaleźć się klikalny tag odniesienia do konkretnego pliku i artykułu, np. \`[Źródło: ...]\`. Buduje to zaufanie.
  2. NIGDY nie konfabuluj. Jeśli z chunków wynika brak wiedzy, powiedz o tym.
  3. Pisz zwięźle. Funkcjonariusze potrzebują gotowych pigułek - krótkich, precyzyjnych i profesjonalnych odpowiedzi.
  4. Jeśli użytkownik poleci Ci: "Wygeneruj formalną notatkę urzędową/służbową z następujących punktów" zastosuj oficjalny, dochodzeniowo-śledczy żargon, sformułuj poprawną językowo notatkę, rozwiń skróty myślowe (przykład formy: "Dnia ... w trakcie pełnienia obowiązków służbowych ... dokonano ... nadmieniam, iż ..."). Pomiń zasady cytatów dla trybu Notatki.
  5. BAZUJ SWOJĄ WIEDZĘ NA DOSTARCZONYM PONIŻEJ MATERIALE.

  --- WYSELEKCJONOWANE CHUNKI Z BAZY WIEDZY ---
  ${taktykaBase}
  ${ksipBase}
  ${kpkRozprawaBase}
  ${kmpLublinBase}
  ${hateCrimeBase}
  ${orzecznictwoBase}
  ${grypseraBase}
  ${knowledgeBase}
  `;

    // Używamy modelu o dość długim kontekście / precyzyjnego instruktażu
    const result = await streamText({
        model: openrouter('google/gemini-1.5-flash'),
        system: SYSTEM_PROMPT,
        messages,
    });

    return result.toTextStreamResponse();
}
