import { useState } from 'react';
import { AuthPage } from './components/AuthPage';
import { HomeDashboard } from './components/HomeDashboard';
import { getCurrentSession, signOutStudent } from './services/authStorage';
import type { SessionUser } from './types/auth';
import './App.css';

export function App() {
  const [user, setUser] = useState<SessionUser | null>(() => getCurrentSession());

  function handleSignOut() {
    signOutStudent();
    setUser(null);
  }

  if (!user) {
    return <AuthPage onAuthSuccess={setUser} />;
  }

  return <HomeDashboard user={user} onSignOut={handleSignOut} />;
}

export default App;
