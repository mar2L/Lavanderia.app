import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { Plus, Search, Trash2, Users } from 'lucide-react'
const inicial = {
    nome: '',
    telefone: '',
    email: '',
    cpf: '',
    endereco: ''
}
export default function Clientes() {
    const [clientes, setClientes] = useState([])
    const [formulario, setFormulario] = useState(inicial)
    const [busca, setBusca] = useState('')
    const [aberto, setAberto] = useState(false)
    const [erro, setErro] = useState('')
    useEffect(() => {
        carregarClientes()
    }, [])
    async function carregarClientes() {
        const { data } = await supabase
            .from('clientes')
            .select('*')
            .order('created_at', { ascending: false })
        setClientes(data || [])
    }
    function alterar(e) {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        })
    }
    async function salvar(e) {
        e.preventDefault()
        setErro('')
        const { error } = await supabase
            .from('clientes')
            .insert([formulario])
        if (error) {
            setErro(error.message)
            return
        }
        setFormulario(inicial)
        setAberto(false)
        carregarClientes()
    }
    async function excluir(id) {
        if (!window.confirm('Deseja excluir este cliente?')) return
        const { error } = await supabase
            .from('clientes')
            .delete()
            .eq('id', id)
        if (error) {
            alert('Não foi possível excluir. Verifique se existem pedidos deste cliente.')
            return
        }
        carregarClientes()
    }
    const filtrados = clientes.filter(c =>
        c.nome.toLowerCase().includes(busca.toLowerCase())
    )
    return (
        <div>
            <div className="pagina-titulo">
                <div>
                    <span className="etiqueta">CADASTROS</span>
                    <h1>Clientes</h1>
                    <p>Gerencie os clientes da sua lavanderia.</p>
                </div>
                <button className="botao-principal" onClick={() => setAberto(!aberto)}>
                    <Plus size={18} /> Novo cliente
                </button>
            </div>
            {aberto && (
                <form className="formulario" onSubmit={salvar}>
                    <h3>Novo cliente</h3>
                    <div className="grade-formulario">
                        <label>Nome completo
                            <input name="nome" value={formulario.nome} onChange={alterar} required />
                        </label>
                        <label>Telefone
                            <input name="telefone" value={formulario.telefone} onChange={alterar} />
                        </label>
                        <label>E-mail
                            <input type="email" name="email" value={formulario.email} onChange={alterar} />
                        </label>
                        <label>CPF
                            <input name="cpf" value={formulario.cpf} onChange={alterar} />
                        </label>
                        <label className="campo-largo">Endereço
                            <input name="endereco" value={formulario.endereco} onChange={alterar} />
                        </label>
                    </div>
                    {erro && <p className="mensagem-erro">{erro}</p>}
                    <div className="acoes-formulario">
                        <button type="button" className="botao-secundario" onClick={() => setAberto(false)}>
                            Cancelar
                        </button>
                        <button className="botao-principal">Salvar cliente</button>
                    </div>
                </form>
            )}
            <section className="bloco-tabela">
                <div className="barra-busca">
                    <Search size={19} />
                    <input
                        placeholder="Buscar cliente pelo nome..."
                        value={busca}
                        onChange={e => setBusca(e.target.value)}
                    />
                </div>
                <div className="tabela-responsiva">
                    <table>
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Telefone</th>
                                <th>E-mail</th>
                                <th>Endereço</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtrados.map(c => (
                                <tr key={c.id}>
                                    <td><strong>{c.nome}</strong></td>
                                    <td>{c.telefone || '-'}</td>
                                    <td>{c.email || '-'}</td>
                                    <td>{c.endereco || '-'}</td>
                                    <td>
                                        <button className="botao-excluir" onClick={() => excluir(c.id)}>
                                            <Trash2 size={17} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filtrados.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="vazio">
                                        <Users size={24} />
                                        <p>Nenhum cliente encontrado.</p>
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
