// MediTriage AI - Diagnostic System
// Simulates hybrid Bayesian + Transformer-based medical reasoning

/**
 * BAYESIAN WEIGHTING TABLE
 * 
 * Structure: Symptom → Condition → Likelihood Weight
 * Weights represent conditional probability multipliers (P(condition|symptom))
 * 
 * Format: {
 *   symptom: {
 *     condition: weight (0-1 scale, higher = more likely)
 *   }
 * }
 */
const BAYESIAN_WEIGHTING_TABLE = {
  // Headache symptoms
  'headache': {
    'migraine': 0.35,
    'viral_infection': 0.25,
    'stress_fatigue': 0.20,
    'cardiac_concern': 0.05,
    'respiratory_infection': 0.10,
    'gastroenteritis': 0.05
  },
  
  // Fever symptoms
  'fever': {
    'viral_infection': 0.40,
    'respiratory_infection': 0.30,
    'gastroenteritis': 0.20,
    'cardiac_concern': 0.02,
    'migraine': 0.05,
    'stress_fatigue': 0.03
  },
  
  // Chest pain symptoms
  'chest_pain': {
    'cardiac_concern': 0.30,
    'anxiety_chest_pain': 0.35,
    'respiratory_infection': 0.20,
    'viral_infection': 0.10,
    'gastroenteritis': 0.05
  },
  
  // Cough symptoms
  'cough': {
    'respiratory_infection': 0.45,
    'viral_infection': 0.35,
    'cardiac_concern': 0.05,
    'gastroenteritis': 0.10,
    'migraine': 0.05
  },
  
  // Fatigue symptoms
  'fatigue': {
    'stress_fatigue': 0.30,
    'viral_infection': 0.25,
    'gastroenteritis': 0.15,
    'respiratory_infection': 0.15,
    'migraine': 0.10,
    'cardiac_concern': 0.05
  },
  
  // Nausea symptoms
  'nausea': {
    'gastroenteritis': 0.35,
    'migraine': 0.25,
    'anxiety_chest_pain': 0.15,
    'viral_infection': 0.15,
    'cardiac_concern': 0.08,
    'respiratory_infection': 0.02
  },
  
  // Dizziness symptoms
  'dizziness': {
    'stress_fatigue': 0.25,
    'migraine': 0.20,
    'cardiac_concern': 0.15,
    'viral_infection': 0.15,
    'gastroenteritis': 0.15,
    'respiratory_infection': 0.10
  },
  
  // Sore throat symptoms
  'sore_throat': {
    'viral_infection': 0.50,
    'respiratory_infection': 0.40,
    'gastroenteritis': 0.05,
    'stress_fatigue': 0.05
  }
};

/**
 * CONDITION BASE PROBABILITIES (Prior Probabilities)
 * Prior likelihood of each condition in general population
 */
const CONDITION_PRIORS = {
  'viral_infection': 0.20,
  'migraine': 0.15,
  'anxiety_chest_pain': 0.12,
  'cardiac_concern': 0.08,
  'respiratory_infection': 0.18,
  'gastroenteritis': 0.15,
  'stress_fatigue': 0.12
};

/**
 * CONDITION METADATA
 * Contains display names, urgency levels, and age factors
 */
const CONDITION_METADATA = {
  'viral_infection': {
    name: 'Viral Infection',
    urgency: 'home_care',
    ageFactors: { child: 1.4, adult: 1.0, senior: 1.3 }
  },
  'migraine': {
    name: 'Migraine',
    urgency: 'gp_visit',
    ageFactors: { child: 0.5, adult: 1.0, senior: 0.8 }
  },
  'anxiety_chest_pain': {
    name: 'Anxiety-related Chest Pain',
    urgency: 'gp_visit',
    ageFactors: { child: 0.6, adult: 1.0, senior: 0.7 }
  },
  'cardiac_concern': {
    name: 'Possible Cardiac Concern',
    urgency: 'emergency',
    ageFactors: { child: 0.3, adult: 1.0, senior: 2.2 }
  },
  'respiratory_infection': {
    name: 'Respiratory Infection',
    urgency: 'gp_visit',
    ageFactors: { child: 1.3, adult: 1.0, senior: 1.5 }
  },
  'gastroenteritis': {
    name: 'Gastroenteritis',
    urgency: 'home_care',
    ageFactors: { child: 1.5, adult: 1.0, senior: 1.4 }
  },
  'stress_fatigue': {
    name: 'Stress-related Fatigue',
    urgency: 'home_care',
    ageFactors: { child: 0.7, adult: 1.0, senior: 0.9 }
  }
};

/**
 * Symptom normalization mapping
 * Handles variations in symptom naming
 */
const SYMPTOM_NORMALIZATION = {
  'headache': 'headache',
  'head': 'headache',
  'head pain': 'headache',
  'fever': 'fever',
  'temperature': 'fever',
  'high temperature': 'fever',
  'cough': 'cough',
  'coughing': 'cough',
  'chest pain': 'chest_pain',
  'chestpain': 'chest_pain',
  'chest': 'chest_pain',
  'fatigue': 'fatigue',
  'tired': 'fatigue',
  'tiredness': 'fatigue',
  'exhaustion': 'fatigue',
  'nausea': 'nausea',
  'nauseous': 'nausea',
  'feeling sick': 'nausea',
  'dizziness': 'dizziness',
  'dizzy': 'dizziness',
  'lightheaded': 'dizziness',
  'sore throat': 'sore_throat',
  'throat pain': 'sore_throat',
  'weakness': 'fatigue'
};

/**
 * Normalize symptom name to standard format
 */
function normalizeSymptom(symptom) {
  const normalized = symptom.toLowerCase().trim();
  return SYMPTOM_NORMALIZATION[normalized] || normalized.replace(/\s+/g, '_');
}

/**
 * BAYESIAN PROBABILITY CALCULATION
 * 
 * P(condition | symptoms) ∝ P(condition) × ∏ P(symptom | condition)
 * 
 * Uses Bayes' theorem with naive independence assumption
 * Combines prior probabilities with symptom-condition likelihoods
 */
function calculateBayesianProbability(condition, symptoms, age, intensity, duration) {
  // Start with prior probability
  let probability = CONDITION_PRIORS[condition] || 0.05;
  
  // Multiply by symptom likelihoods (Bayesian evidence)
  let symptomEvidence = 1.0;
  let matchedSymptoms = 0;
  
  for (const symptom of symptoms) {
    const symptomWeights = BAYESIAN_WEIGHTING_TABLE[symptom];
    if (symptomWeights && symptomWeights[condition]) {
      const weight = symptomWeights[condition];
      symptomEvidence *= (0.5 + weight * 1.5); // Normalize and amplify
      matchedSymptoms++;
    }
  }
  
  // Boost probability based on symptom matches
  if (matchedSymptoms > 0) {
    const matchMultiplier = 0.7 + (matchedSymptoms / symptoms.length) * 0.6;
    probability *= symptomEvidence * matchMultiplier;
  }
  
  // Apply age factor
  let ageGroup = 'adult';
  if (age < 18) ageGroup = 'child';
  else if (age >= 65) ageGroup = 'senior';
  
  const metadata = CONDITION_METADATA[condition];
  if (metadata && metadata.ageFactors) {
    probability *= metadata.ageFactors[ageGroup] || 1.0;
  }
  
  // Intensity factor (critical symptoms get higher weight)
  if (condition === 'cardiac_concern' && intensity >= 7) {
    probability *= 1.5;
  }
  if (condition === 'migraine' && intensity >= 6) {
    probability *= 1.3;
  }
  if (condition === 'cardiac_concern' && intensity <= 3) {
    probability *= 0.6; // Reduce if low intensity
  }
  
  // Duration factor
  if (condition === 'gastroenteritis' && duration <= 3) {
    probability *= 1.2; // Acute gastroenteritis
  }
  if (condition === 'stress_fatigue' && duration >= 7) {
    probability *= 1.4; // Chronic stress
  }
  if (condition === 'cardiac_concern' && duration <= 1 && intensity >= 8) {
    probability *= 1.6; // Acute cardiac event
  }
  
  return Math.min(probability, 0.95); // Cap at 95%
}

/**
 * TRANSFORMER-STYLE CONTEXTUAL REASONING
 * 
 * Simulates transformer model's ability to understand context and relationships
 * between symptoms, patient factors, and conditions
 */
function transformerReasoning(symptoms, age, intensity, duration, gender) {
  const contextModifiers = {};
  
  // Rule 1: Acute cardiac risk pattern
  if (symptoms.includes('chest_pain') && age >= 50 && intensity >= 7 && duration <= 24) {
    contextModifiers['cardiac_concern'] = 2.0;
    contextModifiers['anxiety_chest_pain'] = 0.6; // Reduce anxiety likelihood
  }
  
  // Rule 2: Chronic stress pattern
  if (duration >= 7 && intensity <= 5 && symptoms.includes('fatigue')) {
    contextModifiers['stress_fatigue'] = 1.6;
    contextModifiers['migraine'] = 1.2;
  }
  
  // Rule 3: Acute infection pattern
  if (duration <= 3 && intensity >= 6 && symptoms.filter(s => 
    ['fever', 'cough', 'sore_throat'].includes(s)
  ).length >= 2) {
    contextModifiers['viral_infection'] = 1.5;
    contextModifiers['respiratory_infection'] = 1.4;
  }
  
  // Rule 4: Multiple symptom infection
  if (symptoms.length >= 4 && symptoms.includes('fever')) {
    contextModifiers['viral_infection'] = 1.4;
    contextModifiers['respiratory_infection'] = 1.3;
  }
  
  // Rule 5: Acute migraine pattern
  if (symptoms.includes('headache') && symptoms.includes('nausea') && 
      intensity >= 6 && duration <= 2) {
    contextModifiers['migraine'] = 1.7;
  }
  
  // Rule 6: Gastrointestinal pattern
  if (symptoms.includes('nausea') && duration <= 48 && intensity >= 5) {
    contextModifiers['gastroenteritis'] = 1.5;
  }
  
  // Rule 7: Elderly + chest pain = higher cardiac risk
  if (age >= 65 && symptoms.includes('chest_pain')) {
    contextModifiers['cardiac_concern'] = 1.8;
    contextModifiers['anxiety_chest_pain'] = 0.5;
  }
  
  // Rule 8: Young + chest pain = lower cardiac risk
  if (age < 30 && symptoms.includes('chest_pain') && intensity <= 6) {
    contextModifiers['cardiac_concern'] = 0.4;
    contextModifiers['anxiety_chest_pain'] = 1.5;
  }
  
  return contextModifiers;
}

/**
 * Generate contextual recommendation based on condition and patient factors
 */
function generateRecommendation(conditionKey, urgency, age, intensity, duration) {
  const recommendations = {
    'home_care': {
      'viral_infection': `Rest at home, stay well-hydrated, and monitor symptoms closely. Most viral infections resolve within 7-10 days. Consider over-the-counter fever reducers (acetaminophen or ibuprofen) if needed. Seek medical attention if symptoms worsen or persist beyond 10 days.`,
      'gastroenteritis': `Maintain hydration with clear fluids (water, electrolyte solutions). Rest and avoid solid foods for 12-24 hours. Gradually reintroduce bland foods (BRAT diet: bananas, rice, applesauce, toast). Seek medical attention if dehydration signs appear or symptoms persist beyond 3 days.`,
      'stress_fatigue': `Prioritize adequate sleep (7-9 hours), manage stress through relaxation techniques, and maintain a balanced diet. Light exercise and mindfulness practices may help. Consider consulting a healthcare provider if fatigue persists despite lifestyle changes.`
    },
    'gp_visit': {
      'migraine': `Schedule an appointment with your primary care provider within the next few days. Keep a symptom diary noting triggers, timing, and severity. Avoid known triggers and consider over-the-counter pain relief in the meantime. If migraines are frequent or severe, your GP may refer you to a neurologist.`,
      'anxiety_chest_pain': `Consult with your GP within 2-3 days to rule out cardiac causes. Describe your symptoms in detail, including when they occur and any associated factors. If symptoms worsen or you experience severe chest pain, seek immediate medical attention.`,
      'respiratory_infection': `Visit your GP within 2-3 days if symptoms persist or worsen. Monitor for difficulty breathing, high fever (above 101.3°F), or symptoms lasting beyond 10 days. Rest, stay hydrated, and use a humidifier to ease symptoms.`
    },
    'emergency': {
      'cardiac_concern': `⚠️ SEEK EMERGENCY MEDICAL CARE IMMEDIATELY. Do not drive yourself—call emergency services (911) or have someone drive you to the nearest emergency department. Chest pain can indicate serious conditions requiring urgent evaluation. Do not delay seeking medical attention.`
    }
  };
  
  const baseRecommendation = recommendations[urgency]?.[conditionKey] || 
    `Based on your symptoms, ${urgency === 'emergency' ? 'immediate medical evaluation' : urgency === 'gp_visit' ? 'consultation with your GP within a few days' : 'home monitoring with medical consultation if symptoms worsen'} is recommended.`;
  
  // Add age-specific contextual advice
  if (urgency === 'emergency') {
    return baseRecommendation;
  }
  
  if (age >= 65 && intensity >= 7) {
    return baseRecommendation + ` Given your age and symptom severity, consider consulting a healthcare provider sooner rather than later.`;
  }
  
  if (age < 18 && intensity >= 8) {
    return baseRecommendation + ` For pediatric patients with severe symptoms, consider consulting a pediatrician promptly.`;
  }
  
  return baseRecommendation;
}

/**
 * MAIN DIAGNOSTIC FUNCTION
 * 
 * Combines Bayesian probability calculation with transformer-style reasoning
 * to provide intelligent symptom assessment
 */
export function analyzeSymptoms(formData) {
  const {
    age,
    gender,
    mainSymptom,
    additionalSymptoms,
    duration,
    intensity
  } = formData;
  
  // Normalize and collect all symptoms
  const allSymptoms = [
    normalizeSymptom(mainSymptom),
    ...additionalSymptoms.split(',').map(s => normalizeSymptom(s.trim()))
  ].filter(s => s.length > 0);
  
  // Get transformer-style context modifiers
  const contextModifiers = transformerReasoning(allSymptoms, age, intensity, duration, gender);
  
  // Calculate Bayesian probabilities for all conditions
  const probabilities = {};
  const allConditions = Object.keys(CONDITION_PRIORS);
  
  for (const condition of allConditions) {
    // Calculate base Bayesian probability
    let prob = calculateBayesianProbability(condition, allSymptoms, age, intensity, duration);
    
    // Apply transformer-style context modifiers
    if (contextModifiers[condition]) {
      prob *= contextModifiers[condition];
    }
    
    probabilities[condition] = prob;
  }
  
  // Find most likely condition (maximum a posteriori)
  let maxProb = 0;
  let likelyCondition = 'viral_infection';
  
  for (const [condition, prob] of Object.entries(probabilities)) {
    if (prob > maxProb) {
      maxProb = prob;
      likelyCondition = condition;
    }
  }
  
  // Normalize to percentage (relative probability)
  const totalProb = Object.values(probabilities).reduce((a, b) => a + b, 0);
  const normalizedProb = totalProb > 0 ? (maxProb / totalProb) * 100 : 0;
  
  // Get condition metadata
  const metadata = CONDITION_METADATA[likelyCondition];
  const urgencyLevel = metadata?.urgency || 'home_care';
  
  // Generate recommendation
  const recommendation = generateRecommendation(likelyCondition, urgencyLevel, age, intensity, duration);
  
  return {
    condition: metadata?.name || 'Unknown Condition',
    conditionKey: likelyCondition,
    probability: Math.round(normalizedProb),
    urgency: urgencyLevel,
    recommendation,
    timestamp: new Date().toISOString()
  };
}

/**
 * Export Bayesian table for inspection (optional debugging/transparency)
 */
export function getBayesianTable() {
  return BAYESIAN_WEIGHTING_TABLE;
}

