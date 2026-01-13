# MediTriage AI - Intelligent Symptom Assessment Assistant

A modern React web application that simulates an AI-powered health triage system to help users understand the urgency of their symptoms and receive recommendations.

## 🩺 Overview

MediTriage AI uses a simulated hybrid approach combining:
- **Bayesian logic** to estimate condition probability based on symptom inputs
- **Transformer-based Q&A simulation** to mimic contextual medical reasoning

The system categorizes urgency levels as:
- 🟢 **Home Care**
- 🟡 **Consult a GP**
- 🔴 **Emergency Care**

## ✨ Features

- **Symptom Input Form**: Comprehensive form to capture patient information (age, gender, symptoms, duration, intensity)
- **AI Diagnostic Results**: Animated analysis display with probability estimates and recommendations
- **Recent Analyses Sidebar**: History of previous assessments saved in localStorage
- **Modern Medical Design**: Clean, calming interface with medical-themed colors and smooth animations
- **Responsive Layout**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🏗️ Project Structure

```
Medi/
├── src/
│   ├── components/
│   │   ├── SymptomInputForm.jsx      # Main input form component
│   │   ├── SymptomInputForm.css
│   │   ├── AIResultPanel.jsx         # Results display component
│   │   ├── AIResultPanel.css
│   │   ├── RecentAnalysesSidebar.jsx # History sidebar component
│   │   └── RecentAnalysesSidebar.css
│   ├── utils/
│   │   └── aiLogic.js                # AI simulation logic (Bayesian + transformer-style)
│   ├── styles/
│   │   └── index.css                 # Global styles
│   ├── App.jsx                       # Main app component
│   ├── App.css
│   └── main.jsx                      # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔬 AI Logic Implementation

The application uses simulated AI logic combining:

1. **Bayesian Probability Calculation**: 
   - Symptom-condition matching
   - Age-based risk factors
   - Intensity and duration weighting

2. **Transformer-style Contextual Reasoning**:
   - Contextual rules based on symptom combinations
   - Age and intensity-based adjustments
   - Multi-symptom pattern recognition

3. **Condition Detection**:
   - Viral infections
   - Migraines
   - Cardiac concerns
   - Respiratory infections
   - Gastroenteritis
   - Stress-related conditions
   - And more...

## ⚠️ Important Disclaimer

**This tool provides educational information only and is NOT a substitute for professional medical advice, diagnosis, or treatment.**

- Always seek the advice of your physician or other qualified health provider
- For emergencies, contact a licensed medical provider immediately
- Do not use this tool for actual medical triage or diagnosis

## 🎨 Design Philosophy

The application features:
- Medical-grade aesthetic with calming blues and whites
- Smooth animations and transitions
- Card-based layout with soft shadows
- Inter font for clean typography
- Responsive design for all screen sizes

## 📝 License

This project is for educational purposes only.

## 🤝 Contributing

This is a demonstration project. For production medical applications, consult with healthcare professionals and comply with medical regulations (HIPAA, FDA, etc.).

