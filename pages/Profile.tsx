import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex flex-col flex-1 px-4 sm:px-8 md:px-20 lg:px-40 py-5">
      <div className="w-full max-w-[960px] mx-auto flex flex-col gap-8">

        {/* Page Heading */}
        <div className="flex flex-wrap justify-between gap-3 px-4 mt-4">
          <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">Meu Perfil e Pontos</p>
        </div>

        {/* Profile Header */}
        <div className="flex px-4 @container">
          <div className="flex w-full flex-col gap-4 md:flex-row md:justify-between md:items-center">
            <div className="flex gap-4 items-center">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full flex-shrink-0 size-24 md:size-32 border-4 border-white/5"
                style={{ backgroundImage: `url("${user.avatar}")` }}
              ></div>
              <div className="flex flex-col justify-center">
                <p className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">{user.name}</p>
                <p className="text-primary text-base font-bold leading-normal">{user.points.toLocaleString()} Pontos</p>
                <p className="text-white/50 text-sm">{user.email}</p>
              </div>
            </div>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary/20 text-white text-sm font-bold leading-normal tracking-[0.015em] w-full md:w-auto hover:bg-primary/30 transition-colors">
              <span className="truncate">Obter Pontos Agora</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="pb-3 px-4">
          <div className="flex border-b border-white/10 gap-8">
            <div className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-white pb-[13px] pt-4 cursor-pointer">
              <p className="text-white text-sm font-bold leading-normal tracking-[0.015em]">Histórico de Votações</p>
            </div>
            <div className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-white/60 pb-[13px] pt-4 hover:text-white transition-colors cursor-pointer">
              <p className="font-bold leading-normal tracking-[0.015em] text-sm">Ranking</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="px-4 py-3">
          <div className="p-8 text-center text-white/50 bg-white/5 rounded-xl border border-white/10">
            <p>Histórico de votações em breve...</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;