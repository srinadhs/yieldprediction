import React, { useState, useEffect, useRef, createContext, useContext } from 'react';

// --- I18N (Internationalization) Setup ---
const translations = {
  en: {
    appName: "Agri-Suggest AI",
    loginTitle: "Login to Your Account",
    username: "Username",
    password: "Password",
    loginButton: "Login",
    loginHint: "Hint: Use user / password",
    suggestTitle: "Suggest",
    yieldTitle: "Predict",
    assistantTitle: "Assistant",
    marketTitle: "Market",
    communityTitle: "Community",
    diagnoseTitle: "Diagnose",
    listening: "Listening...",
    cropRecommendationTitle: "AI Crop Recommendation",
    chooseDataSource: "Choose your data source for analysis.",
    locationBased: "Location Based",
    locationBasedDesc: "Automatic analysis using your GPS.",
    manualSoilEntry: "Manual Soil Entry",
    manualSoilEntryDesc: "Enter your soil test results directly.",
    useIoTSensors: "Use IoT Sensors",
    useIoTSensorsDesc: "Fetch live data from your farm sensors.",
    enterCityOrDistrict: "Enter City or District",
    getRecommendations: "Get Recommendations",
    useGpsLocation: "Use My GPS Location",
    back: "Back",
    enterSoilData: "Enter Soil Data",
    phLevel: "pH Level",
    nitrogen: "Nitrogen (N) ppm",
    phosphorus: "Phosphorus (P) ppm",
    potassium: "Potassium (K) ppm",
    analyzing: "Analyzing farm data...",
    top3Recommendations: "Top 3 Crop Recommendations",
    basedOnDataFor: "Based on data for {locationName}",
    startNewAnalysis: "Start New Analysis",
    cropYieldPrediction: "Crop Yield Prediction",
    selectCrop: "Select Crop",
    chooseCrop: "-- Choose a crop --",
    farmSize: "Farm Size (in acres)",
    predictYield: "Predict Yield & Get Advice",
    predicting: "Predicting...",
    predictedYieldFor: "Predicted Yield for {crop}",
    forAFarm: "for a {farmSize}-acre farm",
    optimizationTips: "Optimization Tips",
    startNewPrediction: "Start New Prediction",
    personalAssistant: "Personal Assistant",
    assistantWelcome: "Hello! I'm your personal Agri-Assistant. How can I help you today?",
    askMeAnything: "Ask me anything...",
    diagnosePlantDisease: "Diagnose Plant Disease",
    uploadInstruction: "Upload a clear photo of an affected plant leaf.",
    uploadImage: "Upload Image",
    analyzingImage: "Analyzing Image...",
    diagnosisResult: "Diagnosis Result",
    confidence: "Confidence",
    possibleCause: "Possible Cause",
    suggestedTreatment: "Suggested Treatment",
    startNewDiagnosis: "Start New Diagnosis",
  },
  hi: {
    appName: "एग्री-सजेस्ट एआई",
    loginTitle: "अपने खाते में लॉग इन करें",
    username: "उपयोगकर्ता नाम",
    password: "पासवर्ड",
    loginButton: "लॉग इन करें",
    loginHint: "संकेत: user / password का प्रयोग करें",
    suggestTitle: "सुझाव",
    yieldTitle: "अनुमान",
    assistantTitle: "सहायक",
    marketTitle: "बाजार",
    communityTitle: "समुदाय",
    diagnoseTitle: "निदान",
    listening: "सुन रहा हूँ...",
    cropRecommendationTitle: "एआई फसल सिफारिश",
    chooseDataSource: "विश्लेषण के लिए अपना डेटा स्रोत चुनें।",
    locationBased: "स्थान आधारित",
    locationBasedDesc: "आपके जीपीएस का उपयोग करके स्वचालित विश्लेषण।",
    manualSoilEntry: "मैनुअल मिट्टी प्रविष्टि",
    manualSoilEntryDesc: "सीधे अपनी मिट्टी परीक्षण के परिणाम दर्ज करें।",
    useIoTSensors: "आईओटी सेंसर का प्रयोग करें",
    useIoTSensorsDesc: "अपने खेत के सेंसर से लाइव डेटा प्राप्त करें।",
    enterCityOrDistrict: "शहर या जिला दर्ज करें",
    getRecommendations: "सिफारिशें प्राप्त करें",
    useGpsLocation: "मेरे जीपीएस स्थान का उपयोग करें",
    back: "वापस",
    enterSoilData: "मिट्टी का डेटा दर्ज करें",
    phLevel: "पीएच स्तर",
    nitrogen: "नाइट्रोजन (एन) पीपीएम",
    phosphorus: "फास्फोरस (पी) पीपीएम",
    potassium: "पोटेशियम (के) पीपीएम",
    analyzing: "खेत के डेटा का विश्लेषण हो रहा है...",
    top3Recommendations: "शीर्ष 3 फसल सिफारिशें",
    basedOnDataFor: "{locationName} के डेटा के आधार पर",
    startNewAnalysis: "नया विश्लेषण शुरू करें",
    cropYieldPrediction: "फसल उपज भविष्यवाणी",
    selectCrop: "फसल चुनें",
    chooseCrop: "-- एक फसल चुनें --",
    farmSize: "खेत का आकार (एकड़ में)",
    predictYield: "उपज की भविष्यवाणी करें और सलाह लें",
    predicting: "भविष्यवाणी हो रही है...",
    predictedYieldFor: "{crop} के लिए अनुमानित उपज",
    forAFarm: "{farmSize} एकड़ के खेत के लिए",
    optimizationTips: "अनुकूलन युक्तियाँ",
    startNewPrediction: "नई भविष्यवाणी शुरू करें",
    personalAssistant: "व्यक्तिगत सहायक",
    assistantWelcome: "नमस्ते! मैं आपका व्यक्तिगत कृषि-सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
    askMeAnything: "मुझसे कुछ भी पूछें...",
    diagnosePlantDisease: "पौधों के रोग का निदान करें",
    uploadInstruction: "प्रभावित पौधे की पत्ती का एक स्पष्ट फोटो अपलोड करें।",
    uploadImage: "छवि अपलोड करें",
    analyzingImage: "छवि का विश्लेषण हो रहा है...",
    diagnosisResult: "निदान परिणाम",
    confidence: "आत्मविश्वास",
    possibleCause: "संभावित कारण",
    suggestedTreatment: "सुझाया गया उपचार",
    startNewDiagnosis: "नया निदान शुरू करें",
  },
  te: {
    appName: "అగ్రి-సజెస్ట్ AI",
    loginTitle: "మీ ఖాతాకు లాగిన్ చేయండి",
    username: "వినియోగదారు పేరు",
    password: "పాస్వర్డ్",
    loginButton: "లాగిన్",
    loginHint: "సూచన: user / password ఉపయోగించండి",
    suggestTitle: "సూచన",
    yieldTitle: "అంచనా",
    assistantTitle: "సహాయకుడు",
    marketTitle: "మార్కెట్",
    communityTitle: "సంఘం",
    diagnoseTitle: "రోగ నిర్ధారణ",
    listening: "వింటున్నాను...",
    cropRecommendationTitle: "AI పంట సిఫార్సు",
    chooseDataSource: "విశ్లేషణ కోసం మీ డేటా మూలాన్ని ఎంచుకోండి.",
    locationBased: "స్థాన ఆధారిత",
    locationBasedDesc: "మీ GPS ఉపయోగించి ఆటోమేటిక్ విశ్లేషణ.",
    manualSoilEntry: "మట్టి వివరాలు నమోదు",
    manualSoilEntryDesc: "మీ మట్టి పరీక్ష ఫలితాలను నేరుగా నమోదు చేయండి.",
    useIoTSensors: "IoT సెన్సార్లను ఉపయోగించండి",
    useIoTSensorsDesc: "మీ పొలం సెన్సార్ల నుండి ప్రత్యక్ష డేటాను పొందండి.",
    enterCityOrDistrict: "నగరం లేదా జిల్లాను నమోదు చేయండి",
    getRecommendations: "సిఫార్సులను పొందండి",
    useGpsLocation: "నా GPS స్థానాన్ని ఉపయోగించండి",
    back: "వెనుకకు",
    enterSoilData: "మట్టి డేటాను నమోదు చేయండి",
    phLevel: "pH స్థాయి",
    nitrogen: "నత్రజని (N) ppm",
    phosphorus: "భాస్వరం (P) ppm",
    potassium: "పొటాషియం (K) ppm",
    analyzing: "పొలం డేటాను విశ్లేషిస్తోంది...",
    top3Recommendations: "టాప్ 3 పంట సిఫార్సులు",
    basedOnDataFor: "{locationName} డేటా ఆధారంగా",
    startNewAnalysis: "కొత్త విశ్లేషణను ప్రారంభించండి",
    cropYieldPrediction: "పంట దిగుబడి అంచనా",
    selectCrop: "పంటను ఎంచుకోండి",
    chooseCrop: "-- ఒక పంటను ఎంచుకోండి --",
    farmSize: "పొలం పరిమాణం (ఎకరాలలో)",
    predictYield: "దిగుబడిని అంచనా వేసి సలహా పొందండి",
    predicting: "అంచనా వేస్తోంది...",
    predictedYieldFor: "{crop} కోసం అంచనా వేయబడిన దిగుబడి",
    forAFarm: "{farmSize}-ఎకరా పొలం కోసం",
    optimizationTips: "అనుకూల చిట్కాలు",
    startNewPrediction: "కొత్త అంచనాను ప్రారంభించండి",
    personalAssistant: "వ్యక్తిగత సహాయకుడు",
    assistantWelcome: "నమస్కారం! నేను మీ వ్యక్తిగత వ్యవసాయ-సహాయకుడిని. ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?",
    askMeAnything: "నన్ను ఏదైనా అడగండి...",
    diagnosePlantDisease: "మొక్కల వ్యాధిని నిర్ధారించండి",
    uploadInstruction: "వ్యాధి సోకిన మొక్క ఆకు యొక్క స్పష్టమైన ఫోటోను అప్‌లోడ్ చేయండి.",
    uploadImage: "చిత్రాన్ని అప్‌లోడ్ చేయండి",
    analyzingImage: "చిత్రాన్ని విశ్లేషిస్తోంది...",
    diagnosisResult: "రోగ నిర్ధారణ ఫలితం",
    confidence: "విశ్వాసం",
    possibleCause: "సాధ్యమయ్యే కారణం",
    suggestedTreatment: "సూచించిన చికిత్స",
    startNewDiagnosis: "కొత్త నిర్ధారణను ప్రారంభించండి",
  },
};

const LanguageContext = createContext();

const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const [assistantMessage, setAssistantMessage] = useState(null);
    const t = (key, params = {}) => {
        let text = translations[language][key] || key;
        Object.keys(params).forEach(param => {
            text = text.replace(`{${param}}`, params[param]);
        });
        return text;
    };
    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, assistantMessage, setAssistantMessage }}>
            {children}
        </LanguageContext.Provider>
    );
};

const useLanguage = () => useContext(LanguageContext);

// --- SVG Icons for Tabs ---
const CropIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.354 2.646a.5.5 0 01.708 0l3 3a.5.5 0 010 .708l-3 3a.5.5 0 01-.708-.708L17.293 7H9.5a.5.5 0 000 1h7.793l-1.647 1.646a.5.5 0 01-.708.708l-3-3a.5.5 0 010-.708l3-3zM8.646 14.354a.5.5 0 010 .708l-3 3a.5.5 0 01-.708 0l-3-3a.5.5 0 01.708-.708L4.707 16H12.5a.5.5 0 000-1H4.707l1.647-1.646a.5.5 0 01.708 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8a4 4 0 014-4h4.5a.5.5 0 000-1H7a5 5 0 00-5 5v1.5a.5.5 0 001 0V8zM21 16a4 4 0 01-4 4H9.5a.5.5 0 000 1H17a5 5 0 005-5v-1.5a.5.5 0 00-1 0V16z" /></svg>);
const StoreIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>);
const CommunityIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>);
const FarmerBotIcon = ({ className }) => (<svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M19.5 9.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM9.5 9.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" /><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12v2c0 1.105.895 2 2 2h16c1.105 0 2-.895 2-2v-2C22 6.477 17.523 2 12 2zM8.5 8a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm7 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-4 6a1 1 0 011-1h.01a1 1 0 110 2H12a1 1 0 01-1-1z" /><path d="M16.83 5.31A3.001 3.001 0 0112 3a3 3 0 01-4.83 2.31l-.419.28C4.54 6.88 3 9.25 3 12v2.28c-.595.347-1 .984-1 1.72 0 1.105.895 2 2 2h18c1.105 0 2-.895 2-2 0-.736-.405-1.373-1-1.72V12c0-2.75-1.54-5.12-3.75-6.41l-.42-.28z" fill="#a16207" /><rect x="4" y="15" width="16" height="2" rx="1" fill="#facc15" /></svg>);
const YieldIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-3.75-2.25M21 12l-3.75 2.25" /></svg>);
const DiagnoseIcon = ({ className }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>);


// --- Mock Data ---
const mockProducts = [ { id: 1, name: 'Urea Fertilizer (46% N)', price: '₹268 / 45kg bag', seller: 'Gupta Agro Store', rating: 4.5, image: 'https://placehold.co/100x100/ecfdf5/22c55e?text=Urea' }, { id: 2, name: 'DAP Fertilizer', price: '₹1350 / 50kg bag', seller: 'Kisan Seva Kendra', rating: 4.8, image: 'https://placehold.co/100x100/f0fdf4/4ade80?text=DAP' }, { id: 3, name: 'Organic Manure (Vermicompost)', price: '₹300 / 5kg bag', seller: 'Prakriti Organics', rating: 4.9, image: 'https://placehold.co/100x100/e0f2fe/38bdf8?text=Organic' }, { id: 4, name: 'Hybrid Cotton Seeds', price: '₹850 / packet', seller: 'Gupta Agro Store', rating: 4.6, image: 'https://placehold.co/100x100/f3e8ff/c084fc?text=Seeds' }, ];
const mockCommunityPosts = [ { id: 1, user: 'Ramesh Patel', question: 'What is this yellowing on my tomato plant leaves? Any suggestions?', answers: 3, upvotes: 8, time: '2 hours ago' }, { id: 2, user: 'Sunita Devi', question: 'Best time to sow wheat in the Punjab region for maximum yield?', answers: 5, upvotes: 12, time: '8 hours ago' }, { id: 3, user: 'Anil Kumar', question: 'Looking for a reliable place to buy a second-hand tractor near Hisar. Any leads?', answers: 2, upvotes: 5, time: '1 day ago' }, ];

// --- Main Views / Screens ---

const CropSuggestView = () => {
    const { t } = useLanguage();
    const [step, setStep] = useState('start');
    const [dataSource, setDataSource] = useState('choice');
    const [isLoading, setIsLoading] = useState(false);
    const [location, setLocation] = useState(null);
    const [error, setError] = useState('');
    const [recommendations, setRecommendations] = useState([]);
    const [manualLocation, setManualLocation] = useState('');
    const [soilData, setSoilData] = useState({ ph: '', nitrogen: '', phosphorus: '', potassium: '' });

    const runAnalysis = async (soil, weather, loc) => {
        setIsLoading(true);
        setError('');
        try {
            const recs = await getGeminiRecommendations(soil, weather, loc);
            if (recs && recs.length > 0) {
                setRecommendations(recs);
                setLocation(loc);
                setStep('results');
            } else {
                setError('The AI could not provide a recommendation. Please try again.');
                setStep('start');
            }
        } catch (apiError) {
            console.error("API Error:", apiError);
            setError(apiError.message || 'An error occurred while contacting the AI.');
            setStep('start');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGetLocation = () => {
        setIsLoading(true);
        setError('');
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                const loc = { latitude, longitude, name: 'Current Location' };
                const fetchedSoil = await mockFetchSoilData(latitude, longitude);
                const fetchedWeather = await mockFetchWeatherData(latitude, longitude);
                runAnalysis(fetchedSoil, fetchedWeather, loc);
            },
            (err) => {
                let message = 'Could not get location. Please enable location services.';
                if (err.code === err.PERMISSION_DENIED) message = 'You denied the request for Geolocation.';
                setError(message);
                setIsLoading(false);
            }
        );
    };

    const handleManualLocationSubmit = async (e) => {
        e.preventDefault();
        if (!manualLocation) return setError('Please enter a location.');
        setIsLoading(true);
        try {
            const coords = await mockGeocode(manualLocation);
            const fetchedSoil = await mockFetchSoilData(coords.latitude, coords.longitude);
            const fetchedWeather = await mockFetchWeatherData(coords.latitude, coords.longitude);
            runAnalysis(fetchedSoil, fetchedWeather, coords);
        } catch (geoError) {
            setError(geoError.message);
            setIsLoading(false);
        }
    };

    const handleManualSoilSubmit = async (e) => {
        e.preventDefault();
        const loc = { name: 'Manual Soil Data' };
        const weather = await mockFetchWeatherData(null, null);
        runAnalysis(soilData, weather, loc);
    };

    const handleFetchFromSensors = async () => {
        setIsLoading(true);
        const sensorSoil = await mockFetchSensorData();
        const loc = { name: 'Farm IoT Sensors' };
        const weather = await mockFetchWeatherData(null, null);
        runAnalysis(sensorSoil, weather, loc);
    };
    
    const handleRestart = () => {
        setStep('start');
        setDataSource('choice');
        setLocation(null);
        setError('');
        setRecommendations([]);
        setManualLocation('');
        setSoilData({ ph: '', nitrogen: '', phosphorus: '', potassium: '' });
    };

    if (isLoading) return <Loader text={t('analyzing')} />;
    if (step === 'results') return <ResultsView recommendations={recommendations} location={location} onRestart={handleRestart} />;

    return <MainSuggestView 
        dataSource={dataSource}
        setDataSource={setDataSource}
        onGetLocation={handleGetLocation}
        onManualLocationSubmit={handleManualLocationSubmit}
        manualLocation={manualLocation}
        setManualLocation={setManualLocation}
        onManualSoilSubmit={handleManualSoilSubmit}
        soilData={soilData}
        setSoilData={setSoilData}
        onFetchFromSensors={handleFetchFromSensors}
        error={error}
        setError={setError}
    />;
};

const YieldPredictorView = () => {
    const { t } = useLanguage();
    const [crop, setCrop] = useState('');
    const [farmSize, setFarmSize] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [prediction, setPrediction] = useState(null);
    const [error, setError] = useState('');

    const handlePredictYield = async (e) => {
        e.preventDefault();
        if (!crop || !farmSize) {
            setError('Please select a crop and enter your farm size.');
            return;
        }
        setIsLoading(true);
        setError('');
        setPrediction(null);
        try {
            const soilData = await mockFetchSoilData(null, null);
            const weatherData = await mockFetchWeatherData(null, null);
            const result = await getGeminiYieldPrediction(soilData, weatherData, crop, farmSize);
            setPrediction(result);
        } catch (apiError) {
            console.error("Yield Prediction Error:", apiError);
            setError(apiError.message || "Could not get a prediction from the AI.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 fade-in">
            {!prediction && (
                <form onSubmit={handlePredictYield} className="space-y-4">
                    <div>
                        <label htmlFor="crop-select" className="block text-sm font-medium text-gray-700">{t('selectCrop')}</label>
                        <select id="crop-select" value={crop} onChange={(e) => setCrop(e.target.value)} className="mt-1 block w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-green-500">
                            <option value="">{t('chooseCrop')}</option>
                            <option value="Cotton">Cotton</option>
                            <option value="Rice">Rice</option>
                            <option value="Wheat">Wheat</option>
                            <option value="Sugarcane">Sugarcane</option>
                            <option value="Soybean">Soybean</option>
                        </select>
                    </div>
                     <div>
                        <label htmlFor="farm-size" className="block text-sm font-medium text-gray-700">{t('farmSize')}</label>
                        <input type="number" id="farm-size" value={farmSize} onChange={(e) => setFarmSize(e.target.value)} placeholder="e.g., 5" className="mt-1 block w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500" />
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 shadow-md disabled:bg-green-400">
                        {isLoading ? t('predicting') : t('predictYield')}
                    </button>
                    {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
                </form>
            )}
            
            {isLoading && <Loader text={t('predicting')} />}

            {prediction && (
                <div className="mt-6 fade-in">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                        <h3 className="text-lg font-semibold text-gray-700">{t('predictedYieldFor', { crop })}</h3>
                        <p className="text-4xl font-bold text-green-600 my-2">{prediction.predictedYield.value} {prediction.predictedYield.unit}</p>
                        <p className="text-sm text-gray-500">{t('forAFarm', { farmSize })}</p>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mt-6 mb-3">{t('optimizationTips')}</h4>
                    <div className="space-y-3">
                        {prediction.optimizations.map((opt, index) => (
                            <div key={index} className="bg-white border border-gray-200 rounded-lg p-3">
                                <h5 className="font-bold text-green-700">{opt.category}</h5>
                                <p className="text-sm text-gray-600 mt-1">{opt.advice}</p>
                            </div>
                        ))}
                    </div>
                    <button onClick={() => setPrediction(null)} className="w-full bg-gray-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition duration-300 mt-6">
                        {t('startNewPrediction')}
                    </button>
                </div>
            )}
        </div>
    );
};

const DiagnoseView = () => {
    const { t } = useLanguage();
    const [image, setImage] = useState(null);
    const [imageBase64, setImageBase64] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(URL.createObjectURL(file));
            const reader = new FileReader();
            reader.onloadend = () => {
                setImageBase64(reader.result.split(',')[1]);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalysis = async () => {
        if (!imageBase64) return;
        setIsLoading(true);
        setError('');
        setResult(null);
        try {
            const analysisResult = await getGeminiImageAnalysis(imageBase64);
            setResult(analysisResult);
        } catch (apiError) {
            console.error("Image Analysis Error:", apiError);
            setError(apiError.message || "Could not analyze the image.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleRestart = () => {
        setImage(null);
        setImageBase64('');
        setResult(null);
        setError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };
    
    const speakText = (text) => {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        speechSynthesis.speak(utterance);
    };

    return (
        <div className="p-4 fade-in">
            {!result && (
                <>
                    <p className="text-center text-gray-600 mb-4">{t('uploadInstruction')}</p>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            ref={fileInputRef}
                            className="hidden"
                        />
                        {image ? (
                            <img src={image} alt="Plant preview" className="mx-auto h-48 rounded-lg mb-4"/>
                        ) : (
                             <div className="w-24 h-24 mx-auto bg-gray-100 rounded-lg flex items-center justify-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                        )}
                        <button onClick={() => fileInputRef.current.click()} className="mt-4 bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg">
                            {image ? 'Change Image' : t('uploadImage')}
                        </button>
                    </div>
                    {image && (
                         <button onClick={handleAnalysis} disabled={isLoading} className="mt-4 w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300 shadow-md disabled:bg-green-400">
                             {isLoading ? t('analyzingImage') : 'Analyze This Image'}
                         </button>
                    )}
                </>
            )}
            
            {isLoading && <Loader text={t('analyzingImage')} />}

            {result && (
                <div className="fade-in">
                    <h3 className="text-xl font-bold text-gray-800 text-center mb-4">{t('diagnosisResult')}</h3>
                    <img src={image} alt="Analyzed plant" className="mx-auto h-40 rounded-lg mb-4"/>
                    <div className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                            <h4 className="text-2xl font-bold text-green-700">{result.diseaseName}</h4>
                            <button onClick={() => speakText(`${t('disease')}: ${result.diseaseName}. ${t('confidence')}: ${result.confidence}. ${t('possibleCause')}: ${result.cause}. ${t('suggestedTreatment')}: ${result.treatment}`)} className="text-gray-500 hover:text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.858 5.858a9 9 0 0112.728 0m-2.828 9.9a5 5 0 01-7.072 0" /></svg>
                            </button>
                        </div>

                        <p className="text-sm text-gray-500">{t('confidence')}: <span className="font-semibold">{result.confidence}</span></p>
                        
                        <div className="mt-4">
                            <h5 className="font-bold">{t('possibleCause')}</h5>
                            <p className="text-sm text-gray-600">{result.cause}</p>
                        </div>
                        <div className="mt-3">
                            <h5 className="font-bold">{t('suggestedTreatment')}</h5>
                            <p className="text-sm text-gray-600">{result.treatment}</p>
                        </div>
                    </div>
                     <button onClick={handleRestart} className="mt-6 w-full bg-gray-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-700">
                        {t('startNewDiagnosis')}
                    </button>
                </div>
            )}
             {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
        </div>
    );
};


const MarketplaceView = () => ( <div className="p-4 fade-in"> <h2 className="text-2xl font-bold text-gray-800 mb-4">Agri Marketplace</h2> <div className="mb-4"> <input type="text" placeholder="🔍 Search for products (e.g., Urea)" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"/> </div> <div className="flex space-x-2 mb-6"> <button className="flex-1 bg-green-100 text-green-800 font-semibold py-2 px-3 rounded-lg text-sm">Fertilizers</button> <button className="flex-1 bg-gray-100 text-gray-800 font-semibold py-2 px-3 rounded-lg text-sm">Seeds</button> <button className="flex-1 bg-gray-100 text-gray-800 font-semibold py-2 px-3 rounded-lg text-sm">Tools</button> </div> <h3 className="text-lg font-bold text-gray-700 mb-3">Featured Products</h3> <div className="space-y-3"> {mockProducts.map(product => ( <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-3 flex items-center space-x-4 shadow-sm"> <img src={product.image} alt={product.name} className="w-20 h-20 rounded-md object-cover"/> <div className="flex-1"> <h4 className="font-bold text-gray-800">{product.name}</h4> <p className="text-sm text-gray-500">{product.seller}</p> <p className="text-green-600 font-semibold mt-1">{product.price}</p> </div> <div className="text-right"> <span className="text-yellow-500 font-bold">★ {product.rating}</span> </div> </div> ))} </div> </div>);
const CommunityView = () => {
    const { t } = useLanguage();
    return(
        <div className="p-4 fade-in"> 
            <div className="flex justify-between items-center mb-4"> 
                <h2 className="text-2xl font-bold text-gray-800">{t('communityTitle')} Hub</h2> 
                <button className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-green-700 transition">Ask Question</button> 
            </div> 
            <h3 className="text-lg font-bold text-gray-700 mb-3">Recent Discussions</h3> 
            <div className="space-y-4"> 
                {mockCommunityPosts.map(post => ( 
                    <div key={post.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"> 
                        <p className="text-gray-800 mb-2">{post.question}</p> 
                        <div className="flex justify-between items-center text-xs text-gray-500"> 
                            <span>By <strong className="text-gray-700">{post.user}</strong> • {post.time}</span> 
                            <div className="flex space-x-3"> 
                                <span>{post.answers} Answers</span> 
                                <span>{post.upvotes} Upvotes</span> 
                            </div> 
                        </div> 
                    </div> 
                ))} 
            </div> 
        </div>
    );
};


const PersonalAssistantView = () => {
    const { t, language } = useLanguage();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const messagesEndRef = useRef(null);
    const recognitionRef = useRef(null);
    const autoSendOnEnd = useRef(false);

    useEffect(() => {
        setMessages([{ role: 'model', text: t('assistantWelcome') }]);
    }, [t]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = React.useCallback(async (text) => {
        const textToSend = (typeof text === 'string' ? text : input).trim();
        if (textToSend === '' || isLoading) return;

        const userMessage = { role: 'user', text: textToSend };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const currentHistory = [...messages, userMessage];
            const historyForApi = currentHistory.slice(0, -1).map(msg => ({
                role: msg.role,
                parts: [{ text: msg.text }],
            }));
            const responseText = await getGeminiChatResponse(historyForApi, textToSend);
            const modelMessage = { role: 'model', text: responseText };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            console.error("Chat Error:", error);
            const errorMessage = { role: 'model', text: "I'm sorry, I'm having trouble connecting. Please try again." };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading, messages]);


    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn("Speech Recognition not supported.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        const langMap = { en: 'en-US', hi: 'hi-IN', te: 'te-IN' };
        recognition.lang = langMap[language] || 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onerror = (e) => {
            console.error('Speech Recognition Error:', e);
            setIsListening(false);
        };
        
        recognition.onend = () => {
            setIsListening(false);
            autoSendOnEnd.current = false;
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            if(autoSendOnEnd.current) {
                handleSend(transcript);
            }
        };

        recognitionRef.current = recognition;

        return () => recognition.stop();
    }, [language, handleSend]);
    

    const handleVoiceInput = () => {
        if (isListening) {
            autoSendOnEnd.current = false;
            recognitionRef.current.stop();
        } else {
            setInput('');
            autoSendOnEnd.current = true;
            recognitionRef.current.start();
        }
    };
    
    const speakText = (text) => {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language;
        speechSynthesis.speak(utterance);
    };

    return ( 
        <div className="flex flex-col h-full fade-in">
            <div className="flex-1 p-4 overflow-y-auto space-y-4"> 
                {messages.map((msg, index) => ( 
                    <div key={index} className={`flex items-start ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}> 
                         {msg.role === 'model' && (
                             <button onClick={() => speakText(msg.text)} className="mr-2 text-gray-500 hover:text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.858 5.858a9 9 0 0112.728 0m-2.828 9.9a5 5 0 01-7.072 0" /></svg>
                            </button>
                         )}
                        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.role === 'user' ? 'bg-green-600 text-white rounded-br-lg' : 'bg-gray-200 text-gray-800 rounded-bl-lg'}`}> {msg.text} </div> 
                    </div> 
                ))} 
                {isLoading && ( <div className="flex justify-start"> <div className="bg-gray-200 text-gray-800 rounded-2xl p-3 inline-block"> <div className="flex items-center space-x-2"> <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div> <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div> <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div> </div> </div> </div> )} 
                <div ref={messagesEndRef} /> 
            </div> 
            <div className="p-4 border-t border-gray-200 bg-white"> 
                <div className="flex items-center space-x-2"> 
                    <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend(input)} placeholder={t('askMeAnything')} className="w-full p-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-green-500 focus:border-green-500" disabled={isLoading} /> 
                    {recognitionRef.current && (
                         <button onClick={handleVoiceInput} disabled={isLoading} className={`p-3 rounded-full transition ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-14 0m7 10v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                        </button>
                    )}
                    <button onClick={() => handleSend(input)} disabled={isLoading || !input.trim()} className="bg-green-600 text-white rounded-full p-3 hover:bg-green-700 transition disabled:bg-gray-400"> 
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg> 
                    </button> 
                </div> 
            </div> 
        </div> 
    ); 
};


const LoginPage = ({ onLoginSuccess }) => {
    const { t } = useLanguage();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple mock login
        if (username.toLowerCase() === 'user' && password === 'password') {
            onLoginSuccess();
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
         <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <img src="https://placehold.co/80x80/22c55e/ffffff?text=🌿" alt="Logo" className="rounded-full mx-auto mb-4" />
                    <h1 className="text-3xl font-bold text-gray-800">{t('appName')}</h1>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">{t('loginTitle')}</h2>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600">{t('username')}</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600">{t('password')}</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition duration-300">
                            {t('loginButton')}
                        </button>
                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                        <p className="text-xs text-gray-400 text-center">{t('loginHint')}</p>
                    </form>
                </div>
            </div>
        </div>
    );
};


// --- Helper & UI Components ---

const Loader = ({ text }) => (<div className="flex h-64 flex-col items-center justify-center space-y-3"><div className="flex items-center justify-center space-x-3 bg-blue-50 border border-blue-200 text-blue-800 p-3 rounded-lg m-4"><svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg><span className="font-medium">{text}</span></div></div>);
const RecommendationCard = ({ rec, index }) => { const { t } = useLanguage(); const profitabilityStars = '⭐️'.repeat(rec.profitability) + '☆'.repeat(5 - rec.profitability); return (<div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm fade-in" style={{ animationDelay: `${index * 150}ms` }}><div className="flex items-center"><div className="flex-shrink-0 bg-green-100 text-green-700 rounded-full h-12 w-12 flex items-center justify-center text-2xl font-bold">{rec.emoji}</div><div className="ml-4 flex-1"><h3 className="text-lg font-bold text-gray-900">{index + 1}. {rec.crop}</h3><div className="flex items-center text-sm text-yellow-500" title="Profitability">{profitabilityStars}</div></div></div><div className="mt-4 text-sm space-y-2"><p><strong className="text-gray-600">Water Need:</strong> <span className="font-medium text-blue-600">{rec.waterRequirement}</span></p><p><strong className="text-gray-600">Best Season:</strong> <span className="font-medium">{rec.season}</span></p><p className="text-xs text-gray-500 bg-gray-50 p-2 rounded-md mt-2"><strong>Why?</strong> {rec.reason}</p></div></div>); };
const MainSuggestView = ({ dataSource, setDataSource, onGetLocation, onManualLocationSubmit, manualLocation, setManualLocation, onManualSoilSubmit, soilData, setSoilData, onFetchFromSensors, error, setError }) => {
    const { t } = useLanguage();
    return (
        <div className="fade-in p-4">
            {dataSource === 'choice' && (
                <div className="mt-8 grid grid-cols-1 gap-3">
                    <button onClick={() => setDataSource('location')} className="w-full text-left bg-gray-100 p-4 rounded-lg hover:bg-gray-200 transition"><strong>{t('locationBased')}</strong><p className="text-sm text-gray-600">{t('locationBasedDesc')}</p></button>
                    <button onClick={() => setDataSource('manual')} className="w-full text-left bg-gray-100 p-4 rounded-lg hover:bg-gray-200 transition"><strong>{t('manualSoilEntry')}</strong><p className="text-sm text-gray-600">{t('manualSoilEntryDesc')}</p></button>
                    <button onClick={onFetchFromSensors} className="w-full text-left bg-gray-100 p-4 rounded-lg hover:bg-gray-200 transition"><strong>{t('useIoTSensors')}</strong><p className="text-sm text-gray-600">{t('useIoTSensorsDesc')}</p></button>
                </div>
            )}
            
            {dataSource === 'location' && (
                 <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                    <form onSubmit={onManualLocationSubmit}>
                        <label htmlFor="location-input" className="block text-sm font-medium text-gray-700 mb-2">{t('enterCityOrDistrict')}</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <input id="location-input" type="text" value={manualLocation} onChange={(e) => setManualLocation(e.target.value)} placeholder="e.g., Nagpur, Maharashtra" className="w-full p-3 pl-10 border border-gray-300 rounded-lg"/>
                        </div>
                        <button type="submit" className="mt-3 w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg">{t('getRecommendations')}</button>
                    </form>
                    <div className="relative my-4"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300" /></div><div className="relative flex justify-center text-sm"><span className="bg-gray-50 px-2 text-gray-500">OR</span></div></div>
                    <button onClick={onGetLocation} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg">{t('useGpsLocation')}</button>
                    <button onClick={() => { setDataSource('choice'); setError(''); }} className="w-full text-center text-sm text-gray-500 mt-4 hover:underline">{t('back')}</button>
                 </div>
            )}
            
            {dataSource === 'manual' && (
                 <div className="mt-8">
                    <form onSubmit={onManualSoilSubmit} className="space-y-3">
                        <h3 className="text-lg font-semibold text-center">{t('enterSoilData')}</h3>
                        <div>
                            <label className="block text-sm font-medium">{t('phLevel')}</label>
                            <input type="number" step="0.1" value={soilData.ph} onChange={e => setSoilData({...soilData, ph: e.target.value})} placeholder="e.g., 6.8" className="mt-1 w-full p-2 border border-gray-300 rounded-lg" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">{t('nitrogen')}</label>
                            <input type="number" value={soilData.nitrogen} onChange={e => setSoilData({...soilData, nitrogen: e.target.value})} placeholder="e.g., 150" className="mt-1 w-full p-2 border border-gray-300 rounded-lg" required />
                        </div>
                         <div>
                            <label className="block text-sm font-medium">{t('phosphorus')}</label>
                            <input type="number" value={soilData.phosphorus} onChange={e => setSoilData({...soilData, phosphorus: e.target.value})} placeholder="e.g., 50" className="mt-1 w-full p-2 border border-gray-300 rounded-lg" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">{t('potassium')}</label>
                            <input type="number" value={soilData.potassium} onChange={e => setSoilData({...soilData, potassium: e.target.value})} placeholder="e.g., 200" className="mt-1 w-full p-2 border border-gray-300 rounded-lg" required />
                        </div>
                        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg">{t('getRecommendations')}</button>
                    </form>
                    <button onClick={() => { setDataSource('choice'); setError(''); }} className="w-full text-center text-sm text-gray-500 mt-4 hover:underline">{t('back')}</button>
                 </div>
            )}
            {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
        </div>
    );
};

const ResultsView = ({ recommendations, location, onRestart }) => { const { t } = useLanguage(); return (<div className="fade-in p-4"><div className="text-center mb-6"><h2 className="text-2xl font-bold text-gray-800">{t('top3Recommendations')}</h2><p className="text-gray-500 mt-1 text-sm">{t('basedOnDataFor', {locationName: location.name})}</p></div><div className="space-y-4">{recommendations.map((rec, index) => (<RecommendationCard key={rec.crop} rec={rec} index={index} />))}</div><div className="mt-8 text-center"><button onClick={onRestart} className="w-full bg-gray-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition duration-300">{t('startNewAnalysis')}</button></div></div>); };

const Header = ({ title }) => {
    const { language, setLanguage, t } = useLanguage();
    return (
        <div className="p-4 bg-white border-b border-gray-200 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center space-x-2">
                <img src="https://placehold.co/40x40/22c55e/ffffff?text=🌿" alt="Logo" className="rounded-full" />
                <h1 className="text-xl font-bold text-gray-800">{t(title)}</h1>
            </div>
            <select value={language} onChange={e => setLanguage(e.target.value)} className="bg-gray-100 border border-gray-300 rounded-md p-1 text-sm">
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="te">తెలుగు</option>
            </select>
        </div>
    );
};

// --- Navigation ---
const BottomNav = ({ activeTab, setActiveTab }) => {
    const { t } = useLanguage();
    const navItems = [
        { id: 'suggest', label: t('suggestTitle'), icon: CropIcon },
        { id: 'yield', label: t('yieldTitle'), icon: YieldIcon },
        { id: 'diagnose', label: t('diagnoseTitle'), icon: DiagnoseIcon },
        { id: 'assistant', label: t('assistantTitle'), icon: FarmerBotIcon },
        { id: 'community', label: t('communityTitle'), icon: CommunityIcon },
    ];
    return (
        <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white border-t border-gray-200 flex justify-around shadow-lg">
            {navItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex-1 flex flex-col items-center justify-center pt-2 pb-1 text-xs sm:text-sm transition-colors duration-200 ${activeTab === item.id ? 'text-green-600' : 'text-gray-500 hover:text-green-600'}`}
                >
                    <item.icon className={`h-6 w-6 mb-1 ${activeTab === item.id ? 'fill-current' : 'text-gray-500'}`} />
                    <span className="font-medium">{item.label}</span>
                    {activeTab === item.id && <div className="w-10 h-1 bg-green-600 rounded-full mt-1"></div>}
                </button>
            ))}
        </div>
    );
};

const MainApp = () => {
    const [activeTab, setActiveTab] = useState('suggest');

    const titles = {
        suggest: 'cropRecommendationTitle',
        yield: 'cropYieldPrediction',
        diagnose: 'diagnosePlantDisease',
        assistant: 'personalAssistant',
        market: 'marketTitle',
        community: 'communityTitle',
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'suggest': return <CropSuggestView />;
            case 'yield': return <YieldPredictorView />;
            case 'diagnose': return <DiagnoseView />;
            case 'assistant': return <PersonalAssistantView />;
            case 'market': return <MarketplaceView />;
            case 'community': return <CommunityView />;
            default: return <CropSuggestView />;
        }
    };

    return (
        <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg pb-20 relative">
            <div className="h-screen-minus-nav overflow-y-auto">
                <Header title={titles[activeTab]} />
                {renderContent()}
            </div>
            <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
    );
};

// --- Main App Component ---
export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    return (
        <LanguageProvider>
            <style>{`
                body { font-family: 'Inter', sans-serif; }
                .fade-in { animation: fadeIn 0.3s ease-in-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
                .h-full { height: calc(100vh - 5rem); } /* Full height minus nav bar */
                .h-screen-minus-nav { height: 100vh; }
            `}</style>
            <div className="bg-gray-50 flex items-start justify-center min-h-screen">
                {!isAuthenticated ? (
                    <LoginPage onLoginSuccess={() => setIsAuthenticated(true)} />
                ) : (
                    <MainApp />
                )}
            </div>
        </LanguageProvider>
    );
}

// --- MOCK API AND AI FUNCTIONS ---
function mockFetchSoilData(lat, lon) { console.log(`Fetching soil data for ${lat}, ${lon}`); return new Promise(resolve => setTimeout(() => resolve({ ph: 7.2, nitrogen: 130, phosphorus: 45, potassium: 200, type: 'Black Soil' }), 500)); }
function mockFetchWeatherData(lat, lon) { console.log(`Fetching weather data for ${lat}, ${lon}`); return new Promise(resolve => setTimeout(() => resolve({ avgTempC: 27, avgRainfallMm: 750, humidity: 65 }), 500)); }
function mockFetchSensorData() { console.log('Fetching data from IoT sensors...'); return new Promise(resolve => setTimeout(() => resolve({ ph: 6.9, nitrogen: 145, phosphorus: 55, potassium: 210, type: 'Alluvial Soil' }), 1200)); }
function mockGeocode(locationName) { console.log(`Geocoding location: ${locationName}`); return new Promise((resolve) => { setTimeout(() => { const lowerCaseLocation = locationName.toLowerCase(); if (lowerCaseLocation.includes('nagpur')) { resolve({ latitude: 21.1458, longitude: 79.0882, name: 'Nagpur' }); } else if (lowerCaseLocation.includes('pune')) { resolve({ latitude: 18.5204, longitude: 73.8567, name: 'Pune' }); } else if (lowerCaseLocation.includes('hyderabad')) { resolve({ latitude: 17.3850, longitude: 78.4867, name: 'Hyderabad' }); } else { resolve({ latitude: 28.6139, longitude: 77.2090, name: locationName }); } }, 700); }); }


// --- NEW GEMINI API INTEGRATION ---
async function getGeminiImageAnalysis(base64ImageData) {
    const apiKey = "AIzaSyCHiGvpR0oXswMOncd9kQd_lYblzpTvNUY";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
    const systemPrompt = "You are an expert plant pathologist. Analyze the image of the plant leaf and identify the disease. Provide the disease name, your confidence level, the likely cause, and a suggested treatment. Respond in the exact JSON format defined in the schema.";
    const userPrompt = "Please analyze this image of a plant leaf and identify the disease.";
    
    const responseSchema = {
        type: "OBJECT",
        properties: {
            diseaseName: { type: "STRING" },
            confidence: { type: "STRING" },
            cause: { type: "STRING" },
            treatment: { type: "STRING" }
        },
        required: ["diseaseName", "confidence", "cause", "treatment"]
    };

    const payload = {
        contents: [{
            parts: [
                { text: userPrompt },
                { inlineData: { mimeType: "image/jpeg", data: base64ImageData } }
            ]
        }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: { responseMimeType: "application/json", responseSchema: responseSchema }
    };
    
    const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    if (!response.ok) throw new Error(`API request failed with status ${response.status}`);
    const result = await response.json();
    const candidate = result.candidates?.[0];
    if (candidate && candidate.content?.parts?.[0]?.text) { try { return JSON.parse(candidate.content.parts[0].text); } catch (e) { throw new Error("Received an invalid format from the AI."); } } else { throw new Error("No valid analysis received from the AI."); }
}

async function getGeminiRecommendations(soil, weather, location) { const apiKey = "AIzaSyCHiGvpR0oXswMOncd9kQd_lYblzpTvNUY";  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`; const systemPrompt = "You are an expert agricultural scientist specializing in Indian farming. Provide the top 3 most profitable and suitable crop recommendations based on the provided data. You must respond in the exact JSON format defined in the schema."; const locationName = location.name || `the specified area`; const userPrompt = `Analyze the following data for a farm in ${locationName} and recommend the top 3 crops. Soil Data: pH: ${soil.ph}, Nitrogen: ${soil.nitrogen} ppm, Phosphorus: ${soil.phosphorus} ppm, Potassium: ${soil.potassium} ppm. Weather Data: Avg Temp: ${weather.avgTempC}°C, Avg Rainfall: ${weather.avgRainfallMm} mm. Provide a concise reason for each recommendation.`; const responseSchema = { type: "ARRAY", items: { type: "OBJECT", properties: { crop: { type: "STRING" }, emoji: { type: "STRING" }, profitability: { type: "NUMBER", description: "A score from 1 to 5" }, waterRequirement: { type: "STRING" }, season: { type: "STRING" }, reason: { type: "STRING" } }, required: ["crop", "emoji", "profitability", "waterRequirement", "season", "reason"] } }; const payload = { contents: [{ parts: [{ text: userPrompt }] }], systemInstruction: { parts: [{ text: systemPrompt }] }, generationConfig: { responseMimeType: "application/json", responseSchema: responseSchema, } }; const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); if (!response.ok) throw new Error(`API request failed with status ${response.status}`); const result = await response.json(); const candidate = result.candidates?.[0]; if (candidate && candidate.content?.parts?.[0]?.text) { try { return JSON.parse(candidate.content.parts[0].text); } catch (e) { throw new Error("Received an invalid format from the AI."); } } else { throw new Error("No valid recommendations received from the AI."); } }
async function getGeminiYieldPrediction(soil, weather, crop, farmSize) { const apiKey = "AIzaSyCHiGvpR0oXswMOncd9kQd_lYblzpTvNUY"; const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`; const systemPrompt = "You are an AI agricultural platform that predicts crop yields and provides optimization advice. You must respond in the exact JSON format defined in the schema."; const userPrompt = `For a farm with these conditions: Soil Data: pH: ${soil.ph}, Nitrogen: ${soil.nitrogen} ppm. Weather Data: Avg Temp: ${weather.avgTempC}°C, Avg Rainfall: ${weather.avgRainfallMm} mm. The farmer wants to grow ${crop} on a ${farmSize}-acre farm. Predict the total yield and provide 3 actionable recommendations for irrigation, fertilization, and pest control to maximize productivity.`; const responseSchema = { type: "OBJECT", properties: { predictedYield: { type: "OBJECT", properties: { value: { type: "NUMBER" }, unit: { type: "STRING" } } }, optimizations: { type: "ARRAY", items: { type: "OBJECT", properties: { category: { type: "STRING" }, advice: { type: "STRING" } } } } }, required: ["predictedYield", "optimizations"] }; const payload = { contents: [{ parts: [{ text: userPrompt }] }], systemInstruction: { parts: [{ text: systemPrompt }] }, generationConfig: { responseMimeType: "application/json", responseSchema: responseSchema } }; const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); if (!response.ok) throw new Error(`API request failed with status ${response.status}`); const result = await response.json(); const candidate = result.candidates?.[0]; if (candidate && candidate.content?.parts?.[0]?.text) { try { return JSON.parse(candidate.content.parts[0].text); } catch (e) { throw new Error("Received an invalid format from the AI."); } } else { throw new Error("No valid prediction received from the AI."); } }
async function getGeminiChatResponse(chatHistory, newUserMessage) { const apiKey = "AIzaSyCHiGvpR0oXswMOncd9kQd_lYblzpTvNUY"; const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`; const systemPrompt = "You are an expert agricultural assistant named 'Agri-Friend'. Your goal is to help Indian farmers with their questions in a simple, friendly, and supportive manner. Use simple language and provide actionable advice. Keep your answers concise."; const contents = [ ...chatHistory, { role: 'user', parts: [{ text: newUserMessage }] } ]; const payload = { contents: contents, systemInstruction: { parts: [{ text: systemPrompt }] }, }; const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); if (!response.ok) throw new Error(`API request failed with status ${response.status}`); const result = await response.json(); const candidate = result.candidates?.[0]; if (candidate && candidate.content?.parts?.[0]?.text) { return candidate.content.parts[0].text; } else { return "I am unable to provide a response at this moment."; } }

