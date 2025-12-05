import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCategories } from '../context/CategoryContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const Voting: React.FC = () => {
  const { categoryId } = useParams();
  const { categories } = useCategories();
  const { user, isAuthenticated, updateUserPoints } = useAuth();
  const navigate = useNavigate();

  // Find category from context
  const category = categories.find(c => c.id === categoryId);

  const [votes, setVotes] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const allocatedPoints = Object.values(votes).reduce((a: number, b: number) => a + b, 0);

  const handleVoteChange = (candidateId: string, delta: number) => {
    if (!user) return;
    setVotes(prev => {
      const current = prev[candidateId] || 0;
      const newValue = Math.max(0, current + delta);

      if (allocatedPoints - current + newValue > user.points) return prev;

      return { ...prev, [candidateId]: newValue };
    });
  };

  const handleConfirmVotes = async () => {
    if (!user || allocatedPoints === 0) return;
    setIsSubmitting(true);

    try {
      // Process each vote sequentially
      for (const [candidateId, points] of Object.entries(votes)) {
        if (points > 0) {
          const result = await api.vote({
            userId: user.id,
            categoryId: categoryId!,
            candidateId,
            points
          });
          if (result.success) {
            updateUserPoints(result.newBalance);
          }
        }
      }
      alert('Apostas realizadas com sucesso!');
      setVotes({}); // Reset local allocation
    } catch (error) {
      console.error('Erro ao votar:', error);
      alert('Erro ao processar aposta. Verifique seu saldo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!category) return <div className="p-8 text-white">Carregando ou Categoria não encontrada...</div>;

  return (
    <div className="flex flex-col flex-1 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-5">
      <div className="max-w-[960px] mx-auto w-full">
        {/* Breadcrumb */}
        <div className="flex flex-wrap gap-2 px-4 mt-8">
          <Link to="/" className="text-[#ad92c9] hover:text-white text-base font-medium leading-normal">Home</Link>
          <span className="text-[#ad92c9] text-base font-medium leading-normal">/</span>
          <span className="text-white text-base font-medium leading-normal">{category.title}</span>
        </div>

        <div className="flex flex-wrap justify-between gap-4 p-4 mt-4">
          <div className="flex min-w-72 flex-col gap-3">
            <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">{category.title}</p>
            <p className="text-[#ad92c9] text-base font-normal leading-normal">Distribua seus pontos entre seus favoritos. Você pode votar em mais de uma opção.</p>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 p-4">
          {category.candidates.map((candidate) => {
            // Odds come directly from backend now via Context
            const odds = candidate.odds || 1.0;
            const userVote = votes[candidate.id] || 0;
            const estimatedReturn = Math.floor(userVote * odds);

            return (
              <div key={candidate.id} className="flex flex-col gap-4 rounded-xl bg-white/5 p-4 border border-white/10 relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div
                  className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-lg shadow-lg"
                  style={{ backgroundImage: `url("${candidate.image}")` }}
                ></div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <p className="text-white text-lg font-bold leading-normal">{candidate.name}</p>
                    <div className="flex flex-col items-end">
                      <span className="text-[#00ff9d] text-xl font-black font-mono tracking-tighter">{odds.toFixed(2)}x</span>
                      <span className="text-xs text-white/50 uppercase tracking-wider font-medium">Odds</span>
                    </div>
                  </div>
                </div>

                {isAuthenticated ? (
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleVoteChange(candidate.id, -10)}
                      className="flex items-center justify-center size-10 rounded-full bg-white/10 text-white font-bold text-xl hover:bg-white/20 active:scale-95 transition-all select-none"
                    >-</button>
                    <div className="w-full relative">
                      <input
                        className="w-full text-center bg-transparent border-x-0 border-t-0 border-b-2 border-white/20 focus:border-primary focus:ring-0 text-white font-bold text-2xl py-2 transition-colors"
                        type="number"
                        value={votes[candidate.id] || 0}
                        readOnly
                      />
                      <span className="absolute right-0 top-1/2 -translate-y-1/2 text-xs text-white/40 font-medium pointer-events-none">PTS</span>
                    </div>
                    <button
                      onClick={() => handleVoteChange(candidate.id, 10)}
                      className="flex items-center justify-center size-10 rounded-full bg-white/10 text-white font-bold text-xl hover:bg-white/20 active:scale-95 transition-all select-none"
                    >+</button>
                  </div>
                ) : (
                  <div className="mt-2 p-3 bg-white/5 rounded-lg text-center">
                    <p className="text-sm text-white/60">Faça login para votar</p>
                  </div>
                )}

                <div className={`mt-2 p-3 rounded-lg border ${userVote > 0 ? 'bg-[#00ff9d]/10 border-[#00ff9d]/30' : 'bg-white/5 border-white/5'} transition-all`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white/70 font-medium">Retorno Estimado</span>
                    <span className={`font-mono font-bold ${userVote > 0 ? 'text-[#00ff9d]' : 'text-white/30'}`}>
                      {estimatedReturn} <span className="text-[10px]">PTS</span>
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        <div className="sticky bottom-0 mt-auto p-4 bg-[#191022]/95 backdrop-blur-md border-t border-white/10 z-20 rounded-t-xl mx-4 shadow-[0_-5px_30px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="w-full md:w-auto flex-1 grid grid-cols-2 gap-8">
              <div className="flex flex-col">
                <p className="text-[#ad92c9] text-xs font-bold uppercase tracking-wider">Pontos Disponíveis</p>
                <p className="text-white text-2xl font-black leading-none">{user ? user.points : 0}</p>
              </div>
              <div className="flex flex-col">
                <p className="text-[#ad92c9] text-xs font-bold uppercase tracking-wider">Total Apostado</p>
                <p className="text-white text-2xl font-black leading-none">{allocatedPoints}</p>
              </div>
            </div>
            {isAuthenticated ? (
              <button
                onClick={handleConfirmVotes}
                disabled={isSubmitting || allocatedPoints === 0}
                className="w-full md:w-auto flex min-w-[200px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-[#6366f1] hover:bg-[#5558dd] disabled:opacity-50 disabled:cursor-not-allowed text-white text-lg font-bold leading-normal tracking-wide shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
              >
                <span className="truncate">{isSubmitting ? 'Processando...' : 'Confirmar Apostas'}</span>
              </button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="w-full md:w-auto flex min-w-[200px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-primary hover:bg-primary/90 text-white text-lg font-bold leading-normal tracking-wide shadow-lg shadow-indigo-500/30 transition-all active:scale-95"
              >
                <span className="truncate">Fazer Login para Votar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Voting;