import { NavLink } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    Shirt,
    ClipboardList,
    Waves
} from 'lucide-react'
export default function MenuLateral() {
    return (
        <aside className="menu-lateral">
            <div className="marca">
                <div className="marca-icone">
                    <Waves size={27} />
                </div>
                <span>LavaMais</span>
            </div>
            <span className="menu-titulo">MENU PRINCIPAL</span>
            <nav className="menu-links">
                <NavLink to="/" end>
                    <LayoutDashboard size={19} />
                    Dashboard
                </NavLink>
                <NavLink to="/clientes">
                    <Users size={19} />
                    Clientes
                </NavLink>
                <NavLink to="/servicos">
                    <Shirt size={19} />
                    Serviços
                </NavLink>
                <NavLink to="/pedidos">
                    <ClipboardList size={19} />
                    Pedidos
                </NavLink>
            </nav>
            <div className="menu-rodape">
                <Waves size={17} />
                <span>Lavanderia e cuidado</span>
            </div>
        </aside>
    )
}
