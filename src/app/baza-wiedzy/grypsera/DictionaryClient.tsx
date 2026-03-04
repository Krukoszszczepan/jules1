"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";

type Entry = {
    id: string;
    word: string;
    definition: string;
    letter: string;
};

export default function DictionaryClient({ entries, styles }: { entries: Entry[], styles: any }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeLetter, setActiveLetter] = useState("Wszystkie");

    // Get unique letters
    const letters = useMemo(() => {
        const unique = new Set(entries.map(e => e.letter));
        const arr = Array.from(unique).sort((a, b) => a.localeCompare(b, 'pl'));
        return ["Wszystkie", ...arr];
    }, [entries]);

    // Filter results
    const filteredEntries = useMemo(() => {
        return entries.filter(entry => {
            const matchesSearch = entry.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
                entry.definition.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesLetter = activeLetter === "Wszystkie" || entry.letter === activeLetter;
            return matchesSearch && matchesLetter;
        });
    }, [entries, searchQuery, activeLetter]);

    // Limit to 200 items to avoid lagging if user types something tiny
    const displayEntries = filteredEntries.slice(0, 200);

    return (
        <div className={styles.clientContainer}>
            <div className={styles.searchBar}>
                <div className={styles.searchInputWrapper}>
                    <Search className={styles.searchIcon} size={20} />
                    <input
                        type="text"
                        placeholder="Szukaj zwrotu lub wyjaśnienia (np. 'chabeta', 'więzienie')..."
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className={styles.statsCount}>
                    {filteredEntries.length} zwrotów {filteredEntries.length > 200 && "(Pokazuję pierwsze 200)"}
                </div>
            </div>

            <div className={styles.lettersFilter}>
                {letters.map(letter => (
                    <button
                        key={letter}
                        className={`${styles.letterBtn} ${activeLetter === letter ? styles.activeLetter : ''}`}
                        onClick={() => setActiveLetter(letter)}
                    >
                        {letter}
                    </button>
                ))}
            </div>

            <div className={styles.entriesGrid}>
                {displayEntries.length === 0 ? (
                    <div className={styles.noResults}>Brak haseł spełniających kryteria wyszukiwania.</div>
                ) : (
                    displayEntries.map(entry => (
                        <div key={entry.id} className={styles.entryCard}>
                            <h3 className={styles.entryWord}>{entry.word}</h3>
                            <p className={styles.entryDefinition}>{entry.definition}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
