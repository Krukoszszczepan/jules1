import fs from 'fs';
import path from 'path';
import styles from "../../page.module.css";
import grypseraStyles from "./grypsera.module.css";
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import DictionaryClient from './DictionaryClient';

export default async function GrypseraPage() {
    // Odczyt pliku na serwerze używając fs
    let rawContent = "";
    try {
        const filePath = path.join(process.cwd(), 'src', 'data', 'grypsera.md');
        rawContent = fs.readFileSync(filePath, 'utf-8');
    } catch (e) {
        console.error("Nie udało się załadować słownika:", e);
    }

    // Parsowanie markdownu do struktur danych
    const lines = rawContent.split('\n');
    const dictionaryEntries = [];
    let currentLetter = '';

    for (const line of lines) {
        const tLine = line.trim();
        if (tLine.startsWith('==') && tLine.endsWith('==')) {
            currentLetter = tLine.replace(/==/g, '').trim();
        } else if (tLine.includes(' – ')) {
            const splitIndex = tLine.indexOf(' – ');
            if (splitIndex !== -1) {
                const word = tLine.substring(0, splitIndex).trim();
                const definition = tLine.substring(splitIndex + 3).trim();
                dictionaryEntries.push({
                    id: `${currentLetter}-${dictionaryEntries.length}`,
                    word,
                    definition,
                    letter: currentLetter || 'Inne'
                });
            }
        }
    }

    return (
        <div className={styles.container}>
            <header className={`glass-header ${styles.header}`}>
                <div className={styles.brand}>
                    <Link href="/">
                        <h1>ZDS Asystent</h1>
                    </Link>
                    <span className={styles.badge}>PRO</span>
                </div>
                <div className={styles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={styles.contentLayout}>
                <Sidebar styles={styles} currentPath="/baza-wiedzy/grypsera" />
                <main className={styles.main}>
                    <div className={styles.pageHeader}>
                        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Słownik Polskiej Gwary Więziennej (Grypsera)</h2>
                        <p style={{ color: "var(--text-secondary)" }}>Przeszukuj obszerny leksykon ponad 3000 zwrotów z subkultury więziennej. Baza zintegrowana ze sztuczną inteligencją.</p>
                    </div>

                    <div className={`glass-panel ${grypseraStyles.dictionaryWrapper}`}>
                        {/* Klient interaktywny dla lepszej wydajności wyszukiwania */}
                        <DictionaryClient entries={dictionaryEntries} styles={grypseraStyles} />
                    </div>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}
