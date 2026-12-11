import { createContext, useContext, useState, useEffect } from 'react';
import { apiRequest } from '../api';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('nova_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [cartItems, setCartItems] = useState([]);
  const [addedPopup, setAddedPopup] = useState(null);
  const [authPopup, setAuthPopup] = useState(null);

  const fetchCart = async () => {
    if (!localStorage.getItem('nova_token')) {
      setCartItems([]);
      return;
    }
    try {
      const data = await apiRequest('/cart');
      setCartItems(data.items || []);
    } catch {
      setCartItems([]);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const loginUser = (token, userData, mode = 'login') => {
    localStorage.setItem('nova_token', token);
    localStorage.setItem('nova_user', JSON.stringify(userData));
    setUser(userData);
    setAuthPopup({
      type: mode, // 'login' | 'register'
      name: userData.name,
    });
  };

  const logoutUser = (showPopup = true) => {
    const prevName = user?.name || '';
    localStorage.removeItem('nova_token');
    localStorage.removeItem('nova_user');
    setUser(null);
    setCartItems([]);
    if (showPopup) {
      setAuthPopup({
        type: 'logout',
        name: prevName,
      });
    }
  };

  const closeAuthPopup = () => {
    setAuthPopup(null);
  };

  const showAddedPopup = (product, quantity = 1) => {
    setAddedPopup({ product, quantity });
  };

  const closeAddedPopup = () => {
    setAddedPopup(null);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        user,
        loginUser,
        logoutUser,
        cartItems,
        fetchCart,
        cartCount,
        addedPopup,
        showAddedPopup,
        closeAddedPopup,
        authPopup,
        closeAuthPopup,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
