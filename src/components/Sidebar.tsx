import Link from "next/link";
import { Activity, Calculator, Scale, BookOpen, ShieldAlert, FileText, Phone, MapPin, Globe, Monitor } from "lucide-react";

export default function Sidebar({ styles, currentPath = "/" }: { styles: any, currentPath?: string }) {
    return (
        <aside className={`glass-panel ${styles.sidebar}`}>
            <nav className={styles.nav}>
                <div className={styles.navGroup}>
                    <span className={styles.navLabel}>OPERACYJNE</span>
                    <Link href="/" className={`${styles.navItem} ${currentPath === "/" ? styles.active : ""}`}>
                        <Activity size={18} /> Dashboard Główny
                    </Link>
                    <Link href="/kalkulator" className={`${styles.navItem} ${currentPath === "/kalkulator" ? styles.active : ""}`}>
                        <Calculator size={18} /> Kalkulatory (48h/KW)
                    </Link>
                </div>

                <div className={styles.navGroup}>
                    <span className={styles.navLabel}>KONTAKTY I REJONY</span>
                    <Link href="/kontakt/ksiazka" className={`${styles.navItem} ${currentPath === "/kontakt/ksiazka" ? styles.active : ""}`}>
                        <Phone size={18} /> Książka Telefoniczna
                    </Link>
                    <Link href="/kontakt/rejony" className={`${styles.navItem} ${currentPath === "/kontakt/rejony" ? styles.active : ""}`}>
                        <MapPin size={18} /> Rejony Dzielnicowych
                    </Link>
                    <Link href="/kontakt/dyzury" className={`${styles.navItem} ${currentPath === "/kontakt/dyzury" ? styles.active : ""}`}>
                        <Activity size={18} /> Dyżury Medyczne
                    </Link>
                    <Link href="/kontakt/telefony-zaufania" className={`${styles.navItem} ${currentPath === "/kontakt/telefony-zaufania" ? styles.active : ""}`}>
                        <ShieldAlert size={18} /> Telefony Zaufania i Eskperci
                    </Link>
                </div>

                <div className={styles.navGroup}>
                    <span className={styles.navLabel}>BAZA WIEDZY</span>
                    <Link href="/baza-wiedzy/taktyka" className={`${styles.navItem} ${currentPath === "/baza-wiedzy/taktyka" ? styles.active : ""}`}>
                        <BookOpen size={18} /> Taktyka Śledcza ZDŚ
                    </Link>
                    <Link href="/baza-wiedzy/kryminalny" className={`${styles.navItem} ${currentPath === "/baza-wiedzy/kryminalny" ? styles.active : ""}`}>
                        <ShieldAlert size={18} /> Wydział Kryminalny
                    </Link>
                    <Link href="/baza-wiedzy/cudzoziemcy" className={`${styles.navItem} ${currentPath === "/baza-wiedzy/cudzoziemcy" ? styles.active : ""}`}>
                        <Globe size={18} /> Cudzoziemcy i Dokumenty
                    </Link>
                    <Link href="/baza-wiedzy/cyber" className={`${styles.navItem} ${currentPath === "/baza-wiedzy/cyber" ? styles.active : ""}`}>
                        <Monitor size={18} /> Cyber i OSINT
                    </Link>
                    <Link href="/baza-wiedzy/grypsera" className={`${styles.navItem} ${currentPath === "/baza-wiedzy/grypsera" ? styles.active : ""}`}>
                        <BookOpen size={18} /> Słownik Grypsery
                    </Link>
                    <Link href="/kodeksy/kk" className={`${styles.navItem} ${currentPath === "/kodeksy/kk" ? styles.active : ""}`}>
                        <Scale size={18} /> Kodeks Karny
                    </Link>
                    <Link href="/kodeksy/kpk" className={`${styles.navItem} ${currentPath === "/kodeksy/kpk" ? styles.active : ""}`}>
                        <BookOpen size={18} /> Kodeks Postępowania Karnego
                    </Link>
                    <Link href="/kodeksy/kw" className={`${styles.navItem} ${currentPath === "/kodeksy/kw" ? styles.active : ""}`}>
                        <ShieldAlert size={18} /> Kodeks Wykroczeń
                    </Link>
                </div>

                <div className={styles.navGroup}>
                    <span className={styles.navLabel}>DZIAŁANIA</span>
                    <Link href="/algorytmy/wypadek" className={`${styles.navItem} ${currentPath === "/algorytmy/wypadek" ? styles.active : ""}`}>
                        <Activity size={18} /> Algorytmy Krok po Kroku
                    </Link>
                    <Link href="/druki" className={`${styles.navItem} ${currentPath === "/druki" ? styles.active : ""}`}>
                        <FileText size={18} /> Druki Procesowe
                    </Link>
                </div>
            </nav>
        </aside>
    );
}
