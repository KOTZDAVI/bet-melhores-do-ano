import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col flex-1">
      <div className="@container mt-8 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40">
        <div className="@[480px]:p-4">
          <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center relative overflow-hidden" 
               style={{ backgroundImage: 'linear-gradient(rgba(25, 16, 34, 0.7) 0%, rgba(25, 16, 34, 0.9) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOOgQuqlywrOuQb1JfSFNJ6YOzAuNXQQqu15_ep4SAriaUZmplDqhELMKAozLDkgZtYgcGbvYF4f8JebRqeQj5U7PixzDBI762-Ghntzl_X-Y2_T6S5oRkS3SipA9GaT4QAv0zEgug-GWyvOs6VKSgv84qwiP6huLsY_zfbWofAxTOZW4m_nLEojr23fwhhraV-x2cVVzBtg68clKs25n7Ws0nOZ7EpYy4QpMf0d2IlIZRygak1I3gyp9V-D2bzoCl0k-iiI_HMh0")' }}>
            
            <div className="flex flex-col gap-2 z-10">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">Melhores do Ano 2024</h1>
              <h2 className="text-white/80 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">Faça suas apostas e escolha os vencedores!</h2>
            </div>
            
            {/* Timer */}
            <div className="flex gap-2 sm:gap-4 w-full max-w-sm z-10">
               {[
                 { val: "10", label: "Dias" },
                 { val: "18", label: "Horas" },
                 { val: "30", label: "Minutos" },
                 { val: "00", label: "Segundos" },
               ].map((item, idx) => (
                 <div key={idx} className="flex grow basis-0 flex-col items-stretch gap-2">
                    <div className="flex h-16 grow items-center justify-center rounded-lg px-3 bg-white/10 backdrop-blur-sm">
                      <p className="text-white text-3xl font-bold leading-tight tracking-[-0.015em]">{item.val}</p>
                    </div>
                    <div className="flex items-center justify-center"><p className="text-white/80 text-xs sm:text-sm font-normal leading-normal">{item.label}</p></div>
                  </div>
               ))}
            </div>

            <button onClick={() => navigate('/vote/musica-do-ano')} className="z-10 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary hover:bg-primary/90 text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em] transition-colors">
              <span className="truncate">Vote Agora!</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-5 max-w-[1440px] mx-auto w-full">
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8">Categorias em Votação</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-4">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              onClick={() => navigate(`/vote/${cat.id}`)}
              className="group relative bg-cover bg-center flex flex-col gap-3 rounded-xl justify-end p-4 aspect-[3/4] overflow-hidden cursor-pointer" 
              style={{ backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 60%), url("${cat.image}")` }}
            >
              <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${cat.status === 'OPEN' || cat.status === 'CLOSED' ? 'text-green-400 bg-green-400/20' : 'text-red-400 bg-red-400/20'}`}>
                    {/* Hack to force display open for demo purposes on homepage except Music which has closed status in data but we want open for interaction */}
                    {cat.id === 'musica-do-ano' ? 'VOTAÇÃO ABERTA' : (cat.status === 'OPEN' ? 'VOTAÇÃO ABERTA' : 'ENCERRADA')}
                </span>
                <p className="text-white text-lg font-bold leading-tight mt-2 line-clamp-2">{cat.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;