import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { Plus, Shirt, Trash2 } from 'lucide-react'
const inicial = {
    nome: '',
    descricao: '',
    preco: '',
    prazo_dias: 2
}
export default function Servicos() {
    const [servicos, setServicos] = useState([])
    const [formulario, setFormulario] = useState(inicial)
    const [aberto, setAberto] = useState(false)
    const [erro, setErro] = useState('')
    useEffect(() => {
        carregarServicos()
    }, [])
    async function carregarServicos() {
        const { data } = await supabase
            .from('servicos')
            .select('*')
            .order('created_at', { ascending: false })
        setServicos(data || [])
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
            .from('servicos')
            .insert([{
                ...formulario,
                preco: Number(formulario.preco),
                prazo_dias: Number(formulario.prazo_dias)
            }])
        if (error) {
            setErro(error.message)
            return
        }
        setFormulario(inicial)
        setAberto(false)
        carregarServicos()
    }
    async function excluir(id) {
        if (!window.confirm('Deseja excluir este serviço?')) return
        const { error } = await supabase
            .from('servicos')
            .delete()
            .eq('id', id)
        if (error) {
            alert('Este serviço possui pedidos vinculados e não pode ser excluído.')
            return
        }
        carregarServicos()
    }
    return (
        <div>
            <div className="pagina-titulo">
                <div>
                    <span className="etiqueta">CATÁLOGO</span>
                    <h1>Serviços</h1>
                    <p>Gerencie os serviços oferecidos pela lavanderia.</p>
                </div>
                <button className="botao-principal" onClick={() => setAberto(!aberto)}>
                    <Plus size={18} /> Novo serviço
                </button>
            </div>
            {aberto && (
                <form className="formulario" onSubmit={salvar}>
                    <h3>Cadastrar serviço</h3>
                    <div className="grade-formulario">
                        <label>Nome do serviço
                            <input name="nome" value={formulario.nome} onChange={alterar} required />
                        </label>
                        <label>Preço (R$)
                            <input type="number" min="0" step="0.01" name="preco" value={formulario.preco} onChange={alterar} required />
                        </label>
                        <label>Prazo em dias
                            <input type="number" min="1" name="prazo_dias" value={formulario.prazo_dias} onChange={alterar} required />
                        </label>
                        <label className="campo-largo">Descrição
                            <textarea name="descricao" value={formulario.descricao} onChange={alterar} rows="3" />
                        </label>
                    </div>
                    {erro && <p className="mensagem-erro">{erro}</p>}
                    <div className="acoes-formulario">
                        <button type="button" className="botao-secundario" onClick={() => setAberto(false)}>
                            Cancelar
                        </button>
                        <button className="botao-principal">Salvar serviço</button>
                    </div>
                </form>
            )}
            <div className="grade-servicos">
                {servicos.map(s => (
                    <div className="card-servico" key={s.id}>
                        <div className="servico-icone">
                            <Shirt size={24} />
                        </div>
                        <div className="servico-conteudo">
                            <h3>{s.nome}</h3>
                            <p>{s.descricao || 'Serviço de lavanderia.'}</p>
                            <strong>
                                {Number(s.preco).toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL'
                                })}
                            </strong>
                            <small>Prazo: {s.prazo_dias} dias</small>
                        </div>
                        <button className="botao-excluir" onClick={() => excluir(s.id)}>
                            <Trash2 size={17} />
                        </button>
                    </div>
                ))}
                {servicos.length === 0 && (
                    <div className="vazio">
                        Nenhum serviço cadastrado.
                    </div>
                )}
            </div>
        </div>
    )
}
