'use client';

import React, { useState } from 'react';
import styles from './Telefony.module.css';
import pageStyles from '../../page.module.css';
import Sidebar from '@/components/Sidebar';
import Omnibox from '@/components/Omnibox';
import AIAssistant from '@/components/AIAssistant';
import { Phone, PhoneOutgoing, UserPlus, ShieldAlert, Heart, Building2, Search, Zap } from 'lucide-react';

const EMERGENCY_CONTACTS = [
    {
        id: "1",
        name: "Policyjny Telefon Zaufania",
        description: "Bezpłatna infolinia, także dla sygnałów anonimowych.",
        number: "800 120 226",
        icon: <ShieldAlert size={24} />,
        color: "blue",
    },
    {
        id: "2",
        name: "Niebieska Linia (Przemoc w rodzinie)",
        description: "Ogólnopolskie Pogotowie dla Ofiar Przemocy w Rodzinie.",
        number: "800 120 002",
        icon: <Heart size={24} />,
        color: "pink",
    },
    {
        id: "3",
        name: "Centrum Powiadamiania Ratunkowego",
        description: "Dyspozytornia - Kanał priorytetowy dla służb (bezpośredni wewn).",
        number: "81 532 23 45",
        icon: <Zap size={24} />,
        color: "red",
    },
    {
        id: "4",
        name: "Pogotowie Energetyczne (PGE)",
        description: "Dysponowanie zasilania, kable pod napięciem na miejscu zdarzenia.",
        number: "991",
        icon: <Zap size={24} />,
        color: "yellow",
    },
    {
        id: "5",
        name: "Pogotowie Gazowe (Polska Spółka Gazownictwa)",
        description: "Wyalarmowanie do ulatniającego się gazu. Bezpośrednie zlecenia.",
        number: "992",
        icon: <Building2 size={24} />,
        color: "orange",
    },
    {
        id: "6",
        name: "Schronisko dla Zwierząt (Lublin)",
        description: "Dowóz wałęsających się lub agresywnych psów po interwencji.",
        number: "81 466 26 42",
        icon: <Heart size={24} />,
        color: "green",
    },
    {
        id: "7",
        name: "Policyjny Negocjator KWP Lublin",
        description: "Pełniący dyżur pod telefonem komórkowym na teren całego garnizonu.",
        number: "693 444 863", // fikcyjny wymyślony na potrzebe demonstracji
        icon: <UserPlus size={24} />,
        color: "gray",
    },
    {
        id: "8",
        name: "Samodzielny Pododdział Kontrterrorystyczny (SPKP)",
        description: "Kierownik Dyżuru / Dowódca Sekcji. Wymagana zgoda KWP.",
        number: "47 811 50 11",
        icon: <ShieldAlert size={24} />,
        color: "slate",
    }
];

export default function TelefonyZaufaniaPage() {
    const [search, setSearch] = useState("");

    const filteredContacts = EMERGENCY_CONTACTS.filter(contact =>
        contact.name.toLowerCase().includes(search.toLowerCase()) ||
        contact.description.toLowerCase().includes(search.toLowerCase()) ||
        contact.number.includes(search)
    );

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
                <Sidebar styles={pageStyles} currentPath="/kontakt/telefony-zaufania" />

                <main className={pageStyles.main}>
                    <section className={styles.telefonySection}>
                        <div className={styles.headerRow}>
                            <h2><PhoneOutgoing className={styles.iconGlobal} /> Telefony Zaufania i Szybkie Reagowanie</h2>
                        </div>
                        <p className={styles.subtitle}>
                            Skrócony wykaz numerów specjalnych, od instytucji pomocowych po specjalistyczne podmioty ratunkowe i grupy interwencyjne (Pogotowie Energetyczne, SPKP, Negocjatorzy).
                        </p>

                        <div className={styles.searchBox}>
                            <Search size={18} className={styles.searchIcon} />
                            <input
                                type="text"
                                placeholder="Szukaj jednostki pomocowej, np. 'Gazowe', 'Przemoc'..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className={styles.searchInput}
                            />
                        </div>

                        <div className={styles.grid}>
                            {filteredContacts.map(contact => (
                                <div key={contact.id} className={`${styles.card} ${styles[`card-${contact.color}`]}`}>
                                    <div className={styles.cardHeader}>
                                        <div className={styles.iconCircle}>
                                            {contact.icon}
                                        </div>
                                        <div className={styles.callActionButton}>
                                            <a href={`tel:${contact.number.replace(/\s+/g, '')}`} className={styles.callLink}>
                                                <Phone size={14} /> Zadzwoń
                                            </a>
                                        </div>
                                    </div>
                                    <div className={styles.cardContent}>
                                        <h3>{contact.name}</h3>
                                        <div className={styles.numberDisplay}>
                                            {contact.number}
                                        </div>
                                        <p>{contact.description}</p>
                                    </div>
                                </div>
                            ))}

                            {filteredContacts.length === 0 && (
                                <div className={styles.emptyState}>
                                    Brak wyników wyszukiwania...
                                </div>
                            )}
                        </div>

                    </section>
                </main>
            </div>

            <AIAssistant />
        </div>
    );
}
