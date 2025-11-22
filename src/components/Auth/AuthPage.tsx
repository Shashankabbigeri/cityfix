import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

interface AuthPageProps {
  onSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="relative min-h-screen gradient-surface animate-gradient overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Floating gradient blobs */}
      <div className="pointer-events-none absolute -top-20 -left-10 w-72 h-72 bg-brand-300/50 rounded-full blur-3xl animate-blob"></div>
      <div className="pointer-events-none absolute -bottom-24 -right-10 w-80 h-80 bg-accent-300/50 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="pointer-events-none absolute top-1/2 -translate-y-1/2 -right-16 w-60 h-60 bg-brand-200/50 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="relative max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-accent-600 mb-2 drop-shadow-sm">CivicConnect</h1>
          <h2 className="text-2xl font-bold text-gray-900">
            {isLogin ? 'Welcome Back' : 'Join Our Community'}
          </h2>
          <p className="text-gray-600 mt-2">
            {isLogin 
              ? 'Sign in to track your civic issues and make your voice heard' 
              : 'Create an account to start reporting civic issues in your area'
            }
          </p>
        </div>

        <div className="glass card-hover rounded-xl p-8">
          {isLogin ? (
            <LoginForm
              onSuccess={onSuccess}
              onToggleMode={() => setIsLogin(false)}
            />
          ) : (
            <RegisterForm
              onSuccess={onSuccess}
              onToggleMode={() => setIsLogin(true)}
            />
          )}
        </div>

        <div className="text-center text-sm text-gray-600">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
        </div>
      </div>
    </div>
  );
};