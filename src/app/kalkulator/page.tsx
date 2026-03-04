'use client';

import React from 'react';
import styles from './Kalkulator.module.css';
import pageStyles from '../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { Clock, CalendarDays, Calculator, ArrowRight, HeartPulse, Scale, Activity, User } from "lucide-react";

export default function KalkulatorDashboardPage() {
    return (
        <div className={pageStyles.container}>
            <header className={`glass-header ${pageStyles.header}`}>
                <div className={pageStyles.brand}>
                    <Link href="/">
                        <h1>ZDS Asystent</h1>
                    </Link>
                    <span className={pageStyles.badge}>PRO</span>
                </div>
                <div className={pageStyles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={pageStyles.contentLayout}>
                <Sidebar styles={pageStyles} currentPath="/kalkulator" />

                <main className={pageStyles.main}>
                    <section className={styles.dashboardSection}>
                        <div className={styles.headerRow}>
                            <div>
                                <h2><Calculator className={styles.iconPrimary} size={32} /> Narzędzia i Kalkulatory</h2>
                                <p className={styles.subtitle}>
                                    Wybierz interesujący Cię moduł. Narzędzia ułatwiające pracę dochodzeniowo-śledczą.
                                </p>
                            </div>
                        </div>

                        <div className={styles.grid}>

                            <Link href="/kalkulator/terminy" className={`${styles.toolCard} ${styles.cardGreen}`}>
                                <div className={styles.toolIcon}>
                                    <CalendarDays size={32} />
                                </div>
                                <div className={styles.toolContent}>
                                    <h3>Terminy Procesowe (KPK) i "Dołek"</h3>
                                    <p>Wylicza terminy zażaleń, apelacji, z rolowaniem świąt i dat granicznych 48h/72h.</p>
                                </div>
                                <div className={styles.toolArrow}><ArrowRight /></div>
                            </Link>

                            <Link href="/kalkulator/alkohol" className={`${styles.toolCard} ${styles.cardBlue}`}>
                                <div className={styles.toolIcon}>
                                    <Activity size={32} />
                                </div>
                                <div className={styles.toolContent}>
                                    <h3>Wydalanie Alkoholu (Retrospekcja)</h3>
                                    <p>Kalkulator retrospektywny do wypadków drogowych z pomiarem alkomatem i krwią.</p>
                                </div>
                                <div className={styles.toolArrow}><ArrowRight /></div>
                            </Link>

                            <Link href="/kalkulator/narkotyki" className={`${styles.toolCard} ${styles.cardPurple}`}>
                                <div className={styles.toolIcon}>
                                    <Scale size={32} />
                                </div>
                                <div className={styles.toolContent}>
                                    <h3>Kalkulator "Znacznej Ilości" Narkotyków</h3>
                                    <p>Tabela przeliczeniowa porcji handlowych wg orzecznictwa Sądu Najwyższego.</p>
                                </div>
                                <div className={styles.toolArrow}><ArrowRight /></div>
                            </Link>

                            <Link href="/kalkulator/odsetki" className={`${styles.toolCard} ${styles.cardAmber}`}>
                                <div className={styles.toolIcon}>
                                    <HeartPulse size={32} />
                                </div>
                                <div className={styles.toolContent}>
                                    <h3>Odsetki i Uszczerbek na Zdrowiu</h3>
                                    <p>Oszacowanie rozmiaru krzywdy wg tabel ZUS i kalkulator odsetek ustawowych.</p>
                                </div>
                                <div className={styles.toolArrow}><ArrowRight /></div>
                            </Link>

                            <Link href="/kalkulator/wiek" className={`${styles.toolCard} ${styles.cardPurple}`}>
                                <div className={styles.toolIcon}>
                                    <User size={32} />
                                </div>
                                <div className={styles.toolContent}>
                                    <h3>Kalkulator Wieku</h3>
                                    <p>Szybkie wyliczanie lat, miesięcy, dni i terminów ważności wieku procesowego.</p>
                                </div>
                                <div className={styles.toolArrow}><ArrowRight /></div>
                            </Link>

                        </div>
                    </section>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}
