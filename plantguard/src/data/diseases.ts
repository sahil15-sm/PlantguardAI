import { Disease } from '../types';

export const diseaseDatabase: Disease[] = [
  // TOMATO DISEASES
  {
    id: 'tomato_late_blight',
    name: 'Tomato Late Blight',
    scientificName: 'Phytophthora infestans',
    crop: 'Tomato',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Dark water-soaked lesions on leaves', 'White fuzzy growth on underside', 'Brown/black stems', 'Firm dark spots on fruit'],
    description: 'Late blight is one of the most devastating diseases of tomato. It spreads rapidly in cool, moist conditions and can destroy entire crops within days. This was the pathogen responsible for the Irish Potato Famine.',
    treatment: {
      chemical: ['Mancozeb 75% WP @ 2.5g/L', 'Metalaxyl + Mancozeb @ 2.5g/L', 'Fosetyl-Aluminium @ 2g/L', 'Cymoxanil + Mancozeb @ 3g/L'],
      organic: ['Copper hydroxide spray', 'Neem oil application (0.3%)', 'Bacillus subtilis biofungicide', 'Compost tea foliar spray', 'Garlic-chili extract'],
      preventive: ['Ensure proper plant spacing', 'Avoid overhead irrigation', 'Use resistant varieties', 'Remove infected debris', 'Apply preventive fungicides before wet periods']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Stems', 'Fruits'],
    season: ['Spring', 'Fall'],
    confidence: 0
  },
  {
    id: 'tomato_early_blight',
    name: 'Tomato Early Blight',
    scientificName: 'Alternaria solani',
    crop: 'Tomato',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Concentric ring-like lesions on leaves', 'Yellowing of older leaves', 'Dark collar rot on stem', 'Leathery fruit spots'],
    description: 'Early blight is a common fungal disease affecting tomatoes, especially older plants. It causes characteristic target-like spots on leaves and can significantly reduce yield if not managed properly.',
    treatment: {
      chemical: ['Chlorothalonil @ 2g/L', 'Mancozeb @ 2.5g/L', 'Azoxystrobin @ 1ml/L', 'Difenoconazole @ 0.5ml/L'],
      organic: ['Neem oil spray (2%)', 'Baking soda solution (1 tbsp/gal)', 'Copper sulfate spray', 'Milk spray (1:10 dilution)', 'Trichoderma viride application'],
      preventive: ['Crop rotation (3-year cycle)', 'Mulch around base of plants', 'Remove lower leaves as plant grows', 'Ensure adequate nitrogen', 'Destroy infected plant debris']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Stems', 'Fruits'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'tomato_leaf_mold',
    name: 'Tomato Leaf Mold',
    scientificName: 'Fulvia fulva',
    crop: 'Tomato',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Pale green/yellow spots on upper leaf surface', 'Olive-green to gray mold on lower surface', 'Leaf curling and wilting', 'Premature leaf drop'],
    description: 'Leaf mold is a fungal disease particularly problematic in greenhouse tomatoes with high humidity. It spreads rapidly in warm, moist conditions and can cause significant defoliation.',
    treatment: {
      chemical: ['Thiophanate-methyl @ 1g/L', 'Myclobutanil @ 0.5ml/L', 'Penconazole @ 0.5ml/L', 'Sulphur dust'],
      organic: ['Increase ventilation in greenhouse', 'Neem oil spray', 'Bicarbonate of soda spray', 'Trichoderma-based biofungicide'],
      preventive: ['Improve air circulation', 'Reduce humidity below 85%', 'Use resistant cultivars', 'Avoid wetting foliage', 'Space plants adequately']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves'],
    season: ['Spring', 'Summer'],
    confidence: 0
  },
  {
    id: 'tomato_septoria_leaf_spot',
    name: 'Tomato Septoria Leaf Spot',
    scientificName: 'Septoria lycopersici',
    crop: 'Tomato',
    category: 'fungal',
    severity: 'mild',
    symptoms: ['Small circular spots with dark borders', 'Black fruiting bodies in center', 'Yellowing around spots', 'Lower leaves affected first'],
    description: 'Septoria leaf spot is one of the most common fungal diseases of tomato. It primarily affects the lower leaves and can cause significant defoliation, reducing fruit quality and yield.',
    treatment: {
      chemical: ['Chlorothalonil @ 2g/L', 'Mancozeb @ 2.5g/L', 'Copper oxychloride @ 3g/L', 'Carbendazim @ 1g/L'],
      organic: ['Copper soap fungicide', 'Neem oil (0.5%)', 'Bacillus subtilis spray', 'Compost tea drench', 'Chamomile tea spray'],
      preventive: ['Remove infected lower leaves', 'Avoid overhead watering', 'Use clean stakes and ties', 'Rotate crops annually', 'Apply mulch to prevent splash']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'tomato_spider_mites',
    name: 'Tomato Spider Mites',
    scientificName: 'Tetranychus urticae',
    crop: 'Tomato',
    category: 'pest',
    severity: 'moderate',
    symptoms: ['Tiny yellow stippling on leaves', 'Fine webbing on undersides of leaves', 'Bronze or yellow discoloration', 'Leaf drop in severe cases'],
    description: 'Spider mites are tiny arachnid pests that feed on plant sap, causing characteristic stippling damage. They thrive in hot, dry conditions and can rapidly multiply, causing significant crop damage.',
    treatment: {
      chemical: ['Abamectin @ 1ml/L', 'Spiromesifen @ 0.8ml/L', 'Fenazaquin @ 1ml/L', 'Diafenthiuron @ 1g/L'],
      organic: ['Neem oil spray (2%)', 'Insecticidal soap', 'Predatory mites (Phytoseiulus)', 'Horticultural oil spray', 'Water spray to dislodge mites'],
      preventive: ['Maintain adequate humidity', 'Regular monitoring of undersides', 'Avoid dusty conditions', 'Introduce predatory insects', 'Avoid excessive nitrogen']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Stems'],
    season: ['Summer'],
    confidence: 0
  },
  {
    id: 'tomato_yellow_leaf_curl',
    name: 'Tomato Yellow Leaf Curl Virus',
    scientificName: 'TYLCV (Begomovirus)',
    crop: 'Tomato',
    category: 'viral',
    severity: 'severe',
    symptoms: ['Upward curling of leaf margins', 'Yellowing of leaves', 'Stunted plant growth', 'Flower drop and reduced fruit set'],
    description: 'TYLCV is a devastating viral disease transmitted by whiteflies. Once infected, plants cannot be cured. The virus causes severe stunting and yield loss, making it one of the most economically important tomato diseases worldwide.',
    treatment: {
      chemical: ['Imidacloprid @ 0.5ml/L (whitefly control)', 'Thiamethoxam @ 0.5g/L', 'Acetamiprid @ 0.3g/L', 'Pyriproxyfen @ 0.5ml/L'],
      organic: ['Yellow sticky traps for whiteflies', 'Neem oil spray', 'Reflective mulch to deter whiteflies', 'Encourage natural predators', 'Row covers for protection'],
      preventive: ['Use TYLCV-resistant varieties', 'Install insect-proof netting', 'Whitefly monitoring and control', 'Remove and destroy infected plants', 'Avoid planting near virus reservoirs']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Whole Plant'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  // POTATO DISEASES
  {
    id: 'potato_late_blight',
    name: 'Potato Late Blight',
    scientificName: 'Phytophthora infestans',
    crop: 'Potato',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Water-soaked dark lesions on leaves', 'White sporulation on undersides', 'Brown firm rot on tubers', 'Rapid wilting and plant death'],
    description: 'Potato late blight is the most destructive disease of potato worldwide. It can destroy an entire field within days under favorable conditions. The pathogen produces millions of spores that spread rapidly.',
    treatment: {
      chemical: ['Metalaxyl + Mancozeb @ 2.5g/L', 'Fosetyl-Aluminium @ 2g/L', 'Cymoxanil + Mancozeb @ 3g/L', 'Fluopicolide + Fosetyl-Al @ 2.5g/L'],
      organic: ['Copper hydroxide (Bordeaux mixture)', 'Neem oil application', 'Compost tea spray', 'Garlic extract spray', 'Bacillus subtilis biofungicide'],
      preventive: ['Use certified disease-free seed', 'Hill up potatoes to protect tubers', 'Destroy volunteer plants', 'Avoid excess irrigation', 'Harvest before foliage dies completely']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Stems', 'Tubers'],
    season: ['Spring', 'Fall'],
    confidence: 0
  },
  {
    id: 'potato_early_blight',
    name: 'Potato Early Blight',
    scientificName: 'Alternaria solani',
    crop: 'Potato',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Target-like concentric rings on leaves', 'Premature senescence', 'Dark leathery spots on tubers', 'Yellowing between veins'],
    description: 'Early blight is a common foliar disease of potato that reduces photosynthetic area and yield. It is more prevalent on older or stressed plants and in warm, humid conditions.',
    treatment: {
      chemical: ['Chlorothalonil @ 2g/L', 'Mancozeb @ 2.5g/L', 'Azoxystrobin @ 1ml/L', 'Fluopyram + Tebuconazole @ 1.5ml/L'],
      organic: ['Copper-based fungicides', 'Neem oil spray', 'Baking soda solution', 'Compost tea application', 'Bacillus-based products'],
      preventive: ['Maintain plant vigor with proper nutrition', 'Crop rotation', 'Destroy infected debris', 'Avoid water stress', 'Use tolerant varieties']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Tubers'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'potato_healthy',
    name: 'Potato - Healthy',
    scientificName: 'N/A',
    crop: 'Potato',
    category: 'healthy',
    severity: 'mild',
    symptoms: ['No visible symptoms', 'Green vigorous foliage', 'Normal tuber development'],
    description: 'The potato plant appears healthy with no signs of disease. Continue regular care and monitoring to maintain plant health.',
    treatment: {
      chemical: [],
      organic: ['Continue regular composting', 'Maintain proper watering schedule', 'Monitor for early signs of disease'],
      preventive: ['Regular field scouting', 'Balanced fertilization', 'Proper irrigation management', 'Weed control', 'Crop rotation planning']
    },
    spreadRate: 'low',
    affectedParts: [],
    season: ['Spring', 'Summer', 'Fall'],
    confidence: 0
  },
  // CORN/MAIZE DISEASES
  {
    id: 'corn_gray_leaf_spot',
    name: 'Corn Gray Leaf Spot',
    scientificName: 'Cercospora zeae-maydis',
    crop: 'Corn',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Rectangular gray-tan lesions between veins', 'Lesions with yellow halos', 'Premature leaf death', 'Reduced ear fill'],
    description: 'Gray leaf spot is a major fungal disease of corn that can cause significant yield losses. The rectangular lesions between leaf veins are characteristic of this disease.',
    treatment: {
      chemical: ['Pyraclostrobin @ 1ml/L', 'Azoxystrobin @ 1ml/L', 'Propiconazole @ 1ml/L', 'Trifloxystrobin + Tebuconazole @ 1g/L'],
      organic: ['Crop residue management', 'Neem-based products', 'Bacillus subtilis spray', 'Balanced nutrition'],
      preventive: ['Plant resistant hybrids', 'Crop rotation with soybean', 'Tillage to bury residue', 'Timely planting', 'Balanced fertilization']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'corn_common_rust',
    name: 'Corn Common Rust',
    scientificName: 'Puccinia sorghi',
    crop: 'Corn',
    category: 'fungal',
    severity: 'mild',
    symptoms: ['Small reddish-brown pustules on leaves', 'Rust-colored powder on fingers when touched', 'Chlorotic halos around pustules', 'Severely affected leaves may die'],
    description: 'Common rust is a fungal disease that produces characteristic reddish-brown pustules on corn leaves. It is favored by cool, humid conditions and can reduce yield in susceptible varieties.',
    treatment: {
      chemical: ['Propiconazole @ 1ml/L', 'Mancozeb @ 2.5g/L', 'Azoxystrobin @ 1ml/L'],
      organic: ['Sulphur dust application', 'Neem oil spray', 'Compost tea foliar spray'],
      preventive: ['Use resistant hybrids', 'Early planting', 'Avoid excessive nitrogen', 'Proper plant spacing', 'Destroy alternate hosts']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves'],
    season: ['Spring', 'Summer'],
    confidence: 0
  },
  {
    id: 'corn_northern_leaf_blight',
    name: 'Corn Northern Leaf Blight',
    scientificName: 'Exserohilum turcicum',
    crop: 'Corn',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Long elliptical gray-green lesions', 'Lesions up to 6 inches long', 'Yellowing around lesions', 'Reduced ear fill and stalk quality'],
    description: 'Northern leaf blight produces large cigar-shaped lesions on corn leaves. It can cause significant yield loss when lesions develop on upper leaves during grain fill.',
    treatment: {
      chemical: ['Azoxystrobin @ 1ml/L', 'Pyraclostrobin @ 1ml/L', 'Trifloxystrobin + Tebuconazole @ 1g/L'],
      organic: ['Bacillus subtilis spray', 'Neem oil application', 'Crop residue decomposition'],
      preventive: ['Plant resistant hybrids with Ht genes', 'Crop rotation', 'Tillage to bury infected residue', 'Timely planting', 'Foliar fungicides at VT-R1']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Ears'],
    season: ['Summer'],
    confidence: 0
  },
  // APPLE DISEASES
  {
    id: 'apple_black_rot',
    name: 'Apple Black Rot',
    scientificName: 'Botryosphaeria obtusa',
    crop: 'Apple',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Frogeye leaf spots', 'Black cankers on branches', 'Firm brown rot on fruit', 'Red-brown discoloration around cankers'],
    description: 'Black rot is a fungal disease that affects all parts of the apple tree. It causes frogeye leaf spots, branch cankers, and fruit rot, leading to significant economic losses.',
    treatment: {
      chemical: ['Captan @ 2g/L', 'Mancozeb @ 2.5g/L', 'Thiophanate-methyl @ 1g/L', 'Myclobutanil @ 0.5ml/L'],
      organic: ['Copper spray during dormancy', 'Neem oil application', 'Lime sulphur spray', 'Prune and destroy cankered wood'],
      preventive: ['Prune out cankered branches', 'Remove mummified fruit', 'Maintain tree vigor', 'Proper pruning for air circulation', 'Sanitize pruning tools']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Branches', 'Fruits'],
    season: ['Spring', 'Summer'],
    confidence: 0
  },
  {
    id: 'apple_cedar_rust',
    name: 'Apple Cedar Rust',
    scientificName: 'Gymnosporangium juniperi-virginianae',
    crop: 'Apple',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Bright orange-yellow spots on leaves', 'Small fruiting bodies on leaf spots', 'Premature leaf drop', 'Distorted fruit near infection'],
    description: 'Cedar apple rust is a fungal disease that requires both apple and cedar trees to complete its life cycle. It produces striking orange spots on apple leaves and gelatinous horns on cedar.',
    treatment: {
      chemical: ['Myclobutanil @ 0.5ml/L', 'Propiconazole @ 1ml/L', 'Mancozeb @ 2.5g/L', 'Fenarimol @ 0.5ml/L'],
      organic: ['Copper hydroxide spray', 'Neem oil application', 'Sulphur spray', 'Remove nearby cedar trees if possible'],
      preventive: ['Remove eastern red cedars within 2 miles', 'Plant resistant apple varieties', 'Apply fungicides at pink bud stage', 'Rake and destroy fallen leaves', 'Monitor cedar trees for galls']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Fruits'],
    season: ['Spring'],
    confidence: 0
  },
  {
    id: 'apple_scab',
    name: 'Apple Scab',
    scientificName: 'Venturia inaequalis',
    crop: 'Apple',
    category: 'fungal',
    severity: 'moderate',
    symptoms: ['Olive-green to brown velvety spots on leaves', 'Corky scab-like lesions on fruit', 'Leaf curling and drop', 'Cracked fruit skin'],
    description: 'Apple scab is the most economically important disease of apple worldwide. It affects both leaves and fruit, causing cosmetic damage that makes fruit unmarketable.',
    treatment: {
      chemical: ['Captan @ 2g/L', 'Mancozeb @ 2.5g/L', 'Myclobutanil @ 0.5ml/L', 'Dodine @ 1g/L'],
      organic: ['Lime sulphur spray', 'Copper spray at green tip', 'Neem oil application', 'Potassium bicarbonate spray'],
      preventive: ['Plant scab-resistant varieties', 'Rake and destroy fallen leaves', 'Apply fungicides from green tip', 'Prune for air circulation', 'Urea spray on fallen leaves in fall']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Fruits'],
    season: ['Spring', 'Summer'],
    confidence: 0
  },
  // GRAPE DISEASES
  {
    id: 'grape_black_rot',
    name: 'Grape Black Rot',
    scientificName: 'Guignardia bidwellii',
    crop: 'Grape',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Reddish-brown circular spots on leaves', 'Black fruiting bodies in spots', 'Brown-black shriveled mummies on fruit', 'Tiny black pustules on canes'],
    description: 'Black rot is the most destructive disease of grapes in many regions. It can destroy an entire grape crop if not controlled, turning berries into hard black mummies.',
    treatment: {
      chemical: ['Mancozeb @ 2.5g/L', 'Captan @ 2g/L', 'Myclobutanil @ 0.5ml/L', 'Azoxystrobin @ 1ml/L'],
      organic: ['Copper hydroxide spray', 'Neem oil application', 'Bacillus subtilis products', 'Potassium bicarbonate spray'],
      preventive: ['Destroy mummified berries', 'Prune for air circulation', 'Apply fungicides from 1-inch shoot growth', 'Remove infected canes', 'Sanitize vineyard floor']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Fruits', 'Canes'],
    season: ['Spring', 'Summer'],
    confidence: 0
  },
  {
    id: 'grape_esca',
    name: 'Grape Esca (Black Measles)',
    scientificName: 'Phaeomoniella chlamydospora',
    crop: 'Grape',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Tiger-stripe pattern on leaves', 'Intervenial chlorosis and necrosis', 'Dark streaks in wood', 'Sudden wilting of canes (apoplexy)'],
    description: 'Esca is a complex trunk disease of grapevine that causes characteristic leaf symptoms and wood decay. It is a major cause of vine decline worldwide, particularly in older vineyards.',
    treatment: {
      chemical: ['No effective chemical cure', 'Trunk injection with fosetyl-Al (experimental)', 'Pruning wound protectants'],
      organic: ['Trunk renewal surgery', 'Compost tea soil drench', 'Mycorrhizal inoculation', 'Proper vine nutrition'],
      preventive: ['Protect pruning wounds', 'Use certified clean nursery stock', 'Avoid large pruning cuts', 'Proper vineyard sanitation', 'Remove severely infected vines']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Trunk', 'Canes'],
    season: ['Summer'],
    confidence: 0
  },
  {
    id: 'grape_leaf_blight',
    name: 'Grape Leaf Blight',
    scientificName: 'Pseudocercospora vitis',
    crop: 'Grape',
    category: 'fungal',
    severity: 'mild',
    symptoms: ['Angular reddish-brown spots on leaves', 'Spots with dark borders', 'Yellowing around lesions', 'Premature defoliation'],
    description: 'Leaf blight is a fungal disease that causes angular spots on grape leaves. While generally less severe than other grape diseases, heavy infections can cause premature defoliation.',
    treatment: {
      chemical: ['Mancozeb @ 2.5g/L', 'Chlorothalonil @ 2g/L', 'Copper oxychloride @ 3g/L'],
      organic: ['Neem oil spray', 'Copper-based products', 'Bacillus subtilis spray', 'Compost tea application'],
      preventive: ['Improve air circulation', 'Remove infected leaves', 'Avoid overhead irrigation', 'Proper vine spacing', 'Sanitation practices']
    },
    spreadRate: 'low',
    affectedParts: ['Leaves'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  // HEALTHY STATES
  {
    id: 'tomato_healthy',
    name: 'Tomato - Healthy',
    scientificName: 'N/A',
    crop: 'Tomato',
    category: 'healthy',
    severity: 'mild',
    symptoms: ['No visible disease symptoms', 'Green vigorous foliage', 'Normal fruit development'],
    description: 'The tomato plant appears healthy with no signs of disease. Continue regular care and monitoring to maintain plant health.',
    treatment: {
      chemical: [],
      organic: ['Continue regular composting', 'Maintain proper watering schedule', 'Monitor for early signs of disease'],
      preventive: ['Regular field scouting', 'Balanced fertilization', 'Proper staking and pruning', 'Weed management', 'Crop rotation planning']
    },
    spreadRate: 'low',
    affectedParts: [],
    season: ['Spring', 'Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'corn_healthy',
    name: 'Corn - Healthy',
    scientificName: 'N/A',
    crop: 'Corn',
    category: 'healthy',
    severity: 'mild',
    symptoms: ['No visible disease symptoms', 'Green healthy leaves', 'Normal ear development'],
    description: 'The corn plant appears healthy with no signs of disease. Continue regular care and monitoring to maintain plant health.',
    treatment: {
      chemical: [],
      organic: ['Continue regular fertilization', 'Maintain proper irrigation', 'Monitor for early signs of disease'],
      preventive: ['Regular field scouting', 'Balanced NPK fertilization', 'Proper plant population', 'Weed control', 'Insect monitoring']
    },
    spreadRate: 'low',
    affectedParts: [],
    season: ['Spring', 'Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'apple_healthy',
    name: 'Apple - Healthy',
    scientificName: 'N/A',
    crop: 'Apple',
    category: 'healthy',
    severity: 'mild',
    symptoms: ['No visible disease symptoms', 'Green healthy foliage', 'Normal fruit development'],
    description: 'The apple tree appears healthy with no signs of disease. Continue regular care and monitoring to maintain tree health.',
    treatment: {
      chemical: [],
      organic: ['Continue regular composting', 'Maintain proper pruning schedule', 'Monitor for early signs of disease'],
      preventive: ['Regular orchard scouting', 'Balanced fertilization', 'Proper pruning for air flow', 'Sanitation practices', 'Dormant oil application']
    },
    spreadRate: 'low',
    affectedParts: [],
    season: ['Spring', 'Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'grape_healthy',
    name: 'Grape - Healthy',
    scientificName: 'N/A',
    crop: 'Grape',
    category: 'healthy',
    severity: 'mild',
    symptoms: ['No visible disease symptoms', 'Green healthy canopy', 'Normal berry development'],
    description: 'The grapevine appears healthy with no signs of disease. Continue regular care and monitoring to maintain vine health.',
    treatment: {
      chemical: [],
      organic: ['Continue regular composting', 'Maintain proper canopy management', 'Monitor for early signs of disease'],
      preventive: ['Regular vineyard scouting', 'Balanced nutrition', 'Proper canopy management', 'Sanitation practices', 'Pruning wound protection']
    },
    spreadRate: 'low',
    affectedParts: [],
    season: ['Spring', 'Summer', 'Fall'],
    confidence: 0
  },
  // ADDITIONAL CROPS
  {
    id: 'rice_blast',
    name: 'Rice Blast',
    scientificName: 'Magnaporthe oryzae',
    crop: 'Rice',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Diamond-shaped lesions on leaves', 'Gray centers with brown margins', 'Neck rot on panicles', 'White to gray blast on nodes'],
    description: 'Rice blast is the most important disease of rice worldwide, occurring in over 85 countries. It can attack rice at any growth stage and can cause yield losses of up to 100%.',
    treatment: {
      chemical: ['Tricyclazole @ 0.6g/L', 'Isoprothiolane @ 1ml/L', 'Azoxystrobin @ 1ml/L', 'Carbendazim @ 1g/L'],
      organic: ['Silicon amendment to soil', 'Neem cake application', 'Trichoderma-based products', 'Balanced NPK fertilization'],
      preventive: ['Use resistant varieties', 'Avoid excessive nitrogen', 'Maintain continuous shallow flooding', 'Proper seed treatment', 'Destroy infected crop residue']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Nodes', 'Panicles'],
    season: ['Summer', 'Fall'],
    confidence: 0
  },
  {
    id: 'wheat_rust',
    name: 'Wheat Stripe Rust',
    scientificName: 'Puccinia striiformis',
    crop: 'Wheat',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Yellow-orange pustules in stripes between veins', 'Yellow streaking on leaves', 'Premature leaf death', 'Shriveled grain'],
    description: 'Stripe rust is a devastating disease of wheat that can cause yield losses exceeding 70%. It spreads rapidly in cool, humid conditions and can devastate entire wheat-growing regions.',
    treatment: {
      chemical: ['Propiconazole @ 1ml/L', 'Tebuconazole @ 1ml/L', 'Azoxystrobin @ 1ml/L', 'Trifloxystrobin + Tebuconazole @ 1g/L'],
      organic: ['Sulphur dust application', 'Neem-based products', 'Compost tea spray', 'Balanced nutrition'],
      preventive: ['Plant resistant varieties', 'Timely sowing', 'Balanced fertilization', 'Seed treatment', 'Destroy volunteer wheat']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves', 'Heads'],
    season: ['Spring'],
    confidence: 0
  },
  {
    id: 'cotton_blight',
    name: 'Cotton Bacterial Blight',
    scientificName: 'Xanthomonas citri pv. malvacearum',
    crop: 'Cotton',
    category: 'bacterial',
    severity: 'moderate',
    symptoms: ['Angular water-soaked spots on leaves', 'Dark brown to black lesions', 'Black arm on stems and petioles', 'Boll rot in severe cases'],
    description: 'Bacterial blight is a serious disease of cotton that affects all above-ground parts. It can cause significant yield loss, particularly in warm, humid conditions.',
    treatment: {
      chemical: ['Streptomycin sulfate @ 0.5g/L', 'Copper oxychloride @ 3g/L', 'Copper hydroxide @ 2g/L', 'Kasugamycin @ 1ml/L'],
      organic: ['Copper-based organic sprays', 'Neem oil application', 'Bacillus subtilis products', 'Proper field drainage'],
      preventive: ['Use acid-delinted treated seed', 'Plant resistant varieties', 'Avoid overhead irrigation', 'Crop rotation', 'Destroy infected crop residue']
    },
    spreadRate: 'medium',
    affectedParts: ['Leaves', 'Stems', 'Bolls'],
    season: ['Summer'],
    confidence: 0
  },
  {
    id: 'soybean_rust',
    name: 'Soybean Rust',
    scientificName: 'Phakopsora pachyrhizi',
    crop: 'Soybean',
    category: 'fungal',
    severity: 'severe',
    symptoms: ['Small tan to dark brown pustules on leaves', 'Rust-colored spore masses', 'Premature defoliation', 'Reduced pod fill'],
    description: 'Soybean rust is a devastating disease that can cause yield losses of up to 80%. It spreads rapidly via wind-blown spores and is particularly damaging in warm, humid environments.',
    treatment: {
      chemical: ['Azoxystrobin @ 1ml/L', 'Pyraclostrobin @ 1ml/L', 'Tebuconazole @ 1ml/L', 'Mancozeb @ 2.5g/L'],
      organic: ['Neem oil spray', 'Bacillus-based products', 'Potassium bicarbonate', 'Compost tea application'],
      preventive: ['Plant early-maturing varieties', 'Early planting dates', 'Scout fields regularly', 'Fungicide application at R1-R3', 'Destroy volunteer soybean']
    },
    spreadRate: 'high',
    affectedParts: ['Leaves'],
    season: ['Summer', 'Fall'],
    confidence: 0
  }
];

// ─── Enrich diseases with similar diseases & cost estimates ───
const similarMap: Record<string, string[]> = {
  tomato_late_blight: ['tomato_early_blight', 'tomato_septoria_leaf_spot'],
  tomato_early_blight: ['tomato_late_blight', 'tomato_septoria_leaf_spot'],
  tomato_leaf_mold: ['tomato_septoria_leaf_spot', 'tomato_early_blight'],
  tomato_septoria_leaf_spot: ['tomato_early_blight', 'tomato_leaf_mold'],
  tomato_spider_mites: ['tomato_yellow_leaf_curl'],
  tomato_yellow_leaf_curl: ['tomato_spider_mites'],
  potato_late_blight: ['potato_early_blight'],
  potato_early_blight: ['potato_late_blight'],
  corn_gray_leaf_spot: ['corn_northern_leaf_blight', 'corn_common_rust'],
  corn_common_rust: ['corn_gray_leaf_spot', 'corn_northern_leaf_blight'],
  corn_northern_leaf_blight: ['corn_gray_leaf_spot', 'corn_common_rust'],
  apple_black_rot: ['apple_cedar_rust', 'apple_scab'],
  apple_cedar_rust: ['apple_scab', 'apple_black_rot'],
  apple_scab: ['apple_cedar_rust', 'apple_black_rot'],
  grape_black_rot: ['grape_esca', 'grape_leaf_blight'],
  grape_esca: ['grape_black_rot', 'grape_leaf_blight'],
  grape_leaf_blight: ['grape_black_rot'],
  rice_blast: ['wheat_rust'],
  wheat_rust: ['rice_blast'],
  cotton_blight: ['soybean_rust'],
  soybean_rust: ['cotton_blight'],
};

const costMap: Record<string, { low: number; high: number }> = {
  tomato_late_blight: { low: 25, high: 80 },
  tomato_early_blight: { low: 15, high: 45 },
  tomato_leaf_mold: { low: 10, high: 35 },
  tomato_septoria_leaf_spot: { low: 10, high: 30 },
  tomato_spider_mites: { low: 15, high: 50 },
  tomato_yellow_leaf_curl: { low: 30, high: 100 },
  potato_late_blight: { low: 30, high: 90 },
  potato_early_blight: { low: 15, high: 50 },
  corn_gray_leaf_spot: { low: 20, high: 60 },
  corn_common_rust: { low: 10, high: 35 },
  corn_northern_leaf_blight: { low: 20, high: 65 },
  apple_black_rot: { low: 25, high: 75 },
  apple_cedar_rust: { low: 15, high: 50 },
  apple_scab: { low: 20, high: 65 },
  grape_black_rot: { low: 25, high: 80 },
  grape_esca: { low: 40, high: 150 },
  grape_leaf_blight: { low: 10, high: 35 },
  rice_blast: { low: 20, high: 70 },
  wheat_rust: { low: 20, high: 65 },
  cotton_blight: { low: 15, high: 55 },
  soybean_rust: { low: 20, high: 60 },
};

diseaseDatabase.forEach(d => {
  d.similarDiseases = similarMap[d.id] || [];
  d.costEstimate = costMap[d.id] ? { ...costMap[d.id], currency: 'USD' } : { low: 10, high: 50, currency: 'USD' };
});

export const cropList = [...new Set(diseaseDatabase.map(d => d.crop))];

export const getDiseasesByCrop = (crop: string) => diseaseDatabase.filter(d => d.crop === crop);

export const getDiseaseById = (id: string) => diseaseDatabase.find(d => d.id === id);
