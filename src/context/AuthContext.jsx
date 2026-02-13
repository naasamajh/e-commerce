import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for logged-in user on mount
    const storedUser = localStorage.getItem('demigod_currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('demigod_users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
          const { password, ...userWithoutPassword } = foundUser; // Don't store password in session
          setUser(userWithoutPassword);
          localStorage.setItem('demigod_currentUser', JSON.stringify(userWithoutPassword));
          resolve(userWithoutPassword);
        } else {
          reject('Invalid credentials or user not found.');
        }
      }, 800);
    });
  };

  const register = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('demigod_users') || '[]');
        if (users.find(u => u.email === userData.email)) {
          reject('Email already exists.');
          return;
        }
        
        const newUser = { ...userData, id: Date.now().toString(), joinedDate: new Date().toISOString() };
        users.push(newUser);
        localStorage.setItem('demigod_users', JSON.stringify(users));
        
        // Auto-login after register
        const { password, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        localStorage.setItem('demigod_currentUser', JSON.stringify(userWithoutPassword));
        resolve(userWithoutPassword);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('demigod_currentUser');
  };

  const updateUser = (updatedData) => {
     setUser(prev => {
         const newProfile = { ...prev, ...updatedData };
         localStorage.setItem('demigod_currentUser', JSON.stringify(newProfile));
         
         // Update in the "database" too
         const users = JSON.parse(localStorage.getItem('demigod_users') || '[]');
         const newUsersList = users.map(u => u.id === prev.id ? { ...u, ...updatedData } : u);
         localStorage.setItem('demigod_users', JSON.stringify(newUsersList));
         
         return newProfile;
     });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
