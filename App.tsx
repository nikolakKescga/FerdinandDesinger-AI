import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ImageGeneratorPage from './components/ImageGeneratorPage';
import AdminPage from './components/AdminPage';

type Page = 'login' | 'register' | 'generator' | 'admin';

const App: React.FC = () => {
    const { 
        currentUser, 
        login, 
        logout, 
        register, 
        deductCredits, 
        getAllUsers, 
        toggleProStatus, 
        toggleBanStatus,
        addCredits
    } = useAuth();
    
    // Page state to handle navigation that isn't tied to auth status (e.g. login vs register)
    const [currentPage, setCurrentPage] = useState<Page>('login');

    const handleLogout = () => {
        logout();
        // After logout, currentUser becomes null, so we'll fall through to login/register pages.
        // Set page to login explicitly.
        setCurrentPage('login');
    };

    if (currentUser) {
        // If a user is logged in, decide which page to show
        if (currentPage === 'admin' && currentUser.role === 'admin') {
            return (
                <AdminPage 
                    onBack={() => setCurrentPage('generator')}
                    getAllUsers={getAllUsers}
                    toggleProStatus={toggleProStatus}
                    toggleBanStatus={toggleBanStatus}
                    addCredits={addCredits}
                />
            );
        }
        
        // Default to generator page for any logged-in user
        return (
            <ImageGeneratorPage 
                user={currentUser} 
                onLogout={handleLogout}
                onNavigateToAdmin={() => setCurrentPage('admin')}
                deductCredits={deductCredits}
            />
        );
    } else {
        // If no user is logged in, show login or register
        if (currentPage === 'register') {
            return (
                <RegisterPage 
                    onRegister={register} 
                    onNavigateLogin={() => setCurrentPage('login')} 
                />
            );
        }
        
        // Default to login page
        return (
            <LoginPage 
                onLogin={login} 
                onNavigateRegister={() => setCurrentPage('register')} 
            />
        );
    }
};

export default App;
