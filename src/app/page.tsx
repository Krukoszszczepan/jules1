import styles from "./page.module.css";
import { ShieldAlert, BookOpen, Scale, FileText, Calculator, ChevronRight, Activity } from "lucide-react";
import Omnibox from "@/components/Omnibox";
import AIAssistant from "@/components/AIAssistant";
import Link from 'next/link';
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className={styles.container}>
      <header className={`glass-header ${styles.header}`}>
        <div className={styles.brand}>
          <h1>ZDS Asystent</h1>
          <span className={styles.badge}>PRO</span>
        </div>
        <div className={styles.omniboxContainer}>
          <Omnibox />
        </div>
        <div className={styles.userSection}>
          <div className={styles.avatar}>GO</div>
        </div>
      </header>

      <div className={styles.contentLayout}>
        <Sidebar styles={styles} currentPath="/" />

        <main className={styles.main}>
          <section className={styles.heroSection}>
            <h2>Witaj na służbie. W czym mogę pomóc?</h2>
            <p className={styles.subtitle}>Wpisz słowo kluczowe w pasek wyszukiwania, wybierz algorytm lub zapytaj Asystenta AI.</p>

            <div className={styles.quickStats}>
              <div className={`glass-panel ${styles.statCard}`}>
                <h3>Ostatnio otwierane</h3>
                <ul>
                  <li><ChevronRight size={14} /> Zatrzymanie prawa jazdy - Pokwitowanie</li>
                  <li><ChevronRight size={14} /> Art. 178a KK (Nietrzeźwość)</li>
                </ul>
              </div>
              <div className={`glass-panel ${styles.statCard}`}>
                <h3>Szybki Kalkulator 48h</h3>
                <p>Kliknij, aby otworzyć podręczny zegar zatrzymania.</p>
              </div>
              <div className={`glass-panel ${styles.statCard}`}>
                <h3>Aktualizacje prawa</h3>
                <p>Brak nowelizacji KPK w ostatnium tygodniu.</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      <AIAssistant />
    </div>
  );
}
