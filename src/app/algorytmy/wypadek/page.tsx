'use client';

import React, { useState, useEffect } from 'react';
import styles from "./wypadek.module.css";
import { ChevronRight, ArrowLeft, Car, Activity, Edit3, Plus, Trash2, CheckCircle, RefreshCcw, Save } from "lucide-react";
import AIAssistant from "@/components/AIAssistant";
import Link from 'next/link';
import Omnibox from "@/components/Omnibox";

// --- INTERFEJSY DRZEWA ---
interface AlgAnswer {
    id: string;
    text: string;
    nextNodeId: string;
}

interface AlgNode {
    id: string;
    text: string;
    answers: AlgAnswer[];
}

interface AlgTree {
    id: string;
    name: string;
    startNodeId: string;
    nodes: AlgNode[];
}

const DEFAULT_TREE: AlgTree = {
    id: "wypadek_v1",
    name: "Wypadek Drogowy ze Skutkiem Śmiertelnym (Art. 177 § 2 KK)",
    startNodeId: "1",
    nodes: [
        {
            id: "1",
            text: "Czy na miejscu zdarzenia drgowoego znajdują się osoby zabite lub ciężko ranne (śpiączka, utrata kończyn)?",
            answers: [
                { id: "a1", text: "Tak. Sytuacja nosi znamiona Wypadku.", nextNodeId: "2" },
                { id: "a2", text: "Nie. Uszkodzone tylko pojazdy, nikt nie odniósł obrażeń wewn.", nextNodeId: "3" }
            ]
        },
        {
            id: "2",
            text: "To pilne. Czynność natychmiastowa! Obecność Prokuratora na miejscu (art. 209 § 2 KPK) jest obligatoryjna.\n\nKroki:\n1. Odizoluj pojazdy od gapiów.\n2. Wezwij pogotowie do rannych.\n3. Zadysponuj Technika Kryminalistyki i Prokuratora dyżurnego P-R.\n4. Zabezpiecz monitoring i zamknij ruch kołowy w obu kierunkach.",
            answers: []
        },
        {
            id: "3",
            text: "Sytuacja to Kolizja (Art. 86 KW).\n\nKroki:\n1. Zbadaj trzeźwość uczestników.\n2. Rozpytaj świadków o przyczynę.\n3. Zaproponuj sprawcy MKK (Zagrożenie Bezpieczeństwa w Ruchu).\n4. Usuńcie pojazdy z pasa ruchu!",
            answers: []
        }
    ]
};

export default function AlgorytmWypadekPage() {
    const [tree, setTree] = useState<AlgTree>(DEFAULT_TREE);
    const [currentNodeId, setCurrentNodeId] = useState<string>("1");
    const [isEditMode, setIsEditMode] = useState<boolean>(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('zds_algorytm_wypadek');
        if (saved) {
            try {
                setTree(JSON.parse(saved));
                setCurrentNodeId(JSON.parse(saved).startNodeId);
            } catch (e) {
                console.error("Error loading tree", e);
            }
        }
        setIsLoaded(true);
    }, []);

    const saveTree = () => {
        localStorage.setItem('zds_algorytm_wypadek', JSON.stringify(tree));
        setIsEditMode(false);
        setCurrentNodeId(tree.startNodeId);
    };

    const currentNode = tree.nodes.find(n => n.id === currentNodeId);

    // --- LOGIKA EDYTORA ---
    const addNode = () => {
        const newNode: AlgNode = {
            id: Date.now().toString(),
            text: "Nowy krok algorytmu...",
            answers: []
        };
        setTree({ ...tree, nodes: [...tree.nodes, newNode] });
    };

    const updateNodeText = (id: string, text: string) => {
        setTree({
            ...tree,
            nodes: tree.nodes.map(n => n.id === id ? { ...n, text } : n)
        });
    };

    const deleteNode = (id: string) => {
        if (tree.nodes.length <= 1) return;
        setTree({
            ...tree,
            nodes: tree.nodes.filter(n => n.id !== id),
            startNodeId: tree.startNodeId === id ? tree.nodes.filter(n => n.id !== id)[0].id : tree.startNodeId
        });
    };

    const addAnswer = (nodeId: string) => {
        setTree({
            ...tree,
            nodes: tree.nodes.map(n => {
                if (n.id === nodeId) {
                    return {
                        ...n,
                        answers: [...n.answers, { id: 'ans_' + Date.now(), text: 'Nowa odpowiedź', nextNodeId: n.id }]
                    };
                }
                return n;
            })
        });
    };

    const updateAnswer = (nodeId: string, answerId: string, field: keyof AlgAnswer, value: string) => {
        setTree({
            ...tree,
            nodes: tree.nodes.map(n => {
                if (n.id === nodeId) {
                    return {
                        ...n,
                        answers: n.answers.map(a => a.id === answerId ? { ...a, [field]: value } : a)
                    };
                }
                return n;
            })
        });
    };

    const removeAnswer = (nodeId: string, answerId: string) => {
        setTree({
            ...tree,
            nodes: tree.nodes.map(n => {
                if (n.id === nodeId) {
                    return { ...n, answers: n.answers.filter(a => a.id !== answerId) };
                }
                return n;
            })
        });
    };


    if (!isLoaded) return null;

    return (
        <div className={styles.container}>
            <header className={`glass-header ${styles.header}`}>
                <div className={styles.brand}>
                    <Link href="/">
                        <ArrowLeft className={styles.backBtn} size={20} />
                        <h1>ZDS Asystent</h1>
                    </Link>
                    <span className={styles.badge}>PRO</span>
                </div>
                <div className={styles.omniboxContainer}>
                    <Omnibox />
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.algorithmHeader}>
                    <div className={styles.titleSection}>
                        <div className={styles.iconBox}><Activity size={28} /></div>
                        <div>
                            <span className={styles.kicker}>INTERAKTYWNY ALGORYTM DECZYZJNY</span>
                            <h2>{tree.name}</h2>
                        </div>
                    </div>

                    <button className={styles.modeToggleBtn} onClick={() => setIsEditMode(!isEditMode)}>
                        <Edit3 size={18} /> {isEditMode ? "Zamknij Kreator" : "Kreator Schematów"}
                    </button>
                </div>

                {!isEditMode ? (
                    /* ODTWARZACZ ALGORYTMU */
                    <div className={styles.playerArea}>
                        {currentNode ? (
                            <div className={`${styles.activeNodeCard} ${currentNode.answers.length === 0 ? styles.leafNode : ''}`}>

                                {currentNode.answers.length === 0 && (
                                    <CheckCircle size={48} className={styles.leafIcon} />
                                )}

                                <div className={styles.nodeText} style={{ whiteSpace: 'pre-wrap' }}>
                                    {currentNode.text}
                                </div>

                                {currentNode.answers.length > 0 && (
                                    <div className={styles.answersGrid}>
                                        {currentNode.answers.map(ans => (
                                            <button
                                                key={ans.id}
                                                className={styles.answerBtn}
                                                onClick={() => setCurrentNodeId(ans.nextNodeId)}
                                            >
                                                {ans.text} <ChevronRight size={18} />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div style={{ color: 'white' }}>Brak węzła początkowego. Przejdź do edytora.</div>
                        )}

                        <button className={styles.restartBtn} onClick={() => setCurrentNodeId(tree.startNodeId)}>
                            <RefreshCcw size={16} /> Rozpocznij procedurę od nowa
                        </button>
                    </div>
                ) : (
                    /* KREATOR ALGORYTMU */
                    <div className={styles.editorArea}>
                        <div className={styles.editorHeader}>
                            <h3>Tryb Budowy Drzewa</h3>
                            <button className={styles.addNodeBtn} onClick={addNode}><Plus size={16} /> Dodaj Nowy Węzeł</button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>Nazwa Procedury:</label>
                            <input
                                type="text"
                                className={styles.textAreaNode}
                                value={tree.name}
                                onChange={e => setTree({ ...tree, name: e.target.value })}
                            />
                        </div>

                        <div className={styles.nodesList}>
                            {tree.nodes.map(node => (
                                <div key={node.id} className={styles.nodeEditCard}>
                                    <div className={styles.nodeEditHeader}>
                                        <span className={styles.nodeIdBadge}>ID: {node.id} {tree.startNodeId === node.id ? '(START)' : ''}</span>
                                        <button className={styles.deleteBtn} onClick={() => deleteNode(node.id)}><Trash2 size={16} /></button>
                                    </div>

                                    <textarea
                                        className={styles.textAreaNode}
                                        rows={3}
                                        value={node.text}
                                        onChange={e => updateNodeText(node.id, e.target.value)}
                                        placeholder="Treść pytania lub instrukcji kroku..."
                                    />

                                    <div className={styles.answersEditSection}>
                                        <label style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>Odpowiedzi / Ścieżki:</label>
                                        {node.answers.map(ans => (
                                            <div key={ans.id} className={styles.answerRow}>
                                                <input
                                                    type="text"
                                                    value={ans.text}
                                                    onChange={e => updateAnswer(node.id, ans.id, 'text', e.target.value)}
                                                    placeholder="Tekst guzika"
                                                />
                                                <select
                                                    value={ans.nextNodeId}
                                                    onChange={e => updateAnswer(node.id, ans.id, 'nextNodeId', e.target.value)}
                                                >
                                                    {tree.nodes.map(n => <option key={n.id} value={n.id}>Skocz do: {n.id}</option>)}
                                                </select>
                                                <button className={styles.deleteBtn} onClick={() => removeAnswer(node.id, ans.id)}><Trash2 size={14} /></button>
                                            </div>
                                        ))}
                                        <button className={styles.addAnswerBtn} onClick={() => addAnswer(node.id)}>+ Dodaj ścieżkę do węzła</button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className={styles.saveGraphBtn} onClick={saveTree}>
                            <Save size={20} /> Zapisz strukturę grafu i wyjdź do Otwartzacza
                        </button>
                    </div>
                )}

            </main>
            <AIAssistant />
        </div>
    );
}
