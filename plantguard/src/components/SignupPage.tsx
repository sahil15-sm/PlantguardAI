import { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Eye, EyeOff, UserPlus, ArrowLeft, Check } from 'lucide-react';
import { Language } from '../types';

/* ═══════════════════════════════════════════════════════
   Signup Page — Name, Email, Password, Farm Details
   ═══════════════════════════════════════════════════════ */

interface Props {
  language: Language;
  onSignup: (name: string, email: string, password: string, farmSize?: number, location?: string) => Promise<boolean>;
  onSwitchToLogin: () => void;
  error: string | null;
  clearError: () => void;
  loading: boolean;
}

export default function SignupPage({ language, onSignup, onSwitchToLogin, error, clearError, loading }: Props) {
  const [step, setStep] = useState(1); // 1: account, 2: farm details
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [farmSize, setFarmSize] = useState('');
  const [location, setLocation] = useState('');

  const labels: Record<string, Record<string, string>> = {
    createAccount: { en:'Create Account', hi:'खाता बनाएं', es:'Crear Cuenta', fr:'Créer un Compte', pt:'Criar Conta', de:'Konto Erstellen', ja:'アカウント作成', ko:'계정 만들기', zh:'创建账户', ar:'إنشاء حساب', bn:'অ্যাকাউন্ট তৈরি', ur:'اکاؤنٹ بنائیں' },
    signupSubtitle: { en:'Join PlantGuard AI to protect your crops', hi:'अपनी फसलों की रक्षा के लिए PlantGuard AI से जुड़ें', es:'Únete a PlantGuard AI para proteger tus cultivos', fr:'Rejoignez PlantGuard AI pour protéger vos cultures', pt:'Junte-se ao PlantGuard AI para proteger suas culturas', de:'Treten Sie PlantGuard AI bei, um Ihre Kulturen zu schützen', ja:'作物を守るためにPlantGuard AIに参加', ko:'작물을 보호하기 위해 PlantGuard AI에 가입하세요', zh:'加入PlantGuard AI保护您的作物', ar:'انضم إلى PlantGuard AI لحماية محاصيلك', bn:'আপনার ফসল রক্ষা করতে PlantGuard AI-তে যোগ দিন', ur:'اپنی فصلوں کی حفاظت کے لیے PlantGuard AI میں شامل ہوں' },
    nameLabel: { en:'Full Name', hi:'पूरा नाम', es:'Nombre Completo', fr:'Nom Complet', pt:'Nome Completo', de:'Vollständiger Name', ja:'氏名', ko:'이름', zh:'姓名', ar:'الاسم الكامل', bn:'পুরো নাম', ur:'پورا نام' },
    emailLabel: { en:'Email Address', hi:'ईमेल पता', es:'Correo Electrónico', fr:'Adresse Email', pt:'Endereço de Email', de:'E-Mail-Adresse', ja:'メールアドレス', ko:'이메일 주소', zh:'邮箱地址', ar:'البريد الإلكتروني', bn:'ইমেইল ঠিকানা', ur:'ای میل ایڈریس' },
    passwordLabel: { en:'Password', hi:'पासवर्ड', es:'Contraseña', fr:'Mot de Passe', pt:'Senha', de:'Passwort', ja:'パスワード', ko:'비밀번호', zh:'密码', ar:'كلمة المرور', bn:'পাসওয়ার্ড', ur:'پاس ورڈ' },
    confirmPassword: { en:'Confirm Password', hi:'पासवर्ड की पुष्टि', es:'Confirmar Contraseña', fr:'Confirmer le Mot de Passe', pt:'Confirmar Senha', de:'Passwort Bestätigen', ja:'パスワード確認', ko:'비밀번호 확인', zh:'确认密码', ar:'تأكيد كلمة المرور', bn:'পাসওয়ার্ড নিশ্চিত', ur:'پاس ورڈ کی تصدیق' },
    farmSizeLabel: { en:'Farm Size (hectares)', hi:'खेत का आकार (हेक्टेयर)', es:'Tamaño de la Finca (hectáreas)', fr:'Taille de la Ferme (hectares)', pt:'Tamanho da Fazenda (hectares)', de:'Betriebsgröße (Hektar)', ja:'農場サイズ（ヘクタール）', ko:'농장 크기 (헥타르)', zh:'农场面积（公顷）', ar:'مساحة المزرعة (هكتار)', bn:'খামারের আকার (হেক্টর)', ur:'کھیت کا سائز (ہیکٹر)' },
    locationLabel: { en:'Location', hi:'स्थान', es:'Ubicación', fr:'Emplacement', pt:'Localização', de:'Standort', ja:'場所', ko:'위치', zh:'位置', ar:'الموقع', bn:'অবস্থান', ur:'مقام' },
    nextBtn: { en:'Next', hi:'अगला', es:'Siguiente', fr:'Suivant', pt:'Próximo', de:'Weiter', ja:'次へ', ko:'다음', zh:'下一步', ar:'التالي', bn:'পরবর্তী', ur:'اگلا' },
    createBtn: { en:'Create Account', hi:'खाता बनाएं', es:'Crear Cuenta', fr:'Créer le Compte', pt:'Criar Conta', de:'Konto Erstellen', ja:'アカウント作成', ko:'계정 만들기', zh:'创建账户', ar:'إنشاء حساب', bn:'অ্যাকাউন্ট তৈরি', ur:'اکاؤنٹ بنائیں' },
    haveAccount: { en:'Already have an account?', hi:'पहले से खाता है?', es:'¿Ya tienes cuenta?', fr:'Déjà un compte?', pt:'Já tem conta?', de:'Bereits ein Konto?', ja:'すでにアカウントをお持ちですか？', ko:'이미 계정이 있으신가요?', zh:'已有账户？', ar:'لديك حساب بالفعل؟', bn:'ইতিমধ্যে অ্যাকাউন্ট আছে?', ur:'پہلے سے اکاؤنٹ ہے؟' },
    loginLink: { en:'Sign In', hi:'साइन इन', es:'Iniciar Sesión', fr:'Se Connecter', pt:'Entrar', de:'Anmelden', ja:'サインイン', ko:'로그인', zh:'登录', ar:'تسجيل الدخول', bn:'সাইন ইন', ur:'سائن ان' },
    step1Title: { en:'Account Details', hi:'खाता विवरण', es:'Detalles de la Cuenta', fr:'Détails du Compte', pt:'Detalhes da Conta', de:'Kontodetails', ja:'アカウント詳細', ko:'계정 세부정보', zh:'账户详情', ar:'تفاصيل الحساب', bn:'অ্যাকাউন্ট বিবরণ', ur:'اکاؤنٹ تفصیلات' },
    step2Title: { en:'Farm Details (Optional)', hi:'खेत विवरण (वैकल्पिक)', es:'Detalles de la Finca (Opcional)', fr:'Détails de la Ferme (Optionnel)', pt:'Detalhes da Fazenda (Opcional)', de:'Betriebsdetails (Optional)', ja:'農場詳細（任意）', ko:'농장 세부정보 (선택)', zh:'农场详情（可选）', ar:'تفاصيل المزرعة (اختياري)', bn:'খামারের বিবরণ (ঐচ্ছিক)', ur:'کھیت کی تفصیلات (اختیاری)' },
    passwordMismatch: { en:'Passwords do not match', hi:'पासवर्ड मेल नहीं खाते', es:'Las contraseñas no coinciden', fr:'Les mots de passe ne correspondent pas', pt:'As senhas não coincidem', de:'Passwörter stimmen nicht überein', ja:'パスワードが一致しません', ko:'비밀번호가 일치하지 않습니다', zh:'密码不匹配', ar:'كلمات المرور غير متطابقة', bn:'পাসওয়ার্ড মিলছে না', ur:'پاس ورڈ مماثل نہیں' },
    passwordShort: { en:'Password must be at least 6 characters', hi:'पासवर्ड कम से कम 6 अक्षर का होना चाहिए', es:'La contraseña debe tener al menos 6 caracteres', fr:'Le mot de passe doit contenir au moins 6 caractères', pt:'A senha deve ter pelo menos 6 caracteres', de:'Passwort muss mindestens 6 Zeichen haben', ja:'パスワードは6文字以上必要です', ko:'비밀번호는 6자 이상이어야 합니다', zh:'密码至少6个字符', ar:'يجب أن تكون كلمة المرور 6 أحرف على الأقل', bn:'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে', ur:'پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے' },
  };

  const l = (key: string) => labels[key]?.[language] || labels[key]?.en || key;

  const [localError, setLocalError] = useState('');
  const displayError = error || localError;

  const handleNext = () => {
    setLocalError('');
    if (!name || !email || !password) return;
    if (password.length < 6) { setLocalError(l('passwordShort')); return; }
    if (password !== confirmPassword) { setLocalError(l('passwordMismatch')); return; }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSignup(name, email, password, farmSize ? parseFloat(farmSize) : undefined, location || undefined);
  };

  const passwordStrength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthColors = ['bg-slate-700', 'bg-red-500', 'bg-amber-500', 'bg-emerald-500'];
  const strengthLabels = ['', 'Weak', 'Fair', 'Strong'];

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f0d] p-4">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(22,163,74,0.08),transparent_50%)]" />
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
          <h1 className="text-2xl font-bold text-white">{l('createAccount')}</h1>
          <p className="text-sm text-slate-400 mt-1">{l('signupSubtitle')}</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-6">
          <div className={"flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium " + (step === 1 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-emerald-500/10 text-emerald-400')}>
            {step > 1 ? <Check className="w-3 h-3" /> : <span>1</span>}
            {l('step1Title')}
          </div>
          <div className="flex-1 h-px bg-slate-700" />
          <div className={"px-3 py-1.5 rounded-lg text-xs font-medium " + (step === 2 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500')}>
            2. {l('step2Title')}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/30 shadow-2xl">
          {displayError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm mb-4"
            >
              {displayError}
            </motion.div>
          )}

          {step === 1 ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{l('nameLabel')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rajesh Kumar"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{l('emailLabel')}</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="farmer@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{l('passwordLabel')}</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {/* Strength bar */}
                {password && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1,2,3].map(i => (
                        <div key={i} className={"flex-1 h-1 rounded-full " + (i <= passwordStrength ? strengthColors[passwordStrength] : 'bg-slate-700')} />
                      ))}
                    </div>
                    <p className={"text-[10px] mt-1 " + (passwordStrength >= 2 ? 'text-emerald-400' : 'text-amber-400')}>{strengthLabels[passwordStrength]}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{l('confirmPassword')}</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={l('confirmPassword')}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all"
                />
              </div>

              <button
                onClick={handleNext}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {l('nextBtn')} <ArrowLeft className="w-4 h-4 inline rotate-180" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{l('farmSizeLabel')}</label>
                <input
                  type="number"
                  value={farmSize}
                  onChange={(e) => setFarmSize(e.target.value)}
                  placeholder="e.g. 5"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">{l('locationLabel')}</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Punjab, India"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 font-medium hover:bg-slate-700 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                    />
                  ) : (
                    <><UserPlus className="w-4 h-4" />{l('createBtn')}</>
                  )}
                </button>
              </div>

              <button
                type="submit"
                onClick={handleSubmit}
                className="w-full text-sm text-slate-500 hover:text-slate-300 transition-colors"
              >
                Skip & Create Account
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              {l('haveAccount')}{' '}
              <button
                onClick={onSwitchToLogin}
                className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors"
              >
                {l('loginLink')}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}