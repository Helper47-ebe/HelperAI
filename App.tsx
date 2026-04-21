import React, { useState, useEffect } from 'react';
import { User } from './types';
import Auth from './services/Auth';
import ChatWindow from './components/ChatWindow';
import { auth, onAuthStateChanged } from './firebase';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const newUser: User = {
          uid: firebaseUser.uid,
          username: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          email: firebaseUser.email || '',
          photo: firebaseUser.photoURL || undefined,
          isGuest: false,
        };
        setUser(newUser);
      } else {
        const savedUser = localStorage.getItem('helper_at_47_session');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        } else {
          setUser(null);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    if (newUser.isGuest) {
      localStorage.setItem('helper_at_47_session', JSON.stringify(newUser));
    }
  };

  const handleLogout = async () => {
    if (auth.currentUser) await auth.signOut();
    setUser(null);
    localStorage.removeItem('helper_at_47_session');
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;

  return <ChatWindow user={user!} onLogout={handleLogout} onUpdateUser={setUser} />;
};

export default App;