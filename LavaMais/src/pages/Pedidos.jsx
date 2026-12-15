import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { Plus, ClipboardList, Trash2 } from 'lucide-react'
const inicial = {
    cliente_id: '',
    servico_id: '',
    quantidade: 1,
    data_entrega: '',
    observacoes: ''
}
export default function Pedidos() {
    const [pedidos, setPedidos] = useState([])
    const [clientes, setClientes] = useState([])
    const [servicos, setServicos] = useState([])
    const [formulario, setFormulario] = useState(inicial)
    const [aberto, setAberto] = useState(false)
    const [erro, setErro] = useState('')
    useEffect(() => {
        carregarDados()
    }, [])
    async function carregarDados() {
        const [p, c, s] = await Promise.all([
            supabase
                .from('pedidos')
                .select('*, clientes(nome), servicos(nome)')
                .order('created_at', { ascending: false }),
            supabase.from('clientes').select('*').order('nome'),
            supabase.from('servicos').select('*').order('nome')
        ])
        setPedidos(p.data || [])
        setClientes(c.data || [])
        setServicos(s.data || [])
    }
    function alterar(e) {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        })
    }
    const servicoSelecionado = servicos.find(
        s => s.id === formulario.servico_id
    )
    const valorTotal = servicoSelecionado
        ? Number(servicoSelecionado.preco) * Number(formulario.quantidade)
        : 0
    async function salvar(e) {
        e.preventDefault()
        setErro('')
        if (!servicoSelecionado) {
            setErro('Selecione um serviço.')
            return
        }
        const { error } = await supabase
            .from('pedidos')
            .insert([{
                cliente_id: formulario.cliente_id,
                servico_id: formulario.servico_id,
                quantidade: Number(formulario.quantidade),
                valor_total: valorTotal,
                data_entrega: formulario.data_entrega || null,
                observacoes: formulario.observacoes,
                status: 'Recebido'
            }])
        if (error) {
            setErro(error.message)
            return
        }
        setFormulario(inicial)
        setAberto(false)
        carregarDados()
    }
    async function atualizarStatus(id, status) {
        const { error } = await supabase
            .from('pedidos')
            .update({ status })
            .eq('id', id)
        if (error) {
            alert(error.message)
            return
        }
        carregarDados()
    }
    async function excluir(id) {
        if (!window.confirm('Deseja excluir este pedido?')) return
        const { error } = await supabase
            .from('pedidos')
            .delete()
            .eq('id', id)
        if (error) {
            alert(error.message)
            return
        }
        carregarDados()
    }
    function dinheiro(valor) {
        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        })
    }
    return (
        <div>
            <div className="pagina-titulo">
                <div>
                    <span className="etiqueta">OPERAÇÕES</span>
                    <h1>Pedidos</h1>
                    <p>Controle as entradas e entregas da lavanderia.</p>
                </div>
                <button className="botao-principal" onClick={() => setAberto(!aberto)}>
                    <Plus size={18} /> Novo pedido
                </button>
            </div>
            {aberto && (
                <form className="formulario" onSubmit={salvar}>
                    <h3>Novo pedido</h3>
                    <div className="grade-formulario">
                        <label>Cliente
                            <select
                                name="cliente_id"
                                value={formulario.cliente_id}
                                onChange={alterar}
                                required
                            >
                                <option value="">Selecione um cliente</option>
                                {clientes.map(c => (
                                    <option key={c.id} value={c.id}>
                                        {c.nome}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>Serviço
                            <select
                                name="servico_id"
                                value={formulario.servico_id}
                                onChange={alterar}
                                required
                            >
                                <option value="">Selecione um serviço</option>
                                {servicos.map(s => (
                                    <option key={s.id} value={s.id}>
                                        {s.nome} - {dinheiro(s.preco)}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label>Quantidade
                            <input
                                type="number"
                                name="quantidade"
                                min="1"
                                value={formulario.quantidade}
                                onChange={alterar}
                                required
                            />
                        </label>
                        <label>Data de entrega
                            <input
                                type="date"
                                name="data_entrega"
                                value={formulario.data_entrega}
                                onChange={alterar}
                            />
                        </label>
                        <label className="campo-largo">Observações
                            <textarea
                                name="observacoes"
                                rows="3"
                                value={formulario.observacoes}
                                onChange={alterar}
                            />
                        </label>
                    </div>
                    <div className="valor-pedido">
                        <span>Valor total do pedido</span>
                        <strong>{dinheiro(valorTotal)}</strong>
                    </div>
                    {erro && <p className="mensagem-erro">{erro}</p>}
                    <div className="acoes-formulario">
                        <button type="button" className="botao-secundario" onClick={() => setAberto(false)}>
                            Cancelar
                        </button>
                        <button className="botao-principal">Registrar pedido</button>
                    </div>
                </form>
            )}
            <section className="bloco-tabela">
                <div className="bloco-titulo">
                    <div>
                        <h3>Todos os pedidos</h3>
                        <p>Acompanhe o andamento de cada pedido.</p>
                    </div>
                </div>
                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Serviço</th>
                                <th>Quantidade</th>
                                <th>Valor</th>
                                <th>Entrega</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pedidos.map(p => (
                                <tr key={p.id}>
                                    <td><strong>{p.clientes?.nome}</strong></td>
                                    <td>{p.servicos?.nome}</td>
                                    <td>{p.quantidade}</td>
                                    <td>{dinheiro(p.valor_total)}</td>
                                    <td>
                                        {p.data_entrega
                                            ? new Date(p.data_entrega + 'T00:00:00').toLocaleDateString('pt-BR')
                                            : '-'}
                                    </td>
                                    <td>
                                        <select
                                            className="status-select"
                                            value={p.status}
                                            onChange={e => atualizarStatus(p.id, e.target.value)}
                                        >
                                            <option>Recebido</option>
                                            <option>Em lavagem</option>
                                            <option>Em secagem</option>
                                            <option>Pronto</option>
                                            <option>Entregue</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button className="botao-excluir" onClick={() => excluir(p.id)}>
                                            <Trash2 size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {pedidos.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="vazio">
                                        <ClipboardList size={25} />
                                        <p>Nenhum pedido cadastrado.</p>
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
