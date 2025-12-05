import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const isAuthPage = location.pathname === '/login';

  if (isAuthPage) return null;

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-4 sm:px-10 py-3 bg-[#191022]">
      <div className="flex items-center gap-4 text-white">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-6 text-primary">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"></path>
            </svg>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Melhores do Ano</h2>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
        <div className="flex items-center gap-9">
          <Link to="/" className={`text-sm font-medium leading-normal transition-colors ${location.pathname === '/' ? 'text-white' : 'text-white/80 hover:text-white'}`}>Categorias</Link>
          <Link to="/results" className={`text-sm font-medium leading-normal transition-colors ${location.pathname === '/results' ? 'text-white' : 'text-white/80 hover:text-white'}`}>Resultados</Link>
          <Link to="/dashboard" className={`text-sm font-medium leading-normal transition-colors ${location.pathname === '/dashboard' ? 'text-white' : 'text-white/80 hover:text-white'}`}>Dashboard</Link>
          <Link to="/admin" className={`text-sm font-medium leading-normal transition-colors text-white/50 hover:text-white`}>Admin</Link>
        </div>

        {isAuthenticated && user ? (
          <>
            <div className="flex items-center gap-2">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
                <span className="truncate">Adicionar Pontos</span>
              </button>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-white/10 text-white text-sm font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Saldo: {user.points} Pts</span>
              </button>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/profile" className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-transparent hover:ring-primary transition-all" style={{ backgroundImage: `url("${user.avatar}")` }}></Link>
              <button onClick={() => { logout(); navigate('/login'); }} className="text-xs text-white/50 hover:text-white">Sair</button>
            </div>
          </>
        ) : (
          <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
            Entrar
          </Link>
        )}
      </div>

      <button className="md:hidden text-white">
        <span className="material-symbols-outlined">menu</span>
      </button>
    </header>
  );
};

export const Footer: React.FC = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';
  if (isAuthPage) return null;

  return (
    <footer className="mt-auto border-t border-solid border-white/10 px-4 sm:px-10 py-6 text-center text-white/50 bg-[#191022]">
      <p className="text-sm">© 2024 Melhores do Ano. Todos os direitos reservados.</p>
      <div className="flex justify-center gap-4 mt-4 text-xs sm:text-sm">
        <a className="hover:text-white transition-colors" href="#">Termos de Serviço</a>
        <a className="hover:text-white transition-colors" href="#">Política de Privacidade</a>
        <a className="hover:text-white transition-colors" href="#">Contato</a>
      </div>
    </footer>
  );
};
