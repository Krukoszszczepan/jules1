'use client';

import React, { useState, useEffect } from 'react';
import styles from './Ksiazka.module.css';
import pageStyles from '../../page.module.css';
import Sidebar from '@/components/Sidebar';
import { Phone, Search, Plus, Trash2, Edit2, Save, X, Tag } from 'lucide-react';
import Omnibox from '@/components/Omnibox';

interface Contact {
    id: string;
    name: string;
    number: string;
    category: string;
    description: string;
    color: string;
}

const DEFAULT_CATEGORIES = ["Komenda", "Sądy", "Prokuratura", "Pogotowie", "Biegli", "Inne"];
const DEFAULT_COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#64748b"];

export default function KsiazkaPage() {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const [isEditing, setIsEditing] = useState(false);
    const [currentContact, setCurrentContact] = useState<Partial<Contact>>({});
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('zds_ksiazka');

        const defaultContacts = [
            { id: '1', name: 'Sztab Policji (Dyżurny)', number: '47 811 41 49', category: 'Komenda', description: 'Główny dyżurny KMP', color: '#3b82f6' },
            { id: '2', name: 'Sąd Rejonowy (Dyżurny)', number: '81 404 00 00', category: 'Sądy', description: 'Wydział Karny', color: '#ef4444' },
            { id: '3', name: 'Sekretariat KMP', number: '47 811 43 05', category: 'Komenda', description: 'fax 811-57-53', color: '#3b82f6' },
            { id: '4', name: 'Wydział Kryminalny', number: '47 811 57 27', category: 'Komenda', description: 'fax 811-51-11', color: '#3b82f6' },
            { id: '5', name: 'Wydział dw. z Przestęp. Przeciwko Mieniu (WM)', number: '47 811 44 07', category: 'Komenda', description: 'fax 811-51-79', color: '#3b82f6' },
            { id: '6', name: 'Wydział Techniki Kryminalistycznej (WTK)', number: '47 811 46 49', category: 'Komenda', description: 'fax 811-46-43', color: '#3b82f6' },
            { id: '7', name: 'Wydział dw. z Przestęp. Narkotykową', number: '47 811 54 77', category: 'Komenda', description: 'fax 811-50-29', color: '#3b82f6' },
            { id: '8', name: 'Wydział dw. z Przestęp. Gospodarczą (PG)', number: '47 811 53 14', category: 'Komenda', description: 'fax 811-45-87', color: '#3b82f6' },
            { id: '9', name: 'Wydział Prewencji', number: '47 811 50 42', category: 'Komenda', description: 'fax 811-50-44', color: '#3b82f6' },
            { id: '10', name: 'Wydział Ruchu Drogowego (WRD)', number: '47 811 48 50', category: 'Komenda', description: 'fax 811-48-69', color: '#3b82f6' },
            { id: '11', name: 'Wydział ds. Wykroczeń i Przestępstw w RD', number: '47 811 57 59', category: 'Komenda', description: 'fax 811-53-49', color: '#3b82f6' },
            { id: '12', name: 'Wydział Wywiadowczy ("Tajemni")', number: '47 811 58 60', category: 'Komenda', description: 'fax 811-51-06', color: '#3b82f6' },
            { id: '13', name: 'Wydział Kadr i Szkolenia', number: '47 811 43 23', category: 'Komenda', description: 'fax 811-52-35', color: '#3b82f6' },
            { id: '14', name: 'Wydział Wspomagający', number: '47 811 53 13', category: 'Komenda', description: 'fax 811-41-51', color: '#3b82f6' },
            { id: '15', name: 'Zespół Kontroli ("Wewnętrzny")', number: '47 811 46 47', category: 'Komenda', description: 'fax 811-58-79', color: '#3b82f6' },
            { id: '16', name: 'Zespół ds. Ochrony Info. Niejawnych', number: '47 811 58 81', category: 'Komenda', description: 'fax 811-46-60', color: '#3b82f6' },
            { id: '17', name: 'Jednoosobowe Stan. ds. Prasowo-Info.', number: '47 811 56 58', category: 'Komenda', description: 'Rzecznik', color: '#3b82f6' },
            { id: '18', name: 'Stanowisko Samodzielne - Radca Prawny', number: '47 811 50 43', category: 'Komenda', description: 'Radca Prawny KMP', color: '#3b82f6' },
            { id: '19', name: 'Komisariat I Policji (Centrum/Stare Miasto)', number: '47 811 24 00', category: 'Inne', description: 'al. Unii Lubelskiej 23', color: '#64748b' },
            { id: '20', name: 'Komisariat II Policji (Kalinowszczyzna)', number: '47 811 45 72', category: 'Inne', description: 'ul. Walecznych 1', color: '#64748b' },
            { id: '21', name: 'Komisariat III Policji (Dziesiąta)', number: '47 811 58 00', category: 'Inne', description: 'ul. Władysława Kunickiego 42', color: '#64748b' },
            { id: '22', name: 'Komisariat IV Policji (LSM/Czuby)', number: '47 811 48 00', category: 'Inne', description: 'ul. Tomasza Zana 45', color: '#64748b' },
            { id: '23', name: 'Komisariat V Policji (Czechów/Sławin)', number: '47 811 47 00', category: 'Inne', description: 'ul. Koncertowa 4A', color: '#64748b' },
            { id: '24', name: 'Komisariat VI Policji (Bronowice/Tatary)', number: '47 811 47 80', category: 'Inne', description: 'ul. Gospodarcza 1B', color: '#64748b' },
            { id: '25', name: 'Komisariat VII Policji (Czuby/Węglin)', number: '47 811 49 20', category: 'Inne', description: 'ul. Wyżynna 18', color: '#64748b' },
            { id: '26', name: 'Komisariat Policji w Bełżycach', number: '47 812 63 10', category: 'Inne', description: 'ul. Lubelska 82, Bełżyce', color: '#64748b' },
            { id: '27', name: 'Komisariat Policji w Bychawie', number: '47 812 92 10', category: 'Inne', description: 'ul. Piłsudskiego 44, Bychawa', color: '#64748b' },
            { id: '28', name: 'Komisariat Policji w Niemcach', number: '47 812 64 10', category: 'Inne', description: 'ul. Różana 18, Niemce', color: '#64748b' },
            { id: '29', name: 'PR Lublin-Południe (Centrala)', number: '81 528 80 86', category: 'Prokuratura', description: 'ul. Chmielna 10, fax 528 80 99', color: '#10b981' },
            { id: '30', name: 'PR Lublin-Południe (Kierownik Sekr.)', number: '81 528 80 90', category: 'Prokuratura', description: 'ul. Chmielna 10', color: '#10b981' },
            { id: '31', name: 'PR Lublin-Południe (1 Ds. Śledczy)', number: '81 528 80 82', category: 'Prokuratura', description: 'Sekr. 1 Działu Śledczego, fax: 80', color: '#10b981' },
            { id: '32', name: 'PR Lublin-Południe (4 Ds. Dochodz.)', number: '81 528 80 74', category: 'Prokuratura', description: 'Obejmuje tel. 74, 75, 77. fax: 17', color: '#10b981' },
            { id: '33', name: 'PR Lublin-Południe (5 Ds. Dochodz.)', number: '81 528 80 65', category: 'Prokuratura', description: 'Obejmuje tel. 65, 67, 69. fax: 18', color: '#10b981' },
            { id: '34', name: 'PR Lublin-Południe (Sekr. Sądowy)', number: '81 528 80 64', category: 'Prokuratura', description: 'Obejmuje tel. 64, 66', color: '#10b981' },
            { id: '35', name: 'PR Lublin-Południe (Zawieszone)', number: '81 528 80 85', category: 'Prokuratura', description: 'Zawieszone i archiwum', color: '#10b981' },
            { id: '36', name: 'PR Lublin-Południe (Kancelaria)', number: '81 528 80 11', category: 'Prokuratura', description: 'Biuro podawcze', color: '#10b981' },
            { id: '37', name: 'PR Lublin-Północ (Sekr. Prokuratora)', number: '81 528 28 00', category: 'Prokuratura', description: 'ul. Narutowicza 32, fax 04', color: '#10b981' },
            { id: '38', name: 'PR Lublin-Północ (1 Ds. Śledczy)', number: '81 528 28 60', category: 'Prokuratura', description: 'Dział Śledczy', color: '#10b981' },
            { id: '39', name: 'PR Lublin-Północ (4 Ds. Dochodz.)', number: '81 528 28 33', category: 'Prokuratura', description: 'tel. 33, 34, 35', color: '#10b981' },
            { id: '40', name: 'PR Lublin-Północ (5 Ds. Dochodz.)', number: '81 528 28 49', category: 'Prokuratura', description: 'tel. 49, 50', color: '#10b981' },
            { id: '41', name: 'PR Lublin-Północ (6 Ds. Dochodz.)', number: '81 528 28 24', category: 'Prokuratura', description: 'tel. 24, fax 25', color: '#10b981' },
            { id: '42', name: 'PR Lublin-Północ (Sprawy zawieszone)', number: '81 528 28 11', category: 'Prokuratura', description: 'tel. 11, fax 69', color: '#10b981' },
            { id: '43', name: 'PR Lublin-Północ (Sekr. sądowy)', number: '81 528 28 08', category: 'Prokuratura', description: 'tel. 08, fax 68', color: '#10b981' },
            { id: '44', name: 'PR Lublin-Północ (Kancelaria)', number: '81 528 28 05', category: 'Prokuratura', description: 'Biuro podawcze', color: '#10b981' },
            { id: '45', name: 'PR w Lublinie (1 Ds.)', number: '81 528 80 28', category: 'Prokuratura', description: 'ul. Chmielna 10 (Dawna miejska/powiatowa)', color: '#10b981' },
            { id: '46', name: 'PR w Lublinie (4 Ds.)', number: '81 528 80 42', category: 'Prokuratura', description: 'Sekretariat 4 Ds.', color: '#10b981' },
            { id: '47', name: 'PR w Lublinie (5 Ds.)', number: '81 528 80 02', category: 'Prokuratura', description: 'Sekretariat 5 Ds. (tel. 02, 03, 04)', color: '#10b981' },
            { id: '48', name: 'PR w Lublinie (Zawieszone)', number: '81 528 80 59', category: 'Prokuratura', description: 'Sekr. spraw zawieszonych', color: '#10b981' },
            { id: '49', name: 'PR w Lublinie (Sekr. Sądowy)', number: '81 528 80 05', category: 'Prokuratura', description: 'Sekr. sądowy', color: '#10b981' },
            { id: '50', name: 'PR w Lublinie (Biuro podawcze)', number: '81 528 80 12', category: 'Prokuratura', description: 'Biuro podawcze / Kancelaria', color: '#10b981' },
            { id: '51', name: 'PR w Lublinie (Sprawy Wojskowe)', number: '81 441 89 18', category: 'Prokuratura', description: 'Z-ca Kier. Sekr. ul. Żwirki i Wigury 6', color: '#10b981' },
            { id: '52', name: 'PR w Lublinie (Wojskowe 6 Ds.)', number: '81 441 89 14', category: 'Prokuratura', description: 'Sekretariat 6 Ds.', color: '#10b981' },
            { id: '53', name: 'PR w Lublinie (Wojskowe 13 Ds.)', number: '81 441 89 16', category: 'Prokuratura', description: 'Sekretariat 13 Ds.', color: '#10b981' }
        ];

        let loaded = false;
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Wymuszene nadpisania dla użytkowników z ilością <= 28 wpisów z poprzedniej kompilacji
                if (parsed.length <= 28) {
                    setContacts(defaultContacts);
                    localStorage.setItem('zds_ksiazka', JSON.stringify(defaultContacts));
                } else {
                    // W ten sposób użytkownik zobaczy to co wpisał sam.
                    // Jeżeli chce podmienić na wbudowane, musi kliknąć "Wyczyść" w DevTools (LocalStorage).
                    setContacts(parsed);
                }
                loaded = true;
            } catch (e) {
                console.error("Error loading contacts", e);
            }
        }

        if (!loaded) {
            setContacts(defaultContacts);
            localStorage.setItem('zds_ksiazka', JSON.stringify(defaultContacts));
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('zds_ksiazka', JSON.stringify(contacts));
        }
    }, [contacts, isLoaded]);

    const handleSaveContact = () => {
        if (!currentContact.name || !currentContact.number) return;

        const category = currentContact.category || 'Inne';
        const color = currentContact.color || DEFAULT_COLORS[DEFAULT_CATEGORIES.indexOf(category)] || DEFAULT_COLORS[5];

        if (currentContact.id) {
            setContacts(contacts.map(c => c.id === currentContact.id ? currentContact as Contact : c));
        } else {
            setContacts([...contacts, { ...currentContact, id: Date.now().toString(), category, color } as Contact]);
        }
        setIsEditing(false);
        setCurrentContact({});
    };

    const handleDelete = (id: string) => {
        if (confirm('Na pewno usunąć ten kontakt?')) {
            setContacts(contacts.filter(c => c.id !== id));
        }
    };

    const filteredContacts = contacts.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.number.includes(search) || c.description.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory ? c.category === selectedCategory : true;
        return matchesSearch && matchesCategory;
    });

    const categories = Array.from(new Set(contacts.map(c => c.category)));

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
                <Sidebar styles={pageStyles} currentPath="/kontakt/ksiazka" />

                <main className={pageStyles.main}>
                    <section className={styles.ksiazkaSection}>
                        <div className={styles.headerRow}>
                            <h2><Phone className={styles.icon} /> Książka Telefoniczna</h2>
                            <button className={styles.addButton} onClick={() => { setCurrentContact({}); setIsEditing(true); }}>
                                <Plus size={16} /> Dodaj kontakt
                            </button>
                        </div>

                        <div className={styles.filters}>
                            <div className={styles.searchBox}>
                                <Search size={18} className={styles.searchIcon} />
                                <input
                                    type="text"
                                    placeholder="Szukaj nazwy, numeru lub opisu..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className={styles.searchInput}
                                />
                            </div>
                            <div className={styles.categoryTags}>
                                <button
                                    className={`${styles.catTag} ${!selectedCategory ? styles.activeCat : ''}`}
                                    onClick={() => setSelectedCategory(null)}
                                >
                                    Wszystkie
                                </button>
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        className={`${styles.catTag} ${selectedCategory === cat ? styles.activeCat : ''}`}
                                        onClick={() => setSelectedCategory(cat)}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.contactsGrid}>
                            {filteredContacts.map(contact => (
                                <div key={contact.id} className={`glass-panel ${styles.contactCard}`} style={{ borderLeft: `4px solid ${contact.color}` }}>
                                    <div className={styles.cardHeader}>
                                        <h3>{contact.name}</h3>
                                        <div className={styles.actions}>
                                            <button onClick={() => { setCurrentContact(contact); setIsEditing(true); }}><Edit2 size={14} /></button>
                                            <button onClick={() => handleDelete(contact.id)}><Trash2 size={14} className={styles.danger} /></button>
                                        </div>
                                    </div>
                                    <div className={styles.numberRow}>
                                        <p className={styles.number}>{contact.number}</p>
                                    </div>
                                    <p className={styles.description}>{contact.description}</p>
                                    <span className={styles.categoryBadge} style={{ backgroundColor: `${contact.color}20`, color: contact.color }}>
                                        <Tag size={12} /> {contact.category}
                                    </span>
                                </div>
                            ))}
                            {filteredContacts.length === 0 && (
                                <div className={styles.emptyState}>Brak wyników wyszukiwania.</div>
                            )}
                        </div>
                    </section>
                </main>
            </div>

            {isEditing && (
                <div className={styles.modalOverlay}>
                    <div className={`glass-panel ${styles.modal}`}>
                        <div className={styles.modalHeader}>
                            <h3>{currentContact.id ? 'Edytuj kontakt' : 'Nowy kontakt'}</h3>
                            <button onClick={() => setIsEditing(false)}><X size={18} /></button>
                        </div>
                        <div className={styles.modalBody}>
                            <label>Nazwa (np. Dyżurny KMP)</label>
                            <input type="text" value={currentContact.name || ''} onChange={e => setCurrentContact({ ...currentContact, name: e.target.value })} />

                            <label>Numer telefonu</label>
                            <input type="text" value={currentContact.number || ''} onChange={e => setCurrentContact({ ...currentContact, number: e.target.value })} />

                            <label>Kategoria</label>
                            <input type="text" list="categories" value={currentContact.category || ''} onChange={e => setCurrentContact({ ...currentContact, category: e.target.value })} />
                            <datalist id="categories">
                                {DEFAULT_CATEGORIES.map(c => <option key={c} value={c} />)}
                            </datalist>

                            <label>Krótki opis</label>
                            <textarea value={currentContact.description || ''} onChange={e => setCurrentContact({ ...currentContact, description: e.target.value })} rows={2} />

                            <label>Kolor tagu</label>
                            <div className={styles.colorPickerList}>
                                {DEFAULT_COLORS.map(color => (
                                    <div
                                        key={color}
                                        className={`${styles.colorTick} ${currentContact.color === color ? styles.selectedColor : ''}`}
                                        style={{ backgroundColor: color }}
                                        onClick={() => setCurrentContact({ ...currentContact, color })}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className={styles.modalFooter}>
                            <button className={styles.cancelBtn} onClick={() => setIsEditing(false)}>Anuluj</button>
                            <button className={styles.saveBtn} onClick={handleSaveContact}><Save size={16} /> {currentContact.id ? 'Zapisz zmiany' : 'Dodaj'}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
