import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function AuthPage({ mode }) {
    const isRegister = mode === 'register'
    const { login, register } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({ fullName: '', email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const submit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            if (isRegister) await register(form)
            else await login({ email: form.email, password: form.password })
            navigate('/')
        } catch (err) {
            const data = err.response?.data
            const fieldErrors = data?.errors ? Object.values(data.errors).join(', ') : null
            setError(fieldErrors || data?.message || 'Could not reach the server')
        } finally {
            setLoading(false)
        }
    }

    const input = 'w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-xl shadow p-8 space-y-4">
                <h1 className="text-2xl font-bold text-slate-800">
                    {isRegister ? 'Create your account' : 'Welcome back'}
                </h1>
                {error && <p className="text-sm text-red-600 bg-red-50 rounded p-2">{error}</p>}
                {isRegister && (
                    <input className={input} name="fullName" placeholder="Full name" value={form.fullName} onChange={change} required />
                )}
                <input className={input} type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />
                <input className={input} type="password" name="password" placeholder="Password (min 6 characters)" value={form.password} onChange={change} required minLength={6} />
                <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-medium disabled:opacity-60">
                    {loading ? 'Please wait...' : isRegister ? 'Register' : 'Log in'}
                </button>
                <p className="text-sm text-slate-600 text-center">
                    {isRegister ? 'Already have an account? ' : 'New here? '}
                    <Link className="text-blue-600 font-medium" to={isRegister ? '/login' : '/register'}>
                        {isRegister ? 'Log in' : 'Create an account'}
                    </Link>
                </p>
            </form>
        </div>
    )
}