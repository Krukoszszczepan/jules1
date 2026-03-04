'use client';

import React, { useState, useMemo } from 'react';
import styles from './alkohol.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { Activity, ArrowLeft, Info, HelpCircle } from "lucide-react";

export default function KalkulatorAlkoholuPage() {
    // Inputs
    const [czasZdarzenia, setCzasZdarzenia] = useState<string>("");
    const [czasPomiaru1, setCzasPomiaru1] = useState<string>("");
    const [wynikPomiaru1, setWynikPomiaru1] = useState<string>("");

    const [czasPomiaru2, setCzasPomiaru2] = useState<string>("");
    const [wynikPomiaru2, setWynikPomiaru2] = useState<string>("");

    // Opcjonalne dodatki
    const [waga, setWaga] = useState<string>("");
    const [plec, setPlec] = useState<'M' | 'K'>('M');

    // Retrospekcja Logika
    const calculations = useMemo(() => {
        if (!czasZdarzenia || !czasPomiaru1 || !wynikPomiaru1) return null;

        const dateZdarzenie = new Date(czasZdarzenia);
        const datePomiar1 = new Date(czasPomiaru1);

        const diffMs = datePomiar1.getTime() - dateZdarzenie.getTime();
        const diffHours = diffMs / (1000 * 60 * 60);

        if (diffHours < 0) {
            return { error: 'Czas pomiaru nie może być wcześniejszy niż czas zdarzenia.' };
        }

        const bac1 = parseFloat(wynikPomiaru1);
        if (isNaN(bac1)) return null;

        // Faza spadkowa wg badań: beta-60 wynosi od 0.1 do 0.2 promila na godzinę
        const bacZdarzenieMin = Math.max(0, bac1 + (0.1 * diffHours));
        const bacZdarzenieAvg = Math.max(0, bac1 + (0.15 * diffHours));
        const bacZdarzenieMax = bac1 + (0.2 * diffHours);

        // Faza eliminacji / wchłaniania jeśli podano drugi pomiar
        let fazaCykliczna = 'Nieznana (podaj Drugi Pomiar)';
        let wniosek = '';
        if (czasPomiaru2 && wynikPomiaru2) {
            const datePomiar2 = new Date(czasPomiaru2);
            const bac2 = parseFloat(wynikPomiaru2);
            if (!isNaN(bac2) && datePomiar2 > datePomiar1) {
                if (bac2 > bac1) {
                    fazaCykliczna = 'Wchłanianie alkoholu (Krzywa rosnąca)';
                    wniosek = 'Sprawca najprawdopodobniej pił alkohol krótko przed zdarzeniem (np. tzw. "nadpicie" po wypadku). Użycie rachunku retrospektywnego klasycznego da zafałszowane wyniki.';
                } else if (bac2 < bac1) {
                    fazaCykliczna = 'Eliminacja alkoholu (Krzywa malejąca)';
                    wniosek = 'Można bezpiecznie zastosować rachunek retrospektywny. Stężenie w chwili zdarzenia było WYŻSZE niż w chwili pierwszego badania.';
                } else {
                    fazaCykliczna = 'Faza wyrównywania stężeń (Plateau)';
                    wniosek = 'Trudne do jednoznacznego ustalenia bez uwzględnienia dodatkowych czynników (posiłki). Prawdopodobnie stężenie w trakcie zdarzenia było bliskie wynikowi badan.';
                }
            }
        }

        return {
            diffHours: diffHours.toFixed(2),
            min: bacZdarzenieMin.toFixed(2),
            avg: bacZdarzenieAvg.toFixed(2),
            max: bacZdarzenieMax.toFixed(2),
            fazaCykliczna,
            wniosek,
            bac1
        };

    }, [czasZdarzenia, czasPomiaru1, wynikPomiaru1, czasPomiaru2, wynikPomiaru2]);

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
                                <h2><Activity className={styles.iconPrimary} /> Okno Retrospektywne (Alkohol)</h2>
                                <p className={styles.subtitle}>
                                    Rachunek retrospektywny pomaga m.in. biegłym i śledczym oszacować stężenie alkoholu we krwi w momencie wypadku na podstawie badanych próbek w późniejszym czasie.
                                </p>
                            </div>
                        </div>

                        <div className={styles.grid}>

                            {/* KARTA WPROWADZANIA DANYCH */}
                            <div className={`${styles.card} ${styles.cardBlue}`}>
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.iconBox} ${styles.iconBoxBlue}`}>
                                        <Activity size={24} />
                                    </div>
                                    <div className={styles.cardTitle}>
                                        <h3>Dane Zdarzenia i Pomiarów</h3>
                                        <p>Wprowadź czasy z analizatora (Alkomat/Krew)</p>
                                    </div>
                                </div>

                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                                        <label>1. Czas zdarzenia (wypadku/kontroli):</label>
                                        <input
                                            type="datetime-local"
                                            className={styles.dateInput}
                                            value={czasZdarzenia}
                                            onChange={(e) => setCzasZdarzenia(e.target.value)}
                                        />
                                    </div>

                                    <div className={styles.inputGroup}>
                                        <label>2. Czas I. Pomiaru:</label>
                                        <input
                                            type="datetime-local"
                                            className={styles.dateInput}
                                            value={czasPomiaru1}
                                            onChange={(e) => setCzasPomiaru1(e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Wynik I. Pomiaru (w mg/l lub promilach*):</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            placeholder="np. 0.50"
                                            className={styles.numberInput}
                                            value={wynikPomiaru1}
                                            onChange={(e) => setWynikPomiaru1(e.target.value)}
                                        />
                                    </div>

                                    <div className={styles.separator}>--- Opcjonalnie: Drugi pomiar do wyznaczenia krzywej ---</div>

                                    <div className={styles.inputGroup}>
                                        <label>3. Czas II. Pomiaru:</label>
                                        <input
                                            type="datetime-local"
                                            className={styles.dateInput}
                                            value={czasPomiaru2}
                                            onChange={(e) => setCzasPomiaru2(e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Wynik II. Pomiaru (w tych samych jedn.):</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            placeholder="np. 0.42"
                                            className={styles.numberInput}
                                            value={wynikPomiaru2}
                                            onChange={(e) => setWynikPomiaru2(e.target.value)}
                                        />
                                    </div>
                                </div>

                            </div>

                            {/* WYNIKI */}
                            <div className={`${styles.card} ${styles.cardGreen}`}>
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.iconBox} ${styles.iconBoxGreen}`}>
                                        <HelpCircle size={24} />
                                    </div>
                                    <div className={styles.cardTitle}>
                                        <h3>Hipoteza Biegłych (Estymacja)</h3>
                                        <p>Wynik obliczeń retrospektywnych</p>
                                    </div>
                                </div>

                                {calculations ? (
                                    calculations.error ? (
                                        <div className={styles.alertRolled}>{calculations.error}</div>
                                    ) : (
                                        <div className={styles.resultContainer}>
                                            <div className={styles.statBox}>
                                                <span className={styles.statLabel}>Czas od zdarzenia:</span>
                                                <span className={styles.statVal}>{calculations.diffHours} godz.</span>
                                            </div>

                                            <div className={styles.estimationBox}>
                                                <h4>Szacowane stężenie w chwili zdarzenia (faza eiminacji):</h4>
                                                <div className={styles.rangeViewer}>
                                                    <div className={styles.rangeItem}>
                                                        <div className={styles.rangeTitle}>Min. Ubytek (+0.1/h)</div>
                                                        <div className={styles.rangeValue}>{calculations.min}</div>
                                                    </div>
                                                    <div className={styles.rangeItemMain}>
                                                        <div className={styles.rangeTitle}>Średnio (+0.15/h)</div>
                                                        <div className={styles.rangeValue}>{calculations.avg}</div>
                                                    </div>
                                                    <div className={styles.rangeItem}>
                                                        <div className={styles.rangeTitle}>Max. Ubytek (+0.2/h)</div>
                                                        <div className={styles.rangeValue}>{calculations.max}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={styles.diagnosticBox}>
                                                <h4>Diagnostyka Fazy:</h4>
                                                <div className={styles.phaseLabel}>{calculations.fazaCykliczna}</div>
                                                {calculations.wniosek && <p className={styles.phaseDesc}>{calculations.wniosek}</p>}
                                                {!czasPomiaru2 && <p className={styles.phaseDescWarning}><Info size={14} /> Zaleca się wykonanie min. 2 pomiarów w odstępie czasowym celem weryfikacji czy stężenie alkoholu we krwi wzrastało czy opadało.</p>}
                                            </div>

                                        </div>
                                    )
                                ) : (
                                    <div className={styles.emptyState}>
                                        Wprowadź czas zdarzenia oraz wynik pierwszego pomiaru sprzętem dowodowym, aby poznać estymację retrospektywną.
                                    </div>
                                )}
                            </div>

                        </div>
                    </section>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}

