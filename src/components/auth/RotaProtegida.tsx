import { Navigate } from "react-router-dom"
import type { ReactNode } from "react"
import { useAuth } from "../../context/AuthProvider"

type Props = {
    children: ReactNode
    apenasAdmin?: boolean
}

function RotaProtegida({ children, apenasAdmin = false }: Props) {
    const { estaLogado, ehAdmin } = useAuth()

    if (!estaLogado) return <Navigate to="/entrar" replace />
    if (apenasAdmin && !ehAdmin) return <Navigate to="/associados" replace />

    return <>{children}</>
}

export default RotaProtegida