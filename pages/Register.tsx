import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!email.endsWith('@zipline.com.br')) {
            setError('Apenas e-mails @zipline.com.br são permitidos.');
            return;
        }

        try {
            await register(name, email, password);
            navigate('/');
        } catch (err: any) {
            if (err.response && err.response.data && err.response.data.error) {
                setError(err.response.data.error);
            } else {
                setError('Erro ao criar conta. Tente novamente.');
            }
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden p-4 bg-[#191022]">
            <main className="flex w-full max-w-lg flex-col items-center">
                <header className="mb-8 flex w-full flex-col items-center justify-center gap-4 text-center">
                    <div className="flex items-center gap-4 text-white">
                        <div className="h-10 w-10 text-primary">
                            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold leading-tight tracking-[-0.015em] text-zinc-100">Melhores do Ano</h1>
                    </div>
                </header>

                <div className="w-full rounded-xl bg-[#261933] p-8 shadow-2xl border border-white/5">
                    <div className="mb-6">
                        <p className="text-3xl font-black leading-tight tracking-[-0.033em] text-white">Crie sua conta</p>
                        <p className="text-base font-normal leading-normal text-[#ad92c9]">Junte-se a nós para votar nos seus favoritos.</p>
                    </div>

                    <form onSubmit={handleRegister} className="flex flex-col gap-4">
                        {error && <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">{error}</div>}

                        <div className="flex flex-col">
                            <label className="flex flex-col">
                                <p className="pb-2 text-base font-medium leading-normal text-white">Nome Completo</p>
                                <div className="flex w-full flex-1 items-stretch rounded-lg">
                                    <input
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="form-input h-14 min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg border border-r-0 border-[#4d3267] bg-[#1a1122] p-[15px] text-base font-normal leading-normal text-white placeholder:text-[#ad92c9] focus:border-primary focus:outline-0 focus:ring-0"
                                        placeholder="Seu nome"
                                        type="text"
                                        required
                                    />
                                    <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-[#4d3267] bg-[#1a1122] pr-[15px] text-[#ad92c9]">
                                        <span className="material-symbols-outlined">badge</span>
                                    </div>
                                </div>
                            </label>
                        </div>

                        <div className="flex flex-col">
                            <label className="flex flex-col">
                                <p className="pb-2 text-base font-medium leading-normal text-white">E-mail (@zipline.com.br)</p>
                                <div className="flex w-full flex-1 items-stretch rounded-lg">
                                    <input
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="form-input h-14 min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg border border-r-0 border-[#4d3267] bg-[#1a1122] p-[15px] text-base font-normal leading-normal text-white placeholder:text-[#ad92c9] focus:border-primary focus:outline-0 focus:ring-0"
                                        placeholder="seu.nome@zipline.com.br"
                                        type="email"
                                        required
                                    />
                                    <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-[#4d3267] bg-[#1a1122] pr-[15px] text-[#ad92c9]">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                </div>
                            </label>
                        </div>

                        <div className="flex flex-col">
                            <label className="flex flex-col">
                                <p className="pb-2 text-base font-medium leading-normal text-white">Senha</p>
                                <div className="flex w-full flex-1 items-stretch rounded-lg">
                                    <input
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="form-input h-14 min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg border border-r-0 border-[#4d3267] bg-[#1a1122] p-[15px] text-base font-normal leading-normal text-white placeholder:text-[#ad92c9] focus:border-primary focus:outline-0 focus:ring-0"
                                        placeholder="Crie uma senha"
                                        type="password"
                                        required
                                    />
                                    <div className="flex items-center justify-center rounded-r-lg border border-l-0 border-[#4d3267] bg-[#1a1122] pr-[15px] text-[#ad92c9]">
                                        <span className="material-symbols-outlined">lock</span>
                                    </div>
                                </div>
                            </label>
                        </div>

                        <button type="submit" className="mt-4 flex h-14 w-full items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-white transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-[#191022]">
                            Criar Conta
                        </button>
                    </form>

                    <div className="mt-8 border-t border-solid border-[#362348] pt-6 text-center">
                        <p className="text-base text-[#ad92c9]">
                            Já tem uma conta?
                            <Link to="/login" className="font-bold text-primary underline hover:text-primary/90 ml-1">Fazer Login</Link>
                        </p>
                    </div>
                </div>

                <footer className="mt-8 text-center">
                    <a className="text-sm text-[#ad92c9] underline hover:text-white" href="#">Política de Privacidade</a>
                </footer>
            </main>
        </div>
    );
};

export default Register;
