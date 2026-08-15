import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import type { Session, User } from '@supabase/supabase-js';

export interface AuthUserProfile {
  id: string;
  email?: string;
  fullName?: string;
  avatarUrl?: string;
}

interface AuthContextType {
  user: AuthUserProfile | null;
  session: Session | null;
  loading: boolean;
  isGuest: boolean;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signUpWithEmail: (email: string, password: string, fullName?: string) => Promise<{ error?: string; message?: string }>;
  signOut: () => Promise<void>;
  continueAsGuest: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const GUEST_STORAGE_KEY = 'flowtask_guest_mode';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isGuest, setIsGuest] = useState<boolean>(() => {
    return localStorage.getItem(GUEST_STORAGE_KEY) === 'true';
  });

  const extractUserProfile = (supabaseUser: User | null): AuthUserProfile | null => {
    if (!supabaseUser) return null;
    const metadata = supabaseUser.user_metadata || {};
    return {
      id: supabaseUser.id,
      email: supabaseUser.email,
      fullName: metadata.full_name || metadata.name || supabaseUser.email?.split('@')[0],
      avatarUrl: metadata.avatar_url,
    };
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    // Obter sessão inicial
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ? extractUserProfile(session.user) : null);
      setLoading(false);
    }).catch(err => {
      console.error('Erro ao recuperar sessão do Supabase:', err);
      setLoading(false);
    });

    // Ouvir alterações no estado de autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
      setUser(currentSession?.user ? extractUserProfile(currentSession.user) : null);
      if (currentSession?.user) {
        setIsGuest(false);
        localStorage.removeItem(GUEST_STORAGE_KEY);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signInWithEmail = async (email: string, password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: 'O Supabase não está configurado neste ambiente.' };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        let msg = 'Erro ao realizar login. Verifique suas credenciais.';
        if (error.message.includes('Invalid login credentials')) {
          msg = 'E-mail ou senha incorretos.';
        } else if (error.message.includes('Email not confirmed')) {
          msg = 'Por favor, confirme seu e-mail antes de fazer login.';
        } else {
          msg = error.message;
        }
        return { error: msg };
      }

      setIsGuest(false);
      localStorage.removeItem(GUEST_STORAGE_KEY);
      return {};
    } catch (err: any) {
      return { error: err?.message || 'Falha de conexão ao autenticar.' };
    }
  };

  const signUpWithEmail = async (email: string, password: string, fullName?: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: 'O Supabase não está configurado neste ambiente.' };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName?.trim() || '',
          },
        },
      });

      if (error) {
        let msg = 'Erro ao cadastrar usuário.';
        if (error.message.includes('User already registered')) {
          msg = 'Este e-mail já está cadastrado. Tente entrar.';
        } else if (error.message.includes('Password should be')) {
          msg = 'A senha deve ter no mínimo 6 caracteres.';
        } else {
          msg = error.message;
        }
        return { error: msg };
      }

      // Se a confirmação de e-mail estiver ativa no Supabase
      if (data.user && !data.session) {
        return {
          message: 'Cadastro realizado com sucesso! Verifique seu e-mail para confirmar sua conta.',
        };
      }

      setIsGuest(false);
      localStorage.removeItem(GUEST_STORAGE_KEY);
      return { message: 'Conta criada e autenticada com sucesso!' };
    } catch (err: any) {
      return { error: err?.message || 'Falha ao processar cadastro.' };
    }
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    setIsGuest(false);
    localStorage.removeItem(GUEST_STORAGE_KEY);
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    localStorage.setItem(GUEST_STORAGE_KEY, 'true');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isGuest,
        signInWithEmail,
        signUpWithEmail,
        signOut,
        continueAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser utilizado dentro de um AuthProvider');
  }
  return context;
};
