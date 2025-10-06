import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { User } from './types';

const Main = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'login' | 'register'>('login');

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    if (view === 'login') {
      return <Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setView('register')} />;
    }
    return <Register onSwitchToLogin={() => setView('login')} />;
  }

  return <App onLogout={handleLogout} user={currentUser} />;
};


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);