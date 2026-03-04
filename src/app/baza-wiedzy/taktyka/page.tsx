"use client";

import { useState } from "react";
import styles from "../../page.module.css";
import taktykaStyles from "./taktyka.module.css";
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { taktykaData } from "@/data/taktykaData";
import { BookOpen, ChevronRight, Gavel, ShieldAlert, Cpu, Users, FileText, Activity, Building, Flame } from "lucide-react";

export default function TaktykaPage() {
    const [activeModule, setActiveModule] = useState(taktykaData[0].id);

    const currentContent = taktykaData.find(m => m.id === activeModule);

    // Helper dla ikon oparty o ID modułu
    const getIcon = (id: string) => {
        switch (id) {
            case "modul-1": return <Activity size={18} />;
            case "modul-2": return <Gavel size={18} />;
            case "modul-3": return <ShieldAlert size={18} />;
            case "modul-4": return <Cpu size={18} />;
            case "modul-5": return <Users size={18} />;
            case "modul-6": return <Users size={18} />;
            case "modul-7": return <FileText size={18} />;
            case "modul-8": return <ShieldAlert size={18} />;
            case "modul-9": return <Cpu size={18} />;
            case "modul-10": return <FileText size={18} />;
            case "modul-11": return <Gavel size={18} />;
            case "modul-12": return <BookOpen size={18} />;
            case "modul-13": return <Building size={18} />;
            case "modul-14": return <Flame size={18} />;
            default: return <BookOpen size={18} />;
        }
    };

    return (
        <div className={styles.container}>
            <header className={`glass-header ${styles.header}`}>
                <div className={styles.brand}>
                    <Link href="/">
                        <h1>ZDS Asystent</h1>
                    </Link>
                    <span className={styles.badge}>PRO</span>
                </div>
                <div className={styles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={styles.contentLayout}>
                <Sidebar styles={styles} currentPath="/baza-wiedzy/taktyka" />

                <main className={styles.main}>
                    <div className={styles.pageHeader}>
                        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Encyklopedia Taktyki Śledczej</h2>
                        <p style={{ color: "var(--text-secondary)" }}>Wybierz moduł śledczy z menu poniżej, by zgłębić zawiłości procesowe dla ZDŚ.</p>
                    </div>

                    <div className={taktykaStyles.encyclopediaLayout}>
                        {/* Wewnętrzny Panel Nawigacji Modułów */}
                        <div className={taktykaStyles.moduleList}>
                            {taktykaData.map((modul) => (
                                <button
                                    key={modul.id}
                                    className={`${taktykaStyles.moduleBtn} ${activeModule === modul.id ? taktykaStyles.active : ''}`}
                                    onClick={() => setActiveModule(modul.id)}
                                >
                                    <div className={taktykaStyles.moduleIcon}>
                                        {getIcon(modul.id)}
                                    </div>
                                    <div className={taktykaStyles.moduleText}>
                                        <span className={taktykaStyles.moduleTitle}>{modul.title}</span>
                                        <span className={taktykaStyles.moduleDesc}>{modul.description}</span>
                                    </div>
                                    <ChevronRight size={16} className={taktykaStyles.chevron} />
                                </button>
                            ))}
                        </div>

                        {/* Renderowanie Treści */}
                        <div className={`glass-panel ${taktykaStyles.contentDisplay}`}>
                            {currentContent && (
                                <>
                                    <div className={taktykaStyles.contentHeader}>
                                        <h3>{currentContent.title}</h3>
                                        <p>{currentContent.description}</p>
                                    </div>
                                    <div
                                        className={taktykaStyles.htmlContent}
                                        dangerouslySetInnerHTML={{ __html: currentContent.content }}
                                    />
                                </>
                            )}
                        </div>
                    </div>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}
