import { useState, useEffect } from 'react';
import axios from 'axios';
import AuthForm from './components/AuthForm';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      fetchCurrentUser(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchCurrentUser = async (token) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/auth/me`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setCurrentUser(response.data.user);
        setIsLoggedIn(true);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      localStorage.removeItem('authToken');
      setIsLoggedIn(false);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('authToken');
      await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('authToken');
      setIsLoggedIn(false);
      setCurrentUser(null);
      setIsLoginMode(true);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      {isLoggedIn ? (
        <div className="dashboard">
          <div className="dashboard-container">
            <div className="user-card">
              <h1>Welcome, {currentUser?.name}!</h1>
              <div className="user-info">
                <p>
                  <strong>Email:</strong> {currentUser?.email}
                </p>
                <p>
                  <strong>User ID:</strong> {currentUser?.id}
                </p>
              </div>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
            <div className="info-card">
              <h2>Protected Route Accessed</h2>
              <p>
                You have successfully authenticated and can now access protected routes
                and resources.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <AuthForm
            isLogin={isLoginMode}
            onSuccess={handleAuthSuccess}
          />
          <div className="toggle-auth">
            <p>
              {isLoginMode ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setIsLoginMode(!isLoginMode)}
                className="toggle-btn"
              >
                {isLoginMode ? 'Register' : 'Login'}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
