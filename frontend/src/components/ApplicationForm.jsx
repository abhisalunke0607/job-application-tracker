import { useState } from 'react'
import api from '../api'

const STATUSES = ['WISHLIST', 'APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED']

export default function ApplicationForm({ application, onClose, onSaved }) {
    const isEdit = Boolean(application?.id)
    const [form, setForm] = useState({
        companyName: application?.companyName ?? '',
        jobTitle: application?.jobTitle ?? '',
        location: application?.location ?? '',
        jobUrl: application?.jobUrl ?? '',
        status: application?.status ?? 'APPLIED',
        appliedDate: application?.appliedDate ?? '',
        interviewDate: application?.interviewDate ?? '',
        notes: application?.notes ?? '',
    })
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setSaving(true)
        const payload = {
            ...form,
            appliedDate: form.appliedDate || null,
            interviewDate: form.interviewDate || null,
        }
        try {
            if (isEdit) await api.put(`/applications/${application.id}`, payload)
            else await api.post('/applications', payload)
            onSaved()
        } catch (err) {
            const data = err.response?.data
            setError(
                (data?.errors && Object.values(data.errors).join(', ')) ||
                data?.message ||
                'Could not save'
            )
        } finally {
            setSaving(false)
        }
    }

    const input =
        'w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
    const label = 'block text-sm font-medium text-slate-700 mb-1'

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-10">
            <form
                onSubmit={submit}
                className="bg-white rounded-xl shadow-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4"
            >
                <h2 className="text-xl font-bold text-slate-800">
                    {isEdit ? 'Edit application' : 'Add application'}
                </h2>
                {error && <p className="text-sm text-red-600 bg-red-50 rounded p-2">{error}</p>}

                <div>
                    <label className={label}>Company</label>
                    <input className={input} name="companyName" value={form.companyName} onChange={change} required />
                </div>
                <div>
                    <label className={label}>Job title</label>
                    <input className={input} name="jobTitle" value={form.jobTitle} onChange={change} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={label}>Location</label>
                        <input className={input} name="location" value={form.location} onChange={change} />
                    </div>
                    <div>
                        <label className={label}>Stage</label>
                        <select className={input} name="status" value={form.status} onChange={change}>
                            {STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label className={label}>Job link</label>
                    <input className={input} name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className={label}>Applied date</label>
                        <input className={input} type="date" name="appliedDate" value={form.appliedDate} onChange={change} />
                    </div>
                    <div>
                        <label className={label}>Interview date</label>
                        <input className={input} type="date" name="interviewDate" value={form.interviewDate} onChange={change} />
                    </div>
                </div>
                <div>
                    <label className={label}>Notes</label>
                    <textarea className={input} rows={3} name="notes" value={form.notes} onChange={change} maxLength={2000} />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-slate-600 font-medium">
                        Cancel
                    </button>
                    <button
                        disabled={saving}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 font-medium disabled:opacity-60"
                    >
                        {saving ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </form>
        </div>
    )
}