import { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Eye, EyeOff, LogIn, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { t } from '../data/translations';

/* ═══════════════════════════════════════════════════════
   Login Page — Email/Password + Demo Account
   ═══════════════════════════════════════════════════════ */

interface Props {
  language: Language;
  onLogin: (email: string, password: string) => Promise<boolean>;
  onSwitchToSignup: () => void;
  error: string | null;
  clearError: () => void;
  loading: boolean;
}

export default function LoginPage({ language, onLogin, onSwitchToSignup, error, clearError, loading }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onLogin(email, password);
  };

  const fillDemo = () => {
    setEmail('demo@plantguard.ai');
    setPassword('demo123');
    clearError();
  };

  const labels: Record<string, Record<string, string>> = {
    welcomeBack: { en:'Welcome Back', hi:'वापसी पर स्वागत', es:'Bienvenido de Nuevo', fr:'Bon Retour', pt:'Bem-vindo de Volta', de:'Willkommen Zurück', ja:'おかえりなさい', ko:'다시 오신 것을 환영합니다', zh:'欢迎回来', ar:'مرحباً بعودتك', bn:'স্বাগতম', ur:'خوش آمدید' },
    loginSubtitle: { en:'Sign in to your PlantGuard account', hi:'अपने PlantGuard खाते में साइन इन करें', es:'Inicia sesión en tu cuenta', fr:'Connectez-vous à votre compte', pt:'Entre na sua conta', de:'Melden Sie sich an', ja:'アカウントにサインイン', ko:'계정에 로그인', zh:'登录您的账户', ar:'سجل الدخول إلى حسابك', bn:'আপনার অ্যাকাউন্টে সাইন ইন করুন', ur:'اپنے اکاؤنٹ میں سائن ان کریں' },
    emailLabel: { en:'Email Address', hi:'ईमेल पता', es:'Correo Electrónico', fr:'Adresse Email', pt:'Endereço de Email', de:'E-Mail-Adresse', ja:'メールアドレス', ko:'이메일 주소', zh:'邮箱地址', ar:'البريد الإلكتروني', bn:'ইমেইল ঠিকানা', ur:'ای میل ایڈریس' },
    passwordLabel: { en:'Password', hi:'पासवर्ड', es:'Contraseña', fr:'Mot de Passe', pt:'Senha', de:'Passwort', ja:'パスワード', ko:'비밀번호', zh:'密码', ar:'كلمة المرور', bn:'পাসওয়ার্ড', ur:'پاس ورڈ' },
    loginBtn: { en:'Sign In', hi:'साइन इन', es:'Iniciar Sesión', fr:'Se Connecter', pt:'Entrar', de:'Anmelden', ja:'サインイン', ko:'로그인', zh:'登录', ar:'تسجيل الدخول', bn:'সাইন ইন', ur:'سائن ان' },
    noAccount: { en:"Don't have an account?", hi:'क्या आपके पास खाता नहीं है?', es:'¿No tienes cuenta?', fr:'Pas de compte?', pt:'Não tem conta?', de:'Kein Konto?', ja:'アカウントをお持ちでないですか？', ko:'계정이 없으신가요?', zh:'没有账户？', ar:'ليس لديك حساب؟', bn:'অ্যাকাউন্ট নেই?', ur:'کیا اکاؤنٹ نہیں ہے؟' },
    signupLink: { en:'Create Account', hi:'खाता बनाएं', es:'Crear Cuenta', fr:'Créer un Compte', pt:'Criar Conta', de:'Konto Erstellen', ja:'アカウント作成', ko:'계정 만들기', zh:'创建账户', ar:'إنشاء حساب', bn:'অ্যাকাউন্ট তৈরি করুন', ur:'اکاؤنٹ بنائیں' },
    orTry: { en:'Or try demo account', hi:'या डेमो खाता आज़माएं', es:'O prueba la cuenta demo', fr:'Ou essayez le compte démo', pt:'Ou tente a conta demo', de:'Oder testen Sie das Demo-Konto', ja:'またはデモアカウントをお試しください', ko:'또는 데모 계정 시도', zh:'或尝试演示账户', ar:'أو جرب الحساب التجريبي', bn:'অথবা ডেমো অ্যাকাউন্ট ব্যবহার করুন', ur:'یا ڈیمو اکاؤنٹ آزمائیں' },
    emailPlaceholder: { en:'farmer@example.com', hi:'किसान@उदाहरण.com', es:'agricult@ejemplo.com', fr:'agricult@exemple.com', pt:'agricult@exemplo.com', de:'bauer@beispiel.de', ja:'farmer@example.com', ko:'farmer@example.com', zh:'farmer@example.com', ar:'farmer@example.com', bn:'farmer@example.com', ur:'farmer@example.com' },
    passwordPlaceholder: { en:'Enter your password', hi:'अपना पासवर्ड दर्ज करें', es:'Ingresa tu contraseña', fr:'Entrez votre mot de passe', pt:'Digite sua senha', de:'Geben Sie Ihr Passwort ein', ja:'パスワードを入力', ko:'비밀번호를 입력하세요', zh:'输入密码', ar:'أدخل كلمة المرور', bn:'পাসওয়ার্ড দিন', ur:'پاس ورڈ درج کریں' },
  };

  const l = (key: string) => labels[key]?.[language] || labels[key]?.en || key;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f0d] p-4">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(22,163,74,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(5,150,105,0.05),transparent_50%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-500/30 mb-4">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">PlantGuard AI</h1>
          <p className="text-sm text-slate-400 mt-1">{l('loginSubtitle')}</p>
        </div>

        {/* Form */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/30 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">{l('emailLabel')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); clearError(); }}
                placeholder={l('emailPlaceholder')}
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">{l('passwordLabel')}</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); clearError(); }}
                  placeholder={l('passwordPlaceholder')}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {loading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  {l('loginBtn')}
                </>
              )}
            </button>
          </form>

          {/* Demo account */}
          <div className="mt-4">
            <button
              onClick={fillDemo}
              className="w-full py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium hover:bg-emerald-500/20 transition-all"
            >
              {l('orTry')} (demo@plantguard.ai / demo123)
            </button>
          </div>

          {/* Switch to signup */}
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              {l('noAccount')}{' '}
              <button
                onClick={onSwitchToSignup}
                className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
              >
                {l('signupLink')} <ArrowRight className="w-3 h-3 inline" />
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}