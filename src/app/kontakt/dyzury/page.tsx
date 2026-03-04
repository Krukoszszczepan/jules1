'use client';

import React, { useState } from 'react';
import styles from './Dyzury.module.css';
import pageStyles from '../../page.module.css';
import Sidebar from '@/components/Sidebar';
import Omnibox from '@/components/Omnibox';
import AIAssistant from '@/components/AIAssistant';
import { Calendar, Phone, MapPin, Activity, Stethoscope, Clock, ShieldAlert } from 'lucide-react';

const HOSPITALS = [
    {
        id: 1,
        name: "SPSK nr 4 (Jaczewskiego)",
        address: "ul. Jaczewskiego 8, Lublin",
        phone: "81 724 44 44",
        specializations: ["TOKSYKOLOGIA", "Chirurgia Ogólna", "Ortopedia", "Neurochirurgia"],
        dutyDays: [1, 3, 5], // 1=Poniedziałek, 3=Środa, 5=Piątek
    },
    {
        id: 2,
        name: "SPSK nr 1 (Staszica)",
        address: "ul. Staszica 16, Lublin",
        phone: "81 532 50 41",
        specializations: ["Chirurgia Ręki", "Okulistyka Zgłoszenia Nocne"],
        dutyDays: [2, 4], // 2=Wtorek, 4=Czwartek
    },
    {
        id: 3,
        name: "Wojewódzki Szpital Specjalistyczny (Kraśnicka)",
        address: "al. Kraśnicka 100, Lublin",
        phone: "81 537 42 00",
        specializations: ["Chirurgia Ogólna", "Traumatologia", "Kardiologia"],
        dutyDays: [0, 6], // 0=Niedziela, 6=Sobota
    },
    {
        id: 4,
        name: "Instytut Medycyny Wsi (Jaczewskiego)",
        address: "ul. Jaczewskiego 2, Lublin",
        phone: "81 718 44 44",
        specializations: ["Choroby Zakaźne (Ugryzienia, Kwarantanna)", "Dermatologia"],
        dutyDays: [0, 1, 2, 3, 4, 5, 6], // Codziennie ostry dyżur zakaźny
    }
];

export default function DyzuryPage() {
    const today = new Date();
    const currentDayOfWeek = today.getDay(); // 0-6

    // Filtrowanie - kto ma dzisiaj dyżur ostry?
    const onDutyHospitals = HOSPITALS.filter(h => h.dutyDays.includes(currentDayOfWeek));

    const getDayName = (dayIdx: number) => {
        const days = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
        return days[dayIdx];
    };

    return (
        <div className={pageStyles.container}>
            <header className={`glass-header ${pageStyles.header}`}>
                <div className={pageStyles.brand}>
                    <h1>ZDS Asystent</h1>
                    <span className={pageStyles.badge}>PRO</span>
                </div>
                <div className={pageStyles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={pageStyles.contentLayout}>
                <Sidebar styles={pageStyles} currentPath="/kontakt/dyzury" />

                <main className={pageStyles.main}>
                    <section className={styles.dyzurySection}>
                        <div className={styles.headerRow}>
                            <h2><Activity className={styles.icon} /> Dyżury Szpitalne i Medyczne - Lublin</h2>
                        </div>
                        <p className={styles.subtitle}>
                            Aktualne zestawienie szpitali pełniących w danym dniu "ostry dyżur" w okręgu lubelskim,
                            ze szczególnym uwzględnieniem toksykologii (badania krwi na alkohol/narkotyki) i chirurgii (obrażenia ofiar).
                        </p>

                        {/* Dzisiejszy Dyżur ALERT */}
                        <div className={styles.todayAlert}>
                            <div className={styles.alertHeader}>
                                <div className={styles.alertTitle}>
                                    <ShieldAlert size={28} className={styles.alertIcon} />
                                    <div>
                                        <h3>Ostry Dyżur Dzisiaj</h3>
                                        <p>{today.toLocaleDateString('pl-PL')} ({getDayName(currentDayOfWeek)})</p>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.activeHospitalsGrid}>
                                {onDutyHospitals.map(hospital => (
                                    <div key={hospital.id} className={styles.activeCard}>
                                        <div className={styles.activeHeader}>
                                            <Stethoscope size={20} />
                                            <h4>{hospital.name}</h4>
                                        </div>
                                        <div className={styles.activeBody}>
                                            <p><MapPin size={16} /> {hospital.address}</p>
                                            <p className={styles.phoneHighlight}><Phone size={16} /> {hospital.phone}</p>
                                        </div>
                                        <div className={styles.specializations}>
                                            {hospital.specializations.map(spec => (
                                                <span key={spec} className={spec === "TOKSYKOLOGIA" ? styles.specBadgeAlert : styles.specBadge}>
                                                    {spec}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pełny harmonize / katalog */}
                        <div className={styles.catalogSection}>
                            <h3><Calendar size={20} /> Harmonogram tygodniowy (Pełna Baza)</h3>

                            <div className={styles.tableWrapper}>
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th>Szpital</th>
                                            <th>Adres</th>
                                            <th>Specjalizacje / Ostry Dyżur</th>
                                            <th>Dni Dyżuru</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {HOSPITALS.map((hospital) => (
                                            <tr key={hospital.id}>
                                                <td><strong>{hospital.name}</strong></td>
                                                <td>{hospital.address}</td>
                                                <td>
                                                    <div className={styles.specInline}>
                                                        {hospital.specializations.map(s => (
                                                            <span key={s} className={styles.littleBadge}>{s}</span>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className={styles.daysInline}>
                                                        {[1, 2, 3, 4, 5, 6, 0].map(day => (
                                                            <span key={day} className={`${styles.dayPill} ${hospital.dutyDays.includes(day) ? styles.dayPillActive : ''}`}>
                                                                {['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'][day]}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </section>
                </main>
            </div>

            <AIAssistant />
        </div>
    );
}
