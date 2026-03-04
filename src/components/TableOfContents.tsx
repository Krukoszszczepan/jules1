'use client';

import { useEffect, useState } from "react";
import styles from "./TableOfContents.module.css";

interface Heading {
    id: string;
    text: string;
    level: number;
}

export default function TableOfContents() {
    const [headings, setHeadings] = useState<Heading[]>([]);
    const [activeId, setActiveId] = useState<string>("");

    useEffect(() => {
        // Find all h2 and h3 in the main content area
        const elements = Array.from(document.querySelectorAll("main h2[id], main h3[id]"));

        const headingData = elements.map((el) => ({
            id: el.id,
            text: el.textContent || "",
            level: parseInt(el.tagName.replace('H', '')),
        }));

        setHeadings(headingData);

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntries = entries.filter(e => e.isIntersecting);
                if (visibleEntries.length > 0) {
                    // Update active to the first visible heading
                    setActiveId(visibleEntries[0].target.id);
                }
            },
            { rootMargin: "0px 0px -80% 0px", threshold: 1.0 }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            // Smooth scroll with offset for fixed header
            const y = element.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
            setActiveId(id);
        }
    };

    if (headings.length === 0) return null;

    return (
        <nav className={styles.tocContainer}>
            <h4 className={styles.tocTitle}>Spis Treści</h4>
            <ul className={styles.tocList}>
                {headings.map((h) => (
                    <li
                        key={h.id}
                        className={`${styles.tocItem} ${h.level === 3 ? styles.indent : ''} ${activeId === h.id ? styles.active : ''}`}
                    >
                        <a href={`#${h.id}`} onClick={(e) => handleClick(e, h.id)}>
                            {h.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
