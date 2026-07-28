import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    id: 'u001',
    name: 'Ahmed Al-Farsi',
    email: 'ahmed@example.com',
    avatar: 'https://i.pravatar.cc/80?img=11',
    role: 'user', // 'user' | 'owner' | 'admin'
    savedRestaurants: ['r001', 'r003', 'r007'],
    reviewCount: 18,
    visitedCount: 12,
    contributionPoints: 840,
  });

  const [savedRestaurants, setSavedRestaurants] = useState(['r001', 'r003', 'r007']);

  const toggleSave = (restaurantId) => {
    setSavedRestaurants(prev =>
      prev.includes(restaurantId)
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  const isSaved = (restaurantId) => savedRestaurants.includes(restaurantId);

  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AppContext.Provider value={{ user, setUser, savedRestaurants, toggleSave, isSaved, toast, showToast }}>
      {children}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✓' : '✕'} {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
