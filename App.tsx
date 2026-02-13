
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QuoteForm from './components/QuoteForm';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';

// Credenciais de acesso (Conforme solicitado pelo usuário)
const ADMIN_USER = "Jon";
const ADMIN_PASS = "Deus@2026";

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<'public' | 'admin'>('public');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Estados para o formulário de login
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Verificar se já existe uma sessão ativa (opcional)
    const session = localStorage.getItem('gru_garage_auth');
    if (session === 'true') setIsAuthenticated(true);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setView('admin');
      } else {
        setView('public');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser === ADMIN_USER && loginPass === ADMIN_PASS) {
      setIsAuthenticated(true);
      setLoginError(false);
      localStorage.setItem('gru_garage_auth', 'true');
    } else {
      setLoginError(true);
      // Feedback visual de erro
      setTimeout(() => setLoginError(false), 3000);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('gru_garage_auth');
    setView('public');
    window.location.hash = '';
  };

  // Renderização do Painel Administrativo (Protegido)
  if (view === 'admin') {
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 relative overflow-hidden">
          {/* Background decorativo */}
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-yellow-500/5 blur-[120px] rounded-full"></div>
          
          <div className="w-full max-w-md relative z-10">
            <div className="text-center mb-8">
               <div className="flex flex-col items-center mb-6">
                <span className="text-4xl font-display font-bold tracking-tighter text-yellow-500 uppercase italic leading-none">Gru</span>
                <span className="text-2xl font-display font-bold tracking-tighter text-white uppercase italic leading-none">Garage</span>
              </div>
              <h2 className="text-xl font-black text-white uppercase italic tracking-widest">Acesso Restrito</h2>
              <p className="text-zinc-500 text-sm mt-2 uppercase tracking-tight">Painel Administrativo Interno</p>
            </div>

            <form onSubmit={handleLogin} className="bg-zinc-900 border border-zinc-800 p-8 rounded-[32px] shadow-2xl space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Usuário</label>
                <input 
                  type="text"
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  placeholder="Seu usuário"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-5 py-3 text-white focus:border-yellow-500 outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Senha</label>
                <input 
                  type="password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-5 py-3 text-white focus:border-yellow-500 outline-none transition-all"
                  required
                />
              </div>

              {loginError && (
                <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-lg text-red-500 text-[10px] font-bold uppercase tracking-widest text-center animate-shake">
                  Credenciais Inválidas
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-4 bg-yellow-500 hover:bg-yellow-600 text-black font-black uppercase italic rounded-xl transition-all shadow-xl shadow-yellow-900/20"
              >
                Entrar no Sistema
              </button>

              <button 
                type="button"
                onClick={() => { setView('public'); window.location.hash = ''; }}
                className="w-full text-zinc-600 hover:text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em] transition-colors"
              >
                Voltar para o Site
              </button>
            </form>
          </div>
        </div>
      );
    }

    // Painel Dashboard após Login
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col">
        <nav className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
           <div className="flex flex-col -space-y-1">
              <span className="text-xl font-display font-bold tracking-tighter text-yellow-500 uppercase italic leading-none">Gru</span>
              <span className="text-sm font-display font-bold tracking-tighter text-white uppercase italic leading-none">Garage</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="hidden md:block text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Sessão Ativa: {ADMIN_USER}
              </span>
              <button onClick={handleLogout} className="text-xs font-black uppercase italic text-zinc-500 hover:text-red-500 transition-colors">
                Finalizar Sessão
              </button>
            </div>
        </nav>
        <AdminDashboard />
      </div>
    );
  }

  // Renderização da parte Pública do Site
  return (
    <div className="min-h-screen flex flex-col scroll-smooth selection:bg-yellow-500 selection:text-black">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow">
        <section id="inicio">
          <Hero />
        </section>
        
        <section id="servicos" className="py-24 bg-zinc-900 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"></div>
          <Services />
        </section>
        
        <section id="contato" className="py-24 bg-zinc-950">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 uppercase tracking-tighter italic">
                Agende sua <span className="text-yellow-500 underline decoration-8 underline-offset-8">Avaliação</span>
              </h2>
              <p className="text-zinc-400 text-xl max-w-2xl mx-auto leading-relaxed">
                Relate os sintomas do seu veículo. Nossa IA treinada pelo Mestre Gru fará um diagnóstico preliminar instantâneo.
              </p>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>
      
      <Footer onAdminClick={() => { setView('admin'); window.location.hash = 'admin'; }} />
    </div>
  );
};

export default App;
