import { Navigate } from 'react-router-dom'
export default function RotaProtegida({ sessao, children }) {
    if (!sessao) {
        return <Navigate to="/login" replace />
    }
    return children
}
