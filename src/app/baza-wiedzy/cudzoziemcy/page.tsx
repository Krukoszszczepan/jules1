'use client';

import React, { useState, useMemo } from 'react';
import styles from './cudzoziemcy.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { ArrowLeft, Globe, Search, AlertCircle, Phone, Fingerprint } from "lucide-react";

// Prosta baza na start (do przeniesienia ew. do JSON i ładowania ze strony)
const COUNTRIES_DB = [
    {
        id: 'UA',
        name: 'Ukraina',
        docs: [
            { type: 'Paszport Biometryczny', info: 'Obecny standard z chipem. Numer paszportu perforowany na stronach wizowych. Zabezpieczenia UV: żółto-niebieskie wzory.' },
            { type: 'ID Karta', info: 'Obywatele UKR od 2016 używają plastikowych ID (wielkość karty bankowej). Brak w nich podpisu! Zawsze weryfikuj w bazie pobytów.' }
        ],
        translators: [
            { name: 'Jan Kowalski (UKR)', phone: '500-111-222', area: 'Przesłuchania Lublin Centrum' },
            { name: 'Anna Nowak (UKR/RUS)', phone: '600-333-444', area: 'Tylko dyżur telefoniczny nocny' }
        ],
        procedures: 'Obywatele UKR podlegają pod tzw. Specustawę (PESEL UKR). Podlegają ekstradycji, ale na obecną chwilę wiele wniosków jest wstrzymywanych. Należy poinformować Konsulat.'
    },
    {
        id: 'BY',
        name: 'Białoruś',
        docs: [
            { type: 'Paszport Biometryczny', info: 'Od 2021 r. wydawane są w standardzie ICAO. Okładka niebieska.' },
            { type: 'Stary Paszport', info: 'Niebieski, służył dawniej też jako dowód wewnętrzny. Najczęstsze próby fałszerstwa polegają na chemicznym wywabianiu pieczątek wizowych (zwróć uwagę na szorstkość papieru w miejscu pieczątki Schengen w świetle UV).' }
        ],
        translators: [
            { name: 'Paweł Zima (BY/RUS)', phone: '700-111-333', area: 'Lublin - pełna dyspozycyjność' }
        ],
        procedures: 'W trybie art. 611b KPK pamiętaj o prawie do kontaktu ze służbą konsularną. Baza Interpol zwykle zwraca Red Notices przy politycznych dezerterach - do natychmiastowej weryfikacji z Dyżurnym KWP.'
    },
    {
        id: 'GE',
        name: 'Gruzja',
        docs: [
            { type: 'Paszport Biometryczny', info: 'Czerwona okładka. Bardzo zaawansowane zabezpieczenia poliwęglanowe strony z danymi (kinegramy).' },
        ],
        translators: [
            { name: 'Marek Gruzin (GE)', phone: '800-444-555', area: 'Tłumaczenia online i telefoniczne (rzadki język)' }
        ],
        procedures: 'Częste przypadki "fałszywych praw jazdy" w aplikacjach przewozowych (Bolt/Uber). Gruzińskie PJ ma charakterystyczny, śliski plastik nowej generacji. Tanie podróbki ukraińskie/polskie na gruzińskie PJ łuszczą się na rogach.'
    }
];

export default function CudzoziemcyPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

    const filteredCountries = useMemo(() => {
        if (!searchQuery) return COUNTRIES_DB;
        const q = searchQuery.toLowerCase();
        return COUNTRIES_DB.filter(c => c.name.toLowerCase().includes(q));
    }, [searchQuery]);

    const activeData = useMemo(() => {
        if (!selectedCountry) return null;
        return COUNTRIES_DB.find(c => c.id === selectedCountry) || null;
    }, [selectedCountry]);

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
                <Sidebar styles={pageStyles} currentPath="/baza-wiedzy" />

                <main className={pageStyles.main}>
                    <div className={styles.goBack}>
                        <Link href="/" className={styles.backLink}>
                            <ArrowLeft size={16} /> Wróć do Dashboardu
                        </Link>
                    </div>

                    <section className={styles.cudzoziemcySection}>
                        <div className={styles.headerRow}>
                            <div>
                                <h2><Globe className={styles.iconPrimary} /> Moduł "Cudzoziemcy i Dokumenty"</h2>
                                <p className={styles.subtitle}>
                                    Weryfikacja dokumentów tożsamości z całego świata, najczęstsze fałszerstwa, wytyczne procedur granicznych oraz błyskawiczny kontakt do tłumaczy przysięgłych.
                                </p>
                            </div>
                        </div>

                        <div className={styles.filterBar}>
                            <div className={styles.searchWrapper}>
                                <Search className={styles.searchIcon} size={20} />
                                <input
                                    type="text"
                                    className={styles.searchInput}
                                    placeholder="Wyszukaj kraj, np. Ukraina, Gruzja..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className={styles.grid}>

                            {/* LISTA KRAJÓW */}
                            <div className={styles.countryList}>
                                {filteredCountries.map(c => (
                                    <div
                                        key={c.id}
                                        className={`${styles.countryCard} ${selectedCountry === c.id ? styles.countryCardActive : ''}`}
                                        onClick={() => setSelectedCountry(c.id)}
                                    >
                                        <div className={styles.countryHeader}>
                                            <div className={styles.flagPlaceholder}>{c.id}</div>
                                            <h3>{c.name}</h3>
                                        </div>
                                    </div>
                                ))}
                                {filteredCountries.length === 0 && (
                                    <div className={styles.emptyState}>Brak państw o tej nazwie w bazie.</div>
                                )}
                            </div>

                            {/* WIDOK SZCZEGÓŁOWY */}
                            <div className={styles.detailsView}>
                                {activeData ? (
                                    <div className={styles.detailsContent}>
                                        <div className={styles.countryBanner}>
                                            <h2>{activeData.name} - Kompendium Pracy</h2>
                                        </div>

                                        <div className={styles.sectionBlock}>
                                            <h4><AlertCircle className={styles.sectionIcon} /> Dokumenty i Zabezpieczenia</h4>
                                            <div className={styles.docList}>
                                                {activeData.docs.map((d, i) => (
                                                    <div key={i} className={styles.docItem}>
                                                        <Fingerprint className={styles.docIcon} />
                                                        <div>
                                                            <strong>{d.type}</strong>
                                                            <p>{d.info}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className={styles.sectionBlock}>
                                            <h4><Phone className={styles.sectionIcon} /> Tłumacze Przysięgli (Lista Dyżurna)</h4>
                                            <div className={styles.translatorGrid}>
                                                {activeData.translators.map((t, i) => (
                                                    <div key={i} className={styles.translatorCard}>
                                                        <h5>{t.name}</h5>
                                                        <div className={styles.translatorPhone}>{t.phone}</div>
                                                        <div className={styles.translatorNote}>{t.area}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className={styles.sectionBlock}>
                                            <h4><Globe className={styles.sectionIcon} /> Specyfika Prawna i Procedury KPK/SG</h4>
                                            <div className={styles.procedureBox}>
                                                {activeData.procedures}
                                            </div>
                                        </div>

                                    </div>
                                ) : (
                                    <div className={styles.placeholderView}>
                                        <Globe size={64} color="#cfd8dc" />
                                        <p>Wybierz kraj z listy po lewej stronie, aby wyświetlić wzory dokumentów, tryb postępowania i kontakty do tłumaczy.</p>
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

