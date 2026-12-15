import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clientes from './pages/Clientes'
import Servicos from './pages/Servicos'
import Pedidos from './pages/Pedidos'
import Layout from './components/Layout'
export default function App() {
    const [sessao, setSessao] = useState(null)
    const [carregando, setCarregando] = useState(true)
    useEffect(() => {
        let ativo = true
        async function verificarSessao() {
            const { data, error } = await supabase.auth.getSession()
            if (ativo) {
                setSessao(error ? null : data.session)
                setCarregando(false)
            }
        }
        verificarSessao()
        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                if (ativo) {
                    setSessao(session)
                    setCarregando(false)
                }
            }
        )
        return () => {
            ativo = false
            listener.subscription.unsubscribe()
        }
    }, [])
    if (carregando) {
        return <div className="carregando">Carregando LavaMais...</div>
    }
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={
                        sessao
                            ? <Navigate to="/" replace />
                            : <Login />
                    }
                />
                <Route
                    path="/"
                    element={
                        sessao
                            ? <Layout />
                            : <Navigate to="/login" replace />
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="clientes" element={<Clientes />} />
                    <Route path="servicos" element={<Servicos />} />
                    <Route path="pedidos" element={<Pedidos />} />
                </Route>
                <Route
                    path="*"
                    element={
                        <Navigate to={sessao ? '/' : '/login'} replace />
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}
