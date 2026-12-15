import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import {
    Users,
    Shirt,
    ClipboardList,
    DollarSign,
    Waves
} from 'lucide-react'
export default function Dashboard() {
    const [clientes, setClientes] = useState(0)
    const [servicos, setServicos] = useState(0)
    const [pedidos, setPedidos] = useState(0)
    const [receita, setReceita] = useState(0)
    const [recentes, setRecentes] = useState([])
    useEffect(() => {
        carregarDados()
    }, [])
    async function carregarDados() {
        const [c, s, p, lista] = await Promise.all([
            supabase.from('clientes').select('*', { count: 'exact', head: true }),
            supabase.from('servicos').select('*', { count: 'exact', head: true }),
            supabase.from('pedidos').select('*', { count: 'exact', head: true }),
            supabase.from('pedidos')
                .select('*, clientes(nome), servicos(nome)')
                .order('created_at', { ascending: false })
                .limit(5)
        ])
        setClientes(c.count || 0)
        setServicos(s.count || 0)
        setPedidos(p.count || 0)
        const { data: valores } = await supabase
            .from('pedidos')
            .select('valor_total')
        setReceita(
            valores?.reduce((total, item) => total + Number(item.valor_total), 0) || 0
        )
        setRecentes(lista.data || [])
    }
    const cards = [
        {
            titulo: 'Total de clientes',
            valor: clientes,
            icone: Users,
            cor: 'azul'
        },
        {
            titulo: 'Serviços cadastrados',
            valor: servicos,
            icone: Shirt,
            cor: 'roxo'
        },
        {
            titulo: 'Total de pedidos',
            valor: pedidos,
            icone: ClipboardList,
            cor: 'verde'
        },
        {
            titulo: 'Valor dos pedidos',
            valor: receita.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            }),
            icone: DollarSign,
            cor: 'laranja'
        }
    ]
    return (
        <div>
            <div className="pagina-titulo">
                <div>
                    <span className="etiqueta">VISÃO GERAL</span>
                    <h1>Dashboard</h1>
                    <p>Bem-vindo ao painel de controle da LavaMais.</p>
                </div>
                <div className="titulo-icone">
                    <Waves size={28} />
                </div>
            </div>
            <div className="grade-estatisticas">
                {cards.map(card => {
                    const Icone = card.icone
                    return (
                        <div className="card-estatistica" key={card.titulo}>
                            <div className="estatistica-topo">
                                <div className={`estatistica-icone ${card.cor}`}>
                                    <Icone size={22} />
                                </div>
                            </div>
                            <span>{card.titulo}</span>
                            <strong>{card.valor}</strong>
                        </div>
                    )
                })}
            </div>
            <section className="bloco-tabela">
                <div className="bloco-titulo">
                    <div>
                        <h3>Pedidos recentes</h3>
                        <p>Últimos pedidos registrados na lavanderia.</p>
                    </div>
                </div>
                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Serviço</th>
                                <th>Valor</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentes.map(p => (
                                <tr key={p.id}>
                                    <td>{p.clientes?.nome}</td>
                                    <td>{p.servicos?.nome}</td>
                                    <td>
                                        {Number(p.valor_total).toLocaleString('pt-BR', {
                                            style: 'currency',
                                            currency: 'BRL'
                                        })}
                                    </td>
                                    <td>
                                        <span className="status">
                                            {p.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {recentes.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="vazio">
                                        Nenhum pedido cadastrado ainda.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}
