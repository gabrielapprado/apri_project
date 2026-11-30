import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Usuario } from "../services/usuarios"

type Sessao = {
    usuario: string
    tipo: Usuario["tipo"]
}

type AuthContextType = {
    sessao: Sessao | null
    estaLogado: boolean
    ehAdmin: boolean
    login: (usuario: Usuario) => void
    logout: () => void
}

const CHAVE_SESSAO = "sessao_app"

function lerSessao(): Sessao | null {
    try {
        const salvo = localStorage.getItem(CHAVE_SESSAO)
        if (salvo) return JSON.parse(salvo) as Sessao
    } catch {
        
    }
    return null
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [sessao, setSessao] = useState<Sessao | null>(lerSessao)

    useEffect(() => {
        function aoMudarStorage(e: StorageEvent) {
            if (e.key === CHAVE_SESSAO) setSessao(lerSessao())
        }
        window.addEventListener("storage", aoMudarStorage)
        return () => window.removeEventListener("storage", aoMudarStorage)
    }, [])

    function login(usuario: Usuario) {
        const nova: Sessao = { usuario: usuario.usuario, tipo: usuario.tipo }
        localStorage.setItem(CHAVE_SESSAO, JSON.stringify(nova))
        setSessao(nova)
    }

    function logout() {
        localStorage.removeItem(CHAVE_SESSAO)
        setSessao(null)
    }

    return (
        <AuthContext.Provider
            value={{
                sessao,
                estaLogado: sessao !== null,
                ehAdmin: sessao?.tipo === "admin",
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error("useAuth deve ser usado dentro de <AuthProvider>")
    return ctx
}