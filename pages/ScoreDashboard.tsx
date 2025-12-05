import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useCategories } from '../context/CategoryContext';

const COLORS = ['#7f13ec', '#00C49F', '#FFBB28', '#FF8042', '#0088FE'];

const ScoreCard = ({ title, totalVotes, data }: any) => {
    return (
        <div className="flex flex-col gap-2 rounded-xl bg-white/5 p-6 hover:bg-white/10 transition-colors h-[400px]">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-white text-base font-medium leading-normal">{title}</p>
                    <p className="text-white tracking-light text-2xl font-bold leading-tight truncate">{totalVotes}</p>
                </div>
                <div className="flex items-center gap-1">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <p className="text-green-500 text-xs font-bold leading-normal uppercase tracking-wider">AO VIVO</p>
                </div>
            </div>

            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(255,255,255,0.1)" />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#191022', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

const ScoreDashboard: React.FC = () => {
    const { categories } = useCategories();
    const [liveData, setLiveData] = useState<any[]>([]);

    // Initialize data from Context
    useEffect(() => {
        const initialData = categories.map(cat => ({
            id: cat.id,
            title: cat.title,
            totalVotes: cat.totalVotes,
            candidates: cat.candidates.map(c => ({
                name: c.name,
                value: c.votePercentage || 33 // Default if missing
            }))
        }));
        setLiveData(initialData);
    }, [categories]);

    // Simulate Realtime Updates
    useEffect(() => {
        const interval = setInterval(() => {
            setLiveData(currentData => {
                return currentData.map(cat => {
                    // Randomly adjust values slightly to simulate live voting
                    const newCandidates = cat.candidates.map((c: any) => ({
                        ...c,
                        value: Math.max(0, c.value + (Math.random() - 0.5) * 5) // Fluctuate by +/- 2.5%
                    }));
                    return { ...cat, candidates: newCandidates };
                });
            });
        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col flex-1 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-5">
            <div className="max-w-[1280px] mx-auto w-full">
                <div className="flex flex-wrap justify-between items-center gap-4 py-8">
                    <div className="flex flex-col gap-2">
                        <p className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">Dashboard de Pontuações</p>
                        <p className="text-white/60 text-base font-normal leading-normal">Acompanhe em tempo real a liderança em cada categoria.</p>
                    </div>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-6">
                    {['Todas', 'Música', 'Televisão', 'Internet', 'Cinema', 'Games'].map((tag, i) => (
                        <div key={tag} className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-lg pl-4 pr-4 cursor-pointer transition-colors ${i === 0 ? 'bg-primary/20 text-white' : 'bg-white/10 hover:bg-white/20 text-white/80'}`}>
                            <p className="text-sm font-medium leading-normal">{tag}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {liveData.map((category) => (
                        <ScoreCard
                            key={category.id}
                            title={category.title}
                            totalVotes={category.totalVotes}
                            data={category.candidates}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ScoreDashboard;