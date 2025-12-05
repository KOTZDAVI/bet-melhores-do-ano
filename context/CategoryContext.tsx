import React, { createContext, useContext, useState, useEffect } from 'react';
import { Category } from '../types';
import { api, socket } from '../services/api';

interface CategoryContextType {
    categories: Category[];
    isLoading: boolean;
    addCategory: (category: Category) => Promise<void>;
    updateCategory: (id: string, updates: Partial<Category>) => Promise<void>;
    deleteCategory: (id: string) => Promise<void>;
    refreshCategories: () => Promise<void>;
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export const CategoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCategories = async () => {
        try {
            const data = await api.getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();

        // Realtime listener
        socket.on('categories_updated', (updatedCategories: Category[]) => {
            console.log('Received realtime update:', updatedCategories);
            setCategories(updatedCategories);
        });

        return () => {
            socket.off('categories_updated');
        };
    }, []);

    const addCategory = async (category: Category) => {
        await api.createCategory(category);
        // State update happens via socket or re-fetch, but we can optimistically update if needed
    };

    const updateCategory = async (id: string, updates: Partial<Category>) => {
        await api.updateCategory(id, updates);
    };

    const deleteCategory = async (id: string) => {
        await api.deleteCategory(id);
    };

    return (
        <CategoryContext.Provider value={{
            categories,
            isLoading,
            addCategory,
            updateCategory,
            deleteCategory,
            refreshCategories: fetchCategories
        }}>
            {children}
        </CategoryContext.Provider>
    );
};

export const useCategories = () => {
    const context = useContext(CategoryContext);
    if (context === undefined) {
        throw new Error('useCategories must be used within a CategoryProvider');
    }
    return context;
};
