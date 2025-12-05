import React from 'react';
import { useCategories } from '../context/CategoryContext';

const ResultCard = ({ title, winner, category, percent, image, runnersUp }: any) => (
  <div className="flex flex-col gap-4 rounded-xl border border-zinc-200/80 dark:border-[#362348] bg-white dark:bg-[#261933] p-4">
    <div className="flex flex-col md:flex-row items-stretch gap-4">
      <div
        className="w-full md:w-1/3 flex-shrink-0 bg-center bg-no-repeat aspect-square md:aspect-[3/4] bg-cover rounded-lg"
        style={{ backgroundImage: `url("${image}")` }}
      ></div>
      <div className="flex w-full grow flex-col justify-center gap-2 py-2">
        <p className="text-primary dark:text-[#ad92c9] text-sm font-bold leading-normal tracking-wide">🏆 VENCEDORA</p>
        <p className="text-black dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">{winner}</p>
        <p className="text-zinc-600 dark:text-[#ad92c9] text-base font-normal leading-normal">{category}</p>
        <p className="text-zinc-500 dark:text-[#ad92c9]/80 text-sm font-normal leading-normal">Vencedora com {percent}% dos votos</p>
      </div>
    </div>

    <div className="flex flex-col gap-2 mt-2">
      <p className="text-black dark:text-white text-base font-medium leading-normal">Resultado da Votação</p>
      <div className="grid gap-x-4 gap-y-3 grid-cols-[auto_1fr] items-center py-3">
        {runnersUp.map((runner: any, idx: number) => (
          <React.Fragment key={idx}>
            <p className="text-zinc-600 dark:text-[#ad92c9] text-xs font-bold leading-normal">{runner.name} ({runner.pct}%)</p>
            <div className="h-2 flex-1 rounded-full bg-zinc-200 dark:bg-[#362348]">
              <div className={`${idx === 0 ? 'bg-primary' : 'bg-primary/50'} h-full rounded-full`} style={{ width: `${runner.pct}%` }}></div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  </div>
);

const Results: React.FC = () => {
  const { categories } = useCategories();

  // Filter only closed categories or calculate winners for all
  const results = categories.map(cat => {
    // Sort candidates by pool (votes)
    const sortedCandidates = [...cat.candidates].sort((a, b) => (b.pool || 0) - (a.pool || 0));
    const winner = sortedCandidates[0];
    const totalPool = cat.totalPool || 1; // avoid div by zero

    const runnersUp = sortedCandidates.slice(0, 3).map(c => ({
      name: c.name,
      pct: Math.round(((c.pool || 0) / totalPool) * 100)
    }));

    return {
      id: cat.id,
      category: cat.title,
      winner: winner?.name || 'N/A',
      image: winner?.image || cat.image,
      percent: runnersUp[0]?.pct || 0,
      runnersUp
    };
  });

  return (
    <div className="flex flex-col flex-1 px-4 sm:px-8 md:px-20 lg:px-40 py-5">
      <div className="max-w-[960px] w-full mx-auto">
        <div className="flex flex-wrap justify-between gap-3 p-4 mt-8">
          <div className="flex min-w-72 flex-col gap-3">
            <p className="text-black dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Resultados do 'Melhores do Ano 2024'</p>
            <p className="text-zinc-600 dark:text-[#ad92c9] text-base font-normal leading-normal">Confira os grandes vencedores da noite!</p>
          </div>
        </div>

        <div className="flex gap-3 p-3 overflow-x-auto">
          {['Todas', 'Música', 'Dramaturgia', 'Jornalismo', 'Digital'].map((filter, i) => (
            <div key={filter} className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg px-4 cursor-pointer ${i === 0 ? 'bg-primary/20 text-primary dark:text-white' : 'bg-zinc-200 dark:bg-[#362348] text-zinc-600 dark:text-white'}`}>
              <span className="material-symbols-outlined text-sm">{i === 0 ? 'apps' : i === 1 ? 'music_note' : i === 2 ? 'theater_comedy' : i === 3 ? 'newspaper' : 'public'}</span>
              <p className="text-sm font-medium leading-normal">{filter}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
          {results.map(res => (
            <ResultCard
              key={res.id}
              winner={res.winner}
              category={res.category}
              percent={res.percent}
              image={res.image}
              runnersUp={res.runnersUp}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Results;