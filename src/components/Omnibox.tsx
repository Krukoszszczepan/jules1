'use client';

import { useState, useEffect, useRef } from "react";
import { Search, ChevronRight, FileText, Scale, Tag, X, Activity, Phone, MapPin, Calculator, User } from "lucide-react";
import styles from "./Omnibox.module.css";
import { useRouter } from "next/navigation";

// Symulacja dużej bazy danych indeksowanych wyników (Kodeksy, algorytmy, kalkulatory)
const MOCK_DB = [
    { id: '1', title: "Art. 119 Kodeksu Wykroczeń (Kradzież)", route: "/kodeksy/kw", type: "kodeks", icon: <Scale size={16} />, keywords: ["kradzież", "119", "sklep", "złodziej"] },
    { id: '2', title: "Art. 178a § 1 Kodeksu Karnego (Nietrzeźwy)", route: "/kodeksy/kk", type: "kodeks", icon: <Scale size={16} />, keywords: ["nietrzeźwy", "178", "alkohol", "promile"] },
    { id: '3', title: "Algorytm: Wypadek Drogowy ze Skutkiem", route: "/algorytmy/wypadek", type: "algorytm", icon: <Activity size={16} />, keywords: ["wypadek", "śmiertelny", "trup", "kolizja"] },
    { id: '4', title: "Książka Telefoniczna Dyżurna", route: "/kontakt/ksiazka", type: "kontakt", icon: <Phone size={16} />, keywords: ["telefon", "dyżurny", "kontakt", "sąd", "prokurator"] },
    { id: '5', title: "Rejony Dzielnicowych (Wyszukiwarka)", route: "/kontakt/rejony", type: "kontakt", icon: <MapPin size={16} />, keywords: ["dzielnicowy", "rejon", "ulica", "kto to"] },
    { id: '6', title: "Kalkulator 48h / Zatrzymanie", route: "/kalkulator", type: "narzedzie", icon: <Calculator size={16} />, keywords: ["48h", "zatrzymanie", "dołek", "kalkulator"] },
    { id: '7', title: "Kalkulator Terminów Procesowych", route: "/kalkulator/terminy", type: "narzedzie", icon: <Calculator size={16} />, keywords: ["7 dni", "zażalenie", "termin", "kpk", "święta"] },
    { id: '8', title: "Baza Druków i Wzorów Procesowych", route: "/druki", type: "druk", icon: <FileText size={16} />, keywords: ["pzo", "zatrzymanie", "druk", "protokół", "prawa", "wzór"] },
    { id: '9', title: "Dyżury Medyczne Szpitalne (Toksykologia / Chirurgia)", route: "/kontakt/dyzury", type: "kontakt", icon: <Activity size={16} />, keywords: ["krew", "szpital", "dyżur", "toksykologia", "chirurg", "sor"] },
    { id: '10', title: "Telefony Zaufania i Wsparcia Specjalnego", route: "/kontakt/telefony-zaufania", type: "kontakt", icon: <Phone size={16} />, keywords: ["antyterroryści", "negocjator", "pogotowie", "energetyczne", "spkp", "toz"] },
    { id: '11', title: "Cyberprzestępczość i OSINT", route: "/baza-wiedzy/cyber", type: "wiedza", icon: <Tag size={16} />, keywords: ["cyber", "facebook", "meta", "osint", "bts", "ip", "telefon", "kryminalny"] },
    { id: '12', title: "Cudzoziemcy, Dokumenty i Tłumacze", route: "/baza-wiedzy/cudzoziemcy", type: "wiedza", icon: <Tag size={16} />, keywords: ["paszport", "ukraina", "obywatel", "konsulat", "tłumacz", "fałszerstwo", "dowód"] },
    { id: '13', title: "Kalkulator Znacznej Ilości Narkotyków (Orzecznictwo)", route: "/kalkulator/narkotyki", type: "narzedzie", icon: <Calculator size={16} />, keywords: ["narkotyki", "znaczna", "ilość", "marihuana", "amfetamina", "porcja"] },
    { id: '14', title: "Kalkulator Wydalania Alkoholu (Widmark)", route: "/kalkulator/alkohol", type: "narzedzie", icon: <Calculator size={16} />, keywords: ["alkohol", "widmark", "spadek", "faza", "promile"] },
    { id: '15', title: "Kalkulator Wieku (Lata, Miesiące, Dni)", route: "/kalkulator/wiek", type: "narzedzie", icon: <User size={16} />, keywords: ["wiek", "rocznik", "ile lat", "urodziny", "kalkulator"] },
];

export default function Omnibox() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setIsOpen(prev => !prev);
            }
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        } else {
            setQuery(""); // Reset po zamknięciu
        }
    }, [isOpen]);

    // Algorytm przeszukiwania
    const searchResults = query.trim().length > 0 ? MOCK_DB.filter(item => {
        const lowerQ = query.toLowerCase();
        return item.title.toLowerCase().includes(lowerQ) || item.keywords.some(k => k.toLowerCase().includes(lowerQ));
    }) : [];

    const handleSelect = (route: string) => {
        setIsOpen(false);
        router.push(route);
    };

    return (
        <>
            {/* OMNIBOX TRIGGER BUTTON (To co widać normalnie w pasku) */}
            <div className={styles.triggerContainer} onClick={() => setIsOpen(true)}>
                <Search className={styles.icon} size={18} />
                <span className={styles.placeholder}>Wyszukaj wszędzie...</span>
                <span className={styles.shortcut}>Ctrl K</span>
            </div>

            {/* OMNIBOX MODAL (Command Palette) */}
            {isOpen && (
                <div className={styles.overlay} onClick={() => setIsOpen(false)}>
                    <div className={styles.modal} onClick={e => e.stopPropagation()}>
                        <div className={styles.searchHeader}>
                            <Search className={styles.headerIcon} size={20} />
                            <input
                                ref={inputRef}
                                type="text"
                                className={styles.modalInput}
                                placeholder="Wpisz np. '48h', '119 kw', 'wypadek'..."
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                            />
                            <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <div className={styles.resultsBody}>
                            {query.length === 0 ? (
                                <div className={styles.emptyState}>
                                    Rozpocznij wpisywanie, by przeszukać kody, algorytmy i narzędzia...
                                </div>
                            ) : searchResults.length > 0 ? (
                                <ul className={styles.resultsList}>
                                    <div className={styles.groupLabel}>Wyniki dla "{query}"</div>
                                    {searchResults.map(res => (
                                        <li key={res.id} className={styles.resultItem} onClick={() => handleSelect(res.route)}>
                                            <div className={`${styles.typeBadge} ${styles[res.type]}`}>
                                                {res.icon}
                                            </div>
                                            <span className={styles.resultTitle}>{res.title}</span>
                                            <span className={styles.tagsContainer}>
                                                {res.keywords.slice(0, 2).map(k => <span key={k} className={styles.tinyTag}>#{k}</span>)}
                                            </span>
                                            <ChevronRight size={16} className={styles.resultArrow} />
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className={styles.emptyState}>
                                    Brak trafień dla "{query}". Spróbuj innych słów kluczowych.
                                </div>
                            )}
                        </div>
                        <div className={styles.modalFooter}>
                            <span>Użyj <strong>Escape</strong> by zamknąć</span>
                            <span><strong>Enter</strong> po wyborze (wkrótce strzałki)</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
