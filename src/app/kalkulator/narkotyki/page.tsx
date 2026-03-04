'use client';

import React, { useState, useMemo } from 'react';
import styles from './narkotyki.module.css';
import pageStyles from '../../page.module.css';
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { ArrowLeft, Scale, AlertTriangle, Info, Gavel, FileText } from "lucide-react";

// Tabela orientacyjnych ilości "porcji" rynkowych
// wg. najczęstszego orzecznictwa (np. SN, wyroki SA).
const DRUGS_DB = [
    { id: 'marihuana', name: 'Marihuana (Ziele Konopi)', typowaPorcja: 0.5, znacznaOdPorcji: 100, info: 'Dawka odurzająca (porcja handlowa) dla jednej osoby to zazwyczaj od 0.5 do 1.0 grama.' },
    { id: 'amfetamina', name: 'Amfetamina', typowaPorcja: 0.1, znacznaOdPorcji: 100, info: 'Pojedyncza dawka bywa przyjmowana jako waga od 0.1 g do 0.2 g w zależności od biegłego (tzw. "kreska").' },
    { id: 'metamfetamina', name: 'Metamfetamina', typowaPorcja: 0.05, znacznaOdPorcji: 100, info: 'Z uwagi na wyższą toksyczność, dawka odurzająca jest często liczona jako mniejsza niż amfetamina.' },
    { id: 'kokaina', name: 'Kokaina', typowaPorcja: 0.1, znacznaOdPorcji: 100, info: 'Bardzo kosztowna, typowa dawka rekreacyjna to 0.1g do 0.2g na "kreskę".' },
    { id: 'mdma', name: 'MDMA (Ecstasy/Molly) - Kryształ/Proszek', typowaPorcja: 0.1, znacznaOdPorcji: 100, info: 'Tabletki są zazwyczaj liczone sztukami (jedna to jedna porcja). Tu podajemy czysty kryształ - ok. 100mg (0.1g) aktywności.' },
    { id: 'mefedron', name: 'Mefedron (4-MMC) / Klefedron / 3-CMC', typowaPorcja: 0.2, znacznaOdPorcji: 100, info: 'Ze względu na niską czystość uliczną w PL, przyjmuje się nieco wyższe dawki handlowe (0.2-0.5g na osobę).' },
    { id: 'haszysz', name: 'Haszysz', typowaPorcja: 0.3, znacznaOdPorcji: 100, info: 'Ze względu na wyższe stężenie THC niż w standardowej marihuanie badanej w PL, często liczy się 0.3g jako porcję.' },
];

export default function KalkulatorNarkotykPage() {
    const [selectedDrug, setSelectedDrug] = useState(DRUGS_DB[0].id);
    const [wagaZatrzymana, setWagaZatrzymana] = useState<string>('');
    const [wagaBadana, setWagaBadana] = useState<string>(''); // Czystość, opcjonalnie

    const activeDrug = useMemo(() => DRUGS_DB.find(d => d.id === selectedDrug) || DRUGS_DB[0], [selectedDrug]);

    const result = useMemo(() => {
        const w = parseFloat(wagaZatrzymana);
        if (isNaN(w) || w <= 0) return null;

        // Ilość porcji
        const porcjeH = Math.floor(w / activeDrug.typowaPorcja);

        // Zgodnie z utrwaloną w orzecznictwie definicją: "Znaczna ilość to taka, która wystarczy na jednorazowe odurzenie kilkudziesięciu tysięcy... NIE! Utarta linia: znaczna = dziesiątki tysięcy. Ale linia SN od 2017 mówi: znaczna ilość to taka, z której zaspokoić nałóg kilkudziesięciu tysięcy ludzi... w praktyce kilkudziesięciu (ok. kilkudziesięciu osob) to wypadek mniejszej wagi, handlowe kilkadziesiat. 
        // Realnie ugruntowało się: Znaczna ilość = dawki dla KILKUDZIESIĘCIU tysiecy, ale po uchwale 7 sędziów SN: to taka ilość, z której można jednorazowo zaspokoić potrzeby co najmniej KILKUDZIESIĘCIU osób uległych nałogowi. (Uchwała SN I KZP 10/09).
        // A więc kilkadziesiąt = minimum 40. Przyjmujemy w kalkulatorze ostrzegawczy próg np. 50-100 porcji.

        const isZnaczna = porcjeH >= activeDrug.znacznaOdPorcji;
        const isMniejszejWagi = porcjeH <= 3; // Typowy użytek własny
        const typPrzestepstwa = isZnaczna
            ? "Art. 62 ust. 2 UoPN (Znaczna Ilość)"
            : isMniejszejWagi
                ? "Art. 62 ust. 3 UoPN (Wypadek Mniejszej Wagi)"
                : "Art. 62 ust. 1 UoPN (Zwykłe Posiadanie)";

        const wyrokBaza = isZnaczna ? "Kara pozbawienia wolności od 1 do 10 lat" : isMniejszejWagi ? "Grzywna, ograniczenie lub pobawienie wolności do roku" : "Kara pozbawienia wolności do lat 3";

        return {
            waga: w,
            porcjeHandlowe: porcjeH,
            typPrzestepstwa,
            wyrokBaza,
            isZnaczna,
            isMniejszejWagi
        };

    }, [wagaZatrzymana, activeDrug]);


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
                <Sidebar styles={pageStyles} currentPath="/kalkulator" />

                <main className={pageStyles.main}>
                    <div className={styles.goBack}>
                        <Link href="/kalkulator" className={styles.backLink}>
                            <ArrowLeft size={16} /> Wróć do Kalkulatorów
                        </Link>
                    </div>

                    <section className={styles.kalkulatorSection}>
                        <div className={styles.headerRow}>
                            <div>
                                <h2><Scale className={styles.iconPrimary} /> Weryfikator Kwalifikacji z UoPN</h2>
                                <p className={styles.subtitle}>
                                    Oparty na uchwale Sądu Najwyższego szacownik "znacznej ilości" i "wypadków mniejszej wagi" po przeliczeniu na pojedyncze dawki aktywne narkotyku.
                                </p>
                            </div>
                        </div>

                        <div className={styles.grid}>

                            {/* KARTA FORMULARZA */}
                            <div className={`${styles.card} ${styles.cardPurple}`}>
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.iconBox} ${styles.iconBoxPurple}`}>
                                        <AlertTriangle size={24} />
                                    </div>
                                    <div className={styles.cardTitle}>
                                        <h3>Dane Przeszukania</h3>
                                        <p>Zabezpieczona substancja (Waga Netto)</p>
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Zabezpieczona substancja (rodzaj):</label>
                                    <select
                                        className={styles.inputField}
                                        value={selectedDrug}
                                        onChange={(e) => setSelectedDrug(e.target.value)}
                                    >
                                        {DRUGS_DB.map(d => (
                                            <option key={d.id} value={d.id}>{d.name}</option>
                                        ))}
                                    </select>
                                    <div className={styles.drugDesc}>
                                        <Info size={14} /> {activeDrug.info}
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label>Waga netto brutto zawiniątka (po odsypaniu, w Gramach):</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className={styles.inputField}
                                        placeholder="np. 2.50"
                                        value={wagaZatrzymana}
                                        onChange={(e) => setWagaZatrzymana(e.target.value)}
                                    />
                                </div>

                                <hr className={styles.divider} />

                                <div className={styles.infoBox}>
                                    <strong>Wytyczna z SN:</strong> „Znaczna ilość to taka ilość, z której można sporządzić co najmniej kilkadziesiąt (czyli co najmniej kilkadziesiąt np. 50-100) porcji odurzających (Uchwała 7 sędziów SN, wyr. II KK 356/15)”.
                                </div>
                            </div>

                            {/* KARTA WYNIKÓW I KWALIFIKACJI */}
                            <div className={`${styles.card} ${styles.cardDark}`}>
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.iconBox} ${styles.iconBoxDark}`}>
                                        <Gavel size={24} />
                                    </div>
                                    <div className={styles.cardTitle}>
                                        <h3 style={{ color: 'white' }}>Wstępne Kwalifikacje</h3>
                                        <p style={{ color: '#90a4ae' }}>Przelicznie dla Prokuratora / Dochodzeniowca</p>
                                    </div>
                                </div>

                                {result ? (
                                    <div className={styles.resultContainer}>

                                        <div className={styles.statLine}>
                                            <div className={styles.statBlock}>
                                                <span className={styles.statLabel}>Zabezpieczono łącznie</span>
                                                <span className={styles.statValue}>{result.waga} g</span>
                                            </div>
                                            <div className={styles.statBlock}>
                                                <span className={styles.statLabel}>Porcji handlowych (szacunek)</span>
                                                <span className={styles.statValueLarge}>{result.porcjeHandlowe} szt.</span>
                                            </div>
                                        </div>

                                        <div className={`${styles.alertBox} ${result.isZnaczna ? styles.alertDanger :
                                                result.isMniejszejWagi ? styles.alertSuccess : styles.alertWarning
                                            }`}>
                                            <h4 className={styles.alertTitle}>Dominująca Linia Orzecznicza:</h4>
                                            <p className={styles.alertMainText}>{result.typPrzestepstwa}</p>
                                            <p className={styles.alertSubText}>{result.wyrokBaza}</p>
                                        </div>

                                        <div className={styles.orzecznictwoBox}>
                                            <h4><FileText size={16} /> Przykładowe Tezy Sądowe do Uzasadnienia Postanowienia:</h4>
                                            <ul>
                                                {result.isMniejszejWagi && (
                                                    <li>Przy ocenie czynu jako wypadku mniejszej wagi decydujące... to posiadanie ilości symbolicznej na własny jednorazowy użytek (np. SN IV KK 113/05).</li>
                                                )}
                                                {!result.isMniejszejWagi && !result.isZnaczna && (
                                                    <li>Tzw. "typy podstawowe". Jest to ilość pozwalająca na odurzenie niewielkiego grona osób lub kilkukrotne odurzenie sprawcy (SA we Wrocławiu II AKa 83/13).</li>
                                                )}
                                                {result.isZnaczna && (
                                                    <li>Za znaczną ilość należy uznać taką ilość, z której można jednorazowo zaspokoić potrzeby co najmniej kilkudziesięciu osób. Dalsze badania izotopowe przez biegłego wykażą stężenie aktywne. (Uchwała I KZP 10/09). Z uwagi na wyjście poza limit podstawowy, nakazuje się zbadanie szkodliwości społecznej na wyższym progu.</li>
                                                )}
                                            </ul>
                                        </div>

                                    </div>
                                ) : (
                                    <div className={styles.emptyState}>
                                        Wpisz wagę (w gramach), aby system mógł dokonać podziału zgodnie z taryfikatorem przyjętym w orzecznictwie polskich sądów na tzw. "kreski" lub "działki".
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

