'use client';

import React, { useState } from 'react';
import styles from './Kryminalny.module.css';
import pageStyles from '../../page.module.css';
import Sidebar from '@/components/Sidebar';
import Omnibox from '@/components/Omnibox';
import { kryminalnyContent } from '@/data/kryminalnyData';
import { Target, CheckCircle2 } from 'lucide-react';

export default function KryminalnyPage() {
    return (
        <div className={pageStyles.container}>
            <header className={`glass-header ${pageStyles.header}`}>
                <div className={pageStyles.brand}>
                    <h1>ZDS Asystent</h1>
                    <span className={pageStyles.badge}>PRO</span>
                </div>
                <div className={pageStyles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <div className={pageStyles.contentLayout}>
                <Sidebar styles={pageStyles} currentPath="/baza-wiedzy/kryminalny" />

                <main className={pageStyles.main}>
                    <div className={styles.header}>
                        <h2>Wydział Kryminalny - Zakres Działań Komórki KMP</h2>
                        <p>Zestawienie regulaminowych zadań operacyjnych, dochodzeniowo-śledczych oraz wiodących KK przypisanych do Wydziału.</p>
                    </div>

                    <div className={styles.grid}>
                        {kryminalnyContent.map(item => (
                            <div key={item.id} className={`glass-panel ${styles.card}`}>
                                <h3>{item.title}</h3>
                                <p className={styles.content}>{item.content}</p>

                                {item.articles.length > 0 && (
                                    <div className={styles.articles}>
                                        <h4><Target size={16} /> Wiodące Artykuły i Zakres Pracy:</h4>
                                        <ul>
                                            {item.articles.map((art, idx) => (
                                                <li key={idx}><CheckCircle2 size={14} className={styles.check} /> {art}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
