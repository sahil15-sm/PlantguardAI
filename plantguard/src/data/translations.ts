import { Language } from '../types';

/* ═══════════════════════════════════════════════════════
   i18n — 12 Languages Complete Translation System
   Supports: EN, HI, ES, FR, PT, DE, JA, KO, ZH, AR, BN, UR
   RTL: Arabic (ar), Urdu (ur)
   ═══════════════════════════════════════════════════════ */

export const translations: Record<string, Record<string, string>> = {
  // ─── NAVIGATION ───
  appTitle: {
    en: 'PlantGuard AI', hi: 'प्लांटगार्ड AI', es: 'PlantGuard AI',
    fr: 'PlantGuard AI', pt: 'PlantGuard AI', de: 'PlantGuard AI',
    ja: 'プラントガードAI', ko: '플랜트가드 AI', zh: '植物卫士AI',
    ar: 'حارس النبات AI', bn: 'প্লান্টগার্ড AI', ur: 'پلانٹ گارڈ AI'
  },
  appSubtitle: {
    en: 'AI-Powered Plant Disease Detection', hi: 'AI-संचालित पौध रोग पहचान', es: 'Detección de Enfermedades con IA',
    fr: 'Détection de Maladies des Plantes par IA', pt: 'Detecção de Doenças de Plantas por IA', de: 'KI-gestützte Pflanzenkrankheitserkennung',
    ja: 'AI搭載植物病気検出', ko: 'AI 기반 식물 질병 감지', zh: 'AI驱动的植物病害检测',
    ar: 'كشف أمراض النباتات بالذكاء الاصطناعي', bn: 'AI-চালিত উদ্ভিদ রোগ সনাক্তকরণ', ur: 'AI سے چلنے والا پودوں کی بیماری کی تشخیص'
  },
  detect: {
    en: 'Detect', hi: 'पहचानें', es: 'Detectar', fr: 'Détecter', pt: 'Detectar', de: 'Erkennen',
    ja: '検出', ko: '감지', zh: '检测', ar: 'كشف', bn: 'সনাক্ত করুন', ur: 'تشخیص'
  },
  dashboard: {
    en: 'Dashboard', hi: 'डैशबोर्ड', es: 'Panel', fr: 'Tableau de bord', pt: 'Painel', de: 'Dashboard',
    ja: 'ダッシュボード', ko: '대시보드', zh: '仪表板', ar: 'لوحة القيادة', bn: 'ড্যাশবোর্ড', ur: 'ڈیش بورڈ'
  },
  history: {
    en: 'History', hi: 'इतिहास', es: 'Historial', fr: 'Historique', pt: 'Histórico', de: 'Verlauf',
    ja: '履歴', ko: '기록', zh: '历史', ar: 'السجل', bn: 'ইতিহাস', ur: 'تاریخ'
  },
  weather: {
    en: 'Weather', hi: 'मौसम', es: 'Clima', fr: 'Météo', pt: 'Clima', de: 'Wetter',
    ja: '天気', ko: '날씨', zh: '天气', ar: 'الطقس', bn: 'আবহাওয়া', ur: 'موسم'
  },
  map: {
    en: 'Map', hi: 'मानचित्र', es: 'Mapa', fr: 'Carte', pt: 'Mapa', de: 'Karte',
    ja: 'マップ', ko: '지도', zh: '地图', ar: 'خريطة', bn: 'মানচিত্র', ur: 'نقشہ'
  },
  chat: {
    en: 'Expert', hi: 'विशेषज्ञ', es: 'Experto', fr: 'Expert', pt: 'Especialista', de: 'Experte',
    ja: '専門家', ko: '전문가', zh: '专家', ar: 'خبير', bn: 'বিশেষজ্ঞ', ur: 'ماہر'
  },
  encyclopedia: {
    en: 'Encyclopedia', hi: 'विश्वकोष', es: 'Enciclopedia', fr: 'Encyclopédie', pt: 'Enciclopédia', de: 'Enzyklopädie',
    ja: '百科事典', ko: '백과사전', zh: '百科全书', ar: 'موسوعة', bn: 'বিশ্বকোষ', ur: 'انسائیکلوپیڈیا'
  },
  settings: {
    en: 'Settings', hi: 'सेटिंग्स', es: 'Ajustes', fr: 'Paramètres', pt: 'Configurações', de: 'Einstellungen',
    ja: '設定', ko: '설정', zh: '设置', ar: 'الإعدادات', bn: 'সেটিংস', ur: 'ترتیبات'
  },
  profile: {
    en: 'Profile', hi: 'प्रोफ़ाइल', es: 'Perfil', fr: 'Profil', pt: 'Perfil', de: 'Profil',
    ja: 'プロフィール', ko: '프로필', zh: '个人资料', ar: 'الملف الشخصي', bn: 'প্রোফাইল', ur: 'پروفائل'
  },

  // ─── UPLOAD ───
  uploadTitle: {
    en: 'Upload Plant Image', hi: 'पौधे की छवि अपलोड करें', es: 'Subir Imagen', fr: 'Télécharger Image', pt: 'Carregar Imagem', de: 'Bild hochladen',
    ja: '植物画像をアップロード', ko: '식물 이미지 업로드', zh: '上传植物图片', ar: 'رفع صورة النبات', bn: 'উদ্ভিদ ছবি আপলোড করুন', ur: 'پودے کی تصویر اپلوڈ کریں'
  },
  uploadSubtitle: {
    en: 'Take a photo or upload an image of the affected plant leaf', hi: 'प्रभावित पौधे की पत्ती की फोटो लें या छवि अपलोड करें', es: 'Toma una foto o sube una imagen de la hoja afectada',
    fr: 'Prenez une photo ou téléchargez une image de la feuille affectée', pt: 'Tire uma foto ou carregue uma imagem da folha afetada', de: 'Machen Sie ein Foto oder laden Sie ein Bild des betroffenen Blattes hoch',
    ja: '被害を受けた葉の写真を撮るか画像をアップロード', ko: '영향을 받은 잎의 사진을 찍거나 이미지를 업로드하세요', zh: '拍摄受影响叶片的照片或上传图片',
    ar: 'التقط صورة أو ارفع صورة للورقة المتأثرة', bn: 'আক্রান্ত পাতার ছবি তুলুন বা আপলোড করুন', ur: 'متاثرہ پتے کی تصویر لیں یا اپلوڈ کریں'
  },
  dragDrop: {
    en: 'Drag & drop your image here', hi: 'अपनी छवि यहाँ खींचें और छोड़ें', es: 'Arrastra y suelta tu imagen aquí',
    fr: 'Glissez et déposez votre image ici', pt: 'Arraste e solte sua imagem aqui', de: 'Ziehen Sie Ihr Bild hierher',
    ja: '画像をここにドラッグ＆ドロップ', ko: '이미지를 여기에 드래그 앤 드롭', zh: '将图片拖放到此处',
    ar: 'اسحب وأفلت صورتك هنا', bn: 'আপনার ছবি এখানে টেনে আনুন', ur: 'اپنی تصویر یہاں گھسیٹیں اور چھوڑیں'
  },
  or: {
    en: 'or', hi: 'या', es: 'o', fr: 'ou', pt: 'ou', de: 'oder',
    ja: 'または', ko: '또는', zh: '或', ar: 'أو', bn: 'বা', ur: 'یا'
  },
  browseFiles: {
    en: 'Browse Files', hi: 'फ़ाइलें ब्राउज़ करें', es: 'Buscar Archivos', fr: 'Parcourir', pt: 'Procurar Arquivos', de: 'Dateien durchsuchen',
    ja: 'ファイルを選択', ko: '파일 찾아보기', zh: '浏览文件', ar: 'تصفح الملفات', bn: 'ফাইল ব্রাউজ করুন', ur: 'فائلیں براؤز کریں'
  },
  cameraCapture: {
    en: 'Camera Capture', hi: 'कैमरा कैप्चर', es: 'Captura de Cámara', fr: 'Capture Caméra', pt: 'Captura de Câmera', de: 'Kameraaufnahme',
    ja: 'カメラキャプチャ', ko: '카메라 캡처', zh: '相机拍摄', ar: 'التقاط بالكاميرا', bn: 'ক্যামেরা ক্যাপচার', ur: 'کیمرہ کیپچر'
  },
  batchUpload: {
    en: 'Batch Upload', hi: 'बैच अपलोड', es: 'Carga por Lote', fr: 'Chargement par Lot', pt: 'Carregamento em Lote', de: 'Stapelupload',
    ja: '一括アップロード', ko: '일괄 업로드', zh: '批量上传', ar: 'رفع دفعي', bn: 'ব্যাচ আপলোড', ur: 'بیچ اپلوڈ'
  },

  // ─── ANALYSIS ───
  analyzing: {
    en: 'Analyzing with AI...', hi: 'AI से विश्लेषण हो रहा है...', es: 'Analizando con IA...',
    fr: 'Analyse par IA en cours...', pt: 'Analisando com IA...', de: 'KI-Analyse läuft...',
    ja: 'AIで分析中...', ko: 'AI 분석 중...', zh: 'AI分析中...',
    ar: 'جاري التحليل بالذكاء الاصطناعي...', bn: 'AI দিয়ে বিশ্লেষণ হচ্ছে...', ur: 'AI کے ساتھ تجزیہ ہو رہا ہے...'
  },
  detected: {
    en: 'Disease Detected', hi: 'रोग पहचाना गया', es: 'Enfermedad Detectada', fr: 'Maladie Détectée', pt: 'Doença Detectada', de: 'Krankheit Erkannt',
    ja: '病気が検出されました', ko: '질병 감지됨', zh: '检测到病害', ar: 'تم اكتشاف المرض', bn: 'রোগ সনাক্ত হয়েছে', ur: 'بیماری کی تشخیص ہوئی'
  },
  healthy: {
    en: 'Plant is Healthy!', hi: 'पौधा स्वस्थ है!', es: '¡La Planta está Sana!', fr: 'La Plante est Saine!', pt: 'A Planta está Saudável!', de: 'Pflanze ist Gesund!',
    ja: '植物は健康です！', ko: '식물이 건강합니다!', zh: '植物健康！', ar: 'النبات صحي!', bn: 'উদ্ভিদ সুস্থ!', ur: 'پودہ صحت مند ہے!'
  },
  confidence: {
    en: 'Confidence', hi: 'विश्वास', es: 'Confianza', fr: 'Confiance', pt: 'Confiança', de: 'Konfidenz',
    ja: '信頼度', ko: '신뢰도', zh: '置信度', ar: 'الثقة', bn: 'নির্ভরতা', ur: 'اعتماد'
  },
  healthScore: {
    en: 'Health Score', hi: 'स्वास्थ्य स्कोर', es: 'Puntuación de Salud', fr: 'Score de Santé', pt: 'Pontuação de Saúde', de: 'Gesundheitswert',
    ja: '健康スコア', ko: '건강 점수', zh: '健康评分', ar: 'درجة الصحة', bn: 'স্বাস্থ্য স্কোর', ur: 'صحت کا اسکور'
  },

  // ─── SEVERITY ───
  severity: {
    en: 'Severity', hi: 'गंभीरता', es: 'Severidad', fr: 'Sévérité', pt: 'Severidade', de: 'Schweregrad',
    ja: '重症度', ko: '심각도', zh: '严重程度', ar: 'الشدة', bn: 'তীব্রতা', ur: 'شدت'
  },
  mild: {
    en: 'Mild', hi: 'हल्का', es: 'Leve', fr: 'Légère', pt: 'Leve', de: 'Leicht',
    ja: '軽度', ko: '경미', zh: '轻微', ar: 'خفيف', bn: 'হালকা', ur: 'ہلکا'
  },
  moderate: {
    en: 'Moderate', hi: 'मध्यम', es: 'Moderada', fr: 'Modérée', pt: 'Moderada', de: 'Mäßig',
    ja: '中等度', ko: '보통', zh: '中等', ar: 'متوسط', bn: 'মাঝারি', ur: 'درمیانہ'
  },
  severe: {
    en: 'Severe', hi: 'गंभीर', es: 'Grave', fr: 'Sévère', pt: 'Grave', de: 'Schwer',
    ja: '重度', ko: '심각', zh: '严重', ar: 'شديد', bn: 'মারাত্মক', ur: 'شدید'
  },

  // ─── DISEASE INFO ───
  symptoms: {
    en: 'Symptoms', hi: 'लक्षण', es: 'Síntomas', fr: 'Symptômes', pt: 'Sintomas', de: 'Symptome',
    ja: '症状', ko: '증상', zh: '症状', ar: 'الأعراض', bn: 'লক্ষণ', ur: 'علامات'
  },
  treatment: {
    en: 'Treatment', hi: 'उपचार', es: 'Tratamiento', fr: 'Traitement', pt: 'Tratamento', de: 'Behandlung',
    ja: '治療', ko: '치료', zh: '治疗', ar: 'العلاج', bn: 'চিকিৎসা', ur: 'علاج'
  },
  chemical: {
    en: 'Chemical Treatment', hi: 'रासायनिक उपचार', es: 'Tratamiento Químico', fr: 'Traitement Chimique', pt: 'Tratamento Químico', de: 'Chemische Behandlung',
    ja: '化学的治療', ko: '화학적 치료', zh: '化学治疗', ar: 'العلاج الكيميائي', bn: 'রাসায়নিক চিকিৎসা', ur: 'کیمیائی علاج'
  },
  organic: {
    en: 'Organic Remedies', hi: 'जैविक उपचार', es: 'Remedios Orgánicos', fr: 'Remèdes Bio', pt: 'Remédios Orgânicos', de: 'Organische Heilmittel',
    ja: '有機療法', ko: '유기농 치료법', zh: '有机疗法', ar: 'العلاجات العضوية', bn: 'জৈব প্রতিকার', ur: 'نامیاتی علاج'
  },
  preventive: {
    en: 'Preventive Measures', hi: 'निवारक उपाय', es: 'Medidas Preventivas', fr: 'Mesures Préventives', pt: 'Medidas Preventivas', de: 'Vorbeugende Maßnahmen',
    ja: '予防措置', ko: '예방 조치', zh: '预防措施', ar: 'التدابير الوقائية', bn: 'প্রতিরোধমূলক ব্যবস্থা', ur: 'احتیازی تدابیر'
  },
  spreadRate: {
    en: 'Spread Rate', hi: 'फैलाव दर', es: 'Tasa de Propagación', fr: 'Taux de Propagation', pt: 'Taxa de Propagação', de: 'Ausbreitungsrate',
    ja: '蔓延率', ko: '전파율', zh: '传播率', ar: 'معدل الانتشار', bn: 'বিস্তারের হার', ur: 'پھیلاؤ کی شرح'
  },
  affectedParts: {
    en: 'Affected Parts', hi: 'प्रभावित भाग', es: 'Partes Afectadas', fr: 'Parties Affectées', pt: 'Partes Afetadas', de: 'Betroffene Teile',
    ja: '影響を受ける部位', ko: '영향받는 부위', zh: '受影响部位', ar: 'الأجزاء المتأثرة', bn: 'আক্রান্ত অংশ', ur: 'متاثرہ حصے'
  },
  season: {
    en: 'Active Season', hi: 'सक्रिय मौसम', es: 'Temporada Activa', fr: 'Saison Active', pt: 'Estação Ativa', de: 'Aktive Saison',
    ja: '発生時期', ko: '발생 시기', zh: '活跃季节', ar: 'الموسم النشط', bn: 'সক্রিয় ঋতু', ur: 'موسمِ سرگرمی'
  },
  scientificName: {
    en: 'Scientific Name', hi: 'वैज्ञानिक नाम', es: 'Nombre Científico', fr: 'Nom Scientifique', pt: 'Nome Científico', de: 'Wissenschaftlicher Name',
    ja: '学名', ko: '학명', zh: '学名', ar: 'الاسم العلمي', bn: 'বৈজ্ঞানিক নাম', ur: 'سائنسی نام'
  },
  category: {
    en: 'Category', hi: 'श्रेणी', es: 'Categoría', fr: 'Catégorie', pt: 'Categoria', de: 'Kategorie',
    ja: 'カテゴリ', ko: '분류', zh: '类别', ar: 'الفئة', bn: 'বিভাগ', ur: 'زمرہ'
  },
  crop: {
    en: 'Crop', hi: 'फसल', es: 'Cultivo', fr: 'Culture', pt: 'Cultura', de: 'Kultur',
    ja: '作物', ko: '작물', zh: '作物', ar: 'المحصول', bn: 'ফসল', ur: 'فصل'
  },

  // ─── CATEGORIES ───
  fungal: {
    en: 'Fungal', hi: 'कवक', es: 'Fúngico', fr: 'Fongique', pt: 'Fúngico', de: 'Pilzlich',
    ja: '真菌性', ko: '진균성', zh: '真菌性', ar: 'فطري', bn: 'ছত্রাকজনিত', ur: 'فنگل'
  },
  bacterial: {
    en: 'Bacterial', hi: 'जीवाणु', es: 'Bacteriano', fr: 'Bactérien', pt: 'Bacteriano', de: 'Bakteriell',
    ja: '細菌性', ko: '세균성', zh: '细菌性', ar: 'بكتيري', bn: 'ব্যাকটেরিয়াজনিত', ur: 'بیکٹیریل'
  },
  viral: {
    en: 'Viral', hi: 'वायरल', es: 'Viral', fr: 'Viral', pt: 'Viral', de: 'Viral',
    ja: 'ウイルス性', ko: '바이러스성', zh: '病毒性', ar: 'فيروسي', bn: 'ভাইরাসজনিত', ur: 'وائرل'
  },
  pest: {
    en: 'Pest', hi: 'कीट', es: 'Plaga', fr: 'Ravageur', pt: 'Praga', de: 'Schädling',
    ja: '害虫', ko: '해충', zh: '虫害', ar: 'آفة', bn: 'কীট', ur: 'کیڑا'
  },
  nutrient: {
    en: 'Nutrient Deficiency', hi: 'पोषक तत्व की कमी', es: 'Deficiencia de Nutrientes', fr: 'Carence Nutritionnelle', pt: 'Deficiência de Nutrientes', de: 'Nährstoffmangel',
    ja: '栄養欠乏', ko: '영양 결핍', zh: '营养缺乏', ar: 'نقص المغذيات', bn: 'পুষ্টির অভাব', ur: 'غذائی کمی'
  },
  healthyCat: {
    en: 'Healthy', hi: 'स्वस्थ', es: 'Sano', fr: 'Sain', pt: 'Saudável', de: 'Gesund',
    ja: '健康', ko: '건강', zh: '健康', ar: 'صحي', bn: 'সুস্থ', ur: 'صحت مند'
  },

  // ─── LEVELS ───
  low: {
    en: 'Low', hi: 'कम', es: 'Bajo', fr: 'Faible', pt: 'Baixo', de: 'Niedrig',
    ja: '低', ko: '낮음', zh: '低', ar: 'منخفض', bn: 'কম', ur: 'کم'
  },
  medium: {
    en: 'Medium', hi: 'मध्यम', es: 'Medio', fr: 'Moyen', pt: 'Médio', de: 'Mittel',
    ja: '中', ko: '보통', zh: '中', ar: 'متوسط', bn: 'মাঝারি', ur: 'درمیانہ'
  },
  high: {
    en: 'High', hi: 'अधिक', es: 'Alto', fr: 'Élevé', pt: 'Alto', de: 'Hoch',
    ja: '高', ko: '높음', zh: '高', ar: 'مرتفع', bn: 'বেশি', ur: 'زیادہ'
  },

  // ─── WEATHER ───
  temperature: {
    en: 'Temperature', hi: 'तापमान', es: 'Temperatura', fr: 'Température', pt: 'Temperatura', de: 'Temperatur',
    ja: '気温', ko: '온도', zh: '温度', ar: 'درجة الحرارة', bn: 'তাপমাত্রা', ur: 'درجہ حرارت'
  },
  humidity: {
    en: 'Humidity', hi: 'आर्द्रता', es: 'Humedad', fr: 'Humidité', pt: 'Umidade', de: 'Luftfeuchtigkeit',
    ja: '湿度', ko: '습도', zh: '湿度', ar: 'الرطوبة', bn: 'আর্দ্রতা', ur: 'نمی'
  },
  rainfall: {
    en: 'Rainfall', hi: 'वर्षा', es: 'Lluvia', fr: 'Précipitations', pt: 'Chuva', de: 'Niederschlag',
    ja: '降水量', ko: '강수량', zh: '降雨量', ar: 'هطول الأمطار', bn: 'বৃষ্টিপাত', ur: 'بارش'
  },
  windSpeed: {
    en: 'Wind Speed', hi: 'हवा की गति', es: 'Velocidad del Viento', fr: 'Vitesse du Vent', pt: 'Velocidade do Vento', de: 'Windgeschwindigkeit',
    ja: '風速', ko: '풍속', zh: '风速', ar: 'سرعة الرياح', bn: 'বায়ু প্রবাহের গতি', ur: 'ہوا کی رفتار'
  },
  riskFactors: {
    en: 'Risk Factors', hi: 'जोखिम कारक', es: 'Factores de Riesgo', fr: 'Facteurs de Risque', pt: 'Fatores de Risco', de: 'Risikofaktoren',
    ja: 'リスク要因', ko: '위험 요소', zh: '风险因素', ar: 'عوامل الخطر', bn: 'ঝুঁকির কারণ', ur: 'خطرے کے عوامل'
  },
  diseaseRisk: {
    en: 'Disease Risk Level', hi: 'रोग जोखिम स्तर', es: 'Nivel de Riesgo', fr: 'Niveau de Risque', pt: 'Nível de Risco', de: 'Krankheitsrisiko',
    ja: '病害リスク', ko: '질병 위험 수준', zh: '病害风险等级', ar: 'مستوى خطر المرض', bn: 'রোগের ঝুঁকির মাত্রা', ur: 'بیماری کے خطرے کی سطح'
  },
  forecast: {
    en: '7-Day Forecast', hi: '7-दिन का पूर्वानुमान', es: 'Pronóstico de 7 Días', fr: 'Prévisions sur 7 Jours', pt: 'Previsão de 7 Dias', de: '7-Tage-Vorhersage',
    ja: '7日間予報', ko: '7일 예보', zh: '7天预报', ar: 'توقعات 7 أيام', bn: '৭ দিনের পূর্বাভাস', ur: '7 دن کی پیشین گوئی'
  },

  // ─── HISTORY ───
  noHistory: {
    en: 'No analysis history yet. Upload an image to start!', hi: 'अभी तक कोई विश्लेषण इतिहास नहीं। शुरू करने के लिए छवि अपलोड करें!',
    es: 'Sin historial. ¡Sube una imagen para empezar!', fr: 'Pas encore d\'historique. Téléchargez une image pour commencer!',
    pt: 'Sem histórico. Carregue uma imagem para começar!', de: 'Noch keine Historie. Laden Sie ein Bild hoch!',
    ja: '分析履歴がありません。画像をアップロードして始めましょう！', ko: '분석 기록이 없습니다. 이미지를 업로드하세요!',
    zh: '暂无分析历史。上传图片开始！', ar: 'لا يوجد سجل بعد. ارفع صورة للبدء!', bn: 'এখনো বিশ্লেষণ ইতিহাস নেই। শুরু করতে ছবি আপলোড করুন!',
    ur: 'ابھی تک کوئی تجزیہ کی تاریخ نہیں۔ شروع کرنے کے لیے تصویر اپلوڈ کریں!'
  },
  clearHistory: {
    en: 'Clear History', hi: 'इतिहास साफ़ करें', es: 'Borrar Historial', fr: 'Effacer l\'Historique', pt: 'Limpar Histórico', de: 'Verlauf Löschen',
    ja: '履歴をクリア', ko: '기록 삭제', zh: '清除历史', ar: 'مسح السجل', bn: 'ইতিহাস মুছুন', ur: 'تاریخ صاف کریں'
  },
  exportData: {
    en: 'Export Data', hi: 'डेटा निर्यात', es: 'Exportar Datos', fr: 'Exporter les Données', pt: 'Exportar Dados', de: 'Daten Exportieren',
    ja: 'データをエクスポート', ko: '데이터 내보내기', zh: '导出数据', ar: 'تصدير البيانات', bn: 'ডেটা রপ্তানি', ur: 'ڈیٹا برآمد کریں'
  },
  searchHistory: {
    en: 'Search history...', hi: 'इतिहास खोजें...', es: 'Buscar historial...', fr: 'Rechercher...', pt: 'Pesquisar histórico...', de: 'Verlauf suchen...',
    ja: '履歴を検索...', ko: '기록 검색...', zh: '搜索历史...', ar: 'البحث في السجل...', bn: 'ইতিহাস খুঁজুন...', ur: 'تاریخ تلاش کریں...'
  },

  // ─── CHAT ───
  expertChat: {
    en: 'Expert Consultation', hi: 'विशेषज्ञ परामर्श', es: 'Consulta Experta', fr: 'Consultation Expert', pt: 'Consulta Especialista', de: 'Expertenberatung',
    ja: '専門家相談', ko: '전문가 상담', zh: '专家咨询', ar: 'استشارة خبير', bn: 'বিশেষজ্ঞ পরামর্শ', ur: 'ماہر مشورہ'
  },
  typeMessage: {
    en: 'Type your question...', hi: 'अपना प्रश्न लिखें...', es: 'Escribe tu pregunta...', fr: 'Tapez votre question...', pt: 'Digite sua pergunta...', de: 'Stellen Sie Ihre Frage...',
    ja: '質問を入力...', ko: '질문을 입력하세요...', zh: '输入您的问题...', ar: 'اكتب سؤالك...', bn: 'আপনার প্রশ্ন লিখুন...', ur: 'اپنا سوال لکھیں...'
  },
  send: {
    en: 'Send', hi: 'भेजें', es: 'Enviar', fr: 'Envoyer', pt: 'Enviar', de: 'Senden',
    ja: '送信', ko: '보내기', zh: '发送', ar: 'إرسال', bn: 'পাঠান', ur: 'بھیجیں'
  },

  // ─── MAP ───
  diseaseMap: {
    en: 'Disease Spread Map', hi: 'रोग फैलाव मानचित्र', es: 'Mapa de Propagación', fr: 'Carte de Propagation', pt: 'Mapa de Propagação', de: 'Krankheitsverbreitungskarte',
    ja: '病害蔓延マップ', ko: '질병 확산 지도', zh: '病害传播地图', ar: 'خريطة انتشار المرض', bn: 'রোগ বিস্তার মানচিত্র', ur: 'بیماری کے پھیلاؤ کا نقشہ'
  },
  allCrops: {
    en: 'All Crops', hi: 'सभी फसलें', es: 'Todos los Cultivos', fr: 'Toutes les Cultures', pt: 'Todas as Culturas', de: 'Alle Kulturen',
    ja: '全作物', ko: '모든 작물', zh: '所有作物', ar: 'جميع المحاصيل', bn: 'সব ফসল', ur: 'تمام فصلیں'
  },

  // ─── DASHBOARD ───
  totalScans: {
    en: 'Total Scans', hi: 'कुल स्कैन', es: 'Escaneos Totales', fr: 'Analyses Totales', pt: 'Escaneamentos Totais', de: 'Gesamtscans',
    ja: '総スキャン数', ko: '총 스캔', zh: '总扫描次数', ar: 'إجمالي الفحوصات', bn: 'মোট স্ক্যান', ur: 'کل سکین'
  },
  diseasesFound: {
    en: 'Diseases Found', hi: 'रोग पाए गए', es: 'Enfermedades Encontradas', fr: 'Maladies Trouvées', pt: 'Doenças Encontradas', de: 'Krankheiten Gefunden',
    ja: '発見された病気', ko: '발견된 질병', zh: '发现病害', ar: 'الأمراض المكتشفة', bn: 'রোগ পাওয়া গেছে', ur: 'پائی گئی بیماریاں'
  },
  cropsAnalyzed: {
    en: 'Crops Analyzed', hi: 'फसलों का विश्लेषण', es: 'Cultivos Analizados', fr: 'Cultures Analysées', pt: 'Culturas Analisadas', de: 'Kulturen Analysiert',
    ja: '分析された作物', ko: '분석된 작물', zh: '已分析作物', ar: 'المحاصيل المحللة', bn: 'বিশ্লেষিত ফসল', ur: 'تجزیہ کی گئی فصلیں'
  },
  avgAccuracy: {
    en: 'Avg Accuracy', hi: 'औसत सटीकता', es: 'Precisión Promedio', fr: 'Précision Moyenne', pt: 'Precisão Média', de: 'Durchschnittliche Genauigkeit',
    ja: '平均精度', ko: '평균 정확도', zh: '平均精度', ar: 'متوسط الدقة', bn: 'গড় নির্ভুলতা', ur: 'اوسط درستگی'
  },

  // ─── SETTINGS ───
  theme: {
    en: 'Theme', hi: 'थीम', es: 'Tema', fr: 'Thème', pt: 'Tema', de: 'Design',
    ja: 'テーマ', ko: '테마', zh: '主题', ar: 'المظهر', bn: 'থিম', ur: 'تھیم'
  },
  dark: {
    en: 'Dark', hi: 'डार्क', es: 'Oscuro', fr: 'Sombre', pt: 'Escuro', de: 'Dunkel',
    ja: 'ダーク', ko: '다크', zh: '深色', ar: 'داكن', bn: 'অন্ধকার', ur: 'ڈارک'
  },
  light: {
    en: 'Light', hi: 'लाइट', es: 'Claro', fr: 'Clair', pt: 'Claro', de: 'Hell',
    ja: 'ライト', ko: '라이트', zh: '浅色', ar: 'فاتح', bn: 'আলো', ur: 'لائٹ'
  },
  auto: {
    en: 'Auto', hi: 'ऑटो', es: 'Automático', fr: 'Automatique', pt: 'Automático', de: 'Automatisch',
    ja: '自動', ko: '자동', zh: '自动', ar: 'تلقائي', bn: 'স্বয়ংক্রিয়', ur: 'آٹو'
  },
  language: {
    en: 'Language', hi: 'भाषा', es: 'Idioma', fr: 'Langue', pt: 'Idioma', de: 'Sprache',
    ja: '言語', ko: '언어', zh: '语言', ar: 'اللغة', bn: 'ভাষা', ur: 'زبان'
  },
  notifications: {
    en: 'Notifications', hi: 'सूचनाएं', es: 'Notificaciones', fr: 'Notifications', pt: 'Notificações', de: 'Benachrichtigungen',
    ja: '通知', ko: '알림', zh: '通知', ar: 'الإشعارات', bn: 'বিজ্ঞপ্তি', ur: 'اطلاعات'
  },
  accessibility: {
    en: 'Accessibility', hi: 'पहुँच', es: 'Accesibilidad', fr: 'Accessibilité', pt: 'Acessibilidade', de: 'Barrierefreiheit',
    ja: 'アクセシビリティ', ko: '접근성', zh: '无障碍', ar: 'إمكانية الوصول', bn: 'অ্যাক্সেসিবিলিটি', ur: 'رسائی'
  },

  // ─── GAMIFICATION ───
  badges: {
    en: 'Badges', hi: 'बैज', es: 'Insignias', fr: 'Badges', pt: 'Medalhas', de: 'Abzeichen',
    ja: 'バッジ', ko: '배지', zh: '徽章', ar: 'شارات', bn: 'ব্যাজ', ur: 'بیجز'
  },
  level: {
    en: 'Level', hi: 'स्तर', es: 'Nivel', fr: 'Niveau', pt: 'Nível', de: 'Stufe',
    ja: 'レベル', ko: '레벨', zh: '等级', ar: 'المستوى', bn: 'স্তর', ur: 'لیول'
  },
  xp: {
    en: 'XP', hi: 'XP', es: 'XP', fr: 'XP', pt: 'XP', de: 'XP',
    ja: 'XP', ko: 'XP', zh: '经验值', ar: 'XP', bn: 'XP', ur: 'XP'
  },
  farmerLevel: {
    en: 'Farmer Level', hi: 'किसान स्तर', es: 'Nivel de Agricultor', fr: 'Niveau d\'Agriculteur', pt: 'Nível de Agricultor', de: 'Bauerstufe',
    ja: '農家レベル', ko: '농부 레벨', zh: '农民等级', ar: 'مستوى المزارع', bn: 'কৃষক স্তর', ur: 'کسان کی سطح'
  },

  // ─── NEW ANALYSIS ───
  newAnalysis: {
    en: 'New Analysis', hi: 'नया विश्लेषण', es: 'Nuevo Análisis', fr: 'Nouvelle Analyse', pt: 'Nova Análise', de: 'Neue Analyse',
    ja: '新規分析', ko: '새 분석', zh: '新分析', ar: 'تحليل جديد', bn: 'নতুন বিশ্লেষণ', ur: 'نیا تجزیہ'
  },

  // ─── SHARE ───
  share: {
    en: 'Share', hi: 'साझा करें', es: 'Compartir', fr: 'Partager', pt: 'Compartilhar', de: 'Teilen',
    ja: '共有', ko: '공유', zh: '分享', ar: 'مشاركة', bn: 'শেয়ার করুন', ur: 'شیئر'
  },
  downloadReport: {
    en: 'Download Report', hi: 'रिपोर्ट डाउनलोड', es: 'Descargar Informe', fr: 'Télécharger le Rapport', pt: 'Baixar Relatório', de: 'Bericht Herunterladen',
    ja: 'レポートをダウンロード', ko: '보고서 다운로드', zh: '下载报告', ar: 'تحميل التقرير', bn: 'রিপোর্ট ডাউনলোড', ur: 'رپورٹ ڈاؤن لوڈ'
  },
};

/** Translate a key to the current language, fallback to English */
export const t = (key: string, lang: string): string => {
  return translations[key]?.[lang] || translations[key]?.['en'] || key;
};

/** All supported languages with metadata */
export const languageList: { code: Language; label: string; flag: string; rtl: boolean }[] = [
  { code: 'en', label: 'English', flag: '🇺🇸', rtl: false },
  { code: 'hi', label: 'हिन्दी', flag: '🇮🇳', rtl: false },
  { code: 'es', label: 'Español', flag: '🇪🇸', rtl: false },
  { code: 'fr', label: 'Français', flag: '🇫🇷', rtl: false },
  { code: 'pt', label: 'Português', flag: '🇵🇹', rtl: false },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', rtl: false },
  { code: 'ja', label: '日本語', flag: '🇯🇵', rtl: false },
  { code: 'ko', label: '한국어', flag: '🇰🇷', rtl: false },
  { code: 'zh', label: '中文', flag: '🇨🇳', rtl: false },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', rtl: true },
  { code: 'bn', label: 'বাংলা', flag: '🇧🇩', rtl: false },
  { code: 'ur', label: 'اردو', flag: '🇵🇰', rtl: true },
];

/** Detect browser language and return closest supported language */
export const detectBrowserLanguage = (): Language => {
  const browserLang = navigator.language.split('-')[0];
  const supported: Language[] = ['en', 'hi', 'es', 'fr', 'pt', 'de', 'ja', 'ko', 'zh', 'ar', 'bn', 'ur'];
  return (supported.includes(browserLang as Language) ? browserLang : 'en') as Language;
};

/** Check if a language is RTL */
export const isRTL = (lang: Language): boolean => {
  return languageList.find(l => l.code === lang)?.rtl || false;
};
