'use client';

import React, { useState, useMemo } from 'react';
import styles from './Wiek.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { User, Calendar } from "lucide-react";

export default function KalkulatorWiekuPage() {
    const [birthDateStr, setBirthDateStr] = useState<string>('');

    const calculations = useMemo(() => {
        if (!birthDateStr) return null;

        const now = new Date();
        const dob = new Date(birthDateStr);
        if (isNaN(dob.getTime()) || dob > now) return null;

        // Exact years, months, days
        let years = now.getFullYear() - dob.getFullYear();
        let months = now.getMonth() - dob.getMonth();
        let days = now.getDate() - dob.getDate();

        if (days < 0) {
            months--;
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        // Days to next birthday
        let nextBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());

        // Zabezpieczenie przed 29 lutego
        if (dob.getMonth() === 1 && dob.getDate() === 29) {
            const isLeapYear = (year: number) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
            if (!isLeapYear(now.getFullYear())) {
                nextBday = new Date(now.getFullYear(), 2, 1); // 1 marca
            }
        }

        // Jeśli w tym roku urodziny już były, następne są za rok
        if (now.getTime() > nextBday.getTime()) {
            nextBday.setFullYear(now.getFullYear() + 1);
            if (dob.getMonth() === 1 && dob.getDate() === 29) {
                const isLeapYear = (year: number) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
                if (!isLeapYear(now.getFullYear() + 1)) {
                    nextBday = new Date(now.getFullYear() + 1, 2, 1);
                }
            }
        }

        // Reset time to start of day for exact day difference
        const nowStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const daysToNextBday = Math.ceil((nextBday.getTime() - nowStart.getTime()) / (1000 * 60 * 60 * 24));

        // Day of week
        const daysArr = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];
        const dobDayOfWeek = daysArr[dob.getDay()];
        const nextBdayDayOfWeek = daysArr[nextBday.getDay()];

        // Other units
        const diffMs = now.getTime() - dob.getTime();
        const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const decimalYears = (totalDays / 365.25).toFixed(2);

        // Accurate decimal months: total days / average days per month
        const totalMonths = (totalDays / 30.436875).toFixed(2);
        const totalWeeks = (totalDays / 7).toFixed(2);

        return {
            years, months, days,
            daysToNextBday, dobDayOfWeek, nextBdayDayOfWeek,
            totalDays, decimalYears, totalMonths, totalWeeks
        };

    }, [birthDateStr]);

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
                    <section className={styles.wiekSection}>
                        <div className={styles.headerRow}>
                            <User className={styles.iconPrimary} size={36} />
                            <div>
                                <h2>Kalkulator wieku</h2>
                                <p className={styles.subtitle}>
                                    Umożliwia błyskawiczne obliczenie dokładnego wieku wyrażonego w liczbie lat, miesięcy i dni osoby legitymowanej lub podejrzanej.
                                </p>
                            </div>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="dob">Data urodzenia:</label>
                            <input
                                type="date"
                                id="dob"
                                className={styles.dateInput}
                                value={birthDateStr}
                                onChange={(e) => setBirthDateStr(e.target.value)}
                            />
                        </div>

                        {calculations && (
                            <div className={styles.resultsCard}>
                                <div className={styles.resultSection}>
                                    <div className={styles.resultLabel}>Masz teraz dokładnie</div>
                                    <div className={styles.resultValue}>
                                        <span className={styles.highlight}>{calculations.years}</span> lat, <span className={styles.highlight}>{calculations.months}</span> miesiące(-y) i <span className={styles.highlight}>{calculations.days}</span> dni
                                    </div>
                                </div>

                                <div className={styles.resultSection}>
                                    <div className={styles.resultLabel}>Twoje następne urodziny będą</div>
                                    <div className={styles.resultValue}>
                                        za <span className={styles.highlight}>{calculations.daysToNextBday === 0 ? "dzisiaj!" : `${calculations.daysToNextBday} dni`}</span>
                                    </div>
                                    <div style={{ marginTop: '0.5rem', color: '#94a3b8' }}>
                                        a dzień tygodnia to <strong style={{ color: 'white' }}>{calculations.nextBdayDayOfWeek}</strong>
                                    </div>
                                </div>

                                <div className={styles.resultSection}>
                                    <div className={styles.resultLabel}>Dzień tygodnia, w którym się urodziłeś(-aś) to</div>
                                    <div className={styles.resultValue}>
                                        {calculations.dobDayOfWeek}
                                    </div>
                                </div>

                                <div className={styles.resultSection}>
                                    <div className={styles.resultLabel}>Twój wiek może być również wyrażony w następujących jednostkach czasu</div>
                                    <div className={styles.otherUnits}>
                                        <div className={styles.unitBox}>
                                            <span className={styles.unitValue}>{calculations.totalDays}</span>
                                            <span className={styles.unitName}>dni</span>
                                        </div>
                                        <div className={styles.unitBox}>
                                            <span className={styles.unitValue}>{calculations.decimalYears}</span>
                                            <span className={styles.unitName}>lat</span>
                                        </div>
                                        <div className={styles.unitBox}>
                                            <span className={styles.unitValue}>{calculations.totalMonths}</span>
                                            <span className={styles.unitName}>miesiące(-y)</span>
                                        </div>
                                        <div className={styles.unitBox}>
                                            <span className={styles.unitValue}>{calculations.totalWeeks}</span>
                                            <span className={styles.unitName}>tygodni(-e)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </section>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}
