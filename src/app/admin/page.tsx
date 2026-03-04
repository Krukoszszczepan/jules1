"use client";

import React, { useState, useEffect } from 'react';
import styles from './admin.module.css';

type SlangEntry = {
    id: string;
    term: string;
    definition: string;
    category: string;
    tags: string[];
};

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState('slang');
    const [slangData, setSlangData] = useState<SlangEntry[]>([]);
    const [loading, setLoading] = useState(true);

    // Form states
    const [formData, setFormData] = useState<Partial<SlangEntry>>({});
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => {
        fetchData('slang');
    }, []);

    const fetchData = async (dataset: string) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/data/${dataset}`);
            if (res.ok) {
                const data = await res.json();
                if (dataset === 'slang') setSlangData(data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const saveData = async (dataset: string, data: any) => {
        try {
            const res = await fetch(`/api/data/${dataset}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (res.ok) {
                alert('Zapisano pomyślnie!');
                fetchData(dataset);
            } else {
                alert('Błąd podczas zapisu');
            }
        } catch (e) {
            console.error(e);
            alert('Błąd połączenia');
        }
    };

    const handleEdit = (entry: SlangEntry) => {
        setEditingId(entry.id);
        setFormData({ ...entry, tags: entry.tags || [] });
    };

    const handleCreateNew = () => {
        setEditingId('new');
        setFormData({ term: '', definition: '', category: '', tags: [] });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (activeTab === 'slang') {
            const newEntry = {
                id: editingId === 'new' ? Date.now().toString() : editingId,
                term: formData.term || '',
                definition: formData.definition || '',
                category: formData.category || 'Ogólny',
                tags: typeof formData.tags === 'string'
                    ? (formData.tags as string).split(',').map((t: string) => t.trim()).filter((t: string) => t)
                    : formData.tags || []
            };

            let newData = [...slangData];
            if (editingId === 'new') {
                newData.push(newEntry as SlangEntry);
            } else {
                const index = newData.findIndex(item => item.id === editingId);
                if (index > -1) newData[index] = newEntry as SlangEntry;
            }

            saveData('slang', newData);
            setEditingId(null);
        }
    };

    const handleDelete = (id: string) => {
        if (!confirm('Czy na pewno chcesz usunąć ten wpis?')) return;

        if (activeTab === 'slang') {
            const newData = slangData.filter(item => item.id !== id);
            saveData('slang', newData);
        }
    };

    return (
        <div className={styles.adminContainer}>
            <header className={styles.header}>
                <h1>Panel Administracyjny CMS</h1>
                <p>Zarządzanie dynamicznymi bazami danych (Slang, Tatuaże, Kontakty)</p>
            </header>

            <div className={styles.workspace}>
                <aside className={styles.sidebar}>
                    <ul className={styles.menu}>
                        <li
                            className={activeTab === 'slang' ? styles.active : ''}
                            onClick={() => { setActiveTab('slang'); fetchData('slang'); setEditingId(null); }}
                        >
                            📖 Słownik Slangu
                        </li>
                        <li className={styles.disabled}>🦇 Słownik Tatuaży (Wkrótce)</li>
                        <li className={styles.disabled}>📞 Kontakty i Dyżury (Wkrótce)</li>
                        <li className={styles.disabled}>💉 Oznaki Narkotyków (Wkrótce)</li>
                    </ul>
                </aside>

                <main className={styles.content}>
                    <div className={styles.topActions}>
                        <h2>{activeTab === 'slang' ? 'Zarządzaj Slangiem' : 'Zarządzaj'}</h2>
                        {!editingId && <button className={styles.createBtn} onClick={handleCreateNew}>+ Dodaj nowy wpis</button>}
                    </div>

                    {loading ? (
                        <div className={styles.loading}>Ładowanie danych...</div>
                    ) : editingId ? (
                        <div className={styles.editorForm}>
                            <h3>{editingId === 'new' ? 'Dodaj nowy wpis' : 'Edytuj wpis'}</h3>
                            <form onSubmit={handleSubmit}>
                                <div className={styles.formGroup}>
                                    <label>Termin / Skrót</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.term || ''}
                                        onChange={e => setFormData({ ...formData, term: e.target.value })}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Definicja / Opis</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={formData.definition || ''}
                                        onChange={e => setFormData({ ...formData, definition: e.target.value })}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Kategoria / Środowisko</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.category || ''}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        placeholder="np. Narkotykowy, Więzienny, Osiedlowy"
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Tagi (po przecinku)</label>
                                    <input
                                        type="text"
                                        value={Array.isArray(formData.tags) ? formData.tags.join(', ') : formData.tags || ''}
                                        onChange={e => setFormData({ ...formData, tags: e.target.value })}
                                    />
                                </div>
                                <div className={styles.formActions}>
                                    <button type="submit" className={styles.saveBtn}>Zapisz</button>
                                    <button type="button" className={styles.cancelBtn} onClick={() => setEditingId(null)}>Anuluj</button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className={styles.dataTable}>
                            {activeTab === 'slang' && (
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Termin</th>
                                            <th>Kategoria</th>
                                            <th>Definicja (skrót)</th>
                                            <th>Akcje</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {slangData.map(item => (
                                            <tr key={item.id}>
                                                <td><strong>{item.term}</strong></td>
                                                <td><span className={styles.badge}>{item.category}</span></td>
                                                <td className={styles.truncate}>{item.definition}</td>
                                                <td className={styles.actions}>
                                                    <button onClick={() => handleEdit(item)} className={styles.editBtn}>Edytuj</button>
                                                    <button onClick={() => handleDelete(item.id)} className={styles.deleteBtn}>Usuń</button>
                                                </td>
                                            </tr>
                                        ))}
                                        {slangData.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className={styles.emptyState}>Brak wpisów w bazie.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
