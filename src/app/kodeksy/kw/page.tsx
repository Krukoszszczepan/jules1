import styles from "../../page.module.css";
import AIAssistant from "@/components/AIAssistant";
import Sidebar from "@/components/Sidebar";
import Omnibox from "@/components/Omnibox";
import Link from 'next/link';
import { Eye } from "lucide-react";

export default function KWPage() {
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
                <Sidebar styles={styles} currentPath="/kodeksy/kw" />
                <main className={styles.main}>
                    <div className={styles.pageHeader}>
                        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Kodeks Wykroczeń Powszechnych (KW)</h2>
                        <p style={{ color: "var(--text-secondary)" }}>Platforma do analizy czynów szkodliwych społecznie w świetle k.w.</p>
                    </div>

                    <div className={`glass-panel`} style={{ padding: "2rem", borderRadius: "16px", marginTop: "2rem" }}>
                        <h3 style={{ marginBottom: "1rem" }}>Oryginalny Plik Kodeksu</h3>
                        <p style={{ color: "var(--text-muted)", marginBottom: "2rem", lineHeight: "1.5" }}>Ten kodeks nie został jeszcze udostępniony przez Twojego administratora w serwerze plików ZDS (brak pliku `kodeks_wykroczen.pdf` w katalogu). Aktualnie polegaj asystencie AI w celu ustalenia kwalifikacji prawnej.</p>
                        <button
                            disabled
                            style={{
                                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                                padding: "0.75rem 1.5rem", background: "rgba(255, 255, 255, 0.05)",
                                color: "var(--text-muted)", borderRadius: "8px", fontWeight: "500",
                                textDecoration: "none", cursor: "not-allowed", border: "1px solid var(--border-color)"
                            }}>
                            <Eye size={18} /> Otwórz Dokument (Brak PDF)
                        </button>
                    </div>
                </main>
            </div>
            <AIAssistant />
        </div>
    );
}
