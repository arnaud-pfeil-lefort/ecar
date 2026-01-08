import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { 
    getOrders, 
    createOrder, 
    deleteOrder,
    getOrderDetails, 
    createOrderDetail, 
    updateOrderDetail, 
    deleteOrderDetail,
    getPost 
} from '@/ecar-backend/services';

interface CartItem {
    id: string;
    id_article: number;
    id_order: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
}

interface CartContextType {
    cartItems: CartItem[];
    currentOrderId: number | null;
    addToCart: (articleId: number) => Promise<void>;
    removeFromCart: (articleId: number) => Promise<void>;
    updateQuantity: (articleId: number, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
    isInCart: (articleId: number) => boolean;
    getTotal: () => number;
    isLoading: boolean;
    refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [currentOrderId, setCurrentOrderId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const loadCart = useCallback(async () => {
        if (!user) {
            setCartItems([]);
            setCurrentOrderId(null);
            return;
        }

        setIsLoading(true);
        try {
            // Get all orders for user and find the current/pending one
            const orders = await getOrders();
            const userOrders = orders.filter((order: any) => order.id_user === user.id);
            
            // Use the most recent order as the "cart"
            const pendingOrder = userOrders.length > 0 ? userOrders[userOrders.length - 1] : null;
            
            if (pendingOrder) {
                setCurrentOrderId(pendingOrder.id);
                
                // Get order details for this order
                const allDetails = await getOrderDetails();
                const orderDetails = allDetails.filter((detail: any) => detail.id_order === pendingOrder.id);
                
                // Fetch article info for each detail
                const itemsWithInfo = await Promise.all(
                    orderDetails.map(async (detail: any) => {
                        const article = await getPost(String(detail.id_article));
                        return {
                            id: String(detail.id_article),
                            id_article: detail.id_article,
                            id_order: detail.id_order,
                            name: article?.name || 'Article',
                            price: parseFloat(article?.price?.replace(/[^\d.]/g, '') || '0'),
                            image: article?.imageUri || 'https://placehold.co/400x300/png?text=No+Image',
                            quantity: detail.quantity || 1
                        };
                    })
                );
                
                setCartItems(itemsWithInfo);
            } else {
                setCartItems([]);
                setCurrentOrderId(null);
            }
        } catch (error) {
            console.error('Error loading cart:', error);
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    useEffect(() => {
        loadCart();
    }, [loadCart]);

    const refreshCart = async () => {
        await loadCart();
    };

    const ensureOrder = async (): Promise<number> => {
        if (currentOrderId) return currentOrderId;
        
        if (!user) throw new Error('User not authenticated');
        
        // Create a new order
        const newOrder = await createOrder(user.id, 0, 0, 0);
        if (newOrder) {
            setCurrentOrderId(newOrder.id);
            return newOrder.id;
        }
        throw new Error('Failed to create order');
    };

    const addToCart = async (articleId: number) => {
        if (!user) return;
        
        try {
            const orderId = await ensureOrder();
            
            // Check if item already in cart
            const existingItem = cartItems.find(item => item.id_article === articleId);
            
            if (existingItem) {
                // Update quantity
                await updateOrderDetail(articleId, orderId, existingItem.quantity + 1);
            } else {
                // Add new item
                await createOrderDetail(articleId, orderId, 1);
            }
            
            await loadCart();
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    };

    const removeFromCart = async (articleId: number) => {
        if (!user || !currentOrderId) return;
        
        try {
            await deleteOrderDetail(articleId, currentOrderId);
            await loadCart();
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    };

    const updateQuantity = async (articleId: number, quantity: number) => {
        if (!user || !currentOrderId) return;
        
        try {
            if (quantity <= 0) {
                await removeFromCart(articleId);
            } else {
                await updateOrderDetail(articleId, currentOrderId, quantity);
                await loadCart();
            }
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const clearCart = async () => {
        if (!user || !currentOrderId) return;
        
        try {
            // Remove all items from the order
            for (const item of cartItems) {
                await deleteOrderDetail(item.id_article, currentOrderId);
            }
            // Delete the order itself
            await deleteOrder(currentOrderId);
            setCartItems([]);
            setCurrentOrderId(null);
        } catch (error) {
            console.error('Error clearing cart:', error);
        }
    };

    const isInCart = (articleId: number): boolean => {
        return cartItems.some(item => item.id_article === articleId);
    };

    const getTotal = (): number => {
        return cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{ 
            cartItems, 
            currentOrderId,
            addToCart, 
            removeFromCart, 
            updateQuantity,
            clearCart,
            isInCart, 
            getTotal,
            isLoading,
            refreshCart
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
