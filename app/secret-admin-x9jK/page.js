'use client'
import React, { useEffect, useState } from 'react'
import slugify from 'slugify'
import { getCompetitiveMaps, getAgents } from '@/lib/api/valorant'

export default function AdminPage() {
    const [data, setData] = useState({})
    const [maps, setMaps] = useState([])
    const [agents, setAgents] = useState([])
    const [mapSlug, setMapSlug] = useState('')
    const [agentSlug, setAgentSlug] = useState('')
    const [entries, setEntries] = useState([])
    const [form, setForm] = useState({ site: '', side: '', ability: '', video: '', description: '', techniqueFields: [{ key: '', value: '' }] })
    const [showForm, setShowForm] = useState(false)
    const [isEdit, setIsEdit] = useState(false)

    useEffect(() => {
        getCompetitiveMaps()
            .then(list => {
                const opts = list
                    .map(m => ({ name: m.displayName, slug: slugify(m.displayName, { lower: true, strict: true }) }))
                    .sort((a, b) => a.name.localeCompare(b.name))
                setMaps(opts)
            })
            .catch(console.error)
    }, [])

    useEffect(() => {
        getAgents()
            .then(list => {
                const opts = list
                    .map(a => ({ name: a.displayName, slug: slugify(a.displayName, { lower: true, strict: true }) }))
                    .sort((a, b) => a.name.localeCompare(b.name))
                setAgents(opts)
            })
            .catch(console.error)
    }, [])

    useEffect(() => {
        const fetchLineups = async () => {
            try {
                const res = await fetch('/secret-admin-x9jK/api', { cache: 'no-store' })
                if (!res.ok) throw new Error(`Erreur serveur: ${res.status}`)
                const json = await res.json()
                setData(json)
            } catch (err) {
                console.error("Erreur fetchLineups:", err)
            }
        }
        fetchLineups()
    }, [])

    useEffect(() => setEntries(data[mapSlug]?.[agentSlug] || []), [mapSlug, agentSlug, data])

    const initTechniqueFields = obj => {
        if (!obj) return [{ key: '', value: '' }]
        return Object.entries(obj).map(([key, value]) => ({ key, value: String(value) }))
    }

    const openForm = (entry = null) => {
        if (entry) {
            const fields = initTechniqueFields(entry.technique)
            setForm({ id: entry.id, site: entry.site, side: entry.side, ability: entry.ability, video: entry.video, description: entry.description, techniqueFields: fields })
            setIsEdit(true)
        } else {
            setForm({ site: '', side: '', ability: '', video: '', description: '', techniqueFields: [{ key: '', value: '' }] })
            setIsEdit(false)
        }
        setShowForm(true)
    }

    const handleFieldChange = (index, field, val) => {
        const newFields = [...form.techniqueFields]
        newFields[index][field] = val
        setForm(f => ({ ...f, techniqueFields: newFields }))
    }

    const addField = () => {
        setForm(f => ({ ...f, techniqueFields: [...f.techniqueFields, { key: '', value: '' }] }))
    }

    const removeField = i => {
        setForm(f => ({ ...f, techniqueFields: f.techniqueFields.filter((_, idx) => idx !== i) }))
    }

    const handleSubmit = async e => {
        e.preventDefault()
        const technique = {}
        form.techniqueFields.forEach(({ key, value }) => {
            if (key) technique[key] = isNaN(value) ? value : Number(value)
        })
        const payload = isEdit
            ? { map: mapSlug, agent: agentSlug, id: form.id, updates: { ...form, technique } }
            : { map: mapSlug, agent: agentSlug, entry: { ...form, technique } }
        const method = isEdit ? 'PUT' : 'POST'
        const res = await fetch('/secret-admin-x9jK/api', {
            method,
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        if (res.ok) {
            setShowForm(false)
            const updated = await res.json()
            console.log("✔️ Mise à jour réussie :", updated)
            // rafraîchir les données
            const refreshed = await fetch('/secret-admin-x9jK/api', { cache: 'no-store' })
            setData(await refreshed.json())
        } else {
            alert('Erreur: ' + await res.text())
        }
    }

    const handleDelete = async id => {
        if (!confirm('Supprimer cet item?')) return
        await fetch('/secret-admin-x9jK/api', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ map: mapSlug, agent: agentSlug, id })
        })
        const refreshed = await fetch('/secret-admin-x9jK/api', { cache: 'no-store' })
        setData(await refreshed.json())
    }

    return (
        <main className="px-6 py-8 bg-gray-50 min-h-screen">
            <div className="container mx-auto max-w-9xl bg-white p-8 rounded shadow">
                <h1 className="text-3xl font-semibold mb-6">Admin Lineups</h1>
                <div className="flex gap-4 mb-6">
                    <select className="flex-1 p-2 border rounded" value={mapSlug} onChange={e => { setMapSlug(e.target.value); setAgentSlug('') }}>
                        <option value="">Sélectionnez carte</option>
                        {maps.map(m => <option key={m.slug} value={m.slug}>{m.name}</option>)}
                    </select>
                    <select className="flex-1 p-2 border rounded" value={agentSlug} onChange={e => setAgentSlug(e.target.value)} disabled={!mapSlug}>
                        <option value="">Sélectionnez agent</option>
                        {agents.map(a => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                    </select>
                    <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={() => openForm()} disabled={!agentSlug}>Ajouter</button>
                </div>
                {/* Formulaire */}
                {showForm && (
                    <div className="mb-6 p-4 border rounded bg-gray-100">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {isEdit && <div>ID: <span>{form.id}</span></div>}
                            {['site', 'side', 'ability', 'video', 'description'].map(f => (
                                <div key={f} className="flex flex-col">
                                    <label className="font-medium capitalize">{f}</label>
                                    <input type={f === 'video' ? 'url' : 'text'} required value={form[f]} onChange={e => setForm(fs => ({ ...fs, [f]: e.target.value }))} className="p-2 border rounded" />
                                </div>
                            ))}
                            <div className="space-y-2">
                                <label className="font-medium">Technique</label>
                                {form.techniqueFields.map((field, i) => (
                                    <div key={i} className="flex gap-2">
                                        <input placeholder="clé" value={field.key} onChange={e => handleFieldChange(i, 'key', e.target.value)} className="flex-1 p-2 border rounded" />
                                        <input placeholder="valeur" value={field.value} onChange={e => handleFieldChange(i, 'value', e.target.value)} className="flex-1 p-2 border rounded" />
                                        <button type="button" onClick={() => removeField(i)} className="px-2 bg-red-500 text-white rounded">×</button>
                                    </div>
                                ))}
                                <button type="button" onClick={addField} className="text-sm text-indigo-600">+ Ajouter un champ</button>
                            </div>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-300 rounded">Annuler</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">{isEdit ? 'Enregistrer' : 'Créer'}</button>
                            </div>
                        </form>
                    </div>
                )}
                {agentSlug && (
                    <table className="w-full table-auto border-collapse">
                        <thead>
                        <tr className="bg-gray-200">
                            <th className="p-2">ID</th>
                            <th className="p-2">Site</th>
                            <th className="p-2">Side</th>
                            <th className="p-2">Ability</th>
                            <th className="p-2">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {entries.map((e, idx) => (
                            <tr key={e.id} className={idx % 2 ? 'bg-white' : 'bg-gray-50'}>
                                <td className="p-2">{e.id}</td>
                                <td className="p-2">{e.site}</td>
                                <td className="p-2">{e.side}</td>
                                <td className="p-2">{e.ability}</td>
                                <td className="p-2 flex gap-2">
                                    <button onClick={() => openForm(e)} className="px-2 py-1 bg-yellow-500 rounded">✏️</button>
                                    <button onClick={() => handleDelete(e.id)} className="px-2 py-1 bg-red-500 text-white rounded">🗑️</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </main>
    )
}
