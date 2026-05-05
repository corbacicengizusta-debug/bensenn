import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password === 'admin123') {
      localStorage.setItem('admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Hatalı şifre. (İpucu: admin123)');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative font-sans text-slate-900">
      
      <Link to="/" className="absolute top-6 left-6 text-slate-500 hover:text-blue-600 flex items-center gap-2 transition-colors font-semibold text-sm">
        <ArrowLeft size={18} /> Ana Sayfaya Dön
      </Link>

      <div className="w-full max-w-md bg-white border border-slate-200 p-10 rounded-2xl shadow-xl shadow-slate-200/50 relative">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-inner">
          <Lock size={32} strokeWidth={2} />
        </div>
        
        <h1 className="text-2xl font-bold text-center mb-2 font-display">Yönetici Girişi</h1>
        <p className="text-slate-500 text-center text-sm mb-8">Devam etmek için lütfen kimliğinizi doğrulayın.</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Şifreniz" 
              className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
            />
          </div>
          
          {error && <p className="text-red-500 text-sm text-center font-medium bg-red-50 py-2 rounded-lg">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md shadow-blue-500/20 shadow-lg mt-4"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    </div>
  );
}
