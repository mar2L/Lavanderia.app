import { useState } from 'react'
import { supabase } from '../supabase'
import { Waves, Mail, LockKeyhole } from 'lucide-react'
export default function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(false)
    async function entrar(e) {
        e.preventDefault()
        setErro('')
        setCarregando(true)
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password: senha
            })
            if (error) {
                setErro('E-mail ou senha incorretos.')
            }
        } catch {
            setErro('Não foi possível conectar ao sistema.')
        } finally {
            setCarregando(false)
        }
    }
    return (
        <div className="tela-login">
            <form className="cartao-login" onSubmit={entrar}>
                <div className="logo-login">
                    <div className="logo-icone">
                        <Waves size={29} />
                    </div>
                    <span>LavaMais</span>
                </div>
                <span className="texto-saudacao">BEM-VINDO(A)!</span>
                <h2>Acesse sua conta</h2>
                <p className="login-descricao">
                    Entre para gerenciar sua lavanderia.
                </p>
                <label className="campo">
                    <span>E-mail</span>
                    <div className="input-icone">
                        <Mail size={19} />
                        <input
                            type="email"
                            placeholder="seuemail@exemplo.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </label>
                <label className="campo">
                    <span>Senha</span>
                    <div className="input-icone">
                        <LockKeyhole size={19} />
                        <input
                            type="password"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={e => setSenha(e.target.value)}
                            required
                        />
                    </div>
                </label>
                {erro && (
                    <div className="mensagem-erro">{erro}</div>
                )}
                <button
                    className="botao-login"
                    type="submit"
                    disabled={carregando}
                >
                    {carregando ? 'Entrando...' : 'Entrar no sistema'}
                    <span>→</span>
                </button>
                <small className="login-rodape">
                    LavaMais · Gestão de Lavanderia
                </small>
            </form>
        </div>
    )
}
