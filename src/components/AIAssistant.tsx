"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, X, AlertCircle, Mic, MicOff, FilePenLine } from "lucide-react";
import { useChat } from "@ai-sdk/react";
import styles from "./AIAssistant.module.css";

// Deklaracje dla Web Speech API
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

export default function AIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [isStreetMode, setIsStreetMode] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any>(null);

    const { messages, input, handleInputChange, setInput, handleSubmit, isLoading } = useChat({
        api: "/api/chat",
        onFinish: () => {
            // Gdy odpala sie street mode, mozna dodac glosowe TTS dla text-to-speech
        }
    });

    useEffect(() => {
        if (typeof window !== "undefined") {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRecognition) {
                recognitionRef.current = new SpeechRecognition();
                recognitionRef.current.continuous = false;
                recognitionRef.current.lang = "pl-PL"; // Język polski
                recognitionRef.current.interimResults = true;

                recognitionRef.current.onresult = (event: any) => {
                    let text = "";
                    for (let i = 0; i < event.results.length; i++) {
                        text += event.results[i][0].transcript;
                    }
                    setInput(text);
                };

                recognitionRef.current.onend = () => {
                    setIsListening(false);
                };
            }
        }
    }, [setInput]);

    const toggleListen = () => {
        if (isListening) {
            recognitionRef.current?.stop();
            setIsListening(false);
        } else {
            setInput(""); // czysc input zeby nawijac na nowo
            recognitionRef.current?.start();
            setIsListening(true);
        }
    };

    const handleNoteGenClick = () => {
        setInput("Wygeneruj formalną notatkę urzędową/służbową z następujących punktów: \n- ");
    };

    // Style warstwy Street Mode aplikowane na cały kontener asystenta
    const streetModeClasses = isStreetMode ? styles.streetModeContainer : '';

    return (
        <>
            <div className={`${styles.aiWidget} ${isStreetMode ? styles.widgetHidden : ''}`}>
                <div className={styles.aiGlow}></div>
                <button
                    className={styles.aiButton}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Otwórz Asystenta AI"
                >
                    {isOpen ? <X size={28} /> : <Bot size={28} />}
                </button>
            </div>

            {isOpen && (
                <div className={`glass-panel ${styles.chatWindow} ${streetModeClasses}`}>
                    <div className={styles.header}>
                        <div className={styles.headerLeft}>
                            <Bot className={styles.headerIcon} size={20} />
                            <div>
                                <h3 className={styles.title}>ZDS AI - Asystent Dochodzeniowy</h3>
                                <p className={styles.subtitle}>{isStreetMode ? "STREET MODE ACTIVE" : "Oparty na procedurach KPK/KK"}</p>
                            </div>
                        </div>
                        <div className={styles.headerActions}>
                            <button
                                className={`${styles.streetToggleBtn} ${isStreetMode ? styles.streetBtnActive : ''}`}
                                onClick={() => setIsStreetMode(!isStreetMode)}
                                title="Tryb Interwencyjny (Street Mode)"
                            >
                                <Mic size={16} /> {isStreetMode ? "STREET" : "STREET"}
                            </button>
                            <button className={styles.closeBtn} onClick={() => { setIsOpen(false); setIsStreetMode(false); }}>
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    <div className={styles.messagesArea}>
                        {messages.length === 0 && (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyIcon}>
                                    {isStreetMode ? <Mic size={48} className={styles.pulseMic} /> : <AlertCircle size={32} />}
                                </div>
                                <h4>{isStreetMode ? "Tryb Głośnomówiący Aktywny" : "Jak mogę pomóc z dzisiejszą sprawą?"}</h4>
                                <p>{isStreetMode ? "Duże litery, wysoki kontrast. Użyj przycisku dyktowania poniżej." : "Napisz np: 'Jakie pismo jest mi potrzebne do zarządzenia oględzin?' lub wygeneruj notatkę."}</p>
                            </div>
                        )}

                        {messages.map((message: any) => (
                            <div
                                key={message.id}
                                className={`${styles.messageWrapper} ${message.role === "user" ? styles.messageUser : styles.messageAi}`}
                            >
                                <div className={styles.messageBubble}>
                                    {message.content}
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className={styles.loadingPulse}>Analizuje przepisy...</div>
                        )}
                    </div>

                    {/* PRE-PROMPTING CAROUSEL (ukryte w street mode) */}
                    {!isStreetMode && (
                        <div className={styles.prePromptCarousel}>
                            <button className={`${styles.prePromptBtn} ${styles.noteBtn}`} onClick={handleNoteGenClick}>
                                <FilePenLine size={14} /> Notatka z punktów
                            </button>
                            <button className={styles.prePromptBtn} onClick={() => handleInputChange({ target: { value: "Jak rozpoznać tatuaż dyskryminujący z Art 256?" } } as any)}>👁️ Tatuaże (256 KK)</button>
                            <button className={styles.prePromptBtn} onClick={() => handleInputChange({ target: { value: "Jakie pismo na oględziny?" } } as any)}>📄 Druk Oględzin</button>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className={styles.inputArea}>
                        {isStreetMode && (
                            <button
                                type="button"
                                className={`${styles.voiceBtn} ${isListening ? styles.listening : ''}`}
                                onClick={toggleListen}
                                aria-label="Dyktuj głosowo"
                            >
                                {isListening ? <MicOff size={32} /> : <Mic size={32} />}
                            </button>
                        )}
                        <input
                            className={styles.input}
                            value={input}
                            placeholder={isListening ? "Słucham..." : "Napisz wiadomość..."}
                            onChange={handleInputChange}
                            disabled={isLoading}
                        />
                        <button
                            type="submit"
                            className={styles.sendButton}
                            disabled={isLoading || !input || input.trim() === ""}
                        >
                            <Send size={isStreetMode ? 28 : 18} />
                        </button>
                    </form>
                </div>
            )}
        </>
    );
}

