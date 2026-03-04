'use client';

import React from 'react';
import styles from "../../page.module.css";
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { ShieldCheck, Tags, Target } from "lucide-react";
import TableOfContents from "@/components/TableOfContents";

// Funkcja zamieniająca `#tag` na klikalne pille, symulująca system wzajemnych powiązań.
const renderTextWithTags = (text: string) => {
    const parts = text.split(/(#[a-ząćęłńóśźżA-ZĄĆĘŁŃÓŚŹŻ0-9_]+)/g);
    return parts.map((part, i) => {
        if (part.startsWith('#')) {
            return (
                <span
                    key={i}
                    className="internal-hashtag"
                    onClick={() => {
                        // Tutaj można wywołać wbudowane wyszukanie w RAG lub Omnibox,
                        // My otwieramy po prostu symulowany alert
                        alert(`System tagów: Otwieram wyszukiwanie dla powiązanego hasła ${part} z bazy Grypsery/Druków.`);
                    }}
                >
                    {part}
                </span>
            );
        }
        return <span key={i}>{part}</span>;
    });
};

export default function KodeksKarnyPage() {
    return (
        <div className={styles.container}>
            <header className={`glass-header ${styles.header}`}>
                <div className={styles.brand}>
                    <Link href="/"><h1>ZDS Asystent</h1></Link>
                    <span className={styles.badge}>PRO</span>
                </div>
                <div className={styles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={styles.contentLayout}>
                <Sidebar styles={styles} currentPath="/kodeksy/kk" />

                <div style={{ display: 'flex', gap: '2rem', flex: 1, alignItems: 'flex-start', paddingRight: '1rem' }}>
                    <main className={styles.main} style={{ flex: 1 }}>
                        <div className={styles.pageHeader}>
                            <h2 style={{ fontSize: "2.2rem", marginBottom: "0.5rem", color: 'white' }}>Kodeks Karny (KK)</h2>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                background: 'rgba(16, 185, 129, 0.15)', color: '#10b981',
                                padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.85rem',
                                fontWeight: 600, border: '1px solid rgba(16,185,129,0.3)', marginTop: '0.5rem'
                            }}>
                                <ShieldCheck size={16} /> Aktualność Prawna: Stan na 3 marca 2026 r.
                            </div>
                        </div>

                        {/* WŁAŚCIWA TREŚĆ KODEKSU SYMULOWANA W HTML ŻEBY DZIAŁAŁ SCROLLSPY I TAGI */}
                        <div className="kodeks-content" style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                            <section>
                                <h2 id="dzial-i" style={{ color: '#38bdf8', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Dział I. Zasady odpowiedzialności karnej</h2>
                                <article style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                                    <h3 id="art-1" style={{ color: 'white' }}>Art. 1. [Odpowiedzialność karna]</h3>
                                    <div style={{ background: 'rgba(15,23,42,0.5)', padding: '1rem', borderRadius: '8px', lineHeight: '1.6', color: '#cbd5e1' }}>
                                        § 1. Odpowiedzialności karnej podlega ten tylko, kto popełnia czyn zabroniony pod groźbą kary przez ustawe obowiązującą w czasie jego popełnienia. <br /><br />
                                        § 2. Nie stanowi przestępstwa czyn zabroniony, którego społeczna szkodliwość jest znikoma. {renderTextWithTags("Zobacz też pouczenie o #szkodliwość_znikoma.")}
                                    </div>
                                </article>
                            </section>

                            <section>
                                <h2 id="dzial-xxi" style={{ color: '#38bdf8', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Dział XXI. Przestępstwa przeciwko bezpieczeństwu w komunikacji</h2>
                                <article style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                                    <h3 id="art-177" style={{ color: 'white' }}>Art. 177. [Wypadek drogowy]</h3>
                                    <div style={{ background: 'rgba(15,23,42,0.5)', padding: '1rem', borderRadius: '8px', lineHeight: '1.6', color: '#cbd5e1' }}>
                                        § 1. Kto, naruszając, chociażby nieumyślnie, zasady bezpieczeństwa w ruchu lądowym, wodnym lub powietrznym, powoduje nieumyślnie #wypadek, w którym inna osoba odniosła obrażenia ciała określone w art. 157 § 1, podlega karze pozbawienia wolności do lat 3. <br /><br />
                                        § 2. Jeżeli następstwem wypadku jest śmierć innej osoby albo ciężki uszczerbek na jej zdrowiu, sprawca podlega karze pozbawienia wolności od 6 miesięcy do lat 8.
                                    </div>
                                </article>

                                <article style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                                    <h3 id="art-178a" style={{ color: 'white' }}>Art. 178a. [Prowadzenie pojazdu w stanie nietrzeźwości]</h3>
                                    <div style={{ background: 'rgba(15,23,42,0.5)', padding: '1rem', borderRadius: '8px', lineHeight: '1.6', color: '#cbd5e1' }}>
                                        § 1. Kto, znajdując się w stanie nietrzeźwości lub pod wpływem środka odurzającego, prowadzi pojazd mechaniczny w ruchu lądowym, wodnym lub powietrznym, podlega grzywnie, karze ograniczenia wolności albo pozbawienia wolności do lat 2. <br />
                                        {renderTextWithTags("Sprawdź procedurę dla #nietrzeźwy oraz próg dla #wykroczenie.")}
                                    </div>
                                </article>
                            </section>

                            <section>
                                <h2 id="dzial-xxix" style={{ color: '#38bdf8', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>Dział XXIX. Przestępstwa przeciwko mieniu</h2>
                                <article style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                                    <h3 id="art-278" style={{ color: 'white' }}>Art. 278. [Kradzież]</h3>
                                    <div style={{ background: 'rgba(15,23,42,0.5)', padding: '1rem', borderRadius: '8px', lineHeight: '1.6', color: '#cbd5e1' }}>
                                        § 1. Kto zabiera w celu przywłaszczenia cudzą rzecz ruchomą, podlega karze pozbawienia wolności od 3 miesięcy do lat 5. <br /><br />
                                        § 3. W wypadku mniejszej wagi, sprawca podlega grzywnie, karze ograniczenia wolności albo pozbawienia wolności do roku. {renderTextWithTags("Uwaga: Nowy próg mienia od 2023 r to 800zł. Możesz to sprawdzić używając #kalkulator.")}
                                    </div>
                                </article>
                            </section>

                            {/* DUMMY SPACER TO ALLOW SCROLLING */}
                            <div style={{ height: '60vh' }}></div>
                        </div>
                    </main>

                    {/* DYNAMICZNY SPIS TREŚCI (SCROLLSPY) */}
                    <TableOfContents />
                </div>
            </div>
            <AIAssistant />

            {/* GLOBALNE STYLE DO KODEKSU WEWNĄTRZ HTML */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .internal-hashtag {
                    color: #ec4899;
                    background: rgba(236, 72, 153, 0.1);
                    padding: 0.15rem 0.4rem;
                    border-radius: 4px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .internal-hashtag:hover {
                    background: #ec4899;
                    color: white;
                }
            `}} />
        </div>
    );
}
