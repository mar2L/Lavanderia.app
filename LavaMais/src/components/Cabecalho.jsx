import { LogOut } from 'lucide-react'
import { supabase } from '../supabase'
export default function Cabecalho() {
    async function sair() {
        const { error } = await supabase.auth.signOut()
        if (error) {
            alert('Não foi possível sair da conta.')
        }
    }
    return (
        <header className="cabecalho">
            <div>
                <span className="cabecalho-subtitulo">
                    SISTEMA DE GESTÃO
                </span>
                <h2>Painel administrativo</h2>
            </div>
            <div className="usuario">
                <span>Bem-vindo ao LavaMais!</span>
                <button onClick={sair} title="Sair do sistema">
                    <LogOut size={18} />
                </button>
            </div>
        </header>
    )
}
