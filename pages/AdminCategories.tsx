import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../context/CategoryContext';
import { Category, Candidate } from '../types';

const AdminCategories: React.FC = () => {
    const navigate = useNavigate();
    const { categories, deleteCategory, addCategory, updateCategory } = useCategories();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    // Form State
    const [formData, setFormData] = useState<Partial<Category>>({
        title: '',
        status: 'OPEN',
        image: '',
        candidates: []
    });

    const handleOpenModal = (category?: Category) => {
        if (category) {
            setEditingCategory(category);
            setFormData(category);
        } else {
            setEditingCategory(null);
            setFormData({
                title: '',
                status: 'OPEN',
                image: '',
                candidates: []
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCategory(null);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingCategory) {
            updateCategory(editingCategory.id, formData);
        } else {
            const newCategory: Category = {
                id: formData.title?.toLowerCase().replace(/\s+/g, '-') || Date.now().toString(),
                title: formData.title || 'Nova Categoria',
                status: formData.status as 'OPEN' | 'CLOSED',
                image: formData.image || 'https://picsum.photos/400/400',
                candidates: formData.candidates || [],
                totalVotes: '0'
            };
            addCategory(newCategory);
        }
        handleCloseModal();
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Tem certeza que deseja excluir esta categoria?')) {
            deleteCategory(id);
        }
    };

    return (
        <div className="flex min-h-screen w-full bg-[#191022] text-white">
            {/* SideNavBar */}
            <aside className="hidden lg:flex w-64 flex-col bg-[#1a1122] border-r border-white/5 p-4 text-white">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWQUwfnMzjAhvgtEG4ebqMst6BindlqS5vouLne8fpwuT8IMK77rQ1RKuxNHNVjl8FYTvnYNrH150DYZ--A6am-FyUHwsdepE6i8pYVxCSGqQFv0o9KJmBDi4_JhgdNXqZqYhDXCAT-V1znKDdAeC9-_DUKMKZnoFyZKXqkhI__g8ajfd3YpAiEUljvdPMpU_jFYAsULhfc7gOIBohwwCab5ntQls1DZ7WuTauOVqW0I05tlBDAjdbVHspge3j8_VKwubwt7eEM1E")' }}></div>
                        <div className="flex flex-col">
                            <h1 className="text-white text-base font-medium leading-normal">Admin User</h1>
                            <p className="text-[#ad92c9] text-xs font-normal leading-normal">admin@melhoresdoano.com</p>
                        </div>
                    </div>

                    <nav className="flex flex-col gap-2">
                        <div onClick={() => navigate('/dashboard')} className="flex items-center gap-3 px-3 py-2 cursor-pointer rounded-lg hover:bg-[#362348] text-white/70 hover:text-white transition-colors">
                            <span className="material-symbols-outlined">dashboard</span>
                            <p className="text-sm font-medium leading-normal">Dashboard</p>
                        </div>
                        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#362348] cursor-pointer text-white">
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>sell</span>
                            <p className="text-sm font-medium leading-normal">Gerenciar Categorias</p>
                        </div>
                    </nav>
                </div>

                <div className="mt-auto flex flex-col gap-1">
                    <div onClick={() => navigate('/login')} className="flex items-center gap-3 px-3 py-2 cursor-pointer rounded-lg hover:bg-[#362348] text-white/70 hover:text-white transition-colors">
                        <span className="material-symbols-outlined">logout</span>
                        <p className="text-sm font-medium leading-normal">Sair</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* TopNavBar */}
                <header className="flex h-16 items-center justify-between whitespace-nowrap border-b border-solid border-white/5 bg-[#1a1122] px-6 md:px-10 py-3">
                    <div className="flex items-center gap-4 text-white lg:hidden">
                        <span className="material-symbols-outlined">menu</span>
                        <h2 className="text-white text-lg font-bold leading-tight">Admin</h2>
                    </div>
                    <div className="hidden lg:flex items-center gap-4 text-white">
                        <div className="size-6 text-primary">
                            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
                            </svg>
                        </div>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Painel Administrativo</h2>
                    </div>

                    <div className="flex flex-1 items-center justify-end gap-4">
                        <button onClick={() => navigate('/')} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/80">
                            <span className="truncate">Ver Site ao Vivo</span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-col gap-2">
                            <p className="text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Gerenciamento de Categorias</p>
                            <p className="text-[#ad92c9] text-base font-normal leading-normal">Adicione, edite e remova categorias do evento.</p>
                        </div>
                        <button
                            onClick={() => handleOpenModal()}
                            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/80"
                        >
                            <span className="truncate">Adicionar Nova Categoria</span>
                        </button>
                    </div>

                    <div className="mt-6 w-full overflow-hidden rounded-lg border border-[#362348]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-300">
                                <thead className="bg-[#362348] text-xs uppercase text-gray-400">
                                    <tr>
                                        <th className="px-6 py-3" scope="col">Nome da Categoria</th>
                                        <th className="px-6 py-3" scope="col">Status</th>
                                        <th className="px-6 py-3" scope="col">Candidatos</th>
                                        <th className="px-6 py-3 text-right" scope="col">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.map((cat) => (
                                        <tr key={cat.id} className="border-b border-[#362348] bg-[#1a1122] hover:bg-[#261933] transition-colors">
                                            <td className="whitespace-nowrap px-6 py-4 font-medium text-white">{cat.title}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cat.status === 'OPEN' ? 'bg-green-900/50 text-green-300' : 'bg-gray-700/50 text-gray-300'
                                                    }`}>{cat.status}</span>
                                            </td>
                                            <td className="px-6 py-4">{cat.candidates.length}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-4">
                                                    <button onClick={() => handleOpenModal(cat)} className="font-medium text-primary hover:underline">Editar</button>
                                                    <button onClick={() => handleDelete(cat.id)} className="font-medium text-red-500 hover:underline">Excluir</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                    <div className="bg-[#1a1122] border border-white/10 rounded-xl w-full max-w-lg p-6 shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-4">{editingCategory ? 'Editar Categoria' : 'Nova Categoria'}</h3>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#ad92c9] mb-1">Título</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-[#362348] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#ad92c9] mb-1">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'OPEN' | 'CLOSED' })}
                                    className="w-full bg-[#362348] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="OPEN">Aberta</option>
                                    <option value="CLOSED">Encerrada</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#ad92c9] mb-1">URL da Imagem de Capa</label>
                                <input
                                    type="url"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    className="w-full bg-[#362348] border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-4">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition-colors"
                                >
                                    Salvar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCategories;