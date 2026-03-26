import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Dumbbell, Mail, Lock, Loader2 } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

export function Auth() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        setSuccessMsg('Check your email for the login link!');
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (error) {
      setErrorMsg(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 relative">
      <div className="text-center mb-10 animate-in slide-in-from-top-4 duration-500 relative z-10">
        <h1 className="text-5xl font-extrabold italic tracking-widest text-white uppercase neon-text-green flex items-center justify-center gap-4">
          <Dumbbell className="text-[#39ff14]" size={48} />
          Gym Tracker
        </h1>
        <p className="text-gray-400 mt-4 text-lg font-medium tracking-wide">Sync your gains to the cloud</p>
      </div>

      <Card className="w-full max-w-md p-8 border-[#39ff14]/30 shadow-[0_0_30px_rgba(57,255,20,0.1)] relative z-10 animate-in zoom-in-95 duration-500">
        <h2 className="text-2xl font-bold text-white mb-6">
          {isSignUp ? 'Create an Account' : 'Welcome Back'}
        </h2>

        {errorMsg && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-6 text-sm">
            {errorMsg}
          </div>
        )}
        
        {successMsg && (
          <div className="bg-[#39ff14]/10 border border-[#39ff14]/50 text-[#39ff14] p-3 rounded-lg mb-6 text-sm">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleAuth} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-400">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <Mail size={18} />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#39ff14] focus:ring-1 focus:ring-[#39ff14] transition-all"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-400">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500">
                <Lock size={18} />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#39ff14] focus:ring-1 focus:ring-[#39ff14] transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full py-4 mt-2 text-lg" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" size={24} /> : (isSignUp ? 'Sign Up' : 'Log In')}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-gray-400 hover:text-[#39ff14] transition-colors"
          >
            {isSignUp ? 'Already have an account? Log In' : "Don't have an account? Sign Up"}
          </button>
        </div>
      </Card>
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
        <div className="w-[800px] h-[800px] bg-[#39ff14]/5 rounded-full blur-3xl absolute -top-40 -right-40"></div>
        <div className="w-[600px] h-[600px] bg-[#ff5e00]/5 rounded-full blur-3xl absolute -bottom-40 -left-20"></div>
      </div>
    </div>
  );
}
