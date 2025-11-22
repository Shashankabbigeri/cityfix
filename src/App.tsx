import { useState, useEffect } from 'react';
import { AuthPage } from './components/Auth/AuthPage';
import { Navbar } from './components/Layout/Navbar';
import { CitizenDashboard } from './components/Dashboard/CitizenDashboard';
import { AuthorityDashboard } from './components/Dashboard/AuthorityDashboard';
import { AuthorityAnalytics } from './components/Analytics/AuthorityAnalytics';
import { ReportIssue } from './components/Issues/ReportIssue';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user, loading, userRole, isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    if (isAuthenticated && userRole === 'authority') {
      setCurrentView('authority-dashboard');
    } else if (isAuthenticated) {
      setCurrentView('dashboard');
    }
  }, [isAuthenticated, userRole]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage onSuccess={() => setCurrentView('dashboard')} />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <CitizenDashboard onNavigate={setCurrentView} />;
      case 'authority-dashboard':
        return <AuthorityDashboard />;
      case 'report':
        return <ReportIssue />;
      case 'profile':
        return (
          <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <p className="mt-1 text-sm text-gray-900">{user?.user_metadata?.name || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="mt-1 text-sm text-gray-900">{user?.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Account Type</label>
                  <p className="mt-1 text-sm text-gray-900 capitalize">{userRole}</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'analytics':
        return <AuthorityAnalytics />;
      default:
        return userRole === 'authority' ? <AuthorityDashboard /> : <CitizenDashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentView={currentView} onViewChange={setCurrentView} />
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;