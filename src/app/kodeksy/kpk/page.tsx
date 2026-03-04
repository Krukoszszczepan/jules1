import styles from "../../page.module.css";
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { Eye } from "lucide-react";

export default function KPKPage() {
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
                <Sidebar styles={styles} currentPath="/kodeksy/kpk" />
                <main className={styles.main}>
                    <div className={styles.pageHeader}>
                        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Kodeks Postępowania Karnego</h2>
                        <p style={{ color: "var(--text-secondary)" }}>Kompendium procedur, zatrzymań, oraz wymogów dowodowych.</p>
                    </div>

                    <div className={`glass-panel`} style={{ padding: "2rem", borderRadius: "16px", marginTop: "2rem" }}>
                        <h3 style={{ marginBottom: "1rem" }}>Oryginalny Plik Kodeksu z Bazy Danych</h3>
                        <p style={{ color: "var(--text-muted)", marginBottom: "2rem", lineHeight: "1.5" }}>Polska Ustawa Karna z wstrzykniętą nowelizacją w oparciu o dodany zasób centralny. Użyj Asystenta by szybko powoływać się na druki procesowe z KPK.</p>
                        <a
                            href="/kodeksy/kodeks postepowania karnego.pdf"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                                padding: "0.75rem 1.5rem", background: "var(--accent-primary)",
                                color: "white", borderRadius: "8px", fontWeight: "500",
                                textDecoration: "none"
                            }}>
                            <Eye size={18} /> Czytaj Dokument (Otwórz PDF)
                        </a>
                    </div>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}
