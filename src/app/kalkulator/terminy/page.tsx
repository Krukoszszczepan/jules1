'use client';

import React, { useState, useEffect, useMemo } from 'react';
import styles from './terminy.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { Clock, CalendarDays, Info, ArrowLeft, TriangleAlert, MoveRight } from "lucide-react";

// --- LOGIKA DAT I ŚWIĄT (Z przeniesieniem do osobnego pliku Utility w przyszłości) ---
function getEaster(year: number): Date {
    const a = year % 19; const b = Math.floor(year / 100); const c = year % 100;
    const d = Math.floor(b / 4); const e = b % 4; const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3); const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4); const k = c % 4; const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month - 1, day);
}

function getBozeCialo(easter: Date): Date { const b = new Date(easter); b.setDate(b.getDate() + 60); return b; }
function getPoniedzialekWielkanocny(easter: Date): Date { const p = new Date(easter); p.setDate(p.getDate() + 1); return p; }

function isHoliday(date: Date): boolean {
    const year = date.getFullYear(); const month = date.getMonth(); const day = date.getDate();
    const fixedHolidays = [[0, 1], [0, 6], [4, 1], [4, 3], [7, 15], [10, 1], [10, 11], [11, 25], [11, 26]];
    if (fixedHolidays.some(h => h[0] === month && h[1] === day)) return true;
    const easter = getEaster(year);
    if (month === easter.getMonth() && day === easter.getDate()) return true;
    const easterMonday = getPoniedzialekWielkanocny(easter);
    if (month === easterMonday.getMonth() && day === easterMonday.getDate()) return true;
    const bozeCialo = getBozeCialo(easter);
    if (month === bozeCialo.getMonth() && day === bozeCialo.getDate()) return true;
    return false;
}

function isWeekend(date: Date): boolean { return date.getDay() === 0 || date.getDay() === 6; }

function rollForwardValidDay(date: Date): { date: Date, rolled: boolean } {
    let rolled = false;
    let currentDate = new Date(date);
    while (isWeekend(currentDate) || isHoliday(currentDate)) {
        currentDate.setDate(currentDate.getDate() + 1);
        rolled = true;
    }
    return { date: currentDate, rolled };
}

function formatDate(d: Date | null) {
    if (!d || isNaN(d.getTime())) return "--";
    return d.toLocaleDateString('pl-PL', { day: '2-digit', month: 'long', year: 'numeric', weekday: 'long' });
}

function formatDateTime(d: Date | null) {
    if (!d || isNaN(d.getTime())) return "--";
    return d.toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' });
}

type TerminType = {
    id: string;
    label: string;
    days: number;
    description: string;
};

const TERMINY_TYPES: TerminType[] = [
    { id: 'zazalenie_postanowienie', label: 'Zażalenie na postanowienie (KPK)', days: 7, description: 'Art. 460 KPK. 7 dni od daty ogłoszenia/doręczenia (Art. 123 - liczone od dnia następnego).' },
    { id: 'apelacja_wyrok', label: 'Apelacja od wyroku (KPK)', days: 14, description: 'Art. 445 KPK. 14 dni od doręczenia wyroku z uzasadnieniem.' },
    { id: 'wniosek_uzasadnienie', label: 'Wniosek o uzasadnienie wyroku (KPK)', days: 7, description: 'Art. 422 KPK. 7 dni od daty ogłoszenia wyroku.' },
    { id: 'sprzeciw_wyrok_nakazowy', label: 'Sprzeciw od wyroku nakazowego (KPK)', days: 7, description: 'Art. 506 KPK. 7 dni od doręczenia wyroku nakazowego.' },
    { id: 'zazalenie_zatrzymanie', label: 'Zażalenie na zatrzymanie (KPK)', days: 7, description: 'Art. 246 KPK. 7 dni, liczone od zatrzymania.' },
    { id: 'termin_kpa_zazalenie', label: 'Zażalenie / Odwołanie (KPA)', days: 14, description: 'Art. 129 KPA. 14 dni od dnia doręczenia decyzji.' },
    { id: 'przekazanie_do_sadu', label: 'Przekazanie akt do Sądu akt oskarżenia', days: 14, description: 'Zwyczajowo do 14 dni od zamknięcia śledztwa/dochodzenia.' },
    { id: 'custom', label: 'Niestandardowa liczba dni', days: 0, description: 'Wpisz własną liczbę dni.' }
];

export default function KalkulatorTerminowPage() {
    const [startDate, setStartDate] = useState<string>("");
    const [selectedType, setSelectedType] = useState<string>(TERMINY_TYPES[0].id);
    const [customDays, setCustomDays] = useState<number>(10);

    // Zatrzymanie
    const [zatrzymanieDate, setZatrzymanieDate] = useState<string>("");

    const activeTermin = useMemo(() => TERMINY_TYPES.find(t => t.id === selectedType) || TERMINY_TYPES[0], [selectedType]);
    const daysToCalculate = activeTermin.id === 'custom' ? customDays : activeTermin.days;

    const [endDate, setEndDate] = useState<Date | null>(null);
    const [rolled, setRolled] = useState<boolean>(false);

    const [proc48h, setProc48h] = useState<Date | null>(null);
    const [proc72h, setProc72h] = useState<Date | null>(null);
    const [proc24hSąd, setProc24hSąd] = useState<Date | null>(null);

    // Effect for "Dołek" 48h/72h
    useEffect(() => {
        if (zatrzymanieDate) {
            const start = new Date(zatrzymanieDate);
            if (!isNaN(start.getTime())) {
                const d48 = new Date(start.getTime() + 48 * 60 * 60 * 1000);
                const d72 = new Date(start.getTime() + 72 * 60 * 60 * 1000); // 48h + 24h na decyzję sądu
                const d24S = new Date(start.getTime() + (48 + 24) * 60 * 60 * 1000);
                setProc48h(d48);
                setProc72h(d72);
                setProc24hSąd(d24S);
            }
        }
    }, [zatrzymanieDate]);

    // Effect for procedural days
    useEffect(() => {
        if (startDate && daysToCalculate > 0) {
            const start = new Date(startDate);
            if (!isNaN(start.getTime())) {
                const targetDate = new Date(start);
                targetDate.setDate(targetDate.getDate() + daysToCalculate); // Zgodnie z KPK do biegu nie wlicza sie dnia zdarzenia
                const result = rollForwardValidDay(targetDate);
                setEndDate(result.date);
                setRolled(result.rolled);
            }
        } else {
            setEndDate(null);
            setRolled(false);
        }
    }, [startDate, daysToCalculate]);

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
                                <h2><CalendarDays className={styles.iconPrimary} /> Kalkulator Terminów Procesowych</h2>
                                <p className={styles.subtitle}>
                                    Zaawansowane narzędzie do wyliczania końcowych dat terminów zawitych, procesowych (KPK/KPA) oraz godzinowych zatrzymań, z uwzględnieniem dni wolnych ustawowo i weekendów.
                                </p>
                            </div>
                        </div>

                        <div className={styles.grid}>

                            {/* KARTA OBLICZEŃ DNI */}
                            <div className={`${styles.card} ${styles.cardGreen} ${styles.fullWidth}`}>
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.iconBox} ${styles.iconBoxGreen}`}>
                                        <CalendarDays size={24} />
                                    </div>
                                    <div className={styles.cardTitle}>
                                        <h3>Terminy Procesowe (KPK / KPA)</h3>
                                        <p>Zażalenia, Apelacje, Sprzeciwy - Rolowanie weekendów</p>
                                    </div>
                                </div>

                                <div className={styles.formGrid}>
                                    <div className={styles.inputGroup}>
                                        <label>Rodzaj i długość terminu:</label>
                                        <select
                                            className={styles.selectInput}
                                            value={selectedType}
                                            onChange={(e) => setSelectedType(e.target.value)}
                                        >
                                            {TERMINY_TYPES.map(t => (
                                                <option key={t.id} value={t.id}>{t.label} ({t.days} dni)</option>
                                            ))}
                                        </select>
                                        <div className={styles.terminDesc}>
                                            <Info size={14} /> {activeTermin.description}
                                        </div>
                                    </div>

                                    {activeTermin.id === 'custom' && (
                                        <div className={styles.inputGroup}>
                                            <label>Podaj własną liczbę dni:</label>
                                            <input
                                                type="number"
                                                className={styles.numberInput}
                                                value={customDays}
                                                onChange={(e) => setCustomDays(parseInt(e.target.value) || 0)}
                                            />
                                        </div>
                                    )}

                                    <div className={styles.inputGroup}>
                                        <label>Data zdarzenia (np. data doręczenia aktu/ustnego ogłoszenia):</label>
                                        <input
                                            type="date"
                                            className={styles.dateInput}
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                        />
                                        <div className={styles.terminDesc}>
                                            <Info size={14} /> Art. 123 § 1 KPK: Czasu liczonego w dniach nie rozpoczyna dzień zdarzenia. Bieg zaczyna się kolejnego dnia.
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.resultBoxLarge}>
                                    <h3>Ostateczny termin upływa w:</h3>
                                    <div className={styles.bigDate}>
                                        {formatDate(endDate)}
                                    </div>
                                    {rolled && (
                                        <div className={styles.alertRolled}>
                                            <TriangleAlert size={18} /> Ostatni dzień terminu przypadł na weekend lub święto wolne od pracy ustawowo. Termin został automatycznie przesunięty na najbliższy dzień roboczy z zachowaniem Art. 123 § 3 KPK.
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* KARTA DOŁKA I 48 */}
                            <div className={`${styles.card} ${styles.cardBlue} ${styles.fullWidth}`}>
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.iconBox} ${styles.iconBoxBlue}`}>
                                        <Clock size={24} />
                                    </div>
                                    <div className={styles.cardTitle}>
                                        <h3>Kalkulator "Dołka" (Art. 248 KPK)</h3>
                                        <p>Terminy 48 godzin do przekazania Sądowi i 24 godzin z Sądu do przekazania do AŚ</p>
                                    </div>
                                </div>

                                <p className={styles.infoText}>
                                    Zgodnie z art. 248 § 1 KPK, zatrzymanego należy natychmiast zwolnić, gdy ustanie przyczyna zatrzymania, a także z upływem 48 godzin od chwili zatrzymania. Dodatkowo sąd ma 24h.
                                </p>

                                <div className={styles.inputGroupFullWidth}>
                                    <label>Dokładna Data i Godzina Zatrzymania Osoby:</label>
                                    <input
                                        type="datetime-local"
                                        className={styles.dateInputLarge}
                                        value={zatrzymanieDate}
                                        onChange={(e) => setZatrzymanieDate(e.target.value)}
                                    />
                                </div>

                                {zatrzymanieDate && (
                                    <div className={styles.timelineBox}>
                                        <div className={styles.timelineItem}>
                                            <div className={styles.timelineDot}></div>
                                            <div className={styles.timelineContent}>
                                                <h4>Godzina Zatrzymania</h4>
                                                <span>{formatDateTime(new Date(zatrzymanieDate))}</span>
                                            </div>
                                        </div>
                                        <div className={styles.timelineLine}></div>
                                        <div className={styles.timelineItem}>
                                            <div className={styles.timelineDot} style={{ backgroundColor: '#2196f3' }}></div>
                                            <div className={styles.timelineContent}>
                                                <h4>Granica 48h (Doprowadzenie do wniosku)</h4>
                                                <span className={styles.highlightBlue}>{formatDateTime(proc48h)}</span>
                                            </div>
                                        </div>
                                        <div className={styles.timelineLine}></div>
                                        <div className={styles.timelineItem}>
                                            <div className={styles.timelineDot} style={{ backgroundColor: '#f44336' }}></div>
                                            <div className={styles.timelineContent}>
                                                <h4>Ostateczny limit 72h (Zwolnienie z pomieszczeń dla pozbawionych wolności, gdy sąd nie wyda nakazu)</h4>
                                                <span className={styles.highlightRed}>{formatDateTime(proc72h)}</span>
                                            </div>
                                        </div>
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
