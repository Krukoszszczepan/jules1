'use client';

import React, { useState, useEffect } from 'react';
import styles from './Rejony.module.css';
import pageStyles from '../../page.module.css';
import Sidebar from '@/components/Sidebar';
import { MapPin, Search, Plus, Trash2, Edit2, Save, X, User } from 'lucide-react';
import Omnibox from '@/components/Omnibox';
import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('@/components/MapComponent'), { ssr: false });

interface Rejon {
    id: string;
    name: string; // np "Rejon 1"
    officerName: string; // Dzielnicowy
    phone: string;
    email: string;
    streets: string[]; // Lista wszystkich ulic w tym rejonie
}

export default function RejonyPage() {
    const [rejony, setRejony] = useState<Rejon[]>([]);
    const [search, setSearch] = useState('');

    const [isEditing, setIsEditing] = useState(false);
    const [currentRejon, setCurrentRejon] = useState<Partial<Rejon>>({ streets: [] });
    const [streetsInput, setStreetsInput] = useState('');
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('zds_rejony');
        if (saved) {
            try {
                setRejony(JSON.parse(saved));
            } catch (e) {
                console.error("Error loading rejony", e);
            }
        } else {
            const defaultRejony: Rejon[] = [
                {
                    id: '1',
                    name: 'Rejon nr 1 - Śródmieście',
                    officerName: 'asp. szt. Jan Kowalski',
                    phone: '47 811 41 12, 500 123 456',
                    email: 'dzielnicowy.1@policja.gov.pl',
                    streets: ['Krakowskie Przedmieście', 'Zesłańców Sybiru', 'Narutowicza', 'Peowiaków', 'Lipowa']
                },
                {
                    id: '2',
                    name: 'Rejon nr 2 - LSM',
                    officerName: 'mł. asp. Anna Nowak',
                    phone: '47 811 41 13',
                    email: 'dzielnicowy.2@policja.gov.pl',
                    streets: ['Tomasza Zana', 'Nad Bystrzycą', 'Ruta', 'Jana Sawy', 'Grażyny']
                }
            ];
            setRejony(defaultRejony);
            localStorage.setItem('zds_rejony', JSON.stringify(defaultRejony));
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('zds_rejony', JSON.stringify(rejony));
        }
    }, [rejony, isLoaded]);

    const handleSaveRejon = () => {
        if (!currentRejon.name || !currentRejon.officerName) return;

        // Split input streets by comma or newline and trim
        const parsedStreets = streetsInput
            .split(/[,;\n]/)
            .map(s => s.trim())
            .filter(s => s.length > 0);

        const rejonToSave = {
            ...currentRejon,
            streets: parsedStreets,
            id: currentRejon.id || Date.now().toString()
        } as Rejon;

        if (currentRejon.id) {
            setRejony(rejony.map(r => r.id === currentRejon.id ? rejonToSave : r));
        } else {
            setRejony([...rejony, rejonToSave]);
        }

        setIsEditing(false);
        setCurrentRejon({ streets: [] });
        setStreetsInput('');
    };

    const handleEdit = (rejon: Rejon) => {
        setCurrentRejon(rejon);
        setStreetsInput(rejon.streets.join(', '));
        setIsEditing(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Na pewno usunąć cały ten rejon wraz z ulicami?')) {
            setRejony(rejony.filter(r => r.id !== id));
        }
    };

    // Algorytm wyszukiwania: podświetla rejon, jeśli wyszukiwany tekst pasuje do nazwy rejonu, dzielnicowego, ALBO zawierającej się tam ulicy
    const searchLower = search.toLowerCase();

    const filteredRejony = rejony.filter(r => {
        const matchesName = r.name.toLowerCase().includes(searchLower);
        const matchesOfficer = r.officerName.toLowerCase().includes(searchLower);
        const matchesStreet = r.streets.some(s => s.toLowerCase().includes(searchLower));
        return matchesName || matchesOfficer || matchesStreet;
    });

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
                <Sidebar styles={pageStyles} currentPath="/kontakt/rejony" />

                <main className={pageStyles.main}>
                    <section className={styles.rejonySection}>
                        <div className={styles.headerRow}>
                            <h2><MapPin className={styles.icon} /> Rejony Dzielnicowych</h2>
                            <button className={styles.addButton} onClick={() => { setCurrentRejon({ streets: [] }); setStreetsInput(''); setIsEditing(true); }}>
                                <Plus size={16} /> Dodaj Rejon
                            </button>
                        </div>
                        <p className={styles.subtitle}>Wpisz adres (np. ulicę z interwencji), aby błyskawicznie sprawdzić przypisanego dzielnicowego oraz jego telefon.</p>

                        <div className={styles.filters}>
                            <div className={styles.searchBox}>
                                <Search size={18} className={styles.searchIcon} />
                                <input
                                    type="text"
                                    placeholder="Wpisz szukaną ulicę, osiedle lub nazwisko policjanta..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className={styles.searchInput}
                                />
                            </div>
                        </div>

                        <div className={styles.mapContainer}>
                            <MapComponent />
                        </div>

                        <div className={styles.rejonyList}>
                            {filteredRejony.map(rejon => {
                                // Determine matching streets to highlight them
                                const matchedStreets = search ? rejon.streets.filter(s => s.toLowerCase().includes(searchLower)) : [];
                                const otherStreetsCount = rejon.streets.length - matchedStreets.length;

                                return (
                                    <div key={rejon.id} className={`glass-panel ${styles.rejonCard}`}>
                                        <div className={styles.cardHeader}>
                                            <div>
                                                <h3>{rejon.name}</h3>
                                                <p className={styles.officer}><User size={14} /> {rejon.officerName}</p>
                                            </div>
                                            <div className={styles.actions}>
                                                <button onClick={() => handleEdit(rejon)}><Edit2 size={16} /></button>
                                                <button onClick={() => handleDelete(rejon.id)}><Trash2 size={16} className={styles.danger} /></button>
                                            </div>
                                        </div>

                                        <div className={styles.contactInfo}>
                                            <span><strong>Telefon:</strong> {rejon.phone || "Brak"}</span>
                                            <span><strong>Email:</strong> {rejon.email || "Brak"}</span>
                                        </div>

                                        <div className={styles.streetsContainer}>
                                            <p className={styles.streetsLabel}>Przypisane ulice ({rejon.streets.length}):</p>
                                            <div className={styles.tagsFlex}>
                                                {search && matchedStreets.length > 0 ? (
                                                    <>
                                                        {matchedStreets.map(street => (
                                                            <span key={street} className={styles.streetTagMatched}>{street}</span>
                                                        ))}
                                                        {otherStreetsCount > 0 && <span className={styles.streetTagHidden}>+ inne ukryte ({otherStreetsCount})</span>}
                                                    </>
                                                ) : (
                                                    // Show max 10 streets if not searching, to avoid massive wall of text
                                                    <>
                                                        {rejon.streets.slice(0, 10).map(street => (
                                                            <span key={street} className={styles.streetTag}>{street}</span>
                                                        ))}
                                                        {rejon.streets.length > 10 && <span className={styles.streetTagHidden}>+ {rejon.streets.length - 10} kolejnych ulic...</span>}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            {filteredRejony.length === 0 && (
                                <div className={styles.emptyState}>Żaden z rejonów nie posiada przypisanej tej ulicy lub nazwiska. Spróbuj dodać nowy.</div>
                            )}
                        </div>
                    </section>
                </main>
            </div>

            {isEditing && (
                <div className={styles.modalOverlay}>
                    <div className={`glass-panel ${styles.modal}`}>
                        <div className={styles.modalHeader}>
                            <h3>{currentRejon.id ? 'Edytuj Rejon' : 'Nowy Rejon'}</h3>
                            <button onClick={() => setIsEditing(false)}><X size={18} /></button>
                        </div>
                        <div className={styles.modalBody}>
                            <div className={styles.fieldGroup}>
                                <label>Nazwa (np. Rejon 1 - Śródmieście)</label>
                                <input type="text" value={currentRejon.name || ''} onChange={e => setCurrentRejon({ ...currentRejon, name: e.target.value })} placeholder="Nazwa identyfikująca rejon" />
                            </div>

                            <div className={styles.fieldGroup}>
                                <label>Dzielnicowy (Stopień i Imię Nazwisko)</label>
                                <input type="text" value={currentRejon.officerName || ''} onChange={e => setCurrentRejon({ ...currentRejon, officerName: e.target.value })} placeholder="np. st. sierż. Adam Nowak" />
                            </div>

                            <div className={styles.grid2}>
                                <div className={styles.fieldGroup}>
                                    <label>Telefon służbowy</label>
                                    <input type="text" value={currentRejon.phone || ''} onChange={e => setCurrentRejon({ ...currentRejon, phone: e.target.value })} />
                                </div>
                                <div className={styles.fieldGroup}>
                                    <label>Email</label>
                                    <input type="email" value={currentRejon.email || ''} onChange={e => setCurrentRejon({ ...currentRejon, email: e.target.value })} />
                                </div>
                            </div>

                            <div className={styles.fieldGroup}>
                                <label>Lista ulic w tym rejonie</label>
                                <p className={styles.helpText}>Oddzielaj przecinkami lub enterem. Zapisuj na sztywno nazwy tak, by łatwo było je potem wyszukać.</p>
                                <textarea
                                    value={streetsInput}
                                    onChange={e => setStreetsInput(e.target.value)}
                                    rows={6}
                                    placeholder="Narutowicza, Lipowa, Zana, ..."
                                />
                            </div>
                        </div>
                        <div className={styles.modalFooter}>
                            <button className={styles.cancelBtn} onClick={() => setIsEditing(false)}>Anuluj</button>
                            <button className={styles.saveBtn} onClick={handleSaveRejon}><Save size={16} /> {currentRejon.id ? 'Zapisz Rejon' : 'Utwórz'}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
