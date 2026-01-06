import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getUserFavorites, createUserFavorite, deleteUserFavorite } from '@/ecar-backend/services';

interface FavoritesContextType {
    favorites: number[]; // List of article IDs
    favoriteItems: any[]; // List of full favorite objects (for Favorites screen)
    addFavorite: (articleId: number) => Promise<void>;
    removeFavorite: (articleId: number) => Promise<void>;
    isFavorite: (articleId: number) => boolean;
    isLoading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [favorites, setFavorites] = useState<number[]>([]);
    const [favoriteItems, setFavoriteItems] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (user) {
            loadFavorites();
        } else {
            setFavorites([]);
            setFavoriteItems([]);
        }
    }, [user]);

    const loadFavorites = async () => {
        if (!user) return;
        setIsLoading(true);
        try {
            const data = await getUserFavorites(user.id);
            setFavoriteItems(data);
            setFavorites(data.map((item: any) => item.id_article));
        } catch (error) {
            console.error('Error loading favorites:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const addFavorite = async (articleId: number) => {
        if (!user) return;
        // Optimistic update
        setFavorites(prev => [...prev, articleId]);
        
        try {
            const newItem = await createUserFavorite(user.id, articleId);
            if (newItem) {
                // Refresh list to get full object properties if needed, or append partially
                // For simplicity and correctness, better to re-fetch or append result
                // But getUserFavorites returns structure with joins. 
                // Let's just reload to be safe, or manage state carefully.
                // Simple approach: reload
                loadFavorites(); 
            }
        } catch (error) {
            console.error('Error adding favorite:', error);
            // Revert on error
            setFavorites(prev => prev.filter(id => id !== articleId));
        }
    };

    const removeFavorite = async (articleId: number) => {
        if (!user) return;
        
        // Optimistic update
        setFavorites(prev => prev.filter(id => id !== articleId));
        setFavoriteItems(prev => prev.filter(item => item.id_article !== articleId));

        try {
            await deleteUserFavorite(user.id, articleId);
        } catch (error) {
            console.error('Error removing favorite:', error);
            // Revert - requires reloading really
            loadFavorites(); 
        }
    };

    const isFavorite = (articleId: number) => {
        return favorites.includes(articleId);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, favoriteItems, addFavorite, removeFavorite, isFavorite, isLoading }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
}
