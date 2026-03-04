'use client';

import React, { useState } from 'react';
import styles from './cyber.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { ArrowLeft, MonitorPlay, Terminal, ChevronRight, Lock, Eye, DownloadCloud, AlertTriangle } from "lucide-react";

const CYBER_TABS = [
    { id: 'telekomy', label: 'Dane od Telekomów', icon: <Phone size={18} /> },
    { id: 'socials', label: 'Meta, Google, TikTok', icon: <Globe size={18} /> },
    { id: 'dowody', label: 'Zabezpieczanie Sprzętu', icon: <Lock size={18} /> },
    { id: 'osint', label: 'Narzędzia OSINT', icon: <Eye size={18} /> },
];

// Re-import icons do uzycia lokalnie bez bledu lintera
import { Phone, Globe } from "lucide-react";

export default function CyberPage() {
    const [activeTab, setActiveTab] = useState('telekomy');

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
                <Sidebar styles={pageStyles} currentPath="/baza-wiedzy/cyber" />

                <main className={pageStyles.main}>
                    <div className={styles.goBack}>
                        <Link href="/" className={styles.backLink}>
                            <ArrowLeft size={16} /> Wróć do Dashboardu
                        </Link>
                    </div>

                    <section className={styles.cyberSection}>
                        <div className={styles.headerRow}>
                            <div>
                                <h2><MonitorPlay className={styles.iconPrimary} /> Cyberprzestępczość i OSINT</h2>
                                <p className={styles.subtitle}>
                                    Praktyczne poradniki zabezpieczania dowodów elektronicznych w dobie chmury oraz pisanie trafnych wniosków prokuratorskich do gigantów technologicznych.
                                </p>
                            </div>
                        </div>

                        <div className={styles.contentCard}>
                            <div className={styles.tabsMenu}>
                                {CYBER_TABS.map(tab => (
                                    <button
                                        key={tab.id}
                                        className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ''}`}
                                        onClick={() => setActiveTab(tab.id)}
                                    >
                                        {tab.icon} {tab.label}
                                    </button>
                                ))}
                            </div>

                            <div className={styles.tabContent}>
                                {activeTab === 'telekomy' && (
                                    <div className={styles.articleBody}>
                                        <div className={styles.articleHeader}>
                                            <Terminal className={styles.articleIcon} />
                                            <h3>Wnioski do Operatorów Telekomunikacyjnych w Polsce</h3>
                                        </div>
                                        <p>Zgodnie z art. 218 KPK oraz art 180c Prawa Telekomunikacyjnego, sądy i prokuratorzy na wniosek uprawnionych jednostek Policji mają prawo żądać wydania billingu, lokalizacji BTS i danych abonenta.</p>

                                        <div className={styles.alertWarning}>
                                            <AlertTriangle size={18} /> <span>Od momentu wejścia w życie przepisów Retencji Danych, historyczne dane bts i sms (nagłówki, nie treść!) są przechowywane <strong>przez 12 miesięcy</strong>. Po tym czasie (lub wcześniej w logach LTE) dane mogą bezpowrotnie przepaść. Działaj szybko.</span>
                                        </div>

                                        <h4>Jak poprawnie formułować Postanowienie Prokuratorskie?</h4>
                                        <ul className={styles.checkList}>
                                            <li><ChevronRight size={16} /> Żądaj formy elektronicznej w postaci ustandaryzowanych logów `.csv` lub arkuszy `.xlsx` ułatwiających późniejszą analizę w MS Excel. (Pocztą zajmie to tygodnie).</li>
                                            <li><ChevronRight size={16} /> Żądaj szczegółowych logów z wejść (logowań GPRS/LTE) oraz numerów IMEI dla konkretnego nr MSISDN.</li>
                                            <li><ChevronRight size={16} /> Zawsze dodawaj frazę "wraz z danymi abonenta według stanu na dzień zawarcia umowy oraz stan aktualny".</li>
                                        </ul>
                                    </div>
                                )}

                                {activeTab === 'socials' && (
                                    <div className={styles.articleBody}>
                                        <div className={styles.articleHeader}>
                                            <Globe className={styles.articleIcon} />
                                            <h3>Zwalnianie Danych od Big Tech (Meta, Google, ByteDance)</h3>
                                        </div>
                                        <p>Niezbędne przy oszustwach internetowych "na blika" czy stalking. Zagraniczne firmy egzekwują wnioski <strong>wyłącznie na podstawie LERT / portali śledczych (Law Enforcement Response Tools).</strong></p>

                                        <div className={styles.techCards}>
                                            <div className={styles.techCard}>
                                                <h5>Meta (Facebook / Instagram)</h5>
                                                <p>Należy wpisać pełny adres URL profilu lub tzw. Facebook ID / Instagram ID. Samo imię i nazwisko jest domyślnie odrzucane. Żądaj tzw. Basic Subscriber Info (BSI).</p>
                                                <a href="#" className={styles.techLink}>Portal facebook.com/records &rarr;</a>
                                            </div>
                                            <div className={styles.techCard}>
                                                <h5>Google</h5>
                                                <p>Udostępniają dane abonenta oraz (przydatne!) logowania IP przy założeniu konta oraz przy aktywacji usług. Obejmuje Gmail, YouTube. Wymagane LERS Portal z autoryzacji domenowej Policji.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'dowody' && (
                                    <div className={styles.articleBody}>
                                        <div className={styles.articleHeader}>
                                            <Lock className={styles.articleIcon} />
                                            <h3>Taktyka Zabezpieczania Elektronicznych Urządzeń i Chmur</h3>
                                        </div>
                                        <p>W dobie smartfonów, nośnik zawiera cały świat sprawcy. Błędne jego zabezpieczenie zniszczy dowody np. włączając blokadę iCloud czy zdalne czyszczenie Androida.</p>

                                        <div className={styles.steps}>
                                            <div className={styles.stepBox}>
                                                <div className={styles.stepNum}>1</div>
                                                <div className={styles.stepDetails}>
                                                    <h5>Przełącz w tryb Samolotowy NATYCHMIAST</h5>
                                                    <p>Zapobiegnie to zdalnemu czyszczeniu urządzenia (Find My iPhone / Google Find Device). Jeżeli ekran jest zablokowany kodem lub FaceID, staraj się przy policjantach na gorącym uczynku wymusić jego odblokowanie na ułamek sekundy by ściągnąć panel powiadomień w Androidzie czy iOS.</p>
                                                </div>
                                            </div>
                                            <div className={styles.stepBox}>
                                                <div className={styles.stepNum}>2</div>
                                                <div className={styles.stepDetails}>
                                                    <h5>Użyj Koperty Faradaya (Klatka Klatkująca)</h5>
                                                    <p>Pamiętaj, że nawet w trybie samolotowym telefon poszukuje połączenia 112 (Bluetooth/Airtag potrafi przez niego uciec z komendami). Włożenie do folii z izolacją radiową to warunek konieczny przed podróżą do LK KWP.</p>
                                                </div>
                                            </div>
                                            <div className={styles.stepBox}>
                                                <div className={styles.stepNum}>3</div>
                                                <div className={styles.stepDetails}>
                                                    <h5>Sprzęt odblokowany biometrycznie (Palec)</h5>
                                                    <p>Jako policjant możesz użyć przymusu fizycznego, by przyłożyć palec podejrzanego / zatrzymanego w celu rozblokowania dowodu (art. 74 § 2 KPK). W przypadku FaceID jest to trudniejsze ale proceduralnie dozwolone.</p>
                                                </div>
                                            </div>
                                            <div className={styles.stepBox}>
                                                <div className={styles.stepNum}>4</div>
                                                <div className={styles.stepDetails}>
                                                    <h5>Zabezpieczanie Portfeli Krypto</h5>
                                                    <p>Szukaj zawsze papierowych kartek (np. w szafkach, z tyłu obrazu, miedzy książkami) zapisywanych rzędami przypadkowych po ang. słów (zazwyczaj 12 lub 24 słowa to tzw. Mnemonic Seed Phrase / BIP39). One są cenniejsze niż sam portfel sprzętowy typu Ledger.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'osint' && (
                                    <div className={styles.articleBody}>
                                        <div className={styles.articleHeader}>
                                            <Eye className={styles.articleIcon} />
                                            <h3 style={{ color: '#d84315' }}>Biały Wywiad (OSINT) w działaniach operacyjnych</h3>
                                        </div>
                                        <p>Zanim poprosisz operatora o adres, spisz jego dane na białym Internecie.</p>

                                        <div className={styles.osintTool}>
                                            <div className={styles.osintTitle}><DownloadCloud size={16} /> Szybkie szukanie z numeru telefonu / e-maila</div>
                                            <p>Wpisz nr typera w BLIK / Przelew na Telefon na aplikacji bankowości - często bank zwróci pełne imię lub skrócone dane "J*** K*******". Spróbuj funkcji odzyskiwania hasła wpisując tylko telefon na Facebooku lub Gmailu - systemy podpowiedzą początek maila np. j****@gmail.com.</p>
                                        </div>
                                        <div className={styles.osintTool}>
                                            <div className={styles.osintTitle}><DownloadCloud size={16} /> Wyszukiwanie Obrazem (Google Lens / Pimeyes / Yandex)</div>
                                            <p>Zdjęcia podejrzanych wrzucaj w przeglądarkę Yandex lub Pimeyes. (Działają znacznie lepiej jako inwazyjne roboty indeksacyjne rosyjskie w sprawdzaniu starych forów w porównaniu do ugrzecznionego w US and EU "Google Images").</p>
                                        </div>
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

