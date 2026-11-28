import { useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from '../AuthContext'
import ApplicationForm from '../components/ApplicationForm'

const COLUMNS = [
    { key: 'WISHLIST', label: 'Wishlist', dot: 'bg-slate-500' },
    { key: 'APPLIED', label: 'Applied', dot: 'bg-blue-500' },
    { key: 'INTERVIEW', label: 'Interview', dot: 'bg-amber-500' },
    { key: 'OFFER', label: 'Offer', dot: 'bg-green-500' },
    { key: 'REJECTED', label: 'Rejected', dot: 'bg-red-500' },
]

const toRequest = (a) => ({
    companyName: a.companyName,
    jobTitle: a.jobTitle,
    location: a.location,
    jobUrl: a.jobUrl,
    status: a.status,
    appliedDate: a.appliedDate,
    interviewDate: a.interviewDate,
    notes: a.notes,
})

export default function Dashboard() {
    const { user, logout } = useAuth()
    const [apps, setApps] = useState([])
    const [stats, setStats] = useState(null)
    const [editing, setEditing] = useState(null) // null = closed, {} = new, object = edit
    const [error, setError] = useState('')

    const load = async () => {
        try {
            const [a, s] = await Promise.all([
                api.get('/applications'),
                api.get('/applications/stats'),
            ])
            setApps(a.data)
            setStats(s.data)
        } catch (err) {
            if (err.response?.status === 401) logout()
            else setError('Could not load your applications')
        }
    }

    useEffect(() => {
        load()
    }, [])

    const moveTo = async (app, status) => {
        if (app.status === status) return
        setApps((list) => list.map((x) => (x.id === app.id ? { ...x, status } : x)))
        try {
            await api.put(`/applications/${app.id}`, { ...toRequest(app), status })
        } catch {
            setError('Could not move the application')
        }
        load()
    }

    const remove = async (app) => {
        if (!window.confirm(`Delete ${app.jobTitle} at ${app.companyName}?`)) return
        try {
            await api.delete(`/applications/${app.id}`)
        } catch {
            setError('Could not delete the application')
        }
        load()
    }

    const onDrop = (e, status) => {
        e.preventDefault()
        const id = Number(e.dataTransfer.getData('text/plain'))
        const app = apps.find((a) => a.id === id)
        if (app) moveTo(app, status)
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-slate-800">Job Application Tracker</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-600 hidden sm:inline">{user.fullName}</span>
                        <button onClick={logout} className="text-sm text-blue-600 font-medium">
                            Log out
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
                {error && (
                    <p className="text-sm text-red-600 bg-red-50 rounded p-3">{error}</p>
                )}

                <section className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    <div className="bg-white rounded-xl shadow-sm p-4">
                        <p className="text-sm text-slate-500">Total</p>
                        <p className="text-3xl font-bold text-slate-800">{stats?.total ?? 0}</p>
                    </div>
                    {COLUMNS.map((c) => (
                        <div key={c.key} className="bg-white rounded-xl shadow-sm p-4">
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                                {c.label}
                            </p>
                            <p className="text-3xl font-bold text-slate-800">
                                {stats?.byStatus?.[c.key] ?? 0}
                            </p>
                        </div>
                    ))}
                </section>

                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-800">Your board</h2>
                    <button
                        onClick={() => setEditing({})}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 font-medium"
                    >
                        Add application
                    </button>
                </div>

                <section className="flex gap-4 overflow-x-auto pb-4">
                    {COLUMNS.map((c) => {
                        const items = apps.filter((a) => a.status === c.key)
                        return (
                            <div
                                key={c.key}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => onDrop(e, c.key)}
                                className="min-w-[260px] flex-1 bg-slate-200/60 rounded-xl p-3"
                            >
                                <h3 className="font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                                    {c.label}
                                    <span className="text-slate-500 font-normal">({items.length})</span>
                                </h3>
                                <div className="space-y-3 min-h-[80px]">
                                    {items.length === 0 && (
                                        <p className="text-sm text-slate-500">Drop an application here</p>
                                    )}
                                    {items.map((a) => (
                                        <article
                                            key={a.id}
                                            draggable
                                            onDragStart={(e) => e.dataTransfer.setData('text/plain', String(a.id))}
                                            className="bg-white rounded-lg shadow-sm p-3 cursor-grab active:cursor-grabbing"
                                        >
                                            <p className="font-semibold text-slate-800">{a.jobTitle}</p>
                                            <p className="text-sm text-slate-600">{a.companyName}</p>
                                            {a.location && <p className="text-sm text-slate-500">{a.location}</p>}
                                            {a.interviewDate && (
                                                <p className="text-sm text-amber-700 mt-1">Interview: {a.interviewDate}</p>
                                            )}
                                            {a.jobUrl && (
                                                <a
                                                    href={a.jobUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-sm text-blue-600 underline"
                                                >
                                                    Job link
                                                </a>
                                            )}
                                            <div className="flex items-center justify-between mt-3 gap-2">
                                                <select
                                                    value={a.status}
                                                    onChange={(e) => moveTo(a, e.target.value)}
                                                    className="text-sm border border-slate-300 rounded px-1 py-1"
                                                    aria-label="Move to stage"
                                                >
                                                    {COLUMNS.map((s) => (
                                                        <option key={s.key} value={s.key}>{s.label}</option>
                                                    ))}
                                                </select>
                                                <div className="flex gap-3 text-sm font-medium">
                                                    <button onClick={() => setEditing(a)} className="text-blue-600">Edit</button>
                                                    <button onClick={() => remove(a)} className="text-red-600">Delete</button>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </section>
            </main>

            {editing && (
                <ApplicationForm
                    application={editing}
                    onClose={() => setEditing(null)}
                    onSaved={() => {
                        setEditing(null)
                        load()
                    }}
                />
            )}
        </div>
    )
}