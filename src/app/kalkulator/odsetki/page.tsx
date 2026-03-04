'use client';

import React, { useState, useMemo } from 'react';
import styles from './odsetki.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { ArrowLeft, Calculator, HeartPulse, Scale, Search, Percent, Info } from "lucide-react";

// Tabela ZUS - Przykładowe pozycje (w rzeczywistości jest ich kilkaset, tu implementujemy wyszukiwarkę najczęstszych)
const ZUS_TABLE = [
    { id: 1, kategoria: 'Głowa', opis: 'Uszkodzenia powłok czaszki (blizny) bez ubytków kości w zależności od rozmiarów', min: 1, max: 10 },
    { id: 2, kategoria: 'Głowa', opis: 'Ubytki kości czaszki w zależności od wielkości ubytku (za każdy 1 cm2)', min: 1, max: 2 },
    { id: 3, kategoria: 'Oko', opis: 'Utrata wzroku jednego oka z zachowaniem gałki ocznej', min: 35, max: 35 },
    { id: 4, kategoria: 'Twarz', opis: 'Rozległe, szpecące blizny twarzy', min: 1, max: 15 },
    { id: 5, kategoria: 'Zęby', opis: 'Utrata zębów (za każdy ząb: siekacze i kły)', min: 1, max: 1 },
    { id: 6, kategoria: 'Kręgosłup', opis: 'Ograniczenie ruchomości kręgosłupa szyjnego', min: 5, max: 20 },
    { id: 7, kategoria: 'Kręgosłup', opis: 'Ograniczenie ruchomości kręgosłupa lędźwiowego', min: 5, max: 25 },
    { id: 8, kategoria: 'Kończyna Górna', opis: 'Utrata ręki na poziomie przedramienia', min: 50, max: 55 },
    { id: 9, kategoria: 'Kończyna Górna', opis: 'Złamanie obojczyka z przemieszczeniem i trwałym ograniczeniem bólowym', min: 5, max: 10 },
    { id: 10, kategoria: 'Kończyna Dolna', opis: 'Złamanie kości udowej podkrętarzowe z deformacją do osi', min: 10, max: 30 },
    { id: 11, kategoria: 'Kończyna Dolna', opis: 'Złamanie rzepki z ograniczeniem ruchomości stawu kolanowego', min: 5, max: 15 },
    { id: 12, kategoria: 'Słuch', opis: 'Jednostronna głuchota z prawidłowym słuchem drugiego ucha', min: 20, max: 20 },
    { id: 13, kategoria: 'Psychika', opis: 'Utrwalona nerwica pourazowa (PTSD po wypadku) w zależności od stopnia', min: 5, max: 25 },
];

export default function KalkulatorOdsetekPage() {
    // --- STAN ODSETEK ---
    const [kwota, setKwota] = useState<string>('');
    const [dataOd, setDataOd] = useState<string>('');
    const [dataDo, setDataDo] = useState<string>('');
    const [stopa, setStopa] = useState<number>(11.25); // Aktualne odsetki ustawowe za opóźnienie PLN (np. 5.75% referencyjna NBP + 5.5%)

    // --- STAN USZCZERBKU ZUS ---
    const [zusQuery, setZusQuery] = useState('');
    const [selectedWskazniki, setSelectedWskazniki] = useState<any[]>([]);

    // Logika Odsetek
    const odsetkiResult = useMemo(() => {
        if (!kwota || !dataOd || !dataDo) return null;

        const k = parseFloat(kwota);
        const start = new Date(dataOd);
        const end = new Date(dataDo);

        if (isNaN(k) || isNaN(start.getTime()) || isNaN(end.getTime())) return null;

        const diffTime = end.getTime() - start.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return { error: 'Data końcowa musi być późniejsza niż data początkowa.' };

        // Wzór: (Kwota * Dni * Procent) / 365
        const value = (k * diffDays * (stopa / 100)) / 365;

        return {
            dni: diffDays,
            wartoscOdsetek: value.toFixed(2),
            lacznaKwota: (k + value).toFixed(2)
        };
    }, [kwota, dataOd, dataDo, stopa]);

    // Logika ZUS Wyszukiwarki
    const filteredZus = useMemo(() => {
        if (!zusQuery) return ZUS_TABLE.slice(0, 5); // pokaż kilka na start
        const q = zusQuery.toLowerCase();
        return ZUS_TABLE.filter(item =>
            item.opis.toLowerCase().includes(q) ||
            item.kategoria.toLowerCase().includes(q)
        );
    }, [zusQuery]);

    const addToSelected = (item: any) => {
        if (!selectedWskazniki.find(x => x.id === item.id)) {
            setSelectedWskazniki([...selectedWskazniki, item]);
        }
    };

    const removeZus = (id: number) => {
        setSelectedWskazniki(selectedWskazniki.filter(x => x.id !== id));
    };

    const zusTotal = useMemo(() => {
        let minSum = 0;
        let maxSum = 0;
        selectedWskazniki.forEach(item => {
            minSum += item.min;
            maxSum += item.max;
        });
        return { min: minSum, max: maxSum };
    }, [selectedWskazniki]);

    return (
        <div className={pageStyles.container}>
            <header className={`glass-header ${pageStyles.header}`}>
                <div className={pageStyles.brand}>
                    <Link href="/"><h1>ZDS Asystent</h1></Link>
                    <span className={pageStyles.badge}>PRO</span>
                </div>
                <div className={pageStyles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={pageStyles.contentLayout}>
                <Sidebar styles={pageStyles} currentPath="/kalkulator" />

                <main className={pageStyles.main}>
                    <div className={styles.goBack}>
                        <Link href="/kalkulator" className={styles.backLink}>
                            <ArrowLeft size={16} /> Wróć do Kalkulatorów
                        </Link>
                    </div>

                    <section className={styles.kalkulatorSection}>
                        <div className={styles.headerRow}>
                            <div>
                                <h2><HeartPulse className={styles.iconPrimary} /> Odsetki i Uszczerbek na Zdrowiu</h2>
                                <p className={styles.subtitle}>
                                    Moduł pozwalający na szybkie wyliczenie odsetek ustawowych (art. 481 § 2 KC) z powództw adhezyjnych oraz oszacowanie wielkości krzywdy wg medycznej tabeli ZUS przy zarzutach 157 KK.
                                </p>
                            </div>
                        </div>

                        <div className={styles.grid}>

                            {/* --- KOLUMNA LEWA: ODSETKI --- */}
                            <div className={styles.column}>
                                <div className={`${styles.card} ${styles.cardAmber}`}>
                                    <div className={styles.cardHeader}>
                                        <div className={`${styles.iconBox} ${styles.iconBoxAmber}`}>
                                            <Calculator size={24} />
                                        </div>
                                        <div className={styles.cardTitle}>
                                            <h3>Kalkulator Odsetek (KC)</h3>
                                            <p>Wartości za opóźnienie w zapłacie</p>
                                        </div>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label>Kwota Roszczenia (PLN):</label>
                                        <input
                                            type="number"
                                            className={styles.inputField}
                                            placeholder="np. 15000"
                                            value={kwota}
                                            onChange={(e) => setKwota(e.target.value)}
                                        />
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className={styles.formGroup}>
                                            <label>Data Początkowa:</label>
                                            <input
                                                type="date"
                                                className={styles.inputField}
                                                value={dataOd}
                                                onChange={(e) => setDataOd(e.target.value)}
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label>Data Końcowa:</label>
                                            <input
                                                type="date"
                                                className={styles.inputField}
                                                value={dataDo}
                                                onChange={(e) => setDataDo(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label>Stopa Procentowa w Skali Roku (%):</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            className={styles.inputField}
                                            value={stopa}
                                            onChange={(e) => setStopa(parseFloat(e.target.value) || 0)}
                                        />
                                        <div className={styles.hint}>Domyślnie 11.25% (odsetki ustawowe za opóźnienie - stan 2024/2025)</div>
                                    </div>

                                    <div className={styles.resultBox}>
                                        {odsetkiResult ? (
                                            odsetkiResult.error ? (
                                                <div className={styles.errorText}>{odsetkiResult.error}</div>
                                            ) : (
                                                <>
                                                    <div className={styles.resultRow}>
                                                        <span>Liczba dni:</span>
                                                        <strong>{odsetkiResult.dni}</strong>
                                                    </div>
                                                    <div className={styles.resultRow}>
                                                        <span>Wartość samych odsetek:</span>
                                                        <strong className={styles.moneyText}>+ {odsetkiResult.wartoscOdsetek} PLN</strong>
                                                    </div>
                                                    <div className={styles.resultRowSum}>
                                                        <span>Łącznie do zwrotu:</span>
                                                        <span className={styles.totalMoney}>{odsetkiResult.lacznaKwota} PLN</span>
                                                    </div>
                                                </>
                                            )
                                        ) : (
                                            <div className={styles.emptyState}>Wprowadź kwotę i ramy czasowe.</div>
                                        )}
                                    </div>

                                </div>
                            </div>

                            {/* --- KOLUMNA PRAWA: TABELE ZUS --- */}
                            <div className={styles.column}>
                                <div className={`${styles.card} ${styles.cardRed}`}>
                                    <div className={styles.cardHeader}>
                                        <div className={`${styles.iconBox} ${styles.iconBoxRed}`}>
                                            <Scale size={24} />
                                        </div>
                                        <div className={styles.cardTitle}>
                                            <h3>Szacowanie Zadośćuczynienia ZUS</h3>
                                            <p>Wyszukiwarka trwałych ubytków na zdrowiu</p>
                                        </div>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label>Wyszukaj uraz:</label>
                                        <div className={styles.searchWrapper}>
                                            <Search className={styles.searchIcon} size={18} />
                                            <input
                                                type="text"
                                                className={styles.searchInput}
                                                placeholder="np. oko, kręgosłup, blizna..."
                                                value={zusQuery}
                                                onChange={(e) => setZusQuery(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.zusListWrapper}>
                                        {filteredZus.length === 0 ? (
                                            <div className={styles.noResults}>Brak wyników do zapytania.</div>
                                        ) : (
                                            filteredZus.map(item => (
                                                <div key={item.id} className={styles.zusItem}>
                                                    <div>
                                                        <span className={styles.zusCategory}>[{item.kategoria}]</span>
                                                        <p className={styles.zusDesc}>{item.opis}</p>
                                                    </div>
                                                    <div className={styles.zusActions}>
                                                        <span className={styles.zusPercent}>{item.min}% - {item.max}%</span>
                                                        <button
                                                            className={styles.addBtn}
                                                            onClick={() => addToSelected(item)}
                                                        >
                                                            Dodaj
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    <div className={styles.selectedZusWrapper}>
                                        <h4>Obrażenia zsumowane z obdukcji:</h4>
                                        {selectedWskazniki.length === 0 ? (
                                            <div className={styles.emptyState}>Brak dodanych urazów.</div>
                                        ) : (
                                            <ul className={styles.selectedList}>
                                                {selectedWskazniki.map(item => (
                                                    <li key={item.id}>
                                                        <div className={styles.selDesc}>{item.opis} <br /> ({item.min}-{item.max}%)</div>
                                                        <button className={styles.delBtn} onClick={() => removeZus(item.id)}>Usuń</button>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    <div className={styles.resultBoxSum}>
                                        <span>Łączny Uszczerbek na Zdrowiu:</span>
                                        <strong>
                                            {zusTotal.min === zusTotal.max
                                                ? `${zusTotal.min}%`
                                                : `${zusTotal.min}% - ${zusTotal.max}%`}
                                        </strong>
                                    </div>
                                    <div className={styles.infoBottom}>
                                        <Info size={14} /> Każdy 1% długotrwałego uszczerbku na zdrowiu wg aktualnych wskaźników prokuratorskich / sądowych wiąże się ubezpieczeniowo z roszczeniem rzędu od 1000 zł do 3000 zł zadośćuczynienia ze strony poszkodowanego. Suma matematyczna to górny próg żądań (Art. 46 KK).
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}

