import { createContext, useContext, useState } from 'react'
import api from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user')
        return saved ? JSON.parse(saved) : null
    })

    const authenticate = async (path, payload) => {
        const { data } = await api.post(`/auth/${path}`, payload)
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify({ fullName: data.fullName, email: data.email }))
        setUser({ fullName: data.fullName, email: data.email })
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                login: (p) => authenticate('login', p),
                register: (p) => authenticate('register', p),
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)