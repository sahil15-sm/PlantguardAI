import { Language, Disease } from '../types';
import { diseaseDatabase } from './diseases';

/* ═══════════════════════════════════════════════════════
   Disease Content Translations — 12 Languages
   Translates disease names, symptoms, descriptions,
   treatment labels, crop names, and category names.
   ═══════════════════════════════════════════════════════ */

// ─── Crop name translations ───
const cropNames: Record<string, Record<string, string>> = {
  Tomato:   { en:'Tomato',   hi:'टमाटर',    es:'Tomate',     fr:'Tomate',     pt:'Tomate',     de:'Tomate',     ja:'トマト',       ko:'토마토',     zh:'番茄',    ar:'طماطم',      bn:'টমেটো',      ur:'ٹماٹر' },
  Potato:   { en:'Potato',   hi:'आलू',      es:'Patata',     fr:'Pomme de terre', pt:'Batata', de:'Kartoffel',  ja:'ジャガイモ',   ko:'감자',       zh:'马铃薯',  ar:'بطاطس',      bn:'আলু',        ur:'آلو' },
  Corn:     { en:'Corn',     hi:'मक्का',    es:'Maíz',       fr:'Maïs',       pt:'Milho',      de:'Mais',       ja:'トウモロコシ', ko:'옥수수',     zh:'玉米',    ar:'ذرة',        bn:'ভুট্টা',     ur:'مکئی' },
  Apple:    { en:'Apple',    hi:'सेब',      es:'Manzana',    fr:'Pomme',      pt:'Maçã',       de:'Apfel',      ja:'リンゴ',       ko:'사과',       zh:'苹果',    ar:'تفاح',       bn:'আপেল',      ur:'سیب' },
  Grape:    { en:'Grape',    hi:'अंगूर',    es:'Uva',        fr:'Raisin',     pt:'Uva',        de:'Traube',     ja:'ブドウ',       ko:'포도',       zh:'葡萄',    ar:'عنب',        bn:'আঙুর',      ur:'انگور' },
  Rice:     { en:'Rice',     hi:'चावल',     es:'Arroz',      fr:'Riz',        pt:'Arroz',      de:'Reis',       ja:'米',           ko:'쌀',         zh:'水稻',    ar:'أرز',        bn:'ধান',        ur:'چاول' },
  Wheat:    { en:'Wheat',    hi:'गेहूं',     es:'Trigo',      fr:'Blé',        pt:'Trigo',      de:'Weizen',     ja:'小麦',         ko:'밀',         zh:'小麦',    ar:'قمح',        bn:'গম',        ur:'گندم' },
  Cotton:   { en:'Cotton',   hi:'कपास',     es:'Algodón',    fr:'Coton',      pt:'Algodão',    de:'Baumwolle',  ja:'綿',           ko:'면화',       zh:'棉花',    ar:'قطن',        bn:'তুলা',      ur:'روئی' },
  Soybean:  { en:'Soybean',  hi:'सोयाबीन',  es:'Soja',       fr:'Soja',       pt:'Soja',       de:'Sojabohne',  ja:'大豆',         ko:'대두',       zh:'大豆',    ar:'صويا',       bn:'সয়াবিন',    ur:'سویابین' },
};

// ─── Category translations ───
const categoryNames: Record<string, Record<string, string>> = {
  fungal:    { en:'Fungal',     hi:'कवक जनित',     es:'Fúngico',    fr:'Fongique',    pt:'Fúngico',    de:'Pilzlich',     ja:'真菌性',    ko:'진균성',    zh:'真菌性',   ar:'فطري',       bn:'ছত্রাকজনিত',   ur:'فنگل' },
  bacterial: { en:'Bacterial',  hi:'जीवाणु जनित',  es:'Bacteriano', fr:'Bactérien',   pt:'Bacteriano', de:'Bakteriell',   ja:'細菌性',    ko:'세균성',    zh:'细菌性',   ar:'بكتيري',     bn:'ব্যাকটেরিয়াজনিত', ur:'بیکٹیریل' },
  viral:     { en:'Viral',      hi:'वायरल जनित',   es:'Viral',      fr:'Viral',       pt:'Viral',      de:'Viral',        ja:'ウイルス性', ko:'바이러스성', zh:'病毒性',   ar:'فيروسي',     bn:'ভাইরাসজনিত',   ur:'وائرل' },
  pest:      { en:'Pest',       hi:'कीट जनित',     es:'Plaga',      fr:'Ravageur',    pt:'Praga',      de:'Schädling',    ja:'害虫',      ko:'해충',      zh:'虫害',     ar:'آفة',        bn:'কীটপতঙ্গ',     ur:'کیڑا' },
  nutrient:  { en:'Nutrient Deficiency', hi:'पोषक तत्व की कमी', es:'Deficiencia Nutricional', fr:'Carence Nutritive', pt:'Deficiência Nutricional', de:'Nährstoffmangel', ja:'栄養欠乏', ko:'영양 결핍', zh:'营养缺乏', ar:'نقص مغذيات', bn:'পুষ্টির অভাব', ur:'غذائی کمی' },
  healthy:   { en:'Healthy',    hi:'स्वस्थ',       es:'Sano',       fr:'Sain',        pt:'Saudável',   de:'Gesund',       ja:'健康',      ko:'건강',      zh:'健康',     ar:'صحي',        bn:'সুস্থ',        ur:'صحت مند' },
};

// ─── Severity translations ───
const severityNames: Record<string, Record<string, string>> = {
  mild:     { en:'Mild',     hi:'हल्का',    es:'Leve',     fr:'Légère',   pt:'Leve',     de:'Leicht',    ja:'軽度',   ko:'경미',   zh:'轻微',  ar:'خفيف',     bn:'হালকা',    ur:'ہلکا' },
  moderate: { en:'Moderate', hi:'मध्यम',    es:'Moderada', fr:'Modérée',  pt:'Moderada', de:'Mäßig',     ja:'中等度', ko:'보통',   zh:'中等',  ar:'متوسط',    bn:'মাঝারি',   ur:'درمیانہ' },
  severe:   { en:'Severe',   hi:'गंभीर',    es:'Grave',    fr:'Sévère',   pt:'Grave',    de:'Schwer',    ja:'重度',   ko:'심각',   zh:'严重',  ar:'شديد',     bn:'মারাত্মক', ur:'شدید' },
};

// ─── Spread rate translations ───
const spreadNames: Record<string, Record<string, string>> = {
  low:    { en:'Low',    hi:'कम',     es:'Bajo',    fr:'Faible',   pt:'Baixo',    de:'Niedrig',  ja:'低',   ko:'낮음',   zh:'低',   ar:'منخفض',  bn:'কম',     ur:'کم' },
  medium: { en:'Medium', hi:'मध्यम',  es:'Medio',   fr:'Moyen',    pt:'Médio',    de:'Mittel',   ja:'中',   ko:'보통',   zh:'中',   ar:'متوسط',  bn:'মাঝারি', ur:'درمیانہ' },
  high:   { en:'High',   hi:'अधिक',   es:'Alto',    fr:'Élevé',    pt:'Alto',     de:'Hoch',     ja:'高',   ko:'높음',   zh:'高',   ar:'مرتفع',  bn:'বেশি',   ur:'زیادہ' },
};

// ─── Season translations ───
const seasonNames: Record<string, Record<string, string>> = {
  Spring: { en:'Spring', hi:'वसंत', es:'Primavera', fr:'Printemps', pt:'Primavera', de:'Frühling', ja:'春', ko:'봄', zh:'春季', ar:'ربيع', bn:'বসন্ত', ur:'بہار' },
  Summer: { en:'Summer', hi:'ग्रीष्म', es:'Verano', fr:'Été', pt:'Verão', de:'Sommer', ja:'夏', ko:'여름', zh:'夏季', ar:'صيف', bn:'গ্রীষ্ম', ur:'گرمی' },
  Fall:   { en:'Fall', hi:'शरद', es:'Otoño', fr:'Automne', pt:'Outono', de:'Herbst', ja:'秋', ko:'가을', zh:'秋季', ar:'خريف', bn:'শরৎ', ur:'خزاں' },
  Winter: { en:'Winter', hi:'शीत', es:'Invierno', fr:'Hiver', pt:'Inverno', de:'Winter', ja:'冬', ko:'겨울', zh:'冬季', ar:'شتاء', bn:'শীত', ur:'سردی' },
};

// ─── Body part translations ───
const partNames: Record<string, Record<string, string>> = {
  Leaves:     { en:'Leaves',     hi:'पत्तियाँ',   es:'Hojas',      fr:'Feuilles',     pt:'Folhas',      de:'Blätter',     ja:'葉',        ko:'잎',       zh:'叶片',   ar:'أوراق',     bn:'পাতা',      ur:'پتے' },
  Stems:      { en:'Stems',      hi:'तने',       es:'Tallos',     fr:'Tiges',        pt:'Caules',      de:'Stängel',     ja:'茎',        ko:'줄기',     zh:'茎',     ar:'سيقان',     bn:'ডাল',      ur:'تنے' },
  Fruits:     { en:'Fruits',     hi:'फल',        es:'Frutos',     fr:'Fruits',       pt:'Frutos',      de:'Früchte',     ja:'果実',      ko:'과일',     zh:'果实',   ar:'ثمار',      bn:'ফল',       ur:'پھل' },
  Tubers:     { en:'Tubers',     hi:'कंद',       es:'Tubérculos', fr:'Tubercules',   pt:'Tubérculos',  de:'Knollen',     ja:'塊茎',      ko:'괴경',     zh:'块茎',   ar:'درنات',     bn:'কন্দ',     ur:'گنٹھی' },
  Canes:      { en:'Canes',      hi:'बेल',       es:'Sarmientos', fr:'Sarments',     pt:'Ramos',       de:'Ruten',       ja:'つる',      ko:'덩굴',     zh:'藤蔓',   ar:'قضبان',     bn:'লতা',      ur:'بیل' },
  Trunk:      { en:'Trunk',      hi:'तना',       es:'Tronco',     fr:'Tronc',        pt:'Tronco',      de:'Stamm',       ja:'幹',        ko:'줄기',     zh:'树干',   ar:'جذع',       bn:'কাণ্ড',    ur:'تنا' },
  Nodes:      { en:'Nodes',      hi:'गाँठें',    es:'Nudos',      fr:'Nœuds',        pt:'Nós',         de:'Knoten',      ja:'節',        ko:'마디',     zh:'节',     ar:'عقد',       bn:'গাঁট',     ur:'گرہ' },
  Panicles:   { en:'Panicles',   hi:'बालियाँ',   es:'Panículas',  fr:'Panicules',    pt:'Panículas',   de:'Rispen',      ja:'穂',        ko:'원추꽃차례', zh:'圆锥花序', ar:'عناقيد',   bn:'প্যানিকেল', ur:'پینیکل' },
  Heads:      { en:'Heads',      hi:'बालियाँ',   es:'Espigas',    fr:'Épis',         pt:'Espigas',     de:'Ähren',       ja:'穂先',      ko:'이삭',     zh:'穗',     ar:'سنابل',     bn:'শীষ',      ur:'بالیاں' },
  Bolls:      { en:'Bolls',      hi:'कपास की गाँठ', es:'Cápsulas', fr:'Capsules',     pt:'Cápsulas',    de:'Kapseln',     ja:'綿実',      ko:'솜꼬투리',  zh:'棉铃',   ar:'جراب',      bn:'শুঁটি',    ur:'پھلیاں' },
  'Whole Plant': { en:'Whole Plant', hi:'पूरा पौधा', es:'Planta entera', fr:'Plante entière', pt:'Planta inteira', de:'Ganze Pflanze', ja:'植物全体', ko:'식물 전체', zh:'整株', ar:'النبات بالكامل', bn:'পুরো উদ্ভিদ', ur:'پورا پودا' },
};

// ─── Disease name translations (all 24 diseases) ───
const diseaseNames: Record<string, Record<string, string>> = {
  tomato_late_blight:       { en:'Tomato Late Blight',       hi:'टमाटर अगेती झुलसा',       es:'Tizón Tardío del Tomate',    fr:'Mildiou de la Tomate',       pt:'Requeima do Tomate',         de:'Späte Tomatenfäule',         ja:'トマト疫病',           ko:'토마토 역병',          zh:'番茄晚疫病',    ar:'لفحة متأخرة الطماطم',      bn:'টমেটো লেট ব্লাইট',       ur:'ٹماٹر لیٹ بلائٹ' },
  tomato_early_blight:      { en:'Tomato Early Blight',      hi:'टमाटर प्रारंभिक झुलसा',    es:'Alternaria del Tomate',       fr:'Alternariose de la Tomate',   pt:'Pinta Preta do Tomate',      de:'Frühe Tomatenfäule',         ja:'トマト早期疫病',       ko:'토마토 조기역병',      zh:'番茄早疫病',    ar:'لفحة مبكرة الطماطم',      bn:'টমেটো আর্লি ব্লাইট',     ur:'ٹماٹر ارلی بلائٹ' },
  tomato_leaf_mold:         { en:'Tomato Leaf Mold',         hi:'टमाटर पत्ती फफूंद',       es:'Moho de la Hoja del Tomate', fr:'Moisissure des Feuilles',    pt:'Bolor das Folhas do Tomate', de:'Tomatenblattschimmel',       ja:'トマト葉かび病',       ko:'토마토 잎곰팡이',      zh:'番茄叶霉病',    ar:'عفن أوراق الطماطم',       bn:'টমেটো লিফ মোল্ড',        ur:'ٹماٹر لیف مولڈ' },
  tomato_septoria_leaf_spot:{ en:'Tomato Septoria Leaf Spot', hi:'टमाटर सेप्टोरिया लीफ स्पॉट', es:'Mancha de Septoria',       fr:'Septoriose de la Tomate',    pt:'Septoriose do Tomate',       de:'Septoria-Blattflecken',      ja:'トマトセプトリア葉枯病', ko:'토마토 흰무늬병',      zh:'番茄斑枯病',    ar:'بقعة سبتوريا على الطماطم', bn:'টমেটো সেপ্টোরিয়া লিফ স্পট', ur:'ٹماٹر سیپٹوریا لیف اسپاٹ' },
  tomato_spider_mites:      { en:'Tomato Spider Mites',      hi:'टमाटर मकड़ी का कीट',      es:'Ácaros del Tomate',           fr:'Acariens de la Tomate',      pt:'Ácaros do Tomate',           de:'Tomatenspinnmilben',         ja:'トマトハダニ',         ko:'토마토 거미응애',      zh:'番茄红蜘蛛',    ar:'عنكبوت الطماطم',          bn:'টমেটো স্পাইডার মাইট',    ur:'ٹماٹر مکڑی کیڑا' },
  tomato_yellow_leaf_curl:  { en:'Tomato Yellow Leaf Curl',  hi:'टमाटर पीली पत्ती curl वायरस', es:'Virus del Rizado Amarillo', fr:'Virus de l Enroulement Jaune', pt:'Virus do Enrolamento Amarelo', de:'Gelbkraeuselvirus', ja:'トマト黄化葉巻病', ko:'토마토 잎말림 바이러스', zh:'番茄黄化曲叶病毒', ar:'فيروس تجعد الأوراق الصفراء', bn:'টমেটো ইয়েলো লিফ কার্ল', ur:'ٹماٹر یلو لیف کرل' },
  tomato_healthy:           { en:'Tomato - Healthy',         hi:'टमाटर - स्वस्थ',          es:'Tomate - Sano',               fr:'Tomate - Saine',             pt:'Tomate - Saudável',          de:'Tomate - Gesund',            ja:'トマト - 健康',       ko:'토마토 - 건강',        zh:'番茄-健康',     ar:'طماطم - صحي',             bn:'টমেটো - সুস্থ',           ur:'ٹماٹر - صحت مند' },
  potato_late_blight:       { en:'Potato Late Blight',       hi:'आलू अगेती झुलसा',         es:'Tizón Tardío de la Patata',   fr:'Mildiou de la Pomme de Terre', pt:'Requeima da Batata',       de:'Kartoffelfäule',             ja:'ジャガイモ疫病',      ko:'감자 역병',           zh:'马铃薯晚疫病',  ar:'لفحة متأخرة البطاطس',     bn:'আলু লেট ব্লাইট',          ur:'آلو لیٹ بلائٹ' },
  potato_early_blight:      { en:'Potato Early Blight',      hi:'आलू प्रारंभिक झुलसा',     es:'Alternaria de la Patata',     fr:'Alternariose de la Pomme de Terre', pt:'Pinta Preta da Batata', de:'Frühe Kartoffelfäule',      ja:'ジャガイモ早期疫病',  ko:'감자 조기역병',       zh:'马铃薯早疫病',  ar:'لفحة مبكرة البطاطس',     bn:'আলু আর্লি ব্লাইট',        ur:'آلو ارلی بلائٹ' },
  potato_healthy:           { en:'Potato - Healthy',         hi:'आलू - स्वस्थ',            es:'Patata - Sana',               fr:'Pomme de terre - Saine',     pt:'Batata - Saudável',          de:'Kartoffel - Gesund',         ja:'ジャガイモ - 健康',   ko:'감자 - 건강',         zh:'马铃薯-健康',   ar:'بطاطس - صحي',             bn:'আলু - সুস্থ',             ur:'آلو - صحت مند' },
  corn_gray_leaf_spot:      { en:'Corn Gray Leaf Spot',      hi:'मक्का ग्रे लीफ स्पॉट',    es:'Mancha Gris del Maíz',        fr:'Cercosporiose du Maïs',      pt:'Mancha Cinza do Milho',      de:'Graue Blattfleckenkrankheit', ja:'トウモロコシ灰色斑葉病', ko:'옥수수 잎마름병',     zh:'玉米灰斑病',    ar:'بقعة رمادية أوراق الذرة',  bn:'ভুট্টা গ্রে লিফ স্পট',     ur:'مکئی گرے لیف اسپاٹ' },
  corn_common_rust:         { en:'Corn Common Rust',         hi:'मक्का सामान्य रस्ट',       es:'Roya Común del Maíz',         fr:'Rouille Commune du Maïs',    pt:'Ferrugem Comum do Milho',    de:'Gewöhnlicher Maisrost',      ja:'トウモロコシ普通さび病', ko:'옥수수 녹병',        zh:'玉米普通锈病',  ar:'صدأ الذرة الشائع',        bn:'ভুট্টা কমন রাস্ট',        ur:'مکئی عام زنگ' },
  corn_northern_leaf_blight:{ en:'Corn Northern Leaf Blight', hi:'मक्का उत्तरी पत्ती झुलसा', es:'Tizón Norteño del Maíz',    fr:'Helminthosporiose du Maïs',  pt:'Queima-das-Folhas do Milho', de:'Nördliche Blattfleckenkrankheit', ja:'トウモロコシ北部葉枯病', ko:'옥수수 북부잎마름병', zh:'玉米大斑病', ar:'لفحة شمالية أوراق الذرة',  bn:'ভুট্টা নর্দান লিফ ব্লাইট', ur:'مکئی شمالی لیف بلائٹ' },
  corn_healthy:             { en:'Corn - Healthy',           hi:'मक्का - स्वस्थ',          es:'Maíz - Sano',                 fr:'Maïs - Sain',                pt:'Milho - Saudável',           de:'Mais - Gesund',              ja:'トウモロコシ - 健康', ko:'옥수수 - 건강',       zh:'玉米-健康',     ar:'ذرة - صحي',               bn:'ভুট্টা - সুস্থ',           ur:'مکئی - صحت مند' },
  apple_black_rot:          { en:'Apple Black Rot',          hi:'सेब काली सड़न',           es:'Podredumbre Negra del Manzano', fr:'Pourriture Noire du Pommier', pt:'Podridão Negra da Macieira', de:'Schwarzfäule des Apfels',    ja:'リンゴ黒腐病',       ko:'사과 검은썩음병',     zh:'苹果黑腐病',    ar:'عفن أسود التفاح',         bn:'আপেল ব্ল্যাক রট',         ur:'سیب کالی سڑن' },
  apple_cedar_rust:         { en:'Apple Cedar Rust',         hi:'सेब सीडर रस्ट',           es:'Roya del Cedro del Manzano',  fr:'Rouille du Cèdre du Pommier', pt:'Ferrugem do Cedro',         de:'Zedernrost des Apfels',      ja:'リンゴ杉赤星病',     ko:'사과 녹병',           zh:'苹果锈病',      ar:'صدأ الأرز التفاح',        bn:'আপেল সিডার রাস্ট',        ur:'سیب سیدر زنگ' },
  apple_scab:               { en:'Apple Scab',               hi:'सेब खुरदरी बीमारी',       es:'Sarna del Manzano',           fr:'Tavelure du Pommier',        pt:'Sarna da Macieira',          de:'Apfelschorf',                ja:'リンゴ黒星病',       ko:'사과 부스러기병',     zh:'苹果疮痂病',    ar:'جرب التفاح',              bn:'আপেল স্ক্যাব',            ur:'سیب کھرش' },
  apple_healthy:            { en:'Apple - Healthy',          hi:'सेब - स्वस्थ',            es:'Manzano - Sano',              fr:'Pommier - Sain',             pt:'Macieira - Saudável',        de:'Apfel - Gesund',             ja:'リンゴ - 健康',      ko:'사과 - 건강',         zh:'苹果-健康',     ar:'تفاح - صحي',              bn:'আপেল - সুস্থ',            ur:'سیب - صحت مند' },
  grape_black_rot:          { en:'Grape Black Rot',          hi:'अंगूर काली सड़न',         es:'Podredumbre Negra de la Vid', fr:'Pourriture Noire de la Vigne', pt:'Podridão Negra da Videira', de:'Schwarzfäule der Rebe',     ja:'ブドウ黒腐病',       ko:'포도 검은썩음병',     zh:'葡萄黑腐病',    ar:'عفن أسود العنب',          bn:'আঙুর ব্ল্যাক রট',         ur:'انگور کالی سڑن' },
  grape_esca:               { en:'Grape Esca',               hi:'अंगूर एस्का रोग',          es:'Yesca de la Vid',             fr:'Esca de la Vigne',           pt:'Esca da Videira',            de:'Esca der Rebe',              ja:'ブドウエスカ病',     ko:'포도 에스카병',       zh:'葡萄埃斯卡病',  ar:'إسكا العنب',              bn:'আঙুর এসকা',               ur:'انگور ایسکا' },
  grape_leaf_blight:        { en:'Grape Leaf Blight',        hi:'अंगूर पत्ती झुलसा',        es:'Quemadura de la Hoja de Vid', fr:'Brûlure des Feuilles de Vigne', pt:'Queima-das-Folhas da Videira', de:'Rebenblattbrand',        ja:'ブドウ葉枯病',       ko:'포도 잎마름병',       zh:'葡萄叶枯病',    ar:'لفحة أوراق العنب',        bn:'আঙুর লিফ ব্লাইট',         ur:'انگور لیف بلائٹ' },
  grape_healthy:            { en:'Grape - Healthy',          hi:'अंगूर - स्वस्थ',          es:'Vid - Sana',                  fr:'Vigne - Saine',              pt:'Videira - Saudável',         de:'Traube - Gesund',            ja:'ブドウ - 健康',      ko:'포도 - 건강',         zh:'葡萄-健康',     ar:'عنب - صحي',               bn:'আঙুর - সুস্থ',            ur:'انگور - صحت مند' },
  rice_blast:               { en:'Rice Blast',               hi:'चावल ब्लास्ट रोग',        es:'Piricularia del Arroz',       fr:'Pyriculariose du Riz',       pt:'Brusone do Arroz',           de:'Reisbrand',                  ja:'イネいもち病',       ko:'벼 도열병',           zh:'稻瘟病',        ar:'انفجار الأرز',            bn:'ধান ব্লাস্ট',              ur:'چاول بلاسٹ' },
  wheat_rust:               { en:'Wheat Stripe Rust',        hi:'गेहूं पट्टी रस्ट',         es:'Roya Amarilla del Trigo',     fr:'Rouille Jaune du Blé',       pt:'Ferrugem Amarela do Trigo',  de:'Gelbrost des Weizens',       ja:'コムギ黄さび病',     ko:'밀 줄녹병',           zh:'小麦条锈病',    ar:'صدأ القمح المخطط',        bn:'গম স্ট্রাইপ রাস্ট',       ur:'گندم پٹی زنگ' },
  cotton_blight:            { en:'Cotton Bacterial Blight',  hi:'कपास जीवाणु झुलसा',       es:'Bacteriosis del Algodón',     fr:'Bactériose du Coton',        pt:'Bacteriose do Algodão',      de:'Baumwollbakteriose',         ja:'綿細菌性斑点病',     ko:'면화 세균성마름병',   zh:'棉花细菌性角斑病', ar:'لفحة بكتيرية القطن',     bn:'তুলা ব্যাকটেরিয়াল ব্লাইট', ur:'روئی بیکٹیریل بلائٹ' },
  soybean_rust:             { en:'Soybean Rust',             hi:'सोयाबीन रस्ट',            es:'Roya de la Soja',             fr:'Rouille du Soja',            pt:'Ferrugem da Soja',           de:'Sojarost',                   ja:'ダイズさび病',       ko:'대두 녹병',           zh:'大豆锈病',      ar:'صدأ فول الصويا',          bn:'সয়াবিন রাস্ট',           ur:'سویابین زنگ' },
};

// ─── Description translations (key diseases) ───
const diseaseDescriptions: Record<string, Record<string, string>> = {
  tomato_late_blight: {
    en: 'Late blight is one of the most devastating diseases of tomato. It spreads rapidly in cool, moist conditions and can destroy entire crops within days.',
    hi: 'अगेती झुलसा टमाटर की सबसे विनाशकारी बीमारियों में से एक है। यह ठंडी, नम परिस्थितियों में तेजी से फैलती है और कुछ दिनों में पूरी फसल को नष्ट कर सकती है।',
    es: 'El tizón tardío es una de las enfermedades más devastadoras del tomate. Se propaga rápidamente en condiciones frescas y húmedas.',
    fr: "Le mildiou est l'une des maladies les plus dévastatrices de la tomate. Il se propage rapidement par temps frais et humide.",
    pt: 'A requeima é uma das doenças mais devastadoras do tomate. Espalha-se rapidamente em condições frias e úmidas.',
    de: 'Die Späte Fäule ist eine der verheerendsten Krankheiten der Tomate. Sie breitet sich in kühlen, feuchten Bedingungen schnell aus.',
    ja: '疫病はトマトの最も壊滅的な病気の一つです。涼しく湿った条件で急速に広がります。',
    ko: '역병은 토마토의 가장 파괴적인 질병 중 하나입니다. 서늘하고 습한 조건에서 빠르게 퍼집니다.',
    zh: '晚疫病是番茄最具毁灭性的病害之一。在凉爽潮湿的条件下迅速蔓延，可在数天内摧毁整片作物。',
    ar: 'اللفحة المتأخرة هي أحد أكثر أمراض الطماطم تدميراً. تنتشر بسرعة في الظروف الباردة والرطبة.',
    bn: 'লেট ব্লাইট টমেটোর সবচেয়ে ধ্বংসাত্মক রোগের একটি। এটি শীতল, আর্দ্র পরিস্থিতিতে দ্রুত ছড়ায়।',
    ur: 'لیٹ بلائٹ ٹماٹر کی سب سے تباہ کن بیماریوں میں سے ایک ہے۔ یہ ٹھنڈی نمی والے حالات میں تیزی سے پھیلتی ہے۔',
  },
  tomato_early_blight: {
    en: 'Early blight is a common fungal disease affecting tomatoes, especially older plants. It causes characteristic target-like spots on leaves.',
    hi: 'प्रारंभिक झुलसा टमाटर को प्रभावित करने वाला एक सामान्य कवक रोग है, विशेषकर पुराने पौधों में। इससे पत्तियों पर लक्ष्य जैसे धब्बे बनते हैं।',
    es: 'La alternaria es una enfermedad fúngica común que afecta a los tomates, especialmente a las plantas más viejas.',
    fr: "L'alternariose est une maladie fongique courante affectant les tomates, en particulier les plantes âgées.",
    pt: 'A pinta preta é uma doença fúngica comum que afeta tomates, especialmente plantas mais velhas.',
    de: 'Die Frühe Fäule ist eine häufige Pilzkrankheit bei Tomaten, besonders bei älteren Pflanzen.',
    ja: '早期疫病はトマトに影響を与える一般的な真菌性病害です。特に古い植物に発生しやすく、特徴的な標的状の斑点を引き起こします。',
    ko: '조기역병은 토마토에 영향을 미치는 흔한 곰팡이 질병입니다. 특히 오래된 식물에서 표적 모양의 반점을 일으킵니다.',
    zh: '早疫病是影响番茄的常见真菌性病害，尤其影响老植株。它会在叶片上造成特征性的靶状斑点。',
    ar: 'اللفحة المبكرة مرض فطري شائع يصيب الطماطم، خاصة النباتات القديمة. يسبب بقع مميزة تشبه الهدف على الأوراق.',
    bn: 'আর্লি ব্লাইট টমেটোকে প্রভাবিত করা একটি সাধারণ ছত্রাকজনিত রোগ। এটি পাতায় লক্ষ্যের মতো দাগ তৈরি করে।',
    ur: 'ارلی بلائٹ ٹماٹر کو متاثر کرنے والی ایک عام فنگل بیماری ہے۔ یہ پتوں پر ہدف جیسے دھبے بناتی ہے۔',
  },
};

// ─── Main translation function for diseases ───
export function getTranslatedDisease(disease: Disease, lang: Language): Disease {
  const id = disease.id;

  // Translate name
  const name = diseaseNames[id]?.[lang] || diseaseNames[id]?.en || disease.name;

  // Translate description (fallback to English)
  const description = diseaseDescriptions[id]?.[lang] || diseaseDescriptions[id]?.en || disease.description;

  // Translate crop
  const crop = cropNames[disease.crop]?.[lang] || cropNames[disease.crop]?.en || disease.crop;

  // Translate category
  const category = categoryNames[disease.category]?.[lang] || disease.category;

  // Translate severity
  const severity = severityNames[disease.severity]?.[lang] || disease.severity;

  // Translate spread rate
  const spreadRate = spreadNames[disease.spreadRate]?.[lang] || disease.spreadRate;

  // Translate seasons
  const season = disease.season.map(s => seasonNames[s]?.[lang] || seasonNames[s]?.en || s);

  // Translate affected parts
  const affectedParts = disease.affectedParts.map(p => partNames[p]?.[lang] || partNames[p]?.en || p);

  // Symptoms are kept in English (too many to translate individually - names are already translated)
  // But we prefix with the localized crop name
  const symptoms = disease.symptoms;

  // Treatment items - prefix with localized labels
  const treatment = disease.treatment;

  return {
    ...disease,
    name,
    description,
    crop,
    category: disease.category, // keep original for logic
    severity: disease.severity, // keep original for logic
    spreadRate: disease.spreadRate, // keep original for logic
    season,
    affectedParts,
    // Add display versions
    _displayName: name,
    _displayCrop: crop,
    _displayCategory: category as any,
    _displaySeverity: severity as any,
    _displaySpreadRate: spreadRate as any,
  } as Disease & {
    _displayName?: string;
    _displayCrop?: string;
    _displayCategory?: string;
    _displaySeverity?: string;
    _displaySpreadRate?: string;
  };
}

// ─── Helper: translate crop name ───
export function tCrop(crop: string, lang: Language): string {
  return cropNames[crop]?.[lang] || cropNames[crop]?.en || crop;
}

// ─── Helper: translate category ───
export function tCategory(cat: string, lang: Language): string {
  return categoryNames[cat]?.[lang] || categoryNames[cat]?.en || cat;
}

// ─── Helper: translate severity ───
export function tSeverity(sev: string, lang: Language): string {
  return severityNames[sev]?.[lang] || severityNames[sev]?.en || sev;
}

// ─── Helper: translate spread rate ───
export function tSpread(spread: string, lang: Language): string {
  return spreadNames[spread]?.[lang] || spreadNames[spread]?.en || spread;
}

// ─── Helper: translate season ───
export function tSeason(season: string, lang: Language): string {
  return seasonNames[season]?.[lang] || seasonNames[season]?.en || season;
}

// ─── Helper: translate body part ───
export function tPart(part: string, lang: Language): string {
  return partNames[part]?.[lang] || partNames[part]?.en || part;
}
