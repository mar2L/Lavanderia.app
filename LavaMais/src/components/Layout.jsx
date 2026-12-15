import { Outlet } from 'react-router-dom'
import MenuLateral from './MenuLateral'
import Cabecalho from './Cabecalho'
export default function Layout() {
    return (
        <div className="estrutura">
            <MenuLateral />
            <div className="conteudo">
                <Cabecalho />
                <main className="pagina-conteudo">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
