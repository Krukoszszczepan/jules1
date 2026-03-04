'use client';

import React, { useState } from 'react';
import styles from './druki.module.css';
import pageStyles from '../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { FileText, Folder, FileSignature, Search, Download, Eye, ChevronRight, Home } from "lucide-react";

// Przykładowa struktura folderowa
const DIRECTORIES = {
    'root': [
        { id: '1', type: 'folder', name: 'Zatwierdzenia i Decyzje', target: 'decyzje', icon: <Folder className={styles.folderIcon} fill="#ffca28" stroke="#f57f17" /> },
        { id: '2', type: 'folder', name: 'Protokoły', target: 'protokoly', icon: <Folder className={styles.folderIcon} fill="#26a69a" stroke="#00695c" /> },
        { id: '3', type: 'folder', name: 'Pouczenia i Prawa', target: 'prawa', icon: <Folder className={styles.folderIcon} fill="#42a5f5" stroke="#1565c0" /> },
        { id: '4', type: 'folder', name: 'Ruch Drogowy (Wypadki)', target: 'rd', icon: <Folder className={styles.folderIcon} fill="#ef5350" stroke="#c62828" /> },
    ],
    'decyzje': [
        { id: '10', type: 'file', name: 'Postanowienie o powołaniu biegłego z zakr. medycyny.docx', size: '24 KB', fileType: 'docx' },
        { id: '11', type: 'file', name: 'Zatwierdzenie Przeszukania KM Policji.docx', size: '31 KB', fileType: 'docx' },
        { id: '12', type: 'file', name: 'Postanowienie o umorzeniu dochodzenia in rem.docx', size: '18 KB', fileType: 'docx' },
    ],
    'protokoly': [
        { id: '20', type: 'file', name: 'Protokół Badań Alkometrem A-W.pdf', size: '1.2 MB', fileType: 'pdf' },
        { id: '21', type: 'file', name: 'Protokół Zatrzymania Rzeczy (Dz.U.Wzór).pdf', size: '890 KB', fileType: 'pdf' },
        { id: '22', type: 'file', name: 'Protokół Przesłuchania Świadka.docx', size: '44 KB', fileType: 'docx' },
        { id: '23', type: 'file', name: 'Protokół Przesłuchania Podejrzanego.docx', size: '48 KB', fileType: 'docx' },
    ],
    'prawa': [
        { id: '30', type: 'file', name: 'Pouczenie o prawach i obowiazkach podejrzanego na podst. KPK.pdf', size: '1.5 MB', fileType: 'pdf' },
        { id: '31', type: 'file', name: 'Prawa pokrzywdzonego w postępowaniu karnym (Wzór MS).pdf', size: '2.1 MB', fileType: 'pdf' },
    ],
    'rd': [
        { id: '40', type: 'file', name: 'Pokwitowanie zatrzymania prawa jazdy za wydzielanie.docx', size: '14 KB', fileType: 'docx' },
        { id: '41', type: 'file', name: 'Oświadczenie o kolizji (wersja PL-UKR).pdf', size: '110 KB', fileType: 'pdf' },
    ]
};

const BREADCRUMB_MAP: Record<string, string> = {
    'root': 'Baza Druków',
    'decyzje': 'Zatwierdzenia i Decyzje',
    'protokoly': 'Protokoły',
    'prawa': 'Pouczenia i Prawa',
    'rd': 'Ruch Drogowy (Wypadki)',
};

export default function DrukiPage() {
    const [currentPath, setCurrentPath] = useState<string>('root');
    const [searchQuery, setSearchQuery] = useState('');

    const navigateTo = (targetId: string) => {
        setCurrentPath(targetId);
        setSearchQuery('');
    };

    const getFileIcon = (type: string) => {
        switch (type) {
            case 'pdf': return <FileText className={styles.fileIconPdf} size={28} />;
            case 'docx': return <FileSignature className={styles.fileIconWord} size={28} />;
            default: return <FileText className={styles.fileIconGen} size={28} />;
        }
    };

    const itemsToShow = React.useMemo(() => {
        if (!searchQuery) {
            return DIRECTORIES[currentPath as keyof typeof DIRECTORIES] || [];
        }

        const query = searchQuery.toLowerCase();
        let allItems: any[] = [];
        Object.keys(DIRECTORIES).forEach(key => {
            if (key !== 'root') {
                allItems = [...allItems, ...DIRECTORIES[key as keyof typeof DIRECTORIES]];
            }
        });

        return allItems.filter(item => item.name.toLowerCase().includes(query));
    }, [currentPath, searchQuery]);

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
                <Sidebar styles={pageStyles} currentPath="/druki" />

                <main className={pageStyles.main}>
                    <section className={styles.drukiSection}>
                        <div className={styles.headerRow}>
                            <div>
                                <h2><FileText className={styles.iconPrimary} /> Baza Druków i Wzorów Procesowych</h2>
                                <p className={styles.subtitle}>
                                    Repozytorium czystych formularzy gotowych do druku bądź edytowalnych wzorów orzeczeń w formatach MS Word i PDF.
                                </p>
                            </div>
                        </div>

                        <div className={styles.driveContainer}>

                            <div className={styles.driveTopBar}>
                                <div className={styles.breadcrumbs}>
                                    <button onClick={() => navigateTo('root')} className={styles.breadBtn}>
                                        <Home size={16} /> Mój Dysk
                                    </button>
                                    {(currentPath !== 'root' || searchQuery) && (
                                        <>
                                            <ChevronRight size={16} className={styles.breadSep} color="#90a4ae" />
                                            <span className={styles.breadCurrent}>
                                                {searchQuery ? 'Wyniki Wyszukiwania' : BREADCRUMB_MAP[currentPath]}
                                            </span>
                                        </>
                                    )}
                                </div>
                                <div className={styles.searchBox}>
                                    <Search size={18} className={styles.searchIcon} />
                                    <input
                                        type="text"
                                        placeholder="Szukaj w plikach..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className={styles.searchInput}
                                    />
                                </div>
                            </div>

                            <div className={styles.filesGrid}>
                                {itemsToShow.map(item => {
                                    if (item.type === 'folder') {
                                        return (
                                            <div
                                                key={item.id}
                                                className={styles.folderCard}
                                                onClick={() => navigateTo(item.target)}
                                            >
                                                <div className={styles.folderIconBox}>{item.icon}</div>
                                                <span className={styles.folderName}>{item.name}</span>
                                            </div>
                                        );
                                    }

                                    return (
                                        <div key={item.id} className={styles.fileItemRow}>
                                            <div className={styles.fileMain}>
                                                {getFileIcon(item.fileType)}
                                                <div className={styles.fileDetails}>
                                                    <span className={styles.fileName}>{item.name}</span>
                                                    <span className={styles.fileSize}>{item.size} • Dokument {item.fileType?.toUpperCase()}</span>
                                                </div>
                                            </div>
                                            <div className={styles.fileActions}>
                                                <button className={styles.actionBtnIcon} title="Podgląd">
                                                    <Eye size={18} />
                                                </button>
                                                <button className={styles.actionBtnMain} title="Pobierz">
                                                    <Download size={16} /> Pobierz
                                                </button>
                                            </div>
                                        </div>
                                    )
                                })}

                                {itemsToShow.length === 0 && (
                                    <div className={styles.emptyDir}>
                                        <Folder size={48} strokeWidth={1} color="#cfd8dc" />
                                        <p>Ten folder jest pusty lub brak wyników wyszukiwania.</p>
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

