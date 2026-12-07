// Quiz Data
// Question bank: Practical & Oral (with answers) - every MODEL is its own quiz part.
// Each question carries the image of its model's data figure.

export interface Question {
  id: number
  question: string
  questionAr: string
  type: 'multiple-choice' | 'true-false' | 'image' | 'fill-blank' | 'matching'
  options: string[]
  optionsAr: string[]
  correctAnswer: number
  explanation: string
  explanationAr: string
  image?: string
  matchingItems?: {
    left: string[]
    right: string[]
    correctMatches: number[]
  }
}

export interface QuizPart {
  id: number
  title: string
  titleAr: string
  desc: string
  descAr: string
  questions: Question[]
}


// Part titles & descriptions (one part per MODEL)
export const partTitles: { title: string; titleAr: string; desc: string; descAr: string }[] = [
  { title: 'Carbohydrate Loading', titleAr: 'تحميل الكربوهيدرات', desc: 'Marathon runner - 3-day CHO loading, protein/fat targets, glycogen-bound water', descAr: 'عداء ماراثون - تحميل كربوهيدرات 3 أيام، البروتين والدهون، الماء المرتبط بالجليكوجين' },
  { title: 'Hydration & Sweat Rate', titleAr: 'الترطيب ومعدل العرق', desc: 'Soccer player - net mass loss, sweat rate, sodium loss, rehydration', descAr: 'لاعب كرة قدم - صافي فقدان الوزن، معدل العرق، فقدان الصوديوم، إعادة الترطيب' },
  { title: 'Weight Making', titleAr: 'خفض الوزن قبل الوزن الرسمي', desc: 'Boxer - safe water cut, 6-day deficit, refeed and ring weight', descAr: 'ملاكم - خفض ماء آمن، عجز 6 أيام، إعادة تحميل، وزن الحلبة' },
  { title: 'Supplementation Plan', titleAr: 'خطة المكملات', desc: 'Track cyclist - creatine, caffeine, beta-alanine, beetroot, bicarbonate', descAr: 'دراج مضمار - كرياتين، كافيين، بيتا-ألانين، بنجر، بيكربونات' },
  { title: 'Energy Availability (RED-S)', titleAr: 'التوافر الطاقي (RED-S)', desc: 'Female gymnast - FM/FFM, EA, RED-S risk, calcium & vitamin D', descAr: 'لاعبة جمباز - دهون وكتلة خالية، التوافر الطاقي، خطورة RED-S، كالسيوم وفيتامين د' },
  { title: 'Multiple Races in One Day', titleAr: 'أكثر من سباق في يوم واحد', desc: 'Swimmer - pre/post-race CHO, fluids, meal timing', descAr: 'سباح - كربوهيدرات قبل وبعد السباق، سوائل، توقيت الوجبات' },
  { title: 'Altitude Training Camp', titleAr: 'معسكر تدريب على الارتفاع', desc: 'Distance runner - adjusted BMR/TDEE, macros, fluid, iron', descAr: 'عداءة مسافات - BMR وTDEE المعدل، الماكروز، السوائل، الحديد' },
  { title: 'Injury & Immobilization', titleAr: 'الإصابة والتثبيت', desc: 'Basketball player - energy/protein targets, leucine, omega-3, collagen', descAr: 'لاعب سلة - أهداف الطاقة والبروتين، ليوسين، أوميغا-3، كولاجين' },
  { title: 'Exchange Lists', titleAr: 'بدائل التغذية (Exchange Lists)', desc: 'Triathlete - starch/fruit/milk/meat/fat exchanges and food equivalents', descAr: 'ترياثليت - بدائل النشويات والفواكه والحليب واللحم والدهون ومكافئات الأطعمة' },
  { title: 'Vegan Youth Athlete', titleAr: 'لاعب نباتي في سن المراهقة', desc: 'Vegan soccer player - adjusted protein, iron, calcium, B12', descAr: 'لاعب كرة قدم نباتي - بروتين معدل، حديد، كالسيوم، B12' },
  { title: 'Body Composition Assessment', titleAr: 'تقييم تركيب الجسم', desc: 'DXA report - fat mass, FFM, body fat %, bone mineral content', descAr: 'تقرير DXA - كتلة الدهون، الكتلة الخالية، نسبة الدهون، محتوى العظام' },
  { title: 'Hydration and Sweat Rate', titleAr: 'الترطيب ومعدل العرق (عملي)', desc: 'Training session - mass loss, sweat loss, sweat rate, electrolytes', descAr: 'جلسة تدريب - فقدان الوزن، العرق، معدل العرق، الإلكتروليتات' },
  { title: 'Energy and Macronutrient Intake', titleAr: 'الطاقة والمدخول من الماكروز', desc: 'Daily intake - energy from CHO/protein/fat, g/kg, total kcal', descAr: 'مدخول يومي - طاقة الكربوهيدرات والبروتين والدهون، جم/كجم، إجمالي السعرات' },
  { title: 'Muscle Glycogen', titleAr: 'الجليكوجين العضلي', desc: 'Biopsy data - pre/post exercise and 4-hour recovery with drinks A/B', descAr: 'بيانات خزعة - قبل وبعد التمرين واستشفاء 4 ساعات بالمشروبين A وB' },
  { title: 'Post-exercise Muscle Protein Synthesis', titleAr: 'تخليق بروتين العضلة بعد التمرين', desc: 'Fractional synthesis rate at 0, 10, 20 and 40 g protein', descAr: 'معدل التخليق الجزئي عند 0 و10 و20 و40 جم بروتين' },
  { title: 'Energy Metabolism', titleAr: 'أيض الطاقة', desc: 'Indirect calorimetry - VO2, VCO2, RER at two stages', descAr: 'قياس غير مباشر - VO2 وVCO2 وRER في مرحلتين' },
  { title: 'Blood Report & Iron Status', titleAr: 'تقرير الدم وحالة الحديد', desc: 'Hemoglobin, ferritin, transferrin saturation, CRP', descAr: 'الهيموجلوبين، الفيريتين، تشبع الترانسفيرين، CRP' },
  { title: 'Energy Availability', titleAr: 'التوافر الطاقي', desc: 'Intake, exercise energy expenditure, FFM - EA calculation', descAr: 'المدخول، طاقة التمرين، الكتلة الخالية من الدهون - حساب EA' },
]


// ═══════════════════════════════════════════════════════════════
// MODEL 1 : Carbohydrate Loading
// ═══════════════════════════════════════════════════════════════
// GitHub Pages serves the site from /<repo>/, so public assets need this prefix.
const assetBase = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const quizModel1: Question[] = [
    {
    id: 1,
    question: "Target daily carbohydrate intake (g/day) for the 70 kg marathon runner during carbohydrate loading?",
    questionAr: "Target daily carbohydrate intake (g/day) for the 70 kg marathon runner during carbohydrate loading?",
    type: 'multiple-choice',
    options: ["350 g/day", "700 g/day", "490 g/day", "1,000 g/day"],
    optionsAr: ["350 g/day", "700 g/day", "490 g/day", "1,000 g/day"],
    correctAnswer: 1,
    explanation: "70 kg x 10 g/kg = 700 g/day.",
    explanationAr: "70 kg x 10 g/kg = 700 g/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 2,
    question: "Total calories from carbohydrates during the carbohydrate loading protocol (kcal/day)?",
    questionAr: "Total calories from carbohydrates during the carbohydrate loading protocol (kcal/day)?",
    type: 'multiple-choice',
    options: ["700 kcal/day", "2,100 kcal/day", "3,633 kcal/day", "2,800 kcal/day"],
    optionsAr: ["700 kcal/day", "2,100 kcal/day", "3,633 kcal/day", "2,800 kcal/day"],
    correctAnswer: 3,
    explanation: "700 g x 4 kcal/g = 2,800 kcal/day.",
    explanationAr: "700 g x 4 kcal/g = 2,800 kcal/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 3,
    question: "Daily protein intake for the athlete (g/day)?",
    questionAr: "Daily protein intake for the athlete (g/day)?",
    type: 'multiple-choice',
    options: ["98 g/day", "70 g/day", "105 g/day", "140 g/day"],
    optionsAr: ["98 g/day", "70 g/day", "105 g/day", "140 g/day"],
    correctAnswer: 0,
    explanation: "70 kg x 1.4 g/kg = 98 g/day.",
    explanationAr: "70 kg x 1.4 g/kg = 98 g/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 4,
    question: "Daily energy from protein (kcal/day)?",
    questionAr: "Daily energy from protein (kcal/day)?",
    type: 'multiple-choice',
    options: ["98 kcal/day", "280 kcal/day", "392 kcal/day", "441 kcal/day"],
    optionsAr: ["98 kcal/day", "280 kcal/day", "392 kcal/day", "441 kcal/day"],
    correctAnswer: 2,
    explanation: "98 g x 4 kcal/g = 392 kcal/day.",
    explanationAr: "98 g x 4 kcal/g = 392 kcal/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 5,
    question: "Daily fat intake for the athlete (g/day)?",
    questionAr: "Daily fat intake for the athlete (g/day)?",
    type: 'multiple-choice',
    options: ["35 g/day", "70 g/day", "49 g/day", "98 g/day"],
    optionsAr: ["35 g/day", "70 g/day", "49 g/day", "98 g/day"],
    correctAnswer: 2,
    explanation: "70 kg x 0.7 g/kg = 49 g/day.",
    explanationAr: "70 kg x 0.7 g/kg = 49 g/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 6,
    question: "Daily energy from fat (kcal/day)?",
    questionAr: "Daily energy from fat (kcal/day)?",
    type: 'multiple-choice',
    options: ["441 kcal/day", "343 kcal/day", "392 kcal/day", "490 kcal/day"],
    optionsAr: ["441 kcal/day", "343 kcal/day", "392 kcal/day", "490 kcal/day"],
    correctAnswer: 0,
    explanation: "49 g x 9 kcal/g = 441 kcal/day.",
    explanationAr: "49 g x 9 kcal/g = 441 kcal/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 7,
    question: "Total daily energy intake during the loading days (kcal/day)?",
    questionAr: "Total daily energy intake during the loading days (kcal/day)?",
    type: 'multiple-choice',
    options: ["2,800 kcal/day", "3,000 kcal/day", "3,388 kcal/day", "3,633 kcal/day"],
    optionsAr: ["2,800 kcal/day", "3,000 kcal/day", "3,388 kcal/day", "3,633 kcal/day"],
    correctAnswer: 3,
    explanation: "2,800 + 392 + 441 = 3,633 kcal/day.",
    explanationAr: "2,800 + 392 + 441 = 3,633 kcal/day.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 8,
    question: "Carbohydrate percentage of total calories during loading (%)?",
    questionAr: "Carbohydrate percentage of total calories during loading (%)?",
    type: 'multiple-choice',
    options: ["57.6%", "77.1%", "65.0%", "88.0%"],
    optionsAr: ["57.6%", "77.1%", "65.0%", "88.0%"],
    correctAnswer: 1,
    explanation: "(2,800 / 3,633) x 100 = 77.1%.",
    explanationAr: "(2,800 / 3,633) x 100 = 77.1%.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 9,
    question: "Carbohydrate per feeding when the 700 g is divided across 5 feedings (g)?",
    questionAr: "Carbohydrate per feeding when the 700 g is divided across 5 feedings (g)?",
    type: 'multiple-choice',
    options: ["100 g", "140 g", "175 g", "350 g"],
    optionsAr: ["100 g", "140 g", "175 g", "350 g"],
    correctAnswer: 1,
    explanation: "700 g / 5 feedings = 140 g CHO per feeding.",
    explanationAr: "700 g / 5 feedings = 140 g CHO per feeding.",
    image: `${assetBase}/data/data1.png`
  },
    {
    id: 10,
    question: "Expected water weight gain from the ~500 g net glycogen gain (kg)?",
    questionAr: "Expected water weight gain from the ~500 g net glycogen gain (kg)?",
    type: 'multiple-choice',
    options: ["0.5 kg", "3.0 kg", "4.5 kg", "1.5 kg"],
    optionsAr: ["0.5 kg", "3.0 kg", "4.5 kg", "1.5 kg"],
    correctAnswer: 3,
    explanation: "500 g glycogen x 3 g water = 1,500 g = 1.5 kg.",
    explanationAr: "500 g glycogen x 3 g water = 1,500 g = 1.5 kg.",
    image: `${assetBase}/data/data1.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 2 : Hydration & Sweat Rate
// ═══════════════════════════════════════════════════════════════
export const quizModel2: Question[] = [
    {
    id: 11,
    question: "Net body mass loss of the 75 kg soccer player after the session (kg)?",
    questionAr: "Net body mass loss of the 75 kg soccer player after the session (kg)?",
    type: 'multiple-choice',
    options: ["1.8 kg", "1.6 kg", "2.0 kg", "1.0 kg"],
    optionsAr: ["1.8 kg", "1.6 kg", "2.0 kg", "1.0 kg"],
    correctAnswer: 0,
    explanation: "75.0 kg - 73.2 kg = 1.8 kg (1,800 g).",
    explanationAr: "75.0 kg - 73.2 kg = 1.8 kg (1,800 g).",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 12,
    question: "Percentage of body mass dehydration (%)?",
    questionAr: "Percentage of body mass dehydration (%)?",
    type: 'multiple-choice',
    options: ["1.8%", "2.0%", "2.4%", "3.2%"],
    optionsAr: ["1.8%", "2.0%", "2.4%", "3.2%"],
    correctAnswer: 2,
    explanation: "(1.8 / 75.0) x 100 = 2.4% (performance-impairing, >2%).",
    explanationAr: "(1.8 / 75.0) x 100 = 2.4% (performance-impairing, >2%).",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 13,
    question: "Total sweat loss volume during the session (L)?",
    questionAr: "Total sweat loss volume during the session (L)?",
    type: 'multiple-choice',
    options: ["1.6 L", "1.8 L", "2.4 L", "2.6 L"],
    optionsAr: ["1.6 L", "1.8 L", "2.4 L", "2.6 L"],
    correctAnswer: 2,
    explanation: "1.8 L (mass loss) + 0.8 L (intake) - 0.2 L (urine) = 2.4 L.",
    explanationAr: "1.8 L (mass loss) + 0.8 L (intake) - 0.2 L (urine) = 2.4 L.",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 14,
    question: "Hourly sweat rate (L/hour)?",
    questionAr: "Hourly sweat rate (L/hour)?",
    type: 'multiple-choice',
    options: ["1.6 L/hour", "0.8 L/hour", "1.2 L/hour", "2.4 L/hour"],
    optionsAr: ["1.6 L/hour", "0.8 L/hour", "1.2 L/hour", "2.4 L/hour"],
    correctAnswer: 0,
    explanation: "2.4 L / 1.5 hours = 1.6 L/hour (1,600 mL/hr).",
    explanationAr: "2.4 L / 1.5 hours = 1.6 L/hour (1,600 mL/hr).",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 15,
    question: "Total sodium lost in sweat during the session (mg)?",
    questionAr: "Total sodium lost in sweat during the session (mg)?",
    type: 'multiple-choice',
    options: ["1,980 mg", "2,400 mg", "3,300 mg", "2,640 mg"],
    optionsAr: ["1,980 mg", "2,400 mg", "3,300 mg", "2,640 mg"],
    correctAnswer: 3,
    explanation: "2.4 L x 1,100 mg/L = 2,640 mg sodium.",
    explanationAr: "2.4 L x 1,100 mg/L = 2,640 mg sodium.",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 16,
    question: "Hourly sodium loss rate (mg/hour)?",
    questionAr: "Hourly sodium loss rate (mg/hour)?",
    type: 'multiple-choice',
    options: ["880 mg/hour", "1,760 mg/hour", "1,320 mg/hour", "2,640 mg/hour"],
    optionsAr: ["880 mg/hour", "1,760 mg/hour", "1,320 mg/hour", "2,640 mg/hour"],
    correctAnswer: 1,
    explanation: "2,640 mg / 1.5 hours = 1,760 mg/hour.",
    explanationAr: "2,640 mg / 1.5 hours = 1,760 mg/hour.",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 17,
    question: "Post-exercise rehydration target at 150% of net loss (L)?",
    questionAr: "Post-exercise rehydration target at 150% of net loss (L)?",
    type: 'multiple-choice',
    options: ["1.8 L", "2.7 L", "2.4 L", "3.6 L"],
    optionsAr: ["1.8 L", "2.7 L", "2.4 L", "3.6 L"],
    correctAnswer: 1,
    explanation: "1.8 L x 1.50 = 2.7 L (2,700 mL).",
    explanationAr: "1.8 L x 1.50 = 2.7 L (2,700 mL).",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 18,
    question: "Hourly fluid intake rate over the 4-hour recovery window (mL/hour)?",
    questionAr: "Hourly fluid intake rate over the 4-hour recovery window (mL/hour)?",
    type: 'multiple-choice',
    options: ["450 mL/hour", "600 mL/hour", "720 mL/hour", "675 mL/hour"],
    optionsAr: ["450 mL/hour", "600 mL/hour", "720 mL/hour", "675 mL/hour"],
    correctAnswer: 3,
    explanation: "2,700 mL / 4 hours = 675 mL/hour.",
    explanationAr: "2,700 mL / 4 hours = 675 mL/hour.",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 19,
    question: "Minimum sodium needed in the recovery fluids at 1,000 mg/L (mg)?",
    questionAr: "Minimum sodium needed in the recovery fluids at 1,000 mg/L (mg)?",
    type: 'multiple-choice',
    options: ["2,700 mg", "1,800 mg", "2,400 mg", "3,600 mg"],
    optionsAr: ["2,700 mg", "1,800 mg", "2,400 mg", "3,600 mg"],
    correctAnswer: 0,
    explanation: "2.7 L x 1,000 mg/L = 2,700 mg sodium.",
    explanationAr: "2.7 L x 1,000 mg/L = 2,700 mg sodium.",
    image: `${assetBase}/data/data2.png`
  },
    {
    id: 20,
    question: "Number of electrolyte tablets needed if 1 tablet = 450 mg Na+ (tablets)?",
    questionAr: "Number of electrolyte tablets needed if 1 tablet = 450 mg Na+ (tablets)?",
    type: 'multiple-choice',
    options: ["4 tablets", "5 tablets", "6 tablets", "8 tablets"],
    optionsAr: ["4 tablets", "5 tablets", "6 tablets", "8 tablets"],
    correctAnswer: 2,
    explanation: "2,700 mg / 450 mg per tablet = 6 tablets.",
    explanationAr: "2,700 mg / 450 mg per tablet = 6 tablets.",
    image: `${assetBase}/data/data2.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 3 : Weight Making
// ═══════════════════════════════════════════════════════════════
export const quizModel3: Question[] = [
    {
    id: 21,
    question: "Total weight reduction required for the 66.0 kg boxer to reach the 63.5 kg division (kg)?",
    questionAr: "Total weight reduction required for the 66.0 kg boxer to reach the 63.5 kg division (kg)?",
    type: 'multiple-choice',
    options: ["1.5 kg", "2.0 kg", "2.5 kg", "3.0 kg"],
    optionsAr: ["1.5 kg", "2.0 kg", "2.5 kg", "3.0 kg"],
    correctAnswer: 2,
    explanation: "66.0 kg - 63.5 kg = 2.5 kg.",
    explanationAr: "66.0 kg - 63.5 kg = 2.5 kg.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 22,
    question: "Maximum safe acute water cut allowed in the final 24 hours (kg)?",
    questionAr: "Maximum safe acute water cut allowed in the final 24 hours (kg)?",
    type: 'multiple-choice',
    options: ["1.32 kg", "1.00 kg", "1.50 kg", "2.50 kg"],
    optionsAr: ["1.32 kg", "1.00 kg", "1.50 kg", "2.50 kg"],
    correctAnswer: 0,
    explanation: "66.0 kg x 0.02 = 1.32 kg.",
    explanationAr: "66.0 kg x 0.02 = 1.32 kg.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 23,
    question: "Weight loss required via the 6-day low-residue diet and caloric deficit (kg)?",
    questionAr: "Weight loss required via the 6-day low-residue diet and caloric deficit (kg)?",
    type: 'multiple-choice',
    options: ["0.50 kg", "1.00 kg", "1.32 kg", "1.18 kg"],
    optionsAr: ["0.50 kg", "1.00 kg", "1.32 kg", "1.18 kg"],
    correctAnswer: 3,
    explanation: "2.50 kg - 1.32 kg = 1.18 kg.",
    explanationAr: "2.50 kg - 1.32 kg = 1.18 kg.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 24,
    question: "Total energy deficit needed to lose 1.18 kg at 7,700 kcal/kg (kcal)?",
    questionAr: "Total energy deficit needed to lose 1.18 kg at 7,700 kcal/kg (kcal)?",
    type: 'multiple-choice',
    options: ["6,050 kcal", "9,086 kcal", "7,700 kcal", "12,320 kcal"],
    optionsAr: ["6,050 kcal", "9,086 kcal", "7,700 kcal", "12,320 kcal"],
    correctAnswer: 1,
    explanation: "1.18 kg x 7,700 kcal/kg = 9,086 kcal.",
    explanationAr: "1.18 kg x 7,700 kcal/kg = 9,086 kcal.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 25,
    question: "Daily caloric deficit over the 6 days (kcal/day)?",
    questionAr: "Daily caloric deficit over the 6 days (kcal/day)?",
    type: 'multiple-choice',
    options: ["~1,000 kcal/day", "~1,514 kcal/day", "~1,286 kcal/day", "~1,800 kcal/day"],
    optionsAr: ["~1,000 kcal/day", "~1,514 kcal/day", "~1,286 kcal/day", "~1,800 kcal/day"],
    correctAnswer: 1,
    explanation: "9,086 kcal / 6 days = ~1,514 kcal/day.",
    explanationAr: "9,086 kcal / 6 days = ~1,514 kcal/day.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 26,
    question: "Target daily calorie intake during the 6-day cut with a baseline TDEE of 3,100 kcal/day (kcal/day)?",
    questionAr: "Target daily calorie intake during the 6-day cut with a baseline TDEE of 3,100 kcal/day (kcal/day)?",
    type: 'multiple-choice',
    options: ["1,300 kcal/day", "1,700 kcal/day", "2,000 kcal/day", "1,586 kcal/day"],
    optionsAr: ["1,300 kcal/day", "1,700 kcal/day", "2,000 kcal/day", "1,586 kcal/day"],
    correctAnswer: 3,
    explanation: "3,100 - 1,514 = 1,586 kcal/day.",
    explanationAr: "3,100 - 1,514 = 1,586 kcal/day.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 27,
    question: "High protein target to preserve lean mass at 2.2 g/kg of 66 kg (g/day)?",
    questionAr: "High protein target to preserve lean mass at 2.2 g/kg of 66 kg (g/day)?",
    type: 'multiple-choice',
    options: ["145.2 g/day", "99.0 g/day", "120.0 g/day", "200.0 g/day"],
    optionsAr: ["145.2 g/day", "99.0 g/day", "120.0 g/day", "200.0 g/day"],
    correctAnswer: 0,
    explanation: "66 kg x 2.2 g/kg = 145.2 g/day (581 kcal).",
    explanationAr: "66 kg x 2.2 g/kg = 145.2 g/day (581 kcal).",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 28,
    question: "Post-weigh-in rehydration target at 150% of the 1.32 kg water cut (L)?",
    questionAr: "Post-weigh-in rehydration target at 150% of the 1.32 kg water cut (L)?",
    type: 'multiple-choice',
    options: ["1.32 L", "1.50 L", "1.98 L", "2.64 L"],
    optionsAr: ["1.32 L", "1.50 L", "1.98 L", "2.64 L"],
    correctAnswer: 2,
    explanation: "1.32 L x 1.50 = 1.98 L (1,980 mL) over the first 6 hours.",
    explanationAr: "1.32 L x 1.50 = 1.98 L (1,980 mL) over the first 6 hours.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 29,
    question: "Post-weigh-in carbohydrate refeed target at 8 g/kg of 63.5 kg over 24 hours (g)?",
    questionAr: "Post-weigh-in carbohydrate refeed target at 8 g/kg of 63.5 kg over 24 hours (g)?",
    type: 'multiple-choice',
    options: ["400 g CHO", "320 g CHO", "508 g CHO", "560 g CHO"],
    optionsAr: ["400 g CHO", "320 g CHO", "508 g CHO", "560 g CHO"],
    correctAnswer: 2,
    explanation: "63.5 kg x 8 g/kg = 508 g CHO over 24 hours.",
    explanationAr: "63.5 kg x 8 g/kg = 508 g CHO over 24 hours.",
    image: `${assetBase}/data/data3.png`
  },
    {
    id: 30,
    question: "Expected ring weight at bout time after restoring fluid and glycogen (kg)?",
    questionAr: "Expected ring weight at bout time after restoring fluid and glycogen (kg)?",
    type: 'multiple-choice',
    options: ["~65.6 kg", "~63.5 kg", "~64.0 kg", "~66.5 kg"],
    optionsAr: ["~65.6 kg", "~63.5 kg", "~64.0 kg", "~66.5 kg"],
    correctAnswer: 0,
    explanation: "63.5 kg + 1.32 kg fluid + ~0.8 kg glycogen/water = ~65.6 kg.",
    explanationAr: "63.5 kg + 1.32 kg fluid + ~0.8 kg glycogen/water = ~65.6 kg.",
    image: `${assetBase}/data/data3.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 4 : Supplementation Plan
// ═══════════════════════════════════════════════════════════════
export const quizModel4: Question[] = [
    {
    id: 31,
    question: "Creatine daily loading dose for the 80 kg cyclist at 0.3 g/kg/day (g/day)?",
    questionAr: "Creatine daily loading dose for the 80 kg cyclist at 0.3 g/kg/day (g/day)?",
    type: 'multiple-choice',
    options: ["4.0 g/day", "12.0 g/day", "32.0 g/day", "24.0 g/day"],
    optionsAr: ["4.0 g/day", "12.0 g/day", "32.0 g/day", "24.0 g/day"],
    correctAnswer: 3,
    explanation: "80 kg x 0.3 g/kg = 24.0 g/day.",
    explanationAr: "80 kg x 0.3 g/kg = 24.0 g/day.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 32,
    question: "Single creatine dose when the loading dose is split into 4 equal doses (g)?",
    questionAr: "Single creatine dose when the loading dose is split into 4 equal doses (g)?",
    type: 'multiple-choice',
    options: ["3.0 g", "6.0 g", "4.0 g", "8.0 g"],
    optionsAr: ["3.0 g", "6.0 g", "4.0 g", "8.0 g"],
    correctAnswer: 1,
    explanation: "24.0 g / 4 = 6.0 g per dose.",
    explanationAr: "24.0 g / 4 = 6.0 g per dose.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 33,
    question: "Creatine daily maintenance dose from day 6 onward at 0.05 g/kg/day (g/day)?",
    questionAr: "Creatine daily maintenance dose from day 6 onward at 0.05 g/kg/day (g/day)?",
    type: 'multiple-choice',
    options: ["2.0 g/day", "4.0 g/day", "6.0 g/day", "8.0 g/day"],
    optionsAr: ["2.0 g/day", "4.0 g/day", "6.0 g/day", "8.0 g/day"],
    correctAnswer: 1,
    explanation: "80 kg x 0.05 g/kg = 4.0 g/day (standard 3-5 g/day).",
    explanationAr: "80 kg x 0.05 g/kg = 4.0 g/day (standard 3-5 g/day).",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 34,
    question: "Total creatine consumed over a 30-day cycle (5 loading + 25 maintenance days) (g)?",
    questionAr: "Total creatine consumed over a 30-day cycle (5 loading + 25 maintenance days) (g)?",
    type: 'multiple-choice',
    options: ["100 g", "120 g", "300 g", "220 g"],
    optionsAr: ["100 g", "120 g", "300 g", "220 g"],
    correctAnswer: 3,
    explanation: "(24 g x 5) + (4 g x 25) = 120 + 100 = 220 g.",
    explanationAr: "(24 g x 5) + (4 g x 25) = 120 + 100 = 220 g.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 35,
    question: "Pre-race caffeine dose at 4 mg/kg (mg)?",
    questionAr: "Pre-race caffeine dose at 4 mg/kg (mg)?",
    type: 'multiple-choice',
    options: ["320 mg", "200 mg", "240 mg", "400 mg"],
    optionsAr: ["320 mg", "200 mg", "240 mg", "400 mg"],
    correctAnswer: 0,
    explanation: "80 kg x 4 mg/kg = 320 mg caffeine.",
    explanationAr: "80 kg x 4 mg/kg = 320 mg caffeine.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 36,
    question: "Number of caffeine capsules needed if 1 capsule = 100 mg (capsules)?",
    questionAr: "Number of caffeine capsules needed if 1 capsule = 100 mg (capsules)?",
    type: 'multiple-choice',
    options: ["2 capsules", "4 capsules", "3 capsules", "5 capsules"],
    optionsAr: ["2 capsules", "4 capsules", "3 capsules", "5 capsules"],
    correctAnswer: 2,
    explanation: "320 mg / 100 mg = 3.2 capsules (3 capsules = 300 mg).",
    explanationAr: "320 mg / 100 mg = 3.2 capsules (3 capsules = 300 mg).",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 37,
    question: "Daily beta-alanine dose at 65 mg/kg/day (mg/day)?",
    questionAr: "Daily beta-alanine dose at 65 mg/kg/day (mg/day)?",
    type: 'multiple-choice',
    options: ["3,200 mg/day", "4,800 mg/day", "5,200 mg/day", "6,400 mg/day"],
    optionsAr: ["3,200 mg/day", "4,800 mg/day", "5,200 mg/day", "6,400 mg/day"],
    correctAnswer: 2,
    explanation: "80 kg x 65 mg/kg = 5,200 mg/day = 5.2 g/day.",
    explanationAr: "80 kg x 65 mg/kg = 5,200 mg/day = 5.2 g/day.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 38,
    question: "Single beta-alanine dose when split into 4 doses to avoid paresthesia (g)?",
    questionAr: "Single beta-alanine dose when split into 4 doses to avoid paresthesia (g)?",
    type: 'multiple-choice',
    options: ["1.3 g", "0.65 g", "2.6 g", "5.2 g"],
    optionsAr: ["1.3 g", "0.65 g", "2.6 g", "5.2 g"],
    correctAnswer: 0,
    explanation: "5.2 g / 4 = 1.3 g per dose.",
    explanationAr: "5.2 g / 4 = 1.3 g per dose.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 39,
    question: "Number of concentrated beetroot juice shots needed for 8 mmol nitrate if 1 shot = 4 mmol (shots)?",
    questionAr: "Number of concentrated beetroot juice shots needed for 8 mmol nitrate if 1 shot = 4 mmol (shots)?",
    type: 'multiple-choice',
    options: ["1 shot", "3 shots", "4 shots", "2 shots"],
    optionsAr: ["1 shot", "3 shots", "4 shots", "2 shots"],
    correctAnswer: 3,
    explanation: "8 mmol / 4 mmol per shot = 2 shots.",
    explanationAr: "8 mmol / 4 mmol per shot = 2 shots.",
    image: `${assetBase}/data/data4.png`
  },
    {
    id: 40,
    question: "Sodium bicarbonate acute buffer dose at 0.3 g/kg, 90 minutes pre-race (g)?",
    questionAr: "Sodium bicarbonate acute buffer dose at 0.3 g/kg, 90 minutes pre-race (g)?",
    type: 'multiple-choice',
    options: ["12.0 g", "24.0 g", "16.0 g", "32.0 g"],
    optionsAr: ["12.0 g", "24.0 g", "16.0 g", "32.0 g"],
    correctAnswer: 1,
    explanation: "80 kg x 0.3 g/kg = 24.0 g sodium bicarbonate.",
    explanationAr: "80 kg x 0.3 g/kg = 24.0 g sodium bicarbonate.",
    image: `${assetBase}/data/data4.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 5 : Energy Availability (RED-S)
// ═══════════════════════════════════════════════════════════════
export const quizModel5: Question[] = [
    {
    id: 41,
    question: "Fat mass of the 48.0 kg gymnast with 12.5% body fat (kg)?",
    questionAr: "Fat mass of the 48.0 kg gymnast with 12.5% body fat (kg)?",
    type: 'multiple-choice',
    options: ["4.8 kg", "6.0 kg", "5.0 kg", "12.0 kg"],
    optionsAr: ["4.8 kg", "6.0 kg", "5.0 kg", "12.0 kg"],
    correctAnswer: 1,
    explanation: "48.0 kg x 0.125 = 6.0 kg.",
    explanationAr: "48.0 kg x 0.125 = 6.0 kg.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 42,
    question: "Fat-free mass of the gymnast (kg)?",
    questionAr: "Fat-free mass of the gymnast (kg)?",
    type: 'multiple-choice',
    options: ["36.0 kg", "40.0 kg", "43.2 kg", "42.0 kg"],
    optionsAr: ["36.0 kg", "40.0 kg", "43.2 kg", "42.0 kg"],
    correctAnswer: 3,
    explanation: "48.0 kg - 6.0 kg = 42.0 kg.",
    explanationAr: "48.0 kg - 6.0 kg = 42.0 kg.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 43,
    question: "Net energy available after exercise with an intake of 1,850 kcal and EEE of 950 kcal (kcal/day)?",
    questionAr: "Net energy available after exercise with an intake of 1,850 kcal and EEE of 950 kcal (kcal/day)?",
    type: 'multiple-choice',
    options: ["900 kcal/day", "950 kcal/day", "1,850 kcal/day", "2,800 kcal/day"],
    optionsAr: ["900 kcal/day", "950 kcal/day", "1,850 kcal/day", "2,800 kcal/day"],
    correctAnswer: 0,
    explanation: "1,850 kcal - 950 kcal = 900 kcal/day.",
    explanationAr: "1,850 kcal - 950 kcal = 900 kcal/day.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 44,
    question: "Current energy availability (kcal/kg FFM/day)?",
    questionAr: "Current energy availability (kcal/kg FFM/day)?",
    type: 'multiple-choice',
    options: ["15.0 kcal/kg FFM/day", "24.0 kcal/kg FFM/day", "21.4 kcal/kg FFM/day", "30.0 kcal/kg FFM/day"],
    optionsAr: ["15.0 kcal/kg FFM/day", "24.0 kcal/kg FFM/day", "21.4 kcal/kg FFM/day", "30.0 kcal/kg FFM/day"],
    correctAnswer: 2,
    explanation: "900 kcal / 42.0 kg FFM = 21.4 kcal/kg FFM/day.",
    explanationAr: "900 kcal / 42.0 kg FFM = 21.4 kcal/kg FFM/day.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 45,
    question: "Clinical RED-S risk classification for this athlete?",
    questionAr: "Clinical RED-S risk classification for this athlete?",
    type: 'multiple-choice',
    options: ["Optimal energy availability (no risk)", "Moderate energy availability (no risk)", "Severe Low Energy Availability (High RED-S Risk)", "Energy availability above 45 kcal/kg FFM/day"],
    optionsAr: ["Optimal energy availability (no risk)", "Moderate energy availability (no risk)", "Severe Low Energy Availability (High RED-S Risk)", "Energy availability above 45 kcal/kg FFM/day"],
    correctAnswer: 2,
    explanation: "21.4 < 30 kcal/kg FFM/day = severe low energy availability (high RED-S risk).",
    explanationAr: "21.4 < 30 kcal/kg FFM/day = severe low energy availability (high RED-S risk).",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 46,
    question: "Minimum safe calorie intake at the 30 kcal/kg FFM/day threshold (kcal/day)?",
    questionAr: "Minimum safe calorie intake at the 30 kcal/kg FFM/day threshold (kcal/day)?",
    type: 'multiple-choice',
    options: ["2,210 kcal/day", "1,260 kcal/day", "1,850 kcal/day", "2,840 kcal/day"],
    optionsAr: ["2,210 kcal/day", "1,260 kcal/day", "1,850 kcal/day", "2,840 kcal/day"],
    correctAnswer: 0,
    explanation: "(30 x 42.0) + 950 = 1,260 + 950 = 2,210 kcal/day.",
    explanationAr: "(30 x 42.0) + 950 = 1,260 + 950 = 2,210 kcal/day.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 47,
    question: "Optimal target calorie intake at 45 kcal/kg FFM/day (kcal/day)?",
    questionAr: "Optimal target calorie intake at 45 kcal/kg FFM/day (kcal/day)?",
    type: 'multiple-choice',
    options: ["1,890 kcal/day", "2,210 kcal/day", "3,200 kcal/day", "2,840 kcal/day"],
    optionsAr: ["1,890 kcal/day", "2,210 kcal/day", "3,200 kcal/day", "2,840 kcal/day"],
    correctAnswer: 3,
    explanation: "(45 x 42.0) + 950 = 1,890 + 950 = 2,840 kcal/day.",
    explanationAr: "(45 x 42.0) + 950 = 1,890 + 950 = 2,840 kcal/day.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 48,
    question: "Daily caloric increase needed to reach the optimal energy availability (kcal/day)?",
    questionAr: "Daily caloric increase needed to reach the optimal energy availability (kcal/day)?",
    type: 'multiple-choice',
    options: ["+360 kcal/day", "+990 kcal/day", "+410 kcal/day", "+1,260 kcal/day"],
    optionsAr: ["+360 kcal/day", "+990 kcal/day", "+410 kcal/day", "+1,260 kcal/day"],
    correctAnswer: 1,
    explanation: "2,840 - 1,850 = +990 kcal/day.",
    explanationAr: "2,840 - 1,850 = +990 kcal/day.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 49,
    question: "Recommended daily calcium and vitamin D for bone health protection?",
    questionAr: "Recommended daily calcium and vitamin D for bone health protection?",
    type: 'multiple-choice',
    options: ["500 mg calcium + 400 IU vitamin D", "1,500 mg calcium + 1,500-2,000 IU vitamin D", "1,000 mg calcium + 1,000 IU vitamin D", "2,500 mg calcium + 4,000 IU vitamin D"],
    optionsAr: ["500 mg calcium + 400 IU vitamin D", "1,500 mg calcium + 1,500-2,000 IU vitamin D", "1,000 mg calcium + 1,000 IU vitamin D", "2,500 mg calcium + 4,000 IU vitamin D"],
    correctAnswer: 1,
    explanation: "Bone protection protocol: 1,500 mg/day calcium + 1,500-2,000 IU/day vitamin D.",
    explanationAr: "Bone protection protocol: 1,500 mg/day calcium + 1,500-2,000 IU/day vitamin D.",
    image: `${assetBase}/data/data5.png`
  },
    {
    id: 50,
    question: "Target protein intake during recovery at 2.0 g/kg total body weight (g/day)?",
    questionAr: "Target protein intake during recovery at 2.0 g/kg total body weight (g/day)?",
    type: 'multiple-choice',
    options: ["48 g/day", "84 g/day", "120 g/day", "96 g/day"],
    optionsAr: ["48 g/day", "84 g/day", "120 g/day", "96 g/day"],
    correctAnswer: 3,
    explanation: "48.0 kg x 2.0 g/kg = 96 g/day (384 kcal).",
    explanationAr: "48.0 kg x 2.0 g/kg = 96 g/day (384 kcal).",
    image: `${assetBase}/data/data5.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 6 : Multiple Races in One Day
// ═══════════════════════════════════════════════════════════════
export const quizModel6: Question[] = [
    {
    id: 51,
    question: "Pre-competition breakfast carbohydrate target at 2.5 g/kg for the 68 kg swimmer (g)?",
    questionAr: "Pre-competition breakfast carbohydrate target at 2.5 g/kg for the 68 kg swimmer (g)?",
    type: 'multiple-choice',
    options: ["170 g CHO", "68 g CHO", "136 g CHO", "204 g CHO"],
    optionsAr: ["170 g CHO", "68 g CHO", "136 g CHO", "204 g CHO"],
    correctAnswer: 0,
    explanation: "68 kg x 2.5 g/kg = 170 g CHO.",
    explanationAr: "68 kg x 2.5 g/kg = 170 g CHO.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 52,
    question: "Post-Race 1 rapid carbohydrate target at 1.1 g/kg/hour for 2 hours (g)?",
    questionAr: "Post-Race 1 rapid carbohydrate target at 1.1 g/kg/hour for 2 hours (g)?",
    type: 'multiple-choice',
    options: ["68 g CHO", "75 g CHO", "150 g CHO", "220 g CHO"],
    optionsAr: ["68 g CHO", "75 g CHO", "150 g CHO", "220 g CHO"],
    correctAnswer: 2,
    explanation: "68 kg x 1.1 g/kg x 2 hours = 149.6 g (about 150 g).",
    explanationAr: "68 kg x 1.1 g/kg x 2 hours = 149.6 g (about 150 g).",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 53,
    question: "Hourly carbohydrate intake rate during the 2-hour morning recovery window (g/hour)?",
    questionAr: "Hourly carbohydrate intake rate during the 2-hour morning recovery window (g/hour)?",
    type: 'multiple-choice',
    options: ["37.5 g/hour", "68 g/hour", "75 g/hour", "150 g/hour"],
    optionsAr: ["37.5 g/hour", "68 g/hour", "75 g/hour", "150 g/hour"],
    correctAnswer: 2,
    explanation: "150 g / 2 hours = 75 g CHO/hour.",
    explanationAr: "150 g / 2 hours = 75 g CHO/hour.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 54,
    question: "Fluid intake target during the morning recovery window at 600 mL/hour for 2 hours (mL)?",
    questionAr: "Fluid intake target during the morning recovery window at 600 mL/hour for 2 hours (mL)?",
    type: 'multiple-choice',
    options: ["1,200 mL", "600 mL", "900 mL", "1,500 mL"],
    optionsAr: ["1,200 mL", "600 mL", "900 mL", "1,500 mL"],
    correctAnswer: 0,
    explanation: "600 mL x 2 = 1,200 mL (1.2 L) electrolyte beverage.",
    explanationAr: "600 mL x 2 = 1,200 mL (1.2 L) electrolyte beverage.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 55,
    question: "Protein in the post-Race 2 recovery shake at 0.3 g/kg (g)?",
    questionAr: "Protein in the post-Race 2 recovery shake at 0.3 g/kg (g)?",
    type: 'multiple-choice',
    options: ["10.2 g", "27.2 g", "68 g", "20.4 g"],
    optionsAr: ["10.2 g", "27.2 g", "68 g", "20.4 g"],
    correctAnswer: 3,
    explanation: "68 kg x 0.3 g/kg = 20.4 g whey protein (with 68 g CHO).",
    explanationAr: "68 kg x 0.3 g/kg = 20.4 g whey protein (with 68 g CHO).",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 56,
    question: "Mid-day solid meal carbohydrate target at 2.5 g/kg (g)?",
    questionAr: "Mid-day solid meal carbohydrate target at 2.5 g/kg (g)?",
    type: 'multiple-choice',
    options: ["102 g CHO", "170 g CHO", "136 g CHO", "204 g CHO"],
    optionsAr: ["102 g CHO", "170 g CHO", "136 g CHO", "204 g CHO"],
    correctAnswer: 1,
    explanation: "68 kg x 2.5 g/kg = 170 g easily digestible CHO.",
    explanationAr: "68 kg x 2.5 g/kg = 170 g easily digestible CHO.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 57,
    question: "Mid-day meal lean protein at 0.4 g/kg (g)?",
    questionAr: "Mid-day meal lean protein at 0.4 g/kg (g)?",
    type: 'multiple-choice',
    options: ["13.6 g", "27.2 g", "20.4 g", "34.0 g"],
    optionsAr: ["13.6 g", "27.2 g", "20.4 g", "34.0 g"],
    correctAnswer: 1,
    explanation: "68 kg x 0.4 g/kg = 27.2 g protein, with fat kept at 10 g or less.",
    explanationAr: "68 kg x 0.4 g/kg = 27.2 g protein, with fat kept at 10 g or less.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 58,
    question: "Pre-Race 3 top-up snack at 0.5 g/kg, 45 minutes before the final (g)?",
    questionAr: "Pre-Race 3 top-up snack at 0.5 g/kg, 45 minutes before the final (g)?",
    type: 'multiple-choice',
    options: ["17 g CHO", "45 g CHO", "68 g CHO", "34 g CHO"],
    optionsAr: ["17 g CHO", "45 g CHO", "68 g CHO", "34 g CHO"],
    correctAnswer: 3,
    explanation: "68 kg x 0.5 g/kg = 34 g fast-acting CHO.",
    explanationAr: "68 kg x 0.5 g/kg = 34 g fast-acting CHO.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 59,
    question: "Total carbohydrate consumed from breakfast through the pre-Race 3 snack (g)?",
    questionAr: "Total carbohydrate consumed from breakfast through the pre-Race 3 snack (g)?",
    type: 'multiple-choice',
    options: ["592 g CHO", "490 g CHO", "525 g CHO", "660 g CHO"],
    optionsAr: ["592 g CHO", "490 g CHO", "525 g CHO", "660 g CHO"],
    correctAnswer: 0,
    explanation: "170 + 150 + 68 + 170 + 34 = 592 g CHO.",
    explanationAr: "170 + 150 + 68 + 170 + 34 = 592 g CHO.",
    image: `${assetBase}/data/data6.png`
  },
    {
    id: 60,
    question: "Post-final evening dinner recovery carbohydrate target at 1.5 g/kg (g)?",
    questionAr: "Post-final evening dinner recovery carbohydrate target at 1.5 g/kg (g)?",
    type: 'multiple-choice',
    options: ["68 g CHO", "85 g CHO", "102 g CHO", "136 g CHO"],
    optionsAr: ["68 g CHO", "85 g CHO", "102 g CHO", "136 g CHO"],
    correctAnswer: 2,
    explanation: "68 kg x 1.5 g/kg = 102 g CHO (with 27.2 g protein).",
    explanationAr: "68 kg x 1.5 g/kg = 102 g CHO (with 27.2 g protein).",
    image: `${assetBase}/data/data6.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 7 : Altitude Training Camp
// ═══════════════════════════════════════════════════════════════
export const quizModel7: Question[] = [
    {
    id: 61,
    question: "Altitude-adjusted BMR for the 62 kg runner with a 15% increase over 1,420 kcal (kcal/day)?",
    questionAr: "Altitude-adjusted BMR for the 62 kg runner with a 15% increase over 1,420 kcal (kcal/day)?",
    type: 'multiple-choice',
    options: ["1,420 kcal/day", "1,520 kcal/day", "1,633 kcal/day", "1,704 kcal/day"],
    optionsAr: ["1,420 kcal/day", "1,520 kcal/day", "1,633 kcal/day", "1,704 kcal/day"],
    correctAnswer: 2,
    explanation: "1,420 x 1.15 = 1,633 kcal/day (+213 kcal/day).",
    explanationAr: "1,420 x 1.15 = 1,633 kcal/day (+213 kcal/day).",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 62,
    question: "Altitude-adjusted TDEE (sea-level TDEE + BMR increase) (kcal/day)?",
    questionAr: "Altitude-adjusted TDEE (sea-level TDEE + BMR increase) (kcal/day)?",
    type: 'multiple-choice',
    options: ["2,813 kcal/day", "2,600 kcal/day", "2,700 kcal/day", "2,990 kcal/day"],
    optionsAr: ["2,813 kcal/day", "2,600 kcal/day", "2,700 kcal/day", "2,990 kcal/day"],
    correctAnswer: 0,
    explanation: "2,600 + 213 = 2,813 kcal/day.",
    explanationAr: "2,600 + 213 = 2,813 kcal/day.",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 63,
    question: "Higher carbohydrate target for the altitude glycolytic shift at 8.0 g/kg/day (g/day)?",
    questionAr: "Higher carbohydrate target for the altitude glycolytic shift at 8.0 g/kg/day (g/day)?",
    type: 'multiple-choice',
    options: ["372 g/day", "434 g/day", "620 g/day", "496 g/day"],
    optionsAr: ["372 g/day", "434 g/day", "620 g/day", "496 g/day"],
    correctAnswer: 3,
    explanation: "62 kg x 8.0 g/kg = 496 g/day (1,984 kcal).",
    explanationAr: "62 kg x 8.0 g/kg = 496 g/day (1,984 kcal).",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 64,
    question: "Daily protein target to prevent hypoxia-induced muscle loss at 1.8 g/kg (g/day)?",
    questionAr: "Daily protein target to prevent hypoxia-induced muscle loss at 1.8 g/kg (g/day)?",
    type: 'multiple-choice',
    options: ["74.4 g/day", "111.6 g/day", "99.2 g/day", "124.0 g/day"],
    optionsAr: ["74.4 g/day", "111.6 g/day", "99.2 g/day", "124.0 g/day"],
    correctAnswer: 1,
    explanation: "62 kg x 1.8 g/kg = 111.6 g/day (446 kcal).",
    explanationAr: "62 kg x 1.8 g/kg = 111.6 g/day (446 kcal).",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 65,
    question: "Remaining daily fat allocation after carbohydrate and protein (g/day)?",
    questionAr: "Remaining daily fat allocation after carbohydrate and protein (g/day)?",
    type: 'multiple-choice',
    options: ["35.2 g/day", "42.6 g/day", "51.2 g/day", "62.4 g/day"],
    optionsAr: ["35.2 g/day", "42.6 g/day", "51.2 g/day", "62.4 g/day"],
    correctAnswer: 1,
    explanation: "2,813 - (1,984 + 446) = 383 kcal / 9 = 42.6 g/day.",
    explanationAr: "2,813 - (1,984 + 446) = 383 kcal / 9 = 42.6 g/day.",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 66,
    question: "Baseline sea-level fluid requirement at 35 mL/kg/day (mL)?",
    questionAr: "Baseline sea-level fluid requirement at 35 mL/kg/day (mL)?",
    type: 'multiple-choice',
    options: ["1,550 mL", "1,860 mL", "2,480 mL", "2,170 mL"],
    optionsAr: ["1,550 mL", "1,860 mL", "2,480 mL", "2,170 mL"],
    correctAnswer: 3,
    explanation: "62 kg x 35 mL/kg = 2,170 mL (2.17 L/day).",
    explanationAr: "62 kg x 35 mL/kg = 2,170 mL (2.17 L/day).",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 67,
    question: "Total altitude daily fluid requirement including +1,000 mL respiratory loss (mL)?",
    questionAr: "Total altitude daily fluid requirement including +1,000 mL respiratory loss (mL)?",
    type: 'multiple-choice',
    options: ["3,170 mL", "2,170 mL", "3,550 mL", "4,170 mL"],
    optionsAr: ["3,170 mL", "2,170 mL", "3,550 mL", "4,170 mL"],
    correctAnswer: 0,
    explanation: "2,170 mL + 1,000 mL = 3,170 mL (3.17 L/day).",
    explanationAr: "2,170 mL + 1,000 mL = 3,170 mL (3.17 L/day).",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 68,
    question: "Total elemental iron supplemented over the 21-day camp at 100 mg/day (mg)?",
    questionAr: "Total elemental iron supplemented over the 21-day camp at 100 mg/day (mg)?",
    type: 'multiple-choice',
    options: ["1,000 mg", "1,500 mg", "2,100 mg", "2,400 mg"],
    optionsAr: ["1,000 mg", "1,500 mg", "2,100 mg", "2,400 mg"],
    correctAnswer: 2,
    explanation: "100 mg/day x 21 days = 2,100 mg (2.1 g) elemental iron.",
    explanationAr: "100 mg/day x 21 days = 2,100 mg (2.1 g) elemental iron.",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 69,
    question: "Vitamin C dose co-ingested with iron to enhance non-heme absorption?",
    questionAr: "Vitamin C dose co-ingested with iron to enhance non-heme absorption?",
    type: 'multiple-choice',
    options: ["25-50 mg vitamin C", "500-1,000 mg vitamin C", "100-200 mg vitamin C", "1,500 mg vitamin C"],
    optionsAr: ["25-50 mg vitamin C", "500-1,000 mg vitamin C", "100-200 mg vitamin C", "1,500 mg vitamin C"],
    correctAnswer: 2,
    explanation: "100-200 mg vitamin C taken alongside the iron supplement.",
    explanationAr: "100-200 mg vitamin C taken alongside the iron supplement.",
    image: `${assetBase}/data/data7.png`
  },
    {
    id: 70,
    question: "Antioxidant-rich whole food servings target to counter oxidative stress?",
    questionAr: "Antioxidant-rich whole food servings target to counter oxidative stress?",
    type: 'multiple-choice',
    options: ["7-9 servings/day", "1-2 servings/day", "3-4 servings/day", "12-15 servings/day"],
    optionsAr: ["7-9 servings/day", "1-2 servings/day", "3-4 servings/day", "12-15 servings/day"],
    correctAnswer: 0,
    explanation: "At least 7-9 servings/day of colorful fruits and vegetables, avoiding mega-dose vitamin C/E.",
    explanationAr: "At least 7-9 servings/day of colorful fruits and vegetables, avoiding mega-dose vitamin C/E.",
    image: `${assetBase}/data/data7.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 8 : Injury & Immobilization
// ═══════════════════════════════════════════════════════════════
export const quizModel8: Question[] = [
    {
    id: 71,
    question: "Daily caloric reduction from the pre-injury intake for the 95 kg basketball player (kcal/day)?",
    questionAr: "Daily caloric reduction from the pre-injury intake for the 95 kg basketball player (kcal/day)?",
    type: 'multiple-choice',
    options: ["-450 kcal/day", "-800 kcal/day", "-1,500 kcal/day", "-1,150 kcal/day"],
    optionsAr: ["-450 kcal/day", "-800 kcal/day", "-1,500 kcal/day", "-1,150 kcal/day"],
    correctAnswer: 3,
    explanation: "3,800 - 2,650 = -1,150 kcal/day reduction.",
    explanationAr: "3,800 - 2,650 = -1,150 kcal/day reduction.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 72,
    question: "Target rehabilitation energy intake during immobilization (kcal/day)?",
    questionAr: "Target rehabilitation energy intake during immobilization (kcal/day)?",
    type: 'multiple-choice',
    options: ["2,100 kcal/day", "2,650 kcal/day", "3,200 kcal/day", "3,800 kcal/day"],
    optionsAr: ["2,100 kcal/day", "2,650 kcal/day", "3,200 kcal/day", "3,800 kcal/day"],
    correctAnswer: 1,
    explanation: "2,650 kcal/day maintenance prevents fat gain while supporting tissue repair.",
    explanationAr: "2,650 kcal/day maintenance prevents fat gain while supporting tissue repair.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 73,
    question: "Anti-atrophy daily protein target at 2.3 g/kg/day (g/day)?",
    questionAr: "Anti-atrophy daily protein target at 2.3 g/kg/day (g/day)?",
    type: 'multiple-choice',
    options: ["152.0 g/day", "218.5 g/day", "190.0 g/day", "237.5 g/day"],
    optionsAr: ["152.0 g/day", "218.5 g/day", "190.0 g/day", "237.5 g/day"],
    correctAnswer: 1,
    explanation: "95 kg x 2.3 g/kg = 218.5 g/day (874 kcal).",
    explanationAr: "95 kg x 2.3 g/kg = 218.5 g/day (874 kcal).",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 74,
    question: "Protein dose per meal across 5 evenly spaced meals (g/meal)?",
    questionAr: "Protein dose per meal across 5 evenly spaced meals (g/meal)?",
    type: 'multiple-choice',
    options: ["20.0 g/meal", "36.4 g/meal", "54.6 g/meal", "43.7 g/meal"],
    optionsAr: ["20.0 g/meal", "36.4 g/meal", "54.6 g/meal", "43.7 g/meal"],
    correctAnswer: 3,
    explanation: "218.5 g / 5 meals = 43.7 g protein per meal.",
    explanationAr: "218.5 g / 5 meals = 43.7 g protein per meal.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 75,
    question: "Leucine yield per meal assuming about 10% leucine in whey/animal protein (g)?",
    questionAr: "Leucine yield per meal assuming about 10% leucine in whey/animal protein (g)?",
    type: 'multiple-choice',
    options: ["4.37 g", "2.20 g", "3.00 g", "8.70 g"],
    optionsAr: ["4.37 g", "2.20 g", "3.00 g", "8.70 g"],
    correctAnswer: 0,
    explanation: "43.7 g x 0.10 = 4.37 g leucine/meal, above the 3.0 g threshold.",
    explanationAr: "43.7 g x 0.10 = 4.37 g leucine/meal, above the 3.0 g threshold.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 76,
    question: "Moderate carbohydrate intake during low activity at 3.0 g/kg/day (g/day)?",
    questionAr: "Moderate carbohydrate intake during low activity at 3.0 g/kg/day (g/day)?",
    type: 'multiple-choice',
    options: ["190 g/day", "250 g/day", "285 g/day", "380 g/day"],
    optionsAr: ["190 g/day", "250 g/day", "285 g/day", "380 g/day"],
    correctAnswer: 2,
    explanation: "95 kg x 3.0 g/kg = 285 g/day (1,140 kcal).",
    explanationAr: "95 kg x 3.0 g/kg = 285 g/day (1,140 kcal).",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 77,
    question: "Remaining daily fat allocation after protein and carbohydrate (g/day)?",
    questionAr: "Remaining daily fat allocation after protein and carbohydrate (g/day)?",
    type: 'multiple-choice',
    options: ["45.0 g/day", "62.4 g/day", "70.7 g/day", "80.2 g/day"],
    optionsAr: ["45.0 g/day", "62.4 g/day", "70.7 g/day", "80.2 g/day"],
    correctAnswer: 2,
    explanation: "2,650 - (874 + 1,140) = 636 kcal / 9 = 70.7 g/day.",
    explanationAr: "2,650 - (874 + 1,140) = 636 kcal / 9 = 70.7 g/day.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 78,
    question: "Anti-inflammatory omega-3 (EPA + DHA) daily supplement target?",
    questionAr: "Anti-inflammatory omega-3 (EPA + DHA) daily supplement target?",
    type: 'multiple-choice',
    options: ["3,000 mg/day", "500 mg/day", "1,000 mg/day", "5,000 mg/day"],
    optionsAr: ["3,000 mg/day", "500 mg/day", "1,000 mg/day", "5,000 mg/day"],
    correctAnswer: 0,
    explanation: "3,000 mg (3.0 g/day) combined EPA + DHA.",
    explanationAr: "3,000 mg (3.0 g/day) combined EPA + DHA.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 79,
    question: "Hydrolyzed collagen + vitamin C protocol for ligament repair?",
    questionAr: "Hydrolyzed collagen + vitamin C protocol for ligament repair?",
    type: 'multiple-choice',
    options: ["5 g collagen peptides + 25 mg vitamin C, at bedtime", "30 g collagen peptides + 500 mg vitamin C, post-rehab", "50 g collagen peptides + 50 mg vitamin C, with breakfast", "15 g collagen peptides + 50 mg vitamin C, 45 min pre-rehab"],
    optionsAr: ["5 g collagen peptides + 25 mg vitamin C, at bedtime", "30 g collagen peptides + 500 mg vitamin C, post-rehab", "50 g collagen peptides + 50 mg vitamin C, with breakfast", "15 g collagen peptides + 50 mg vitamin C, 45 min pre-rehab"],
    correctAnswer: 3,
    explanation: "15 g collagen peptides + 50 mg vitamin C taken 45 minutes before rehabilitation physiotherapy.",
    explanationAr: "15 g collagen peptides + 50 mg vitamin C taken 45 minutes before rehabilitation physiotherapy.",
    image: `${assetBase}/data/data8.png`
  },
    {
    id: 80,
    question: "Creatine monohydrate dose used to mitigate immobilization atrophy (g/day)?",
    questionAr: "Creatine monohydrate dose used to mitigate immobilization atrophy (g/day)?",
    type: 'multiple-choice',
    options: ["2.5 g/day", "5.0 g/day", "10.0 g/day", "20.0 g/day"],
    optionsAr: ["2.5 g/day", "5.0 g/day", "10.0 g/day", "20.0 g/day"],
    correctAnswer: 1,
    explanation: "5.0 g/day daily maintenance dose.",
    explanationAr: "5.0 g/day daily maintenance dose.",
    image: `${assetBase}/data/data8.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 9 : Exchange Lists
// ═══════════════════════════════════════════════════════════════
export const quizModel9: Question[] = [
    {
    id: 81,
    question: "Verified total calories from the prescribed macros 390 g CHO, 117 g protein and 64 g fat (kcal)?",
    questionAr: "Verified total calories from the prescribed macros 390 g CHO, 117 g protein and 64 g fat (kcal)?",
    type: 'multiple-choice',
    options: ["2,480 kcal", "2,604 kcal", "2,600 kcal", "2,720 kcal"],
    optionsAr: ["2,480 kcal", "2,604 kcal", "2,600 kcal", "2,720 kcal"],
    correctAnswer: 1,
    explanation: "(390 x 4) + (117 x 4) + (64 x 9) = 2,604 kcal.",
    explanationAr: "(390 x 4) + (117 x 4) + (64 x 9) = 2,604 kcal.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 82,
    question: "Carbohydrate contributed by 2 milk exchanges and 4 fruit exchanges (g)?",
    questionAr: "Carbohydrate contributed by 2 milk exchanges and 4 fruit exchanges (g)?",
    type: 'multiple-choice',
    options: ["54 g CHO", "60 g CHO", "108 g CHO", "84 g CHO"],
    optionsAr: ["54 g CHO", "60 g CHO", "108 g CHO", "84 g CHO"],
    correctAnswer: 3,
    explanation: "(2 x 12) + (4 x 15) = 24 + 60 = 84 g CHO.",
    explanationAr: "(2 x 12) + (4 x 15) = 24 + 60 = 84 g CHO.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 83,
    question: "Remaining carbohydrate needed from starch/grain exchanges (exchanges)?",
    questionAr: "Remaining carbohydrate needed from starch/grain exchanges (exchanges)?",
    type: 'multiple-choice',
    options: ["About 20 starch exchanges", "About 15 starch exchanges", "About 18 starch exchanges", "About 24 starch exchanges"],
    optionsAr: ["About 20 starch exchanges", "About 15 starch exchanges", "About 18 starch exchanges", "About 24 starch exchanges"],
    correctAnswer: 0,
    explanation: "390 - 84 = 306 g / 15 g per exchange = about 20 starch exchanges.",
    explanationAr: "390 - 84 = 306 g / 15 g per exchange = about 20 starch exchanges.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 84,
    question: "Protein contributed by the 2 milk and 20 starch exchanges (g)?",
    questionAr: "Protein contributed by the 2 milk and 20 starch exchanges (g)?",
    type: 'multiple-choice',
    options: ["40 g protein", "60 g protein", "76 g protein", "96 g protein"],
    optionsAr: ["40 g protein", "60 g protein", "76 g protein", "96 g protein"],
    correctAnswer: 2,
    explanation: "(2 x 8 g) + (20 x 3 g) = 16 + 60 = 76 g protein.",
    explanationAr: "(2 x 8 g) + (20 x 3 g) = 16 + 60 = 76 g protein.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 85,
    question: "Remaining protein needed from lean meat/poultry exchanges (exchanges)?",
    questionAr: "Remaining protein needed from lean meat/poultry exchanges (exchanges)?",
    type: 'multiple-choice',
    options: ["About 4 lean meat exchanges", "About 5 lean meat exchanges", "About 6 lean meat exchanges", "About 8 lean meat exchanges"],
    optionsAr: ["About 4 lean meat exchanges", "About 5 lean meat exchanges", "About 6 lean meat exchanges", "About 8 lean meat exchanges"],
    correctAnswer: 2,
    explanation: "117 - 76 = 41 g / 7 g per exchange = about 6 lean meat exchanges.",
    explanationAr: "117 - 76 = 41 g / 7 g per exchange = about 6 lean meat exchanges.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 86,
    question: "Fat contributed by the 2 milk and 6 lean meat exchanges (g)?",
    questionAr: "Fat contributed by the 2 milk and 6 lean meat exchanges (g)?",
    type: 'multiple-choice',
    options: ["22 g fat", "12 g fat", "16 g fat", "28 g fat"],
    optionsAr: ["22 g fat", "12 g fat", "16 g fat", "28 g fat"],
    correctAnswer: 0,
    explanation: "(2 x 5 g) + (6 x 2 g) = 10 + 12 = 22 g fat.",
    explanationAr: "(2 x 5 g) + (6 x 2 g) = 10 + 12 = 22 g fat.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 87,
    question: "Remaining fat needed from healthy fat exchanges (exchanges)?",
    questionAr: "Remaining fat needed from healthy fat exchanges (exchanges)?",
    type: 'multiple-choice',
    options: ["About 5 fat exchanges", "About 6 fat exchanges", "About 12 fat exchanges", "About 8.5 fat exchanges"],
    optionsAr: ["About 5 fat exchanges", "About 6 fat exchanges", "About 12 fat exchanges", "About 8.5 fat exchanges"],
    correctAnswer: 3,
    explanation: "64 - 22 = 42 g / 5 g per exchange = about 8.5 fat exchanges.",
    explanationAr: "64 - 22 = 42 g / 5 g per exchange = about 8.5 fat exchanges.",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 88,
    question: "Cooked white rice equivalent for 6 starch exchanges (1 exchange = 1/3 cup)?",
    questionAr: "Cooked white rice equivalent for 6 starch exchanges (1 exchange = 1/3 cup)?",
    type: 'multiple-choice',
    options: ["1 cup cooked rice", "2 cups cooked rice", "1.5 cups cooked rice", "3 cups cooked rice"],
    optionsAr: ["1 cup cooked rice", "2 cups cooked rice", "1.5 cups cooked rice", "3 cups cooked rice"],
    correctAnswer: 1,
    explanation: "6 x (1/3 cup) = 2 cups cooked white rice (90 g CHO).",
    explanationAr: "6 x (1/3 cup) = 2 cups cooked white rice (90 g CHO).",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 89,
    question: "Cooked chicken breast equivalent for 4 lean meat exchanges (1 exchange = 30 g)?",
    questionAr: "Cooked chicken breast equivalent for 4 lean meat exchanges (1 exchange = 30 g)?",
    type: 'multiple-choice',
    options: ["60 g chicken breast", "120 g chicken breast", "90 g chicken breast", "150 g chicken breast"],
    optionsAr: ["60 g chicken breast", "120 g chicken breast", "90 g chicken breast", "150 g chicken breast"],
    correctAnswer: 1,
    explanation: "4 x 30 g = 120 g cooked skinless chicken breast (28 g protein).",
    explanationAr: "4 x 30 g = 120 g cooked skinless chicken breast (28 g protein).",
    image: `${assetBase}/data/data9.png`
  },
    {
    id: 90,
    question: "Olive oil equivalent for 3 fat exchanges (1 exchange = 1 tsp / 5 mL)?",
    questionAr: "Olive oil equivalent for 3 fat exchanges (1 exchange = 1 tsp / 5 mL)?",
    type: 'multiple-choice',
    options: ["5 mL olive oil", "10 mL olive oil", "25 mL olive oil", "15 mL olive oil"],
    optionsAr: ["5 mL olive oil", "10 mL olive oil", "25 mL olive oil", "15 mL olive oil"],
    correctAnswer: 3,
    explanation: "3 x 5 mL = 15 mL (1 tablespoon) extra virgin olive oil (15 g fat).",
    explanationAr: "3 x 5 mL = 15 mL (1 tablespoon) extra virgin olive oil (15 g fat).",
    image: `${assetBase}/data/data9.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 10 : Vegan Youth Athlete
// ═══════════════════════════════════════════════════════════════
export const quizModel10: Question[] = [
    {
    id: 91,
    question: "Baseline omnivore protein requirement at 1.6 g/kg/day for the 58 kg vegan youth player (g/day)?",
    questionAr: "Baseline omnivore protein requirement at 1.6 g/kg/day for the 58 kg vegan youth player (g/day)?",
    type: 'multiple-choice',
    options: ["92.8 g/day", "58.0 g/day", "80.0 g/day", "111.4 g/day"],
    optionsAr: ["92.8 g/day", "58.0 g/day", "80.0 g/day", "111.4 g/day"],
    correctAnswer: 0,
    explanation: "58 kg x 1.6 g/kg = 92.8 g/day.",
    explanationAr: "58 kg x 1.6 g/kg = 92.8 g/day.",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 92,
    question: "Vegan-adjusted daily protein target with a +20% digestibility adjustment (g/day)?",
    questionAr: "Vegan-adjusted daily protein target with a +20% digestibility adjustment (g/day)?",
    type: 'multiple-choice',
    options: ["85.0 g/day", "92.8 g/day", "111.4 g/day", "120.0 g/day"],
    optionsAr: ["85.0 g/day", "92.8 g/day", "111.4 g/day", "120.0 g/day"],
    correctAnswer: 2,
    explanation: "92.8 g x 1.20 = 111.4 g/day (1.92 g/kg/day).",
    explanationAr: "92.8 g x 1.20 = 111.4 g/day (1.92 g/kg/day).",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 93,
    question: "Protein target per meal across 4 meals (g/meal)?",
    questionAr: "Protein target per meal across 4 meals (g/meal)?",
    type: 'multiple-choice',
    options: ["15.0 g/meal", "23.2 g/meal", "27.85 g/meal", "32.4 g/meal"],
    optionsAr: ["15.0 g/meal", "23.2 g/meal", "27.85 g/meal", "32.4 g/meal"],
    correctAnswer: 2,
    explanation: "111.4 g / 4 meals = 27.85 g plant protein per meal.",
    explanationAr: "111.4 g / 4 meals = 27.85 g plant protein per meal.",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 94,
    question: "Daily carbohydrate requirement for youth soccer at 7.0 g/kg/day (g/day)?",
    questionAr: "Daily carbohydrate requirement for youth soccer at 7.0 g/kg/day (g/day)?",
    type: 'multiple-choice',
    options: ["406 g/day", "290 g/day", "348 g/day", "464 g/day"],
    optionsAr: ["406 g/day", "290 g/day", "348 g/day", "464 g/day"],
    correctAnswer: 0,
    explanation: "58 kg x 7.0 g/kg = 406 g/day (1,624 kcal).",
    explanationAr: "58 kg x 7.0 g/kg = 406 g/day (1,624 kcal).",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 95,
    question: "Daily healthy fat target at 1.2 g/kg/day for adolescent hormone growth (g/day)?",
    questionAr: "Daily healthy fat target at 1.2 g/kg/day for adolescent hormone growth (g/day)?",
    type: 'multiple-choice',
    options: ["50.0 g/day", "58.0 g/day", "81.2 g/day", "69.6 g/day"],
    optionsAr: ["50.0 g/day", "58.0 g/day", "81.2 g/day", "69.6 g/day"],
    correctAnswer: 3,
    explanation: "58 kg x 1.2 g/kg = 69.6 g/day (626 kcal).",
    explanationAr: "58 kg x 1.2 g/kg = 69.6 g/day (626 kcal).",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 96,
    question: "Total daily energy intake from the three macros (kcal/day)?",
    questionAr: "Total daily energy intake from the three macros (kcal/day)?",
    type: 'multiple-choice',
    options: ["2,150 kcal/day", "2,696 kcal/day", "2,400 kcal/day", "2,900 kcal/day"],
    optionsAr: ["2,150 kcal/day", "2,696 kcal/day", "2,400 kcal/day", "2,900 kcal/day"],
    correctAnswer: 1,
    explanation: "(406 x 4) + (111.4 x 4) + (69.6 x 9) = 1,624 + 446 + 626 = 2,696 kcal.",
    explanationAr: "(406 x 4) + (111.4 x 4) + (69.6 x 9) = 1,624 + 446 + 626 = 2,696 kcal.",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 97,
    question: "Vegan-adjusted daily iron requirement using 11 mg RDA x 1.8 bioavailability factor (mg/day)?",
    questionAr: "Vegan-adjusted daily iron requirement using 11 mg RDA x 1.8 bioavailability factor (mg/day)?",
    type: 'multiple-choice',
    options: ["8.8 mg/day", "19.8 mg/day", "11.0 mg/day", "22.0 mg/day"],
    optionsAr: ["8.8 mg/day", "19.8 mg/day", "11.0 mg/day", "22.0 mg/day"],
    correctAnswer: 1,
    explanation: "11 mg x 1.8 = 19.8 mg/day non-heme iron.",
    explanationAr: "11 mg x 1.8 = 19.8 mg/day non-heme iron.",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 98,
    question: "Adolescent peak bone mass calcium target (mg/day)?",
    questionAr: "Adolescent peak bone mass calcium target (mg/day)?",
    type: 'multiple-choice',
    options: ["800 mg/day", "1,000 mg/day", "1,500 mg/day", "1,300 mg/day"],
    optionsAr: ["800 mg/day", "1,000 mg/day", "1,500 mg/day", "1,300 mg/day"],
    correctAnswer: 3,
    explanation: "1,300 mg/day via fortified soy milk, calcium-set tofu and leafy greens.",
    explanationAr: "1,300 mg/day via fortified soy milk, calcium-set tofu and leafy greens.",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 99,
    question: "Essential vegan micronutrient supplements recommended for this athlete?",
    questionAr: "Essential vegan micronutrient supplements recommended for this athlete?",
    type: 'multiple-choice',
    options: ["Vitamin B12 + algae-based DHA/EPA + vitamin D3", "Vitamin C + iron + zinc only", "Vitamin K + calcium + magnesium only", "No supplements are needed on a vegan diet"],
    optionsAr: ["Vitamin B12 + algae-based DHA/EPA + vitamin D3", "Vitamin C + iron + zinc only", "Vitamin K + calcium + magnesium only", "No supplements are needed on a vegan diet"],
    correctAnswer: 0,
    explanation: "Vitamin B12 (25-100 mcg/day) + algae-based DHA/EPA (500 mg/day) + vitamin D3.",
    explanationAr: "Vitamin B12 (25-100 mcg/day) + algae-based DHA/EPA (500 mg/day) + vitamin D3.",
    image: `${assetBase}/data/data10.png`
  },
    {
    id: 100,
    question: "Example complementary plant protein meal yielding about 28-35 g protein?",
    questionAr: "Example complementary plant protein meal yielding about 28-35 g protein?",
    type: 'multiple-choice',
    options: ["1 cup white rice + 1 slice white bread", "1 apple + 1 banana + fruit juice", "1.5 cups cooked lentils + 1 cup quinoa", "1 cup lettuce + 2 tomatoes"],
    optionsAr: ["1 cup white rice + 1 slice white bread", "1 apple + 1 banana + fruit juice", "1.5 cups cooked lentils + 1 cup quinoa", "1 cup lettuce + 2 tomatoes"],
    correctAnswer: 2,
    explanation: "1.5 cups cooked lentils (27 g) + 1 cup quinoa (8 g) = 35 g complete EAA profile.",
    explanationAr: "1.5 cups cooked lentils (27 g) + 1 cup quinoa (8 g) = 35 g complete EAA profile.",
    image: `${assetBase}/data/data10.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 11 : Body Composition Assessment
// ═══════════════════════════════════════════════════════════════
export const quizModel11: Question[] = [
    {
    id: 1,
    question: "Which method produced the report?",
    questionAr: "Which method produced the report?",
    type: 'multiple-choice',
    options: ["Dynamometry", "DXA", "Spirometry", "Indirect calorimetry"],
    optionsAr: ["Dynamometry", "DXA", "Spirometry", "Indirect calorimetry"],
    correctAnswer: 1,
    explanation: "The report lists body mass, fat mass, lean soft tissue and bone mineral content, which are the standard DXA outputs. So the method was DXA.",
    explanationAr: "The report lists body mass, fat mass, lean soft tissue and bone mineral content, which are the standard DXA outputs. So the method was DXA.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 2,
    question: "What is the fat mass?",
    questionAr: "What is the fat mass?",
    type: 'multiple-choice',
    options: ["64 kg", "80 kg", "4 kg", "12 kg"],
    optionsAr: ["64 kg", "80 kg", "4 kg", "12 kg"],
    correctAnswer: 3,
    explanation: "The report shows fat mass = 12 kg.",
    explanationAr: "The report shows fat mass = 12 kg.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 3,
    question: "What is the body fat percentage?",
    questionAr: "What is the body fat percentage?",
    type: 'multiple-choice',
    options: ["15%", "25%", "20%", "12%"],
    optionsAr: ["15%", "25%", "20%", "12%"],
    correctAnswer: 0,
    explanation: "Fat mass 12 kg / body mass 80 kg x 100 = 15%.",
    explanationAr: "Fat mass 12 kg / body mass 80 kg x 100 = 15%.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 4,
    question: "What is the fat-free mass?",
    questionAr: "What is the fat-free mass?",
    type: 'multiple-choice',
    options: ["76 kg", "72 kg", "68 kg", "64 kg"],
    optionsAr: ["76 kg", "72 kg", "68 kg", "64 kg"],
    correctAnswer: 2,
    explanation: "Fat-free mass = lean soft tissue 64 kg + bone mineral content 4 kg = 68 kg (80 - 12).",
    explanationAr: "Fat-free mass = lean soft tissue 64 kg + bone mineral content 4 kg = 68 kg (80 - 12).",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 5,
    question: "Which component contributes 5% of body mass?",
    questionAr: "Which component contributes 5% of body mass?",
    type: 'multiple-choice',
    options: ["Total body mass", "Lean soft tissue", "Bone mineral content", "Fat mass"],
    optionsAr: ["Total body mass", "Lean soft tissue", "Bone mineral content", "Fat mass"],
    correctAnswer: 2,
    explanation: "Bone mineral content = 4 kg of 80 kg = 5% of body mass.",
    explanationAr: "Bone mineral content = 4 kg of 80 kg = 5% of body mass.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 6,
    question: "What does DXA primarily use?",
    questionAr: "What does DXA primarily use?",
    type: 'multiple-choice',
    options: ["Two X-ray energies", "Air displacement", "Electrical resistance", "Ultrasound waves"],
    optionsAr: ["Two X-ray energies", "Air displacement", "Electrical resistance", "Ultrasound waves"],
    correctAnswer: 0,
    explanation: "DXA means dual-energy X-ray absorptiometry: it uses two X-ray energies to separate fat, lean soft tissue and bone mineral.",
    explanationAr: "DXA means dual-energy X-ray absorptiometry: it uses two X-ray energies to separate fat, lean soft tissue and bone mineral.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 7,
    question: "Which outcome is not directly assessed by DXA?",
    questionAr: "Which outcome is not directly assessed by DXA?",
    type: 'multiple-choice',
    options: ["Lean soft tissue", "Fat mass", "Bone mineral content", "Muscle strength"],
    optionsAr: ["Lean soft tissue", "Fat mass", "Bone mineral content", "Muscle strength"],
    correctAnswer: 3,
    explanation: "DXA measures body composition only (fat mass, lean soft tissue, bone mineral content); muscle strength is not assessed.",
    explanationAr: "DXA measures body composition only (fat mass, lean soft tissue, bone mineral content); muscle strength is not assessed.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 8,
    question: "The sum of fat mass and fat-free mass is total ________.",
    questionAr: "The sum of fat mass and fat-free mass is total ________.",
    type: 'fill-blank',
    options: ["body mass"],
    optionsAr: ["body mass"],
    correctAnswer: 0,
    explanation: "Fat mass + fat-free mass = total body mass (12 + 68 = 80 kg).",
    explanationAr: "Fat mass + fat-free mass = total body mass (12 + 68 = 80 kg).",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 9,
    question: "Fat-free mass equals ________.",
    questionAr: "Fat-free mass equals ________.",
    type: 'fill-blank',
    options: ["68 kg"],
    optionsAr: ["68 kg"],
    correctAnswer: 0,
    explanation: "Fat-free mass = 64 kg lean soft tissue + 4 kg bone mineral content = 68 kg.",
    explanationAr: "Fat-free mass = 64 kg lean soft tissue + 4 kg bone mineral content = 68 kg.",
    image: `${assetBase}/data/data11.png`
  },
    {
    id: 10,
    question: "DXA stands for dual-energy X-ray ________.",
    questionAr: "DXA stands for dual-energy X-ray ________.",
    type: 'fill-blank',
    options: ["absorptiometry"],
    optionsAr: ["absorptiometry"],
    correctAnswer: 0,
    explanation: "DXA = dual-energy X-ray absorptiometry.",
    explanationAr: "DXA = dual-energy X-ray absorptiometry.",
    image: `${assetBase}/data/data11.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 12 : Hydration and Sweat Rate
// ═══════════════════════════════════════════════════════════════
export const quizModel12: Question[] = [
    {
    id: 11,
    question: "What is the net body mass loss?",
    questionAr: "What is the net body mass loss?",
    type: 'multiple-choice',
    options: ["1.0 kg", "1.5 kg", "2.0 kg", "0.5 kg"],
    optionsAr: ["1.0 kg", "1.5 kg", "2.0 kg", "0.5 kg"],
    correctAnswer: 0,
    explanation: "Pre-exercise mass 72.0 kg - post-exercise mass 71.0 kg = 1.0 kg net loss.",
    explanationAr: "Pre-exercise mass 72.0 kg - post-exercise mass 71.0 kg = 1.0 kg net loss.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 12,
    question: "Assuming 1 kg of mass loss equals 1 L of water, what is estimated sweat loss?",
    questionAr: "Assuming 1 kg of mass loss equals 1 L of water, what is estimated sweat loss?",
    type: 'multiple-choice',
    options: ["2.5 L", "1.0 L", "1.5 L", "0.5 L"],
    optionsAr: ["2.5 L", "1.0 L", "1.5 L", "0.5 L"],
    correctAnswer: 2,
    explanation: "Sweat loss = 1.0 L (mass loss) + 0.5 L (fluid consumed, no urine) = 1.5 L.",
    explanationAr: "Sweat loss = 1.0 L (mass loss) + 0.5 L (fluid consumed, no urine) = 1.5 L.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 13,
    question: "What is the estimated sweat rate?",
    questionAr: "What is the estimated sweat rate?",
    type: 'multiple-choice',
    options: ["1.0 L/h", "0.5 L/h", "1.5 L/h", "2.0 L/h"],
    optionsAr: ["1.0 L/h", "0.5 L/h", "1.5 L/h", "2.0 L/h"],
    correctAnswer: 2,
    explanation: "Sweat loss 1.5 L / 1.0 hour session = 1.5 L/h.",
    explanationAr: "Sweat loss 1.5 L / 1.0 hour session = 1.5 L/h.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 14,
    question: "What is the percentage body mass loss (nearest 0.1%)?",
    questionAr: "What is the percentage body mass loss (nearest 0.1%)?",
    type: 'multiple-choice',
    options: ["1.4%", "0.7%", "3.0%", "2.1%"],
    optionsAr: ["1.4%", "0.7%", "3.0%", "2.1%"],
    correctAnswer: 0,
    explanation: "(1.0 kg / 72.0 kg) x 100 = 1.39%, which is 1.4%.",
    explanationAr: "(1.0 kg / 72.0 kg) x 100 = 1.39%, which is 1.4%.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 15,
    question: "Which electrolyte is typically lost most in sweat by mass?",
    questionAr: "Which electrolyte is typically lost most in sweat by mass?",
    type: 'multiple-choice',
    options: ["Iron", "Calcium", "Magnesium", "Sodium"],
    optionsAr: ["Iron", "Calcium", "Magnesium", "Sodium"],
    correctAnswer: 3,
    explanation: "Sodium is the electrolyte lost in the largest amount in sweat by mass.",
    explanationAr: "Sodium is the electrolyte lost in the largest amount in sweat by mass.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 16,
    question: "Which measurement is needed to correct sweat loss if the athlete urinates?",
    questionAr: "Which measurement is needed to correct sweat loss if the athlete urinates?",
    type: 'multiple-choice',
    options: ["Heart rate", "Urine volume", "Skinfold thickness", "Blood glucose"],
    optionsAr: ["Heart rate", "Urine volume", "Skinfold thickness", "Blood glucose"],
    correctAnswer: 1,
    explanation: "Urine volume must be added back to the sweat loss calculation, so it must be measured.",
    explanationAr: "Urine volume must be added back to the sweat loss calculation, so it must be measured.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 17,
    question: "Which factor can increase sweat loss?",
    questionAr: "Which factor can increase sweat loss?",
    type: 'multiple-choice',
    options: ["Cooler conditions", "Higher ambient temperature", "Lower exercise intensity", "Shorter exercise duration"],
    optionsAr: ["Cooler conditions", "Higher ambient temperature", "Lower exercise intensity", "Shorter exercise duration"],
    correctAnswer: 1,
    explanation: "A higher ambient temperature increases sweat production and therefore sweat loss.",
    explanationAr: "A higher ambient temperature increases sweat production and therefore sweat loss.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 18,
    question: "The main fluid lost through sweating is ________.",
    questionAr: "The main fluid lost through sweating is ________.",
    type: 'fill-blank',
    options: ["water"],
    optionsAr: ["water"],
    correctAnswer: 0,
    explanation: "Sweat is mainly water, with small amounts of electrolytes such as sodium.",
    explanationAr: "Sweat is mainly water, with small amounts of electrolytes such as sodium.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 19,
    question: "The athlete consumed ________ of fluid.",
    questionAr: "The athlete consumed ________ of fluid.",
    type: 'fill-blank',
    options: ["500 mL"],
    optionsAr: ["500 mL"],
    correctAnswer: 0,
    explanation: "Fluid consumed = 0.5 L = 500 mL.",
    explanationAr: "Fluid consumed = 0.5 L = 500 mL.",
    image: `${assetBase}/data/data12.png`
  },
    {
    id: 20,
    question: "The estimated sweat loss was ________.",
    questionAr: "The estimated sweat loss was ________.",
    type: 'fill-blank',
    options: ["1.5 liters"],
    optionsAr: ["1.5 liters"],
    correctAnswer: 0,
    explanation: "1.0 L mass loss + 0.5 L fluid consumed = 1.5 L sweat loss.",
    explanationAr: "1.0 L mass loss + 0.5 L fluid consumed = 1.5 L sweat loss.",
    image: `${assetBase}/data/data12.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 13 : Energy and Macronutrient Intake
// ═══════════════════════════════════════════════════════════════
export const quizModel13: Question[] = [
    {
    id: 21,
    question: "How much energy comes from carbohydrate?",
    questionAr: "How much energy comes from carbohydrate?",
    type: 'multiple-choice',
    options: ["560 kcal", "720 kcal", "1400 kcal", "1120 kcal"],
    optionsAr: ["560 kcal", "720 kcal", "1400 kcal", "1120 kcal"],
    correctAnswer: 2,
    explanation: "350 g CHO x 4 kcal/g = 1,400 kcal.",
    explanationAr: "350 g CHO x 4 kcal/g = 1,400 kcal.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 22,
    question: "What is total energy intake?",
    questionAr: "What is total energy intake?",
    type: 'multiple-choice',
    options: ["2680 kcal", "2400 kcal", "2800 kcal", "2520 kcal"],
    optionsAr: ["2680 kcal", "2400 kcal", "2800 kcal", "2520 kcal"],
    correctAnswer: 0,
    explanation: "(350 x 4) + (140 x 4) + (80 x 9) = 1,400 + 560 + 720 = 2,680 kcal.",
    explanationAr: "(350 x 4) + (140 x 4) + (80 x 9) = 1,400 + 560 + 720 = 2,680 kcal.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 23,
    question: "What is carbohydrate intake per kg?",
    questionAr: "What is carbohydrate intake per kg?",
    type: 'multiple-choice',
    options: ["7 g/kg", "6 g/kg", "4 g/kg", "5 g/kg"],
    optionsAr: ["7 g/kg", "6 g/kg", "4 g/kg", "5 g/kg"],
    correctAnswer: 3,
    explanation: "350 g / 70 kg = 5 g/kg.",
    explanationAr: "350 g / 70 kg = 5 g/kg.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 24,
    question: "What is protein intake per kg?",
    questionAr: "What is protein intake per kg?",
    type: 'multiple-choice',
    options: ["3 g/kg", "2 g/kg", "1 g/kg", "4 g/kg"],
    optionsAr: ["3 g/kg", "2 g/kg", "1 g/kg", "4 g/kg"],
    correctAnswer: 1,
    explanation: "140 g / 70 kg = 2 g/kg.",
    explanationAr: "140 g / 70 kg = 2 g/kg.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 25,
    question: "How much energy comes from fat?",
    questionAr: "How much energy comes from fat?",
    type: 'multiple-choice',
    options: ["560 kcal", "720 kcal", "800 kcal", "320 kcal"],
    optionsAr: ["560 kcal", "720 kcal", "800 kcal", "320 kcal"],
    correctAnswer: 1,
    explanation: "80 g fat x 9 kcal/g = 720 kcal.",
    explanationAr: "80 g fat x 9 kcal/g = 720 kcal.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 26,
    question: "Which macronutrient provides the most total energy in this report?",
    questionAr: "Which macronutrient provides the most total energy in this report?",
    type: 'multiple-choice',
    options: ["Fat", "All equally", "Protein", "Carbohydrate"],
    optionsAr: ["Fat", "All equally", "Protein", "Carbohydrate"],
    correctAnswer: 3,
    explanation: "Carbohydrate provides 1,400 kcal, fat 720 kcal and protein 560 kcal, so carbohydrate is highest.",
    explanationAr: "Carbohydrate provides 1,400 kcal, fat 720 kcal and protein 560 kcal, so carbohydrate is highest.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 27,
    question: "Which macronutrient has the highest energy density per gram?",
    questionAr: "Which macronutrient has the highest energy density per gram?",
    type: 'multiple-choice',
    options: ["Fat", "All equally", "Carbohydrate", "Protein"],
    optionsAr: ["Fat", "All equally", "Carbohydrate", "Protein"],
    correctAnswer: 0,
    explanation: "Fat provides 9 kcal/g while carbohydrate and protein provide 4 kcal/g.",
    explanationAr: "Fat provides 9 kcal/g while carbohydrate and protein provide 4 kcal/g.",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 28,
    question: "Protein provides ________ per gram.",
    questionAr: "Protein provides ________ per gram.",
    type: 'fill-blank',
    options: ["4 kcal"],
    optionsAr: ["4 kcal"],
    correctAnswer: 0,
    explanation: "Protein provides 4 kcal per gram (the same as carbohydrate).",
    explanationAr: "Protein provides 4 kcal per gram (the same as carbohydrate).",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 29,
    question: "Fat intake in this report is ________.",
    questionAr: "Fat intake in this report is ________.",
    type: 'fill-blank',
    options: ["80 grams"],
    optionsAr: ["80 grams"],
    correctAnswer: 0,
    explanation: "The report shows fat intake = 80 g (80 x 9 = 720 kcal).",
    explanationAr: "The report shows fat intake = 80 g (80 x 9 = 720 kcal).",
    image: `${assetBase}/data/data13.png`
  },
    {
    id: 30,
    question: "Stored carbohydrate in skeletal muscle is called ________.",
    questionAr: "Stored carbohydrate in skeletal muscle is called ________.",
    type: 'fill-blank',
    options: ["glycogen"],
    optionsAr: ["glycogen"],
    correctAnswer: 0,
    explanation: "Carbohydrate is stored in skeletal muscle and liver as glycogen.",
    explanationAr: "Carbohydrate is stored in skeletal muscle and liver as glycogen.",
    image: `${assetBase}/data/data13.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 14 : Muscle Glycogen
// ═══════════════════════════════════════════════════════════════
export const quizModel14: Question[] = [
    {
    id: 31,
    question: "What is the glycogen concentration before exercise?",
    questionAr: "What is the glycogen concentration before exercise?",
    type: 'multiple-choice',
    options: ["120 mmol/kg", "320 mmol/kg", "200 mmol/kg", "400 mmol/kg"],
    optionsAr: ["120 mmol/kg", "320 mmol/kg", "200 mmol/kg", "400 mmol/kg"],
    correctAnswer: 3,
    explanation: "The pre-exercise bar shows 400 mmol/kg dry muscle.",
    explanationAr: "The pre-exercise bar shows 400 mmol/kg dry muscle.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 32,
    question: "What is the decrease immediately after exercise?",
    questionAr: "What is the decrease immediately after exercise?",
    type: 'multiple-choice',
    options: ["320 mmol/kg", "280 mmol/kg", "120 mmol/kg", "200 mmol/kg"],
    optionsAr: ["320 mmol/kg", "280 mmol/kg", "120 mmol/kg", "200 mmol/kg"],
    correctAnswer: 1,
    explanation: "400 mmol/kg pre-exercise - 120 mmol/kg post-exercise = 280 mmol/kg decrease.",
    explanationAr: "400 mmol/kg pre-exercise - 120 mmol/kg post-exercise = 280 mmol/kg decrease.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 33,
    question: "Which drink is associated with greater glycogen restoration?",
    questionAr: "Which drink is associated with greater glycogen restoration?",
    type: 'multiple-choice',
    options: ["Neither drink", "Drink B", "Drink A", "Both equally"],
    optionsAr: ["Neither drink", "Drink B", "Drink A", "Both equally"],
    correctAnswer: 1,
    explanation: "At 4 hours drink B restored glycogen to 320 mmol/kg versus 200 mmol/kg with drink A.",
    explanationAr: "At 4 hours drink B restored glycogen to 320 mmol/kg versus 200 mmol/kg with drink A.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 34,
    question: "How much glycogen is restored with drink A relative to immediately after exercise?",
    questionAr: "How much glycogen is restored with drink A relative to immediately after exercise?",
    type: 'multiple-choice',
    options: ["280 mmol/kg", "200 mmol/kg", "120 mmol/kg", "80 mmol/kg"],
    optionsAr: ["280 mmol/kg", "200 mmol/kg", "120 mmol/kg", "80 mmol/kg"],
    correctAnswer: 3,
    explanation: "Drink A: 200 mmol/kg at 4 hours - 120 mmol/kg immediately after exercise = 80 mmol/kg restored.",
    explanationAr: "Drink A: 200 mmol/kg at 4 hours - 120 mmol/kg immediately after exercise = 80 mmol/kg restored.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 35,
    question: "What percentage of the initial glycogen is restored to the muscle level with drink B?",
    questionAr: "What percentage of the initial glycogen is restored to the muscle level with drink B?",
    type: 'multiple-choice',
    options: ["80%", "100%", "30%", "50%"],
    optionsAr: ["80%", "100%", "30%", "50%"],
    correctAnswer: 0,
    explanation: "Drink B gives 320 mmol/kg of the initial 400 mmol/kg = 80%.",
    explanationAr: "Drink B gives 320 mmol/kg of the initial 400 mmol/kg = 80%.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 36,
    question: "Which nutrient is the primary substrate for glycogen synthesis?",
    questionAr: "Which nutrient is the primary substrate for glycogen synthesis?",
    type: 'multiple-choice',
    options: ["Leucine", "Creatine", "Glucose", "Palmitate"],
    optionsAr: ["Leucine", "Creatine", "Glucose", "Palmitate"],
    correctAnswer: 2,
    explanation: "Glucose is the primary substrate for glycogen synthesis.",
    explanationAr: "Glucose is the primary substrate for glycogen synthesis.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 37,
    question: "Which conclusion is supported by the measurements?",
    questionAr: "Which conclusion is supported by the measurements?",
    type: 'multiple-choice',
    options: ["Drink A prevents all fatigue", "Drink A increases muscle mass", "Drink B shows greater recovery", "Drink B proves faster race times"],
    optionsAr: ["Drink A prevents all fatigue", "Drink A increases muscle mass", "Drink B shows greater recovery", "Drink B proves faster race times"],
    correctAnswer: 2,
    explanation: "The measurements only show that drink B gives a greater glycogen recovery (320 vs 200 mmol/kg).",
    explanationAr: "The measurements only show that drink B gives a greater glycogen recovery (320 vs 200 mmol/kg).",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 38,
    question: "The storage form of glucose in muscle is ________.",
    questionAr: "The storage form of glucose in muscle is ________.",
    type: 'fill-blank',
    options: ["glycogen"],
    optionsAr: ["glycogen"],
    correctAnswer: 0,
    explanation: "Glucose is stored in muscle as glycogen.",
    explanationAr: "Glucose is stored in muscle as glycogen.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 39,
    question: "The lowest glycogen level occurs immediately after ________.",
    questionAr: "The lowest glycogen level occurs immediately after ________.",
    type: 'fill-blank',
    options: ["exercise"],
    optionsAr: ["exercise"],
    correctAnswer: 0,
    explanation: "The lowest value (120 mmol/kg) is measured immediately after exercise.",
    explanationAr: "The lowest value (120 mmol/kg) is measured immediately after exercise.",
    image: `${assetBase}/data/data14.png`
  },
    {
    id: 40,
    question: "Drink B gives a recovery concentration of ________.",
    questionAr: "Drink B gives a recovery concentration of ________.",
    type: 'fill-blank',
    options: ["320 mmol/kg"],
    optionsAr: ["320 mmol/kg"],
    correctAnswer: 0,
    explanation: "At 4 hours, drink B gives 320 mmol/kg.",
    explanationAr: "At 4 hours, drink B gives 320 mmol/kg.",
    image: `${assetBase}/data/data14.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 15 : Post-exercise Muscle Protein Synthesis
// ═══════════════════════════════════════════════════════════════
export const quizModel15: Question[] = [
    {
    id: 41,
    question: "Which dose is the lowest with the highest observed synthesis rate?",
    questionAr: "Which dose is the lowest with the highest observed synthesis rate?",
    type: 'multiple-choice',
    options: ["10 g", "20 g", "0 g", "40 g"],
    optionsAr: ["10 g", "20 g", "0 g", "40 g"],
    correctAnswer: 1,
    explanation: "20 g and 40 g both reach 0.09%/h, so 20 g is the lowest dose giving the highest rate.",
    explanationAr: "20 g and 40 g both reach 0.09%/h, so 20 g is the lowest dose giving the highest rate.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 42,
    question: "What is the synthesis rate with 10 g protein?",
    questionAr: "What is the synthesis rate with 10 g protein?",
    type: 'multiple-choice',
    options: ["0.04%/h", "0.09%/h", "0.12%/h", "0.06%/h"],
    optionsAr: ["0.04%/h", "0.09%/h", "0.12%/h", "0.06%/h"],
    correctAnswer: 3,
    explanation: "The 10 g protein bar shows 0.06%/h.",
    explanationAr: "The 10 g protein bar shows 0.06%/h.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 43,
    question: "What is the absolute increase from 0 g to 20 g?",
    questionAr: "What is the absolute increase from 0 g to 20 g?",
    type: 'multiple-choice',
    options: ["0.05 percentage points/h", "0.09 percentage points/h", "0.13 percentage points/h", "0.03 percentage points/h"],
    optionsAr: ["0.05 percentage points/h", "0.09 percentage points/h", "0.13 percentage points/h", "0.03 percentage points/h"],
    correctAnswer: 0,
    explanation: "0.09 - 0.04 = 0.05 percentage points/h.",
    explanationAr: "0.09 - 0.04 = 0.05 percentage points/h.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 44,
    question: "Which amino acid is strongly associated with stimulation of muscle protein synthesis?",
    questionAr: "Which amino acid is strongly associated with stimulation of muscle protein synthesis?",
    type: 'multiple-choice',
    options: ["Glutamate", "Glycine", "Leucine", "Alanine"],
    optionsAr: ["Glutamate", "Glycine", "Leucine", "Alanine"],
    correctAnswer: 2,
    explanation: "Leucine is the key branched-chain amino acid that stimulates muscle protein synthesis.",
    explanationAr: "Leucine is the key branched-chain amino acid that stimulates muscle protein synthesis.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 45,
    question: "Which comparison shows no difference in observed mean rate?",
    questionAr: "Which comparison shows no difference in observed mean rate?",
    type: 'multiple-choice',
    options: ["0 g vs 10 g", "0 g vs 40 g", "20 g vs 40 g", "10 g vs 20 g"],
    optionsAr: ["0 g vs 10 g", "0 g vs 40 g", "20 g vs 40 g", "10 g vs 20 g"],
    correctAnswer: 2,
    explanation: "Both 20 g and 40 g show 0.09%/h, so there is no difference between them.",
    explanationAr: "Both 20 g and 40 g show 0.09%/h, so there is no difference between them.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 46,
    question: "Which outcome is not directly measured?",
    questionAr: "Which outcome is not directly measured?",
    type: 'multiple-choice',
    options: ["Long-term muscle hypertrophy", "Mean synthesis rate at 10 g", "Fractional synthesis rate", "Mean synthesis rate at 40 g"],
    optionsAr: ["Long-term muscle hypertrophy", "Mean synthesis rate at 10 g", "Fractional synthesis rate", "Mean synthesis rate at 40 g"],
    correctAnswer: 0,
    explanation: "Long-term hypertrophy cannot be measured directly here; only the acute fractional synthesis rate is measured.",
    explanationAr: "Long-term hypertrophy cannot be measured directly here; only the acute fractional synthesis rate is measured.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 47,
    question: "Which process is directly represented?",
    questionAr: "Which process is directly represented?",
    type: 'multiple-choice',
    options: ["Sweat secretion", "Fat oxidation", "Glycogen breakdown", "Protein synthesis"],
    optionsAr: ["Sweat secretion", "Fat oxidation", "Glycogen breakdown", "Protein synthesis"],
    correctAnswer: 3,
    explanation: "The figure shows the fractional synthesis rate, which represents muscle protein synthesis.",
    explanationAr: "The figure shows the fractional synthesis rate, which represents muscle protein synthesis.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 48,
    question: "The building blocks of proteins are ________.",
    questionAr: "The building blocks of proteins are ________.",
    type: 'fill-blank',
    options: ["amino acid"],
    optionsAr: ["amino acid"],
    correctAnswer: 0,
    explanation: "Proteins are built from amino acids.",
    explanationAr: "Proteins are built from amino acids.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 49,
    question: "The highest observed synthesis rate is ________.",
    questionAr: "The highest observed synthesis rate is ________.",
    type: 'fill-blank',
    options: ["0.09 %/h"],
    optionsAr: ["0.09 %/h"],
    correctAnswer: 0,
    explanation: "The highest rate is 0.09%/h with 20 g and 40 g protein.",
    explanationAr: "The highest rate is 0.09%/h with 20 g and 40 g protein.",
    image: `${assetBase}/data/data15.png`
  },
    {
    id: 50,
    question: "The measured synthesis rate at 0 g protein is ________.",
    questionAr: "The measured synthesis rate at 0 g protein is ________.",
    type: 'fill-blank',
    options: ["0.04 %/h"],
    optionsAr: ["0.04 %/h"],
    correctAnswer: 0,
    explanation: "With 0 g protein the rate is 0.04%/h (the basal value).",
    explanationAr: "With 0 g protein the rate is 0.04%/h (the basal value).",
    image: `${assetBase}/data/data15.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 16 : Energy Metabolism
// ═══════════════════════════════════════════════════════════════
export const quizModel16: Question[] = [
    {
    id: 51,
    question: "Which instrument measures oxygen uptake and carbon dioxide output?",
    questionAr: "Which instrument measures oxygen uptake and carbon dioxide output?",
    type: 'multiple-choice',
    options: ["Metabolic cart", "Skinfold caliper", "Handgrip dynamometer", "DXA scanner"],
    optionsAr: ["Metabolic cart", "Skinfold caliper", "Handgrip dynamometer", "DXA scanner"],
    correctAnswer: 0,
    explanation: "Indirect calorimetry with a metabolic cart measures VO2 and VCO2.",
    explanationAr: "Indirect calorimetry with a metabolic cart measures VO2 and VCO2.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 52,
    question: "What is RER at stage 1 (VCO2/VO2)?",
    questionAr: "What is RER at stage 1 (VCO2/VO2)?",
    type: 'multiple-choice',
    options: ["0.60", "1.00", "0.80", "1.25"],
    optionsAr: ["0.60", "1.00", "0.80", "1.25"],
    correctAnswer: 2,
    explanation: "Stage 1: 1.6 / 2.0 = 0.80.",
    explanationAr: "Stage 1: 1.6 / 2.0 = 0.80.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 53,
    question: "What is RER at stage 2?",
    questionAr: "What is RER at stage 2?",
    type: 'multiple-choice',
    options: ["0.70", "0.80", "1.00", "1.20"],
    optionsAr: ["0.70", "0.80", "1.00", "1.20"],
    correctAnswer: 2,
    explanation: "Stage 2: 3.0 / 3.0 = 1.00.",
    explanationAr: "Stage 2: 3.0 / 3.0 = 1.00.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 54,
    question: "Which fuel predominates at RER 1.00 under the stated assumptions?",
    questionAr: "Which fuel predominates at RER 1.00 under the stated assumptions?",
    type: 'multiple-choice',
    options: ["Carbohydrate", "Fat", "Ketone bodies", "Protein"],
    optionsAr: ["Carbohydrate", "Fat", "Ketone bodies", "Protein"],
    correctAnswer: 0,
    explanation: "An RER of 1.00 indicates carbohydrate as the predominant fuel.",
    explanationAr: "An RER of 1.00 indicates carbohydrate as the predominant fuel.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 55,
    question: "Which stage suggests a greater relative contribution from fat oxidation?",
    questionAr: "Which stage suggests a greater relative contribution from fat oxidation?",
    type: 'multiple-choice',
    options: ["Neither stage", "Stage 2", "Both equally", "Stage 1"],
    optionsAr: ["Neither stage", "Stage 2", "Both equally", "Stage 1"],
    correctAnswer: 3,
    explanation: "Stage 1 has the lower RER (0.80), which means a greater relative fat oxidation.",
    explanationAr: "Stage 1 has the lower RER (0.80), which means a greater relative fat oxidation.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 56,
    question: "What is the increase in oxygen uptake?",
    questionAr: "What is the increase in oxygen uptake?",
    type: 'multiple-choice',
    options: ["2.0 L/min", "1.0 L/min", "1.4 L/min", "3.0 L/min"],
    optionsAr: ["2.0 L/min", "1.0 L/min", "1.4 L/min", "3.0 L/min"],
    correctAnswer: 1,
    explanation: "Stage 2 VO2 3.0 L/min - stage 1 VO2 2.0 L/min = 1.0 L/min.",
    explanationAr: "Stage 2 VO2 3.0 L/min - stage 1 VO2 2.0 L/min = 1.0 L/min.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 57,
    question: "Which outcome is not directly measured by respiratory gas analysis?",
    questionAr: "Which outcome is not directly measured by respiratory gas analysis?",
    type: 'multiple-choice',
    options: ["Carbon dioxide output", "Muscle glycogen content", "Oxygen uptake", "Respiratory gas volumes"],
    optionsAr: ["Carbon dioxide output", "Muscle glycogen content", "Oxygen uptake", "Respiratory gas volumes"],
    correctAnswer: 1,
    explanation: "Respiratory gas analysis measures VO2, VCO2 and gas volumes, not muscle glycogen content.",
    explanationAr: "Respiratory gas analysis measures VO2, VCO2 and gas volumes, not muscle glycogen content.",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 58,
    question: "RER stands for respiratory exchange ________.",
    questionAr: "RER stands for respiratory exchange ________.",
    type: 'fill-blank',
    options: ["ratio"],
    optionsAr: ["ratio"],
    correctAnswer: 0,
    explanation: "RER = respiratory exchange ratio (VCO2/VO2).",
    explanationAr: "RER = respiratory exchange ratio (VCO2/VO2).",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 59,
    question: "VO2 represents oxygen ________.",
    questionAr: "VO2 represents oxygen ________.",
    type: 'fill-blank',
    options: ["uptake"],
    optionsAr: ["uptake"],
    correctAnswer: 0,
    explanation: "VO2 = oxygen uptake (consumption).",
    explanationAr: "VO2 = oxygen uptake (consumption).",
    image: `${assetBase}/data/data16.png`
  },
    {
    id: 60,
    question: "VCO2 represents carbon dioxide ________.",
    questionAr: "VCO2 represents carbon dioxide ________.",
    type: 'fill-blank',
    options: ["production"],
    optionsAr: ["production"],
    correctAnswer: 0,
    explanation: "VCO2 = carbon dioxide production (output).",
    explanationAr: "VCO2 = carbon dioxide production (output).",
    image: `${assetBase}/data/data16.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 17 : Blood Report & Iron Status
// ═══════════════════════════════════════════════════════════════
export const quizModel17: Question[] = [
    {
    id: 61,
    question: "Which marker primarily reflects iron stores?",
    questionAr: "Which marker primarily reflects iron stores?",
    type: 'multiple-choice',
    options: ["CRP", "Hemoglobin", "Ferritin", "Transferrin saturation"],
    optionsAr: ["CRP", "Hemoglobin", "Ferritin", "Transferrin saturation"],
    correctAnswer: 2,
    explanation: "Ferritin is the main marker of body iron stores.",
    explanationAr: "Ferritin is the main marker of body iron stores.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 62,
    question: "What is the hemoglobin concentration?",
    questionAr: "What is the hemoglobin concentration?",
    type: 'multiple-choice',
    options: ["11.5 g/dL", "13.5 g/dL", "8 g/dL", "10 g/dL"],
    optionsAr: ["11.5 g/dL", "13.5 g/dL", "8 g/dL", "10 g/dL"],
    correctAnswer: 0,
    explanation: "The report shows hemoglobin = 11.5 g/dL.",
    explanationAr: "The report shows hemoglobin = 11.5 g/dL.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 63,
    question: "Which finding is most consistent with the combined results?",
    questionAr: "Which finding is most consistent with the combined results?",
    type: 'multiple-choice',
    options: ["Isolated inflammation", "Iron overload", "Normal iron status", "Iron deficiency anemia"],
    optionsAr: ["Isolated inflammation", "Iron overload", "Normal iron status", "Iron deficiency anemia"],
    correctAnswer: 3,
    explanation: "Low hemoglobin (11.5), very low ferritin (8) and low transferrin saturation (10%) with normal CRP indicate iron deficiency anemia.",
    explanationAr: "Low hemoglobin (11.5), very low ferritin (8) and low transferrin saturation (10%) with normal CRP indicate iron deficiency anemia.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 64,
    question: "Which marker is within the stated reference interval?",
    questionAr: "Which marker is within the stated reference interval?",
    type: 'multiple-choice',
    options: ["Transferrin saturation", "CRP", "Ferritin", "Hemoglobin"],
    optionsAr: ["Transferrin saturation", "CRP", "Ferritin", "Hemoglobin"],
    correctAnswer: 1,
    explanation: "CRP = 1 mg/L, inside the 0-5 mg/L reference interval; all the iron markers are below their intervals.",
    explanationAr: "CRP = 1 mg/L, inside the 0-5 mg/L reference interval; all the iron markers are below their intervals.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 65,
    question: "Which nutrient enhances non-heme iron absorption?",
    questionAr: "Which nutrient enhances non-heme iron absorption?",
    type: 'multiple-choice',
    options: ["Vitamin D", "Vitamin C", "Vitamin K", "Vitamin B12"],
    optionsAr: ["Vitamin D", "Vitamin C", "Vitamin K", "Vitamin B12"],
    correctAnswer: 1,
    explanation: "Vitamin C enhances non-heme iron absorption.",
    explanationAr: "Vitamin C enhances non-heme iron absorption.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 66,
    question: "Which function of hemoglobin is important for endurance exercise?",
    questionAr: "Which function of hemoglobin is important for endurance exercise?",
    type: 'multiple-choice',
    options: ["Glucose storage", "Antibody synthesis", "Fat digestion", "Oxygen transport"],
    optionsAr: ["Glucose storage", "Antibody synthesis", "Fat digestion", "Oxygen transport"],
    correctAnswer: 3,
    explanation: "Hemoglobin transports oxygen, which is critical for endurance performance.",
    explanationAr: "Hemoglobin transports oxygen, which is critical for endurance performance.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 67,
    question: "Which food is a source of heme iron?",
    questionAr: "Which food is a source of heme iron?",
    type: 'multiple-choice',
    options: ["Lean beef", "Spinach", "Lentils", "Oats"],
    optionsAr: ["Lean beef", "Spinach", "Lentils", "Oats"],
    correctAnswer: 0,
    explanation: "Heme iron comes from animal foods such as lean beef; spinach, lentils and oats provide non-heme iron.",
    explanationAr: "Heme iron comes from animal foods such as lean beef; spinach, lentils and oats provide non-heme iron.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 68,
    question: "The mineral required for hemoglobin synthesis is ________.",
    questionAr: "The mineral required for hemoglobin synthesis is ________.",
    type: 'fill-blank',
    options: ["iron (Fe)"],
    optionsAr: ["iron (Fe)"],
    correctAnswer: 0,
    explanation: "Iron is required for hemoglobin synthesis.",
    explanationAr: "Iron is required for hemoglobin synthesis.",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 69,
    question: "The measured transferrin saturation is ________.",
    questionAr: "The measured transferrin saturation is ________.",
    type: 'fill-blank',
    options: ["10 percent"],
    optionsAr: ["10 percent"],
    correctAnswer: 0,
    explanation: "The report shows transferrin saturation = 10% (reference 20-50%).",
    explanationAr: "The report shows transferrin saturation = 10% (reference 20-50%).",
    image: `${assetBase}/data/data17.png`
  },
    {
    id: 70,
    question: "CRP stands for C-reactive ________.",
    questionAr: "CRP stands for C-reactive ________.",
    type: 'fill-blank',
    options: ["protein"],
    optionsAr: ["protein"],
    correctAnswer: 0,
    explanation: "CRP = C-reactive protein, an inflammation marker.",
    explanationAr: "CRP = C-reactive protein, an inflammation marker.",
    image: `${assetBase}/data/data17.png`
  },
]

// ═══════════════════════════════════════════════════════════════
// MODEL 18 : Energy Availability
// ═══════════════════════════════════════════════════════════════
export const quizModel18: Question[] = [
    {
    id: 71,
    question: "What is energy remaining after exercise expenditure?",
    questionAr: "What is energy remaining after exercise expenditure?",
    type: 'multiple-choice',
    options: ["1000 kcal/day", "2200 kcal/day", "3200 kcal/day", "1200 kcal/day"],
    optionsAr: ["1000 kcal/day", "2200 kcal/day", "3200 kcal/day", "1200 kcal/day"],
    correctAnswer: 3,
    explanation: "2,200 kcal intake - 1,000 kcal exercise energy expenditure = 1,200 kcal/day.",
    explanationAr: "2,200 kcal intake - 1,000 kcal exercise energy expenditure = 1,200 kcal/day.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 72,
    question: "What is the calculated energy availability?",
    questionAr: "What is the calculated energy availability?",
    type: 'multiple-choice',
    options: ["44 kcal/kg FFM/day", "24 kcal/kg FFM/day", "20 kcal/kg FFM/day", "36 kcal/kg FFM/day"],
    optionsAr: ["44 kcal/kg FFM/day", "24 kcal/kg FFM/day", "20 kcal/kg FFM/day", "36 kcal/kg FFM/day"],
    correctAnswer: 1,
    explanation: "1,200 kcal / 50 kg FFM = 24 kcal/kg FFM/day.",
    explanationAr: "1,200 kcal / 50 kg FFM = 24 kcal/kg FFM/day.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 73,
    question: "Which mass is used in the denominator?",
    questionAr: "Which mass is used in the denominator?",
    type: 'multiple-choice',
    options: ["Fat mass", "Fat-free mass", "Bone mineral mass", "Total body mass"],
    optionsAr: ["Fat mass", "Fat-free mass", "Bone mineral mass", "Total body mass"],
    correctAnswer: 1,
    explanation: "Energy availability = (intake - exercise energy expenditure) / fat-free mass.",
    explanationAr: "Energy availability = (intake - exercise energy expenditure) / fat-free mass.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 74,
    question: "Which adjustment would increase energy availability if other values stay constant?",
    questionAr: "Which adjustment would increase energy availability if other values stay constant?",
    type: 'multiple-choice',
    options: ["Increase exercise expenditure", "Increase fat-free mass", "Decrease energy intake", "Increase energy intake"],
    optionsAr: ["Increase exercise expenditure", "Increase fat-free mass", "Decrease energy intake", "Increase energy intake"],
    correctAnswer: 3,
    explanation: "Increasing intake raises the numerator, so energy availability increases.",
    explanationAr: "Increasing intake raises the numerator, so energy availability increases.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 75,
    question: "If intake increases by 300 kcal/day, what is the new energy availability?",
    questionAr: "If intake increases by 300 kcal/day, what is the new energy availability?",
    type: 'multiple-choice',
    options: ["30 kcal/kg FFM/day", "36 kcal/kg FFM/day", "27 kcal/kg FFM/day", "44 kcal/kg FFM/day"],
    optionsAr: ["30 kcal/kg FFM/day", "36 kcal/kg FFM/day", "27 kcal/kg FFM/day", "44 kcal/kg FFM/day"],
    correctAnswer: 0,
    explanation: "(1,200 + 300) / 50 = 30 kcal/kg FFM/day.",
    explanationAr: "(1,200 + 300) / 50 = 30 kcal/kg FFM/day.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 76,
    question: "Which system may be adversely affected by prolonged problematic low energy availability?",
    questionAr: "Which system may be adversely affected by prolonged problematic low energy availability?",
    type: 'multiple-choice',
    options: ["None of the systems", "Only the visual system", "Skeletal system", "Only the auditory system"],
    optionsAr: ["None of the systems", "Only the visual system", "Skeletal system", "Only the auditory system"],
    correctAnswer: 2,
    explanation: "Prolonged low energy availability (REDs) adversely affects the skeletal system, among others.",
    explanationAr: "Prolonged low energy availability (REDs) adversely affects the skeletal system, among others.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 77,
    question: "What cannot be established from this single-day report alone?",
    questionAr: "What cannot be established from this single-day report alone?",
    type: 'multiple-choice',
    options: ["Daily energy intake", "Calculated energy availability", "A diagnosis of REDs", "Exercise energy expenditure"],
    optionsAr: ["Daily energy intake", "Calculated energy availability", "A diagnosis of REDs", "Exercise energy expenditure"],
    correctAnswer: 2,
    explanation: "A REDs diagnosis needs a broader clinical picture; a single-day report cannot establish it.",
    explanationAr: "A REDs diagnosis needs a broader clinical picture; a single-day report cannot establish it.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 78,
    question: "FFM is the abbreviation of ________.",
    questionAr: "FFM is the abbreviation of ________.",
    type: 'fill-blank',
    options: ["fat-free mass"],
    optionsAr: ["fat-free mass"],
    correctAnswer: 0,
    explanation: "FFM = fat-free mass.",
    explanationAr: "FFM = fat-free mass.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 79,
    question: "The calculated daily energy availability is ________.",
    questionAr: "The calculated daily energy availability is ________.",
    type: 'fill-blank',
    options: ["24 kcal/kg FFM/day"],
    optionsAr: ["24 kcal/kg FFM/day"],
    correctAnswer: 0,
    explanation: "(2,200 - 1,000) / 50 = 24 kcal/kg FFM/day.",
    explanationAr: "(2,200 - 1,000) / 50 = 24 kcal/kg FFM/day.",
    image: `${assetBase}/data/data18.png`
  },
    {
    id: 80,
    question: "REDs stands for Relative Energy Deficiency in ________.",
    questionAr: "REDs stands for Relative Energy Deficiency in ________.",
    type: 'fill-blank',
    options: ["sport"],
    optionsAr: ["sport"],
    correctAnswer: 0,
    explanation: "REDs = Relative Energy Deficiency in Sport.",
    explanationAr: "REDs = Relative Energy Deficiency in Sport.",
    image: `${assetBase}/data/data18.png`
  },
]

export const quizParts: QuizPart[] = [
  { id: 1, title: 'Carbohydrate Loading', titleAr: 'تحميل الكربوهيدرات', desc: 'Marathon runner - 3-day CHO loading, protein/fat targets, glycogen-bound water', descAr: 'عداء ماراثون - تحميل كربوهيدرات 3 أيام، البروتين والدهون، الماء المرتبط بالجليكوجين', questions: quizModel1 },
  { id: 2, title: 'Hydration & Sweat Rate', titleAr: 'الترطيب ومعدل العرق', desc: 'Soccer player - net mass loss, sweat rate, sodium loss, rehydration', descAr: 'لاعب كرة قدم - صافي فقدان الوزن، معدل العرق، فقدان الصوديوم، إعادة الترطيب', questions: quizModel2 },
  { id: 3, title: 'Weight Making', titleAr: 'خفض الوزن قبل الوزن الرسمي', desc: 'Boxer - safe water cut, 6-day deficit, refeed and ring weight', descAr: 'ملاكم - خفض ماء آمن، عجز 6 أيام، إعادة تحميل، وزن الحلبة', questions: quizModel3 },
  { id: 4, title: 'Supplementation Plan', titleAr: 'خطة المكملات', desc: 'Track cyclist - creatine, caffeine, beta-alanine, beetroot, bicarbonate', descAr: 'دراج مضمار - كرياتين، كافيين، بيتا-ألانين، بنجر، بيكربونات', questions: quizModel4 },
  { id: 5, title: 'Energy Availability (RED-S)', titleAr: 'التوافر الطاقي (RED-S)', desc: 'Female gymnast - FM/FFM, EA, RED-S risk, calcium & vitamin D', descAr: 'لاعبة جمباز - دهون وكتلة خالية، التوافر الطاقي، خطورة RED-S، كالسيوم وفيتامين د', questions: quizModel5 },
  { id: 6, title: 'Multiple Races in One Day', titleAr: 'أكثر من سباق في يوم واحد', desc: 'Swimmer - pre/post-race CHO, fluids, meal timing', descAr: 'سباح - كربوهيدرات قبل وبعد السباق، سوائل، توقيت الوجبات', questions: quizModel6 },
  { id: 7, title: 'Altitude Training Camp', titleAr: 'معسكر تدريب على الارتفاع', desc: 'Distance runner - adjusted BMR/TDEE, macros, fluid, iron', descAr: 'عداءة مسافات - BMR وTDEE المعدل، الماكروز، السوائل، الحديد', questions: quizModel7 },
  { id: 8, title: 'Injury & Immobilization', titleAr: 'الإصابة والتثبيت', desc: 'Basketball player - energy/protein targets, leucine, omega-3, collagen', descAr: 'لاعب سلة - أهداف الطاقة والبروتين، ليوسين، أوميغا-3، كولاجين', questions: quizModel8 },
  { id: 9, title: 'Exchange Lists', titleAr: 'بدائل التغذية (Exchange Lists)', desc: 'Triathlete - starch/fruit/milk/meat/fat exchanges and food equivalents', descAr: 'ترياثليت - بدائل النشويات والفواكه والحليب واللحم والدهون ومكافئات الأطعمة', questions: quizModel9 },
  { id: 10, title: 'Vegan Youth Athlete', titleAr: 'لاعب نباتي في سن المراهقة', desc: 'Vegan soccer player - adjusted protein, iron, calcium, B12', descAr: 'لاعب كرة قدم نباتي - بروتين معدل، حديد، كالسيوم، B12', questions: quizModel10 },
  { id: 11, title: 'Body Composition Assessment', titleAr: 'تقييم تركيب الجسم', desc: 'DXA report - fat mass, FFM, body fat %, bone mineral content', descAr: 'تقرير DXA - كتلة الدهون، الكتلة الخالية، نسبة الدهون، محتوى العظام', questions: quizModel11 },
  { id: 12, title: 'Hydration and Sweat Rate', titleAr: 'الترطيب ومعدل العرق (عملي)', desc: 'Training session - mass loss, sweat loss, sweat rate, electrolytes', descAr: 'جلسة تدريب - فقدان الوزن، العرق، معدل العرق، الإلكتروليتات', questions: quizModel12 },
  { id: 13, title: 'Energy and Macronutrient Intake', titleAr: 'الطاقة والمدخول من الماكروز', desc: 'Daily intake - energy from CHO/protein/fat, g/kg, total kcal', descAr: 'مدخول يومي - طاقة الكربوهيدرات والبروتين والدهون، جم/كجم، إجمالي السعرات', questions: quizModel13 },
  { id: 14, title: 'Muscle Glycogen', titleAr: 'الجليكوجين العضلي', desc: 'Biopsy data - pre/post exercise and 4-hour recovery with drinks A/B', descAr: 'بيانات خزعة - قبل وبعد التمرين واستشفاء 4 ساعات بالمشروبين A وB', questions: quizModel14 },
  { id: 15, title: 'Post-exercise Muscle Protein Synthesis', titleAr: 'تخليق بروتين العضلة بعد التمرين', desc: 'Fractional synthesis rate at 0, 10, 20 and 40 g protein', descAr: 'معدل التخليق الجزئي عند 0 و10 و20 و40 جم بروتين', questions: quizModel15 },
  { id: 16, title: 'Energy Metabolism', titleAr: 'أيض الطاقة', desc: 'Indirect calorimetry - VO2, VCO2, RER at two stages', descAr: 'قياس غير مباشر - VO2 وVCO2 وRER في مرحلتين', questions: quizModel16 },
  { id: 17, title: 'Blood Report & Iron Status', titleAr: 'تقرير الدم وحالة الحديد', desc: 'Hemoglobin, ferritin, transferrin saturation, CRP', descAr: 'الهيموجلوبين، الفيريتين، تشبع الترانسفيرين، CRP', questions: quizModel17 },
  { id: 18, title: 'Energy Availability', titleAr: 'التوافر الطاقي', desc: 'Intake, exercise energy expenditure, FFM - EA calculation', descAr: 'المدخول، طاقة التمرين، الكتلة الخالية من الدهون - حساب EA', questions: quizModel18 },
]

export const quizPartsAr: QuizPart[] = [
  { id: 1, title: 'Carbohydrate Loading', titleAr: 'تحميل الكربوهيدرات', desc: 'Marathon runner - 3-day CHO loading, protein/fat targets, glycogen-bound water', descAr: 'عداء ماراثون - تحميل كربوهيدرات 3 أيام، البروتين والدهون، الماء المرتبط بالجليكوجين', questions: quizModel1 },
  { id: 2, title: 'Hydration & Sweat Rate', titleAr: 'الترطيب ومعدل العرق', desc: 'Soccer player - net mass loss, sweat rate, sodium loss, rehydration', descAr: 'لاعب كرة قدم - صافي فقدان الوزن، معدل العرق، فقدان الصوديوم، إعادة الترطيب', questions: quizModel2 },
  { id: 3, title: 'Weight Making', titleAr: 'خفض الوزن قبل الوزن الرسمي', desc: 'Boxer - safe water cut, 6-day deficit, refeed and ring weight', descAr: 'ملاكم - خفض ماء آمن، عجز 6 أيام، إعادة تحميل، وزن الحلبة', questions: quizModel3 },
  { id: 4, title: 'Supplementation Plan', titleAr: 'خطة المكملات', desc: 'Track cyclist - creatine, caffeine, beta-alanine, beetroot, bicarbonate', descAr: 'دراج مضمار - كرياتين، كافيين، بيتا-ألانين، بنجر، بيكربونات', questions: quizModel4 },
  { id: 5, title: 'Energy Availability (RED-S)', titleAr: 'التوافر الطاقي (RED-S)', desc: 'Female gymnast - FM/FFM, EA, RED-S risk, calcium & vitamin D', descAr: 'لاعبة جمباز - دهون وكتلة خالية، التوافر الطاقي، خطورة RED-S، كالسيوم وفيتامين د', questions: quizModel5 },
  { id: 6, title: 'Multiple Races in One Day', titleAr: 'أكثر من سباق في يوم واحد', desc: 'Swimmer - pre/post-race CHO, fluids, meal timing', descAr: 'سباح - كربوهيدرات قبل وبعد السباق، سوائل، توقيت الوجبات', questions: quizModel6 },
  { id: 7, title: 'Altitude Training Camp', titleAr: 'معسكر تدريب على الارتفاع', desc: 'Distance runner - adjusted BMR/TDEE, macros, fluid, iron', descAr: 'عداءة مسافات - BMR وTDEE المعدل، الماكروز، السوائل، الحديد', questions: quizModel7 },
  { id: 8, title: 'Injury & Immobilization', titleAr: 'الإصابة والتثبيت', desc: 'Basketball player - energy/protein targets, leucine, omega-3, collagen', descAr: 'لاعب سلة - أهداف الطاقة والبروتين، ليوسين، أوميغا-3، كولاجين', questions: quizModel8 },
  { id: 9, title: 'Exchange Lists', titleAr: 'بدائل التغذية (Exchange Lists)', desc: 'Triathlete - starch/fruit/milk/meat/fat exchanges and food equivalents', descAr: 'ترياثليت - بدائل النشويات والفواكه والحليب واللحم والدهون ومكافئات الأطعمة', questions: quizModel9 },
  { id: 10, title: 'Vegan Youth Athlete', titleAr: 'لاعب نباتي في سن المراهقة', desc: 'Vegan soccer player - adjusted protein, iron, calcium, B12', descAr: 'لاعب كرة قدم نباتي - بروتين معدل، حديد، كالسيوم، B12', questions: quizModel10 },
  { id: 11, title: 'Body Composition Assessment', titleAr: 'تقييم تركيب الجسم', desc: 'DXA report - fat mass, FFM, body fat %, bone mineral content', descAr: 'تقرير DXA - كتلة الدهون، الكتلة الخالية، نسبة الدهون، محتوى العظام', questions: quizModel11 },
  { id: 12, title: 'Hydration and Sweat Rate', titleAr: 'الترطيب ومعدل العرق (عملي)', desc: 'Training session - mass loss, sweat loss, sweat rate, electrolytes', descAr: 'جلسة تدريب - فقدان الوزن، العرق، معدل العرق، الإلكتروليتات', questions: quizModel12 },
  { id: 13, title: 'Energy and Macronutrient Intake', titleAr: 'الطاقة والمدخول من الماكروز', desc: 'Daily intake - energy from CHO/protein/fat, g/kg, total kcal', descAr: 'مدخول يومي - طاقة الكربوهيدرات والبروتين والدهون، جم/كجم، إجمالي السعرات', questions: quizModel13 },
  { id: 14, title: 'Muscle Glycogen', titleAr: 'الجليكوجين العضلي', desc: 'Biopsy data - pre/post exercise and 4-hour recovery with drinks A/B', descAr: 'بيانات خزعة - قبل وبعد التمرين واستشفاء 4 ساعات بالمشروبين A وB', questions: quizModel14 },
  { id: 15, title: 'Post-exercise Muscle Protein Synthesis', titleAr: 'تخليق بروتين العضلة بعد التمرين', desc: 'Fractional synthesis rate at 0, 10, 20 and 40 g protein', descAr: 'معدل التخليق الجزئي عند 0 و10 و20 و40 جم بروتين', questions: quizModel15 },
  { id: 16, title: 'Energy Metabolism', titleAr: 'أيض الطاقة', desc: 'Indirect calorimetry - VO2, VCO2, RER at two stages', descAr: 'قياس غير مباشر - VO2 وVCO2 وRER في مرحلتين', questions: quizModel16 },
  { id: 17, title: 'Blood Report & Iron Status', titleAr: 'تقرير الدم وحالة الحديد', desc: 'Hemoglobin, ferritin, transferrin saturation, CRP', descAr: 'الهيموجلوبين، الفيريتين، تشبع الترانسفيرين، CRP', questions: quizModel17 },
  { id: 18, title: 'Energy Availability', titleAr: 'التوافر الطاقي', desc: 'Intake, exercise energy expenditure, FFM - EA calculation', descAr: 'المدخول، طاقة التمرين، الكتلة الخالية من الدهون - حساب EA', questions: quizModel18 },
]
