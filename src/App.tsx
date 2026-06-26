import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Search, 
  User, 
  Sparkles, 
  MessageSquare, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  DollarSign, 
  Filter, 
  Globe, 
  ChevronRight, 
  Info, 
  HeartHandshake,
  CheckCircle,
  Coffee,
  BookOpen,
  Calendar,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { preseededProfiles, MatrimonyProfile } from './profilesData.js';

// Define localized text resources for English and Bengali
const translations = {
  en: {
    appName: "Parinoy Matrimony",
    appSubtitle: "Premium AI-Powered Bengali Matchmaking Portal",
    tagline: "Bridging Hearts & Families with Tradition and Intelligence",
    langToggle: "বাংলা",
    
    // Nav tabs
    tabSearch: "Find Matches",
    tabMyProfile: "My Profile",
    tabAiGhotok: "AI Ghotok Consult",
    tabShortlist: "Shortlist",
    tabChat: "Inbox Chat",
    
    // Search View
    searchPlaceholder: "Search by name, city, profession...",
    filterGender: "Gender",
    filterAll: "All",
    filterMale: "Grooms (Patro)",
    filterFemale: "Brides (Patri)",
    filterReligion: "Religion",
    filterLocation: "Location",
    noMatchesFound: "No candidates match your criteria. Try loosening your filters!",
    viewProfile: "Full Profile",
    shortlist: "Shortlist",
    shortlisted: "Shortlisted",
    chatNow: "Start Chat",
    yearsOld: "yrs",
    
    // Profile Detail
    familyBg: "Family Background",
    expectations: "Partner Expectations",
    hobbies: "Hobbies & Interests",
    eduQualification: "Education",
    annualIncome: "Annual Income",
    religionLabel: "Religion",
    heightLabel: "Height",
    nativePlace: "Location",
    closeBtn: "Close Details",
    
    // My Profile Builder
    profileTitle: "My Matrimony Profile",
    profileSubtitle: "Complete your profile to find high-compatibility matches and consult the AI Ghotok.",
    formName: "Full Name",
    formGender: "Gender",
    formAge: "Age",
    formHeight: "Height (e.g. 5'7\")",
    formLocation: "Location (e.g. Dhaka, Bangladesh)",
    formProfession: "Profession (e.g. Software Engineer)",
    formReligion: "Religion",
    formEducation: "Education (e.g. MBA from DU)",
    formIncome: "Annual Income (e.g. 12,00,000 per annum)",
    formBio: "Personal Bio (Tell us about yourself)",
    formExpectations: "Partner Expectations (What are you looking for?)",
    formHobbies: "Hobbies (Comma separated, e.g. Reading, Traveling, Cooking)",
    saveBtn: "Save Profile",
    profileSavedSuccess: "Profile saved successfully! Your matchmaking index has been updated.",
    welcomeBack: "Welcome back",
    activeStatus: "Your profile is Active & Matchable",
    matchesStat: "Compatible Matches Found",
    shortlistStat: "Profiles Shortlisted",
    fillFormWarning: "Please fill out your profile details to unlock full AI Matchmaking!",
    
    // AI Ghotok View
    ghotokTitle: "AI Ghotok Consultation",
    ghotokSubtitle: "Meet Ghotok Mashai, our digital wedding matchmaker. Powered by Gemini, he analyzes your profile to suggest the most auspicious and compatible partners.",
    noProfileWarning: "You must complete your profile first so the Ghotok can analyze compatibility!",
    consultBtn: "Consult Ghotok Mashai",
    consulting: "Consulting Horoscopes & Bios...",
    matchingStatus1: "Ghotok Mashai is reading planetary alignments...",
    matchingStatus2: "Analyzing career goals and family values...",
    matchingStatus3: "Brewing traditional tea for decision-making...",
    matchScore: "Match Compatibility Score",
    ghotokAdviceTitle: "Ghotok's Matchmaking Advice",
    contactMatch: "Express Interest & Chat",
    
    // Chat Simulation View
    chatTitle: "Matrimony Inbox Chat",
    chatSubtitle: "Have respectful, exploratory conversations with your matches to discuss compatibility, values, and life goals.",
    noActiveChat: "Select a groom or bride from the list on the left or the Search page to begin chatting.",
    typeMsgPlaceholder: "Type your message respectfully...",
    sendBtn: "Send",
    typing: "is writing a response...",
    verifiedMatch: "Verified Match",
    
    // Shortlist View
    shortlistTitle: "My Shortlist",
    shortlistSubtitle: "Grooms and brides you have favorited for future consideration.",
    emptyShortlist: "Your shortlist is currently empty. Visit the Search tab to discover matches!",
    
    // General
    bengaliSymbol: "৳",
    grooms: "Grooms",
    brides: "Brides",
  },
  bn: {
    appName: "পরিণয় ম্যাট্রিমনি",
    appSubtitle: "এআই-চালিত প্রিমিয়াম বাঙালি পাত্র-পাত্রী সন্ধান পোর্টাল",
    tagline: "ঐতিহ্য ও প্রযুক্তির মেলবন্ধনে জোড়া লাগছে হৃদয় ও পরিবার",
    langToggle: "English",
    
    // Nav tabs
    tabSearch: "পাত্র-পাত্রী খুঁজুন",
    tabMyProfile: "আমার প্রোফাইল",
    tabAiGhotok: "এআই ঘটক পরামর্শ",
    tabShortlist: "পছন্দ তালিকা",
    tabChat: "বার্তালাপ",
    
    // Search View
    searchPlaceholder: "নাম, শহর, বা পেশা লিখে খুঁজুন...",
    filterGender: "লিঙ্গ",
    filterAll: "সবগুলো",
    filterMale: "পাত্র (Groom)",
    filterFemale: "পাত্রী (Bride)",
    filterReligion: "ধর্ম",
    filterLocation: "অবস্থান",
    noMatchesFound: "আপনার দেওয়া ফিল্টারের সাথে মিলছে এমন কাউকে পাওয়া যায়নি। ফিল্টার পরিবর্তন করে দেখুন।",
    viewProfile: "সম্পূর্ণ প্রোফাইল",
    shortlist: "পছন্দ করুন",
    shortlisted: "পছন্দের তালিকায় আছে",
    chatNow: "বার্তা পাঠান",
    yearsOld: "বছর",
    
    // Profile Detail
    familyBg: "পারিবারিক ব্যাকগ্রাউন্ড",
    expectations: "জীবনসঙ্গীর কাছে প্রত্যাশা",
    hobbies: "শখ ও আগ্রহ",
    eduQualification: "শিক্ষাগত যোগ্যতা",
    annualIncome: "বার্ষিক আয়",
    religionLabel: "ধর্ম",
    heightLabel: "উচ্চতা",
    nativePlace: "ঠিকানা",
    closeBtn: "বন্ধ করুন",
    
    // My Profile Builder
    profileTitle: "আমার ম্যাট্রিমনি প্রোফাইল",
    profileSubtitle: "উচ্চ-সামঞ্জস্যপূর্ণ ম্যাচ খুঁজে পেতে এবং এআই ঘটক মশায়ের পরামর্শ নিতে আপনার প্রোফাইলটি সম্পূর্ণ করুন।",
    formName: "পূর্ণ নাম",
    formGender: "লিঙ্গ",
    formAge: "বয়স",
    formHeight: "উচ্চতা (যেমন: ৫ ফুট ৮ ইঞ্চি)",
    formLocation: "বর্তমান ঠিকানা (যেমন: ঢাকা, বাংলাদেশ)",
    formProfession: "পেশা (যেমন: সফটওয়্যার ইঞ্জিনিয়ার)",
    formReligion: "ধর্ম",
    formEducation: "শিক্ষাগত যোগ্যতা (যেমন: বিবিএ, ঢাকা বিশ্ববিদ্যালয়)",
    formIncome: "বার্ষিক আয় (যেমন: ১২ লক্ষ টাকা)",
    formBio: "নিজের সম্পর্কে কিছু লিখুন (পার্সোনাল বায়ো)",
    formExpectations: "জীবনসঙ্গীর কাছে প্রত্যাশা (কেমন সঙ্গী চান?)",
    formHobbies: "শখ (কমা দিয়ে লিখুন, যেমন: বই পড়া, ভ্রমণ, রান্না)",
    saveBtn: "প্রোফাইল সংরক্ষণ করুন",
    profileSavedSuccess: "প্রোফাইল সফলভাবে সংরক্ষিত হয়েছে! আপনার ম্যাচমেকিং ইনডেক্স আপডেট করা হয়েছে।",
    welcomeBack: "স্বাগতম",
    activeStatus: "আপনার প্রোফাইল বর্তমানে সক্রিয় ও দৃশ্যমান রয়েছে",
    matchesStat: "উপযুক্ত ম্যাচ পাওয়া গেছে",
    shortlistStat: "পছন্দকৃত প্রোফাইল",
    fillFormWarning: "সম্পূর্ণ এআই ম্যাচমেকিং সুবিধা আনলক করতে দয়া করে আপনার প্রোফাইল বিবরণটি পূরণ করুন!",
    
    // AI Ghotok View
    ghotokTitle: "এআই ঘটক মশায়ের পরামর্শ",
    ghotokSubtitle: "আমাদের এআই-চালিত ডিজিটাল ঘটক মশায়ের সাথে পরিচিত হোন। তিনি জেমিনি এআই-এর মাধ্যমে আপনার প্রোফাইল এবং প্রার্থীদের বায়ো বিশ্লেষণ করে সবচেয়ে নিখুঁত ও শুভ ম্যাচের হদিস দেবেন!",
    noProfileWarning: "ঘটনক মশায়ের সাথে পরামর্শ করার পূর্বে অবশ্যই আপনার নিজের প্রোফাইলটি সম্পূর্ণ করতে হবে!",
    consultBtn: "ঘটক মশায়ের পরামর্শ নিন",
    consulting: "কুষ্ঠি ও বায়ো মেলানো হচ্ছে...",
    matchingStatus1: "ঘটক মশাই গ্রহের অবস্থান ও রাশিফল মেলাচ্ছেন...",
    matchingStatus2: "পেশা ও পারিবারিক দৃষ্টিভঙ্গি মেলানো হচ্ছে...",
    matchingStatus3: "আড্ডা ও পরামর্শের জন্য চা তৈরি হচ্ছে...",
    matchScore: "ম্যাচ সামঞ্জস্যতার স্কোর",
    ghotokAdviceTitle: "ঘটক মশায়ের বিশেষ পরামর্শ",
    contactMatch: "পছন্দ প্রকাশ ও চ্যাট শুরু করুন",
    
    // Chat Simulation View
    chatTitle: "পরিণয় বার্তালাপ",
    chatSubtitle: "জীবনসঙ্গী নির্বাচনের বিষয়ে পারস্পরিক মূল্যবোধ, ক্যারিয়ার এবং উদ্দেশ্য নিয়ে ভদ্র ও মার্জিত আলোচনা করুন।",
    noActiveChat: "চ্যাট শুরু করতে বাম পাশের তালিকা থেকে অথবা সার্চ পেজ থেকে পছন্দের পাত্র/পাত্রী নির্বাচন করে চ্যাট শুরু করুন।",
    typeMsgPlaceholder: "ভদ্রভাবে আপনার বার্তা লিখুন...",
    sendBtn: "পাঠান",
    typing: "উত্তরের জন্য চিন্তা করছেন...",
    verifiedMatch: "ভেরিফাইড ম্যাচ",
    
    // Shortlist View
    shortlistTitle: "আমার পছন্দ তালিকা",
    shortlistSubtitle: "ভবিষ্যত বিবেচনা ও বিয়ের আলোচনার জন্য আপনার পছন্দ করা পাত্র-পাত্রীর তালিকা।",
    emptyShortlist: "আপনার পছন্দ তালিকা বর্তমানে খালি রয়েছে। সার্চ পেজে গিয়ে সুন্দর মনের পাত্র বা পাত্রী পছন্দ করুন!",
    
    // General
    bengaliSymbol: "৳",
    grooms: "পাত্র",
    brides: "পাত্রী",
  }
};

// Types for chat messages
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface ChatConversation {
  profileId: string;
  messages: ChatMessage[];
  lastUpdated: string;
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'bn'>('bn'); // default to beautiful Bengali
  const [activeTab, setActiveTab] = useState<'search' | 'profile' | 'ghotok' | 'shortlist' | 'chat'>('search');
  
  // App states
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [religionFilter, setReligionFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  
  // User Profile state (loaded from localstorage or initialized blank)
  const [userProfile, setUserProfile] = useState<{
    name: string;
    gender: 'male' | 'female';
    age: number;
    height: string;
    location: string;
    profession: string;
    religion: 'Muslim' | 'Hindu' | 'Christian' | 'Buddhist';
    education: string;
    income: string;
    bio: string;
    expectations: string;
    hobbies: string[];
  } | null>(null);

  // Profile Form state
  const [formName, setFormName] = useState('');
  const [formGender, setFormGender] = useState<'male' | 'female'>('female');
  const [formAge, setFormAge] = useState(25);
  const [formHeight, setFormHeight] = useState("5'4\"");
  const [formLocation, setFormLocation] = useState('Dhaka, Bangladesh');
  const [formProfession, setFormProfession] = useState('Lecturer');
  const [formReligion, setFormReligion] = useState<'Muslim' | 'Hindu' | 'Christian' | 'Buddhist'>('Muslim');
  const [formEducation, setFormEducation] = useState('Masters in English, DU');
  const [formIncome, setFormIncome] = useState('10,00,000 per annum');
  const [formBio, setFormBio] = useState('I am looking for a life companion. I value simplicity, kindness, and deep family connections.');
  const [formExpectations, setFormExpectations] = useState('Looking for an honest, educated, and caring partner who shares high family values.');
  const [formHobbies, setFormHobbies] = useState('Reading, Gardening, Music');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Shortlisted Profile IDs
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  
  // Selected Profile for detail modal
  const [selectedProfile, setSelectedProfile] = useState<MatrimonyProfile | null>(null);
  
  // Chat state
  const [conversations, setConversations] = useState<Record<string, ChatConversation>>({});
  const [activeChatProfileId, setActiveChatProfileId] = useState<string | null>(null);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // AI Ghotok State
  const [isConsulting, setIsConsulting] = useState(false);
  const [consultingStep, setConsultingStep] = useState(0);
  const [ghotokRecommendations, setGhotokRecommendations] = useState<Record<string, { score: number; reasonBn: string }>>({});
  const [consulted, setConsulted] = useState(false);

  const t = translations[lang];

  // Load state from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('parinoy_user_profile');
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setUserProfile(parsed);
      // pre-fill form
      setFormName(parsed.name || '');
      setFormGender(parsed.gender || 'female');
      setFormAge(parsed.age || 25);
      setFormHeight(parsed.height || "5'4\"");
      setFormLocation(parsed.location || '');
      setFormProfession(parsed.profession || '');
      setFormReligion(parsed.religion || 'Muslim');
      setFormEducation(parsed.education || '');
      setFormIncome(parsed.income || '');
      setFormBio(parsed.bio || '');
      setFormExpectations(parsed.expectations || '');
      setFormHobbies(parsed.hobbies?.join(', ') || '');
    }

    const savedShortlist = localStorage.getItem('parinoy_shortlist');
    if (savedShortlist) {
      setShortlistedIds(JSON.parse(savedShortlist));
    }

    const savedChats = localStorage.getItem('parinoy_chats');
    if (savedChats) {
      setConversations(JSON.parse(savedChats));
    }
  }, []);

  // Save shortlist helper
  const toggleShortlist = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    let updated: string[];
    if (shortlistedIds.includes(id)) {
      updated = shortlistedIds.filter(item => item !== id);
    } else {
      updated = [...shortlistedIds, id];
    }
    setShortlistedIds(updated);
    localStorage.setItem('parinoy_shortlist', JSON.stringify(updated));
  };

  // Profile Save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanHobbies = formHobbies.split(',').map(h => h.trim()).filter(Boolean);
    const updatedProfile = {
      name: formName,
      gender: formGender,
      age: Number(formAge),
      height: formHeight,
      location: formLocation,
      profession: formProfession,
      religion: formReligion,
      education: formEducation,
      income: formIncome,
      bio: formBio,
      expectations: formExpectations,
      hobbies: cleanHobbies,
    };
    setUserProfile(updatedProfile);
    localStorage.setItem('parinoy_user_profile', JSON.stringify(updatedProfile));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 4000);
  };

  // Consult AI Ghotok
  const handleConsultGhotok = async () => {
    if (!userProfile) return;
    setIsConsulting(true);
    setConsultingStep(1);

    // Cute rotating matchmaking messages
    const stepInterval = setInterval(() => {
      setConsultingStep(prev => {
        if (prev >= 3) {
          clearInterval(stepInterval);
          return 3;
        }
        return prev + 1;
      });
    }, 2000);

    try {
      const targetGender = userProfile.gender === 'male' ? 'female' : 'male';
      const response = await fetch('/api/matchmaker', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userProfile,
          targetGender
        })
      });

      const data = await response.json();
      if (data && data.matches) {
        const mappedMatches: Record<string, { score: number; reasonBn: string }> = {};
        data.matches.forEach((m: any) => {
          mappedMatches[m.profileId] = {
            score: m.score,
            reasonBn: m.reasonBn
          };
        });
        setGhotokRecommendations(mappedMatches);
        setConsulted(true);
      }
    } catch (err) {
      console.error('Error consulting AI matchmaker:', err);
    } finally {
      clearInterval(stepInterval);
      setIsConsulting(false);
    }
  };

  // Start chat with a profile
  const handleStartChat = (profileId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedProfile(null); // close details modal
    setActiveTab('chat');
    setActiveChatProfileId(profileId);

    // Initialize conversation if empty
    if (!conversations[profileId]) {
      const selectedCandidate = preseededProfiles.find(p => p.id === profileId);
      const initialGreetingEn = `Hi, I am ${selectedCandidate?.name}. I saw your match request and was intrigued by your profile. Let's talk!`;
      const initialGreetingBn = `আসসালামু আলাইকুম/নমস্কার! আমি ${selectedCandidate?.nameBn} বলছি। আমাদের প্রোফাইল ম্যাচ হওয়াতে আমি খুব খুশি হয়েছি। আপনার সম্পর্কে কিছু জানতে পারলে অনেক ভালো লাগবে।`;
      
      const newConv: ChatConversation = {
        profileId,
        messages: [
          {
            id: `msg-init-${Date.now()}`,
            role: 'assistant',
            content: lang === 'bn' ? initialGreetingBn : initialGreetingEn,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ],
        lastUpdated: new Date().toISOString()
      };
      const updatedConvs = { ...conversations, [profileId]: newConv };
      setConversations(updatedConvs);
      localStorage.setItem('parinoy_chats', JSON.stringify(updatedConvs));
    }
  };

  // Sending Chat Message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeChatProfileId) return;

    const currentMsg = inputMessage;
    setInputMessage('');

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      content: currentMsg,
      timestamp: timeStr
    };

    const currentConv = conversations[activeChatProfileId] || {
      profileId: activeChatProfileId,
      messages: []
    };

    const updatedMessages = [...currentConv.messages, userMsg];
    const updatedConv = {
      ...currentConv,
      messages: updatedMessages,
      lastUpdated: new Date().toISOString()
    };

    const nextConvs = { ...conversations, [activeChatProfileId]: updatedConv };
    setConversations(nextConvs);
    localStorage.setItem('parinoy_chats', JSON.stringify(nextConvs));

    // Simulated typing state
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          profileId: activeChatProfileId,
          messageHistory: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          userProfile
        })
      });

      const data = await response.json();
      if (data && data.reply) {
        const assistantMsg: ChatMessage = {
          id: `msg-assistant-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        const finalConv = {
          ...updatedConv,
          messages: [...updatedMessages, assistantMsg],
          lastUpdated: new Date().toISOString()
        };
        const finalConvs = { ...conversations, [activeChatProfileId]: finalConv };
        setConversations(finalConvs);
        localStorage.setItem('parinoy_chats', JSON.stringify(finalConvs));
      }
    } catch (err) {
      console.error('Error in simulation chat response:', err);
    } finally {
      setIsTyping(false);
    }
  };

  // Filter profiles
  const filteredProfiles = preseededProfiles.filter(p => {
    // Search query matching
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.nameBn.includes(searchQuery) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.locationBn.includes(searchQuery) ||
      p.profession.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.professionBn.includes(searchQuery);

    // Gender filter
    const matchesGender = 
      genderFilter === 'all' ||
      (genderFilter === 'male' && p.gender === 'male') ||
      (genderFilter === 'female' && p.gender === 'female');

    // Religion filter
    const matchesReligion = 
      religionFilter === 'all' ||
      p.religion.toLowerCase() === religionFilter.toLowerCase();

    // Location filter
    const matchesLocation = 
      locationFilter === 'all' ||
      p.location.toLowerCase().includes(locationFilter.toLowerCase());

    return matchesSearch && matchesGender && matchesReligion && matchesLocation;
  });

  return (
    <div id="parinoy-app" className="min-h-screen bg-amber-50/40 text-stone-800 flex flex-col font-sans antialiased">
      
      {/* Decorative Traditional Border Motif */}
      <div className="h-2 bg-gradient-to-r from-red-800 via-amber-500 to-red-800 w-full"></div>

      {/* Primary Header */}
      <header className="bg-white border-b border-stone-200 py-5 px-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Elegant SVG Wedding Kalash / Mandala Logo */}
            <div className="w-12 h-12 rounded-full bg-red-800 flex items-center justify-center text-amber-400 shadow-md transform transition-transform hover:rotate-45 duration-700">
              <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current">
                <path d="M12,2C11.5,2 8,6.5 8,8.5C8,10.7 9.8,12.5 12,12.5C14.2,12.5 16,10.7 16,8.5C16,6.5 12.5,2 12,2M12,14C7.5,14 4,17.5 4,22H20C20,17.5 16.5,14 12,14Z" />
              </svg>
            </div>
            <div>
              <h1 id="app-title" className="text-2xl md:text-3xl font-bold text-red-800 tracking-tight flex items-center gap-2">
                {t.appName}
                <span className="text-xs bg-amber-100 text-amber-800 border border-amber-300 font-medium px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Premium
                </span>
              </h1>
              <p className="text-xs text-stone-500 font-medium">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <div className="text-center hidden lg:block">
            <span className="text-sm italic font-serif text-red-700 font-semibold">
              " {t.tagline} "
            </span>
          </div>

          {/* Controls Panel */}
          <div className="flex items-center gap-4">
            {/* Language Toggle Button */}
            <button 
              id="lang-toggle"
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className="bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 text-sm font-semibold py-1.5 px-4 rounded-full transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
            >
              <Globe className="w-4 h-4 text-amber-700" />
              {t.langToggle}
            </button>
            
            {userProfile ? (
              <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 py-1 px-3 rounded-full">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs font-semibold text-stone-600">
                  {userProfile.name} ({userProfile.gender === 'male' ? 'পাত্র' : 'পাত্রী'})
                </span>
              </div>
            ) : (
              <div className="text-xs bg-red-50 text-red-800 border border-red-100 py-1 px-3 rounded-full flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                <span>প্রোফাইল অসম্পূর্ণ</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <nav className="bg-red-900 text-white shadow-md py-1 px-2 md:px-6 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-1 justify-center md:justify-start">
          <button
            id="tab-search"
            onClick={() => setActiveTab('search')}
            className={`flex items-center gap-1.5 py-3 px-4 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === 'search' 
                ? 'bg-amber-50 text-red-900 font-bold border-b-2 border-amber-500' 
                : 'hover:bg-red-800 text-amber-100'
            }`}
          >
            <Search className="w-4 h-4" />
            {t.tabSearch}
          </button>
          
          <button
            id="tab-profile"
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-1.5 py-3 px-4 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === 'profile' 
                ? 'bg-amber-50 text-red-900 font-bold border-b-2 border-amber-500' 
                : 'hover:bg-red-800 text-amber-100'
            }`}
          >
            <User className="w-4 h-4" />
            {t.tabMyProfile}
          </button>

          <button
            id="tab-ghotok"
            onClick={() => setActiveTab('ghotok')}
            className={`flex items-center gap-1.5 py-3 px-4 text-sm font-medium rounded-t-lg transition-all relative ${
              activeTab === 'ghotok' 
                ? 'bg-amber-50 text-red-900 font-bold border-b-2 border-amber-500' 
                : 'hover:bg-red-800 text-amber-100'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            {t.tabAiGhotok}
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
          </button>

          <button
            id="tab-shortlist"
            onClick={() => setActiveTab('shortlist')}
            className={`flex items-center gap-1.5 py-3 px-4 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === 'shortlist' 
                ? 'bg-amber-50 text-red-900 font-bold border-b-2 border-amber-500' 
                : 'hover:bg-red-800 text-amber-100'
            }`}
          >
            <Heart className="w-4 h-4 fill-current text-amber-300" />
            {t.tabShortlist}
            {shortlistedIds.length > 0 && (
              <span className="bg-amber-400 text-red-900 text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                {shortlistedIds.length}
              </span>
            )}
          </button>

          <button
            id="tab-chat"
            onClick={() => setActiveTab('chat')}
            className={`flex items-center gap-1.5 py-3 px-4 text-sm font-medium rounded-t-lg transition-all ${
              activeTab === 'chat' 
                ? 'bg-amber-50 text-red-900 font-bold border-b-2 border-amber-500' 
                : 'hover:bg-red-800 text-amber-100'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            {t.tabChat}
            {Object.keys(conversations).length > 0 && (
              <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1 animate-pulse">
                {Object.keys(conversations).length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow py-6 px-4 md:px-8 max-w-7xl w-full mx-auto">
        
        {/* TAB 1: SEARCH & DISCOVER */}
        {activeTab === 'search' && (
          <div id="search-section" className="space-y-6">
            
            {/* Quick Banner Alert */}
            {!userProfile && (
              <div className="bg-amber-100 border border-amber-200 text-amber-900 p-4 rounded-xl flex items-start gap-3 shadow-sm">
                <Info className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm md:text-base">{t.fillFormWarning}</p>
                  <button 
                    onClick={() => setActiveTab('profile')}
                    className="text-xs font-bold text-red-800 underline mt-1 block hover:text-red-900"
                  >
                    {t.tabMyProfile} এ যান ও তথ্য দিন →
                  </button>
                </div>
              </div>
            )}

            {/* Filter and Search Panel */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col lg:flex-row gap-3">
                {/* Search Bar */}
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-3.5 w-5 h-5 text-stone-400" />
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-800 text-stone-700 text-sm md:text-base placeholder-stone-400"
                  />
                </div>
                
                {/* Gender Toggle Pill */}
                <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200 self-start lg:self-auto">
                  <button
                    onClick={() => setGenderFilter('all')}
                    className={`py-2 px-4 rounded-lg text-xs font-bold transition-all ${
                      genderFilter === 'all' ? 'bg-white text-red-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {t.filterAll}
                  </button>
                  <button
                    onClick={() => setGenderFilter('male')}
                    className={`py-2 px-4 rounded-lg text-xs font-bold transition-all ${
                      genderFilter === 'male' ? 'bg-white text-red-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {t.filterMale}
                  </button>
                  <button
                    onClick={() => setGenderFilter('female')}
                    className={`py-2 px-4 rounded-lg text-xs font-bold transition-all ${
                      genderFilter === 'female' ? 'bg-white text-red-800 shadow-sm' : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {t.filterFemale}
                  </button>
                </div>
              </div>

              {/* Advanced Filter Drops */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 border-t border-stone-100 pt-4">
                {/* Religion Selection */}
                <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 px-3 py-2 rounded-xl">
                  <Filter className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  <label className="text-xs font-bold text-stone-500 whitespace-nowrap">{t.filterReligion}:</label>
                  <select
                    value={religionFilter}
                    onChange={(e) => setReligionFilter(e.target.value)}
                    className="w-full bg-transparent border-none text-xs text-stone-700 font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value="all">{lang === 'bn' ? 'সব ধর্ম' : 'All Religions'}</option>
                    <option value="Muslim">{lang === 'bn' ? 'মুসলিম (Muslim)' : 'Muslim'}</option>
                    <option value="Hindu">{lang === 'bn' ? 'হিন্দু (Hindu)' : 'Hindu'}</option>
                    <option value="Christian">{lang === 'bn' ? 'খ্রিস্টান (Christian)' : 'Christian'}</option>
                    <option value="Buddhist">{lang === 'bn' ? 'বৌদ্ধ (Buddhist)' : 'Buddhist'}</option>
                  </select>
                </div>

                {/* Location Selection */}
                <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 px-3 py-2 rounded-xl">
                  <MapPin className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  <label className="text-xs font-bold text-stone-500 whitespace-nowrap">{t.filterLocation}:</label>
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="w-full bg-transparent border-none text-xs text-stone-700 font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value="all">{lang === 'bn' ? 'সব শহর' : 'All Locations'}</option>
                    <option value="Dhaka">{lang === 'bn' ? 'ঢাকা (Dhaka)' : 'Dhaka'}</option>
                    <option value="Kolkata">{lang === 'bn' ? 'কলকাতা (Kolkata)' : 'Kolkata'}</option>
                    <option value="Chittagong">{lang === 'bn' ? 'চট্টগ্রাম (Chittagong)' : 'Chittagong'}</option>
                    <option value="Sylhet">{lang === 'bn' ? 'সিলেট (Sylhet)' : 'Sylhet'}</option>
                  </select>
                </div>

                {/* Database Statistics */}
                <div className="flex items-center justify-between text-xs text-stone-500 border border-stone-200 border-dashed px-4 py-2 rounded-xl bg-amber-50/20">
                  <span className="font-semibold">{lang === 'bn' ? 'মোট পাত্র-পাত্রী:' : 'Database Records:'}</span>
                  <span className="font-bold text-red-800 bg-red-50 py-0.5 px-2 rounded border border-red-100">
                    {filteredProfiles.length} / {preseededProfiles.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Profiles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProfiles.map((profile) => {
                const isShortlisted = shortlistedIds.includes(profile.id);
                // Get AI compatibility if consulted
                const recom = ghotokRecommendations[profile.id];

                return (
                  <div 
                    key={profile.id}
                    id={`profile-card-${profile.id}`}
                    onClick={() => setSelectedProfile(profile)}
                    className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col group cursor-pointer relative"
                  >
                    {/* Compatibility Badge if consulted */}
                    {recom && (
                      <div className="absolute top-3 left-3 z-10 bg-amber-500 text-stone-900 border border-amber-600 font-bold text-xs py-1 px-2.5 rounded-full flex items-center gap-1 shadow-sm animate-bounce">
                        <Sparkles className="w-3.5 h-3.5 fill-current text-stone-900" />
                        <span>{recom.score}% {lang === 'bn' ? 'ম্যাচ' : 'Match'}</span>
                      </div>
                    )}

                    {/* Shortlist Icon overlay */}
                    <button
                      id={`btn-shortlist-overlay-${profile.id}`}
                      onClick={(e) => toggleShortlist(profile.id, e)}
                      className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-stone-200 shadow-sm transition-all hover:scale-110"
                    >
                      <Heart 
                        className={`w-5 h-5 transition-colors ${
                          isShortlisted ? 'text-rose-600 fill-rose-600 animate-pulse' : 'text-stone-400 hover:text-rose-500'
                        }`} 
                      />
                    </button>

                    {/* Card Header Profile Banner */}
                    <div className="h-28 bg-stone-50 border-b border-stone-100 flex items-end justify-center pb-3 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-100/10 via-red-500/5 to-amber-500/5"></div>
                      
                      {/* Avatar container */}
                      <div className={`w-20 h-20 rounded-full border-4 border-white shadow-md flex items-center justify-center font-bold text-2xl ${profile.avatarColor} transform group-hover:scale-105 transition-transform duration-300`}>
                        {profile.avatarSeed}
                      </div>
                    </div>

                    {/* Profile Body */}
                    <div className="p-5 flex-grow flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="text-center">
                          <h3 className="text-lg font-bold text-stone-800 group-hover:text-red-800 transition-colors">
                            {lang === 'bn' ? profile.nameBn : profile.name}
                          </h3>
                          <div className="flex items-center justify-center gap-1.5 text-xs text-stone-500 mt-1 font-medium">
                            <span>{profile.age} {t.yearsOld}</span>
                            <span className="text-stone-300">•</span>
                            <span>{profile.height}</span>
                            <span className="text-stone-300">•</span>
                            <span>{lang === 'bn' ? profile.religionBn : profile.religion}</span>
                          </div>
                        </div>

                        {/* Details grid */}
                        <div className="space-y-2 border-t border-b border-stone-100 py-3 text-xs md:text-sm text-stone-600">
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-stone-400 flex-shrink-0" />
                            <span className="truncate">
                              {lang === 'bn' ? profile.professionBn : profile.profession}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-stone-400 flex-shrink-0" />
                            <span className="truncate">
                              {lang === 'bn' ? profile.educationBn : profile.education}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-stone-400 flex-shrink-0" />
                            <span>
                              {lang === 'bn' ? profile.locationBn : profile.location}
                            </span>
                          </div>
                        </div>

                        {/* Bio snippet */}
                        <p className="text-xs text-stone-500 line-clamp-2 italic">
                          " {lang === 'bn' ? profile.bioBn : profile.bio} "
                        </p>
                      </div>

                      {/* Card Actions */}
                      <div className="grid grid-cols-2 gap-2 mt-5">
                        <button
                          id={`btn-view-profile-${profile.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProfile(profile);
                          }}
                          className="text-xs font-semibold py-2 px-3 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors text-stone-700 text-center shadow-xs"
                        >
                          {t.viewProfile}
                        </button>
                        <button
                          id={`btn-chat-now-${profile.id}`}
                          onClick={(e) => handleStartChat(profile.id, e)}
                          className="text-xs font-bold py-2 px-3 bg-red-800 hover:bg-red-900 text-white rounded-xl transition-colors text-center shadow-xs flex items-center justify-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          {t.chatNow}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredProfiles.length === 0 && (
                <div className="col-span-full py-16 text-center space-y-3 bg-white border border-stone-200 border-dashed rounded-3xl">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                    <Search className="w-8 h-8" />
                  </div>
                  <p className="text-stone-500 font-semibold max-w-sm mx-auto text-sm md:text-base">
                    {t.noMatchesFound}
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setGenderFilter('all');
                      setReligionFilter('all');
                      setLocationFilter('all');
                    }}
                    className="text-xs font-bold text-red-800 underline hover:text-red-900"
                  >
                    {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MY PROFILE BUILDER */}
        {activeTab === 'profile' && (
          <div id="profile-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Form Info & Realtime preview card */}
            <div className="lg:col-span-1 space-y-6">
              
              <div className="bg-red-900 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 transform translate-x-6 -translate-y-6 w-32 h-32 rounded-full bg-white/5 pointer-events-none"></div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <HeartHandshake className="w-5 h-5 text-amber-300" />
                  {t.activeStatus}
                </h3>
                
                {userProfile ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-amber-400 text-red-900 flex items-center justify-center font-bold text-xl shadow-inner">
                        {userProfile.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-md leading-tight">{userProfile.name}</p>
                        <p className="text-xs text-amber-200">{userProfile.religion} • {userProfile.age} yrs • {userProfile.height}</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-white/15 pt-3 grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="bg-white/10 p-2 rounded-xl">
                        <span className="block font-bold text-lg text-amber-300">
                          {preseededProfiles.filter(p => p.gender === (userProfile.gender === 'male' ? 'female' : 'male')).length}
                        </span>
                        <span className="text-stone-300 text-[10px] uppercase font-medium">{t.matchesStat}</span>
                      </div>
                      <div className="bg-white/10 p-2 rounded-xl">
                        <span className="block font-bold text-lg text-amber-300">{shortlistedIds.length}</span>
                        <span className="text-stone-300 text-[10px] uppercase font-medium">{t.shortlistStat}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-red-200 leading-relaxed">
                    {lang === 'bn' 
                      ? 'আপনি এখনও নিজের প্রোফাইল তৈরি করেননি। ঘটক পরামর্শ ও পাত্র-পাত্রী খুঁজতে এখনই ডানপাশের ফর্মটি সম্পূর্ণ করুন।'
                      : 'Create your profile card to unlock compatibility scoring and personalized AI match suggestions.'}
                  </p>
                )}
              </div>

              {/* Tips block */}
              <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-3 text-xs text-stone-600">
                <h4 className="font-bold text-stone-700 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-red-800" />
                  {lang === 'bn' ? 'সুন্দর বায়ো লেখার টিপস:' : 'Tips for a Good Bio:'}
                </h4>
                <ul className="list-disc pl-4 space-y-1.5 text-stone-500">
                  <li>{lang === 'bn' ? 'আপনার মূল শখ, লক্ষ্য এবং পারিবারিক শিক্ষা সুন্দরভাবে তুলে ধরুন।' : 'Explain your career goals, values, and what drives you daily.'}</li>
                  <li>{lang === 'bn' ? 'পেশাগত পরিচয় ও পছন্দের জীবনযাপন স্পষ্ট করুন।' : 'Clearly mention your lifestyle choices, food habits, and pets.'}</li>
                  <li>{lang === 'bn' ? 'জীবনসঙ্গীর কাছে বাস্তবমুখী প্রত্যাশার তালিকা দিন।' : 'List realistic partner expectations to find accurate alignments.'}</li>
                </ul>
              </div>

            </div>

            {/* Right Column: Form Fields */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="space-y-2 mb-6">
                  <h3 className="text-xl font-bold text-stone-800">{t.profileTitle}</h3>
                  <p className="text-xs text-stone-500 font-medium">{t.profileSubtitle}</p>
                </div>

                {saveSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl mb-6 flex items-center gap-2 text-sm font-semibold shadow-xs">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span>{t.profileSavedSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formName} *</label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Priyo Rahman"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      />
                    </div>

                    {/* Gender select */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formGender} *</label>
                      <select
                        value={formGender}
                        onChange={(e) => setFormGender(e.target.value as 'male' | 'female')}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      >
                        <option value="male">{lang === 'bn' ? 'পুরুষ (Groom / Patro)' : 'Male (Groom)'}</option>
                        <option value="female">{lang === 'bn' ? 'নারী (Bride / Patri)' : 'Female (Bride)'}</option>
                      </select>
                    </div>

                    {/* Age */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formAge} *</label>
                      <input
                        type="number"
                        required
                        min="18"
                        max="70"
                        value={formAge}
                        onChange={(e) => setFormAge(Number(e.target.value))}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      />
                    </div>

                    {/* Height */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formHeight} *</label>
                      <input
                        type="text"
                        required
                        value={formHeight}
                        onChange={(e) => setFormHeight(e.target.value)}
                        placeholder="e.g. 5ft 6in"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formLocation} *</label>
                      <input
                        type="text"
                        required
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        placeholder="e.g. Dhaka, Bangladesh"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      />
                    </div>

                    {/* Profession */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formProfession} *</label>
                      <input
                        type="text"
                        required
                        value={formProfession}
                        onChange={(e) => setFormProfession(e.target.value)}
                        placeholder="e.g. Software Developer"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      />
                    </div>

                    {/* Religion */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formReligion} *</label>
                      <select
                        value={formReligion}
                        onChange={(e) => setFormReligion(e.target.value as any)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      >
                        <option value="Muslim">Muslim</option>
                        <option value="Hindu">Hindu</option>
                        <option value="Christian">Christian</option>
                        <option value="Buddhist">Buddhist</option>
                      </select>
                    </div>

                    {/* Income */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-stone-600">{t.formIncome} *</label>
                      <input
                        type="text"
                        required
                        value={formIncome}
                        onChange={(e) => setFormIncome(e.target.value)}
                        placeholder="e.g. 15,00,000 per annum"
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                      />
                    </div>
                  </div>

                  {/* Education */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600">{t.formEducation} *</label>
                    <input
                      type="text"
                      required
                      value={formEducation}
                      onChange={(e) => setFormEducation(e.target.value)}
                      placeholder="e.g. Bachelor of Business Administration, NSU"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                    />
                  </div>

                  {/* Hobbies */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600">{t.formHobbies}</label>
                    <input
                      type="text"
                      value={formHobbies}
                      onChange={(e) => setFormHobbies(e.target.value)}
                      placeholder="e.g. Coding, Reading, Traveling, Photography"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700"
                    />
                  </div>

                  {/* Personal Bio */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600">{t.formBio} *</label>
                    <textarea
                      required
                      rows={3}
                      value={formBio}
                      onChange={(e) => setFormBio(e.target.value)}
                      placeholder="Share a short summary of your personality, roots, and outlook..."
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700 resize-none"
                    ></textarea>
                  </div>

                  {/* Expectations */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-stone-600">{t.formExpectations} *</label>
                    <textarea
                      required
                      rows={3}
                      value={formExpectations}
                      onChange={(e) => setFormExpectations(e.target.value)}
                      placeholder="What are your expectations for a life companion's education, values, and location?"
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-red-800 text-sm text-stone-700 resize-none"
                    ></textarea>
                  </div>

                  {/* Save Button */}
                  <button
                    id="btn-save-profile"
                    type="submit"
                    className="w-full py-3 bg-red-800 hover:bg-red-900 text-white font-bold text-sm md:text-base rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 active:scale-99 cursor-pointer"
                  >
                    <CheckCircle className="w-5 h-5 text-amber-300" />
                    {t.saveBtn}
                  </button>
                </form>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: AI GHOTOK CONSULTATION */}
        {activeTab === 'ghotok' && (
          <div id="ghotok-section" className="space-y-6">
            
            {/* Intro consult header */}
            <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6">
              {/* Illustration Mascot (Ghotok) */}
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-amber-100 flex-shrink-0 flex items-center justify-center text-red-800 border border-amber-200 shadow-inner relative group">
                <span className="absolute top-1 right-1 text-xs bg-red-800 text-amber-400 font-bold px-1.5 rounded">
                  AI
                </span>
                {/* Custom SVG traditional Ghotok (matchmaker icon) */}
                <svg viewBox="0 0 24 24" className="w-16 h-16 md:w-20 md:h-20 fill-current text-red-800">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                </svg>
              </div>

              <div className="space-y-3 flex-grow text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-red-800 flex items-center justify-center md:justify-start gap-2">
                  <Sparkles className="w-6 h-6 text-amber-500 fill-current" />
                  {t.ghotokTitle}
                </h3>
                <p className="text-xs md:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  {t.ghotokSubtitle}
                </p>
                
                {userProfile ? (
                  <button
                    id="btn-consult-ghotok"
                    onClick={handleConsultGhotok}
                    disabled={isConsulting}
                    className="mt-2 py-3 px-6 bg-amber-500 hover:bg-amber-600 text-stone-900 border border-amber-600 font-bold text-sm md:text-base rounded-xl transition-all shadow-md hover:shadow-lg flex items-center gap-2 justify-center mx-auto md:mx-0 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isConsulting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Sparkles className="w-5 h-5 fill-current text-stone-900" />
                    )}
                    {isConsulting ? t.consulting : t.consultBtn}
                  </button>
                ) : (
                  <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-800 font-semibold inline-flex items-center gap-1.5 mt-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <span>{t.noProfileWarning}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Consulting Loading States */}
            {isConsulting && (
              <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center space-y-4 shadow-sm">
                <Loader2 className="w-12 h-12 text-red-800 animate-spin mx-auto" />
                <div className="text-stone-700 font-bold animate-pulse text-md">
                  {consultingStep === 1 && t.matchingStatus1}
                  {consultingStep === 2 && t.matchingStatus2}
                  {consultingStep >= 3 && t.matchingStatus3}
                </div>
                <p className="text-xs text-stone-400">
                  জেমিনি এআই আমাদের ম্যারেজ রেজিস্ট্রি ও প্রোফাইল ডাটাবেস বিশ্লেষণ করছে...
                </p>
              </div>
            )}

            {/* Recommendations Grid */}
            {consulted && !isConsulting && (
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-stone-800 border-b border-stone-200 pb-2">
                  {lang === 'bn' ? 'ঘটক মশায়ের সেরা সুপারিশসমূহ:' : 'Recommended Grooms/Brides:'}
                </h4>

                <div className="grid grid-cols-1 gap-6">
                  {preseededProfiles
                    .filter(p => userProfile && p.gender === (userProfile.gender === 'male' ? 'female' : 'male'))
                    .map((profile) => {
                      const matchInfo = ghotokRecommendations[profile.id];
                      if (!matchInfo) return null;

                      return (
                        <div 
                          key={profile.id}
                          className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all p-5 flex flex-col md:flex-row gap-5 items-center md:items-start"
                        >
                          {/* Left: Score circle */}
                          <div className="flex-shrink-0 flex flex-col items-center justify-center bg-amber-50/50 border border-amber-200 p-4 rounded-2xl w-32 text-center">
                            <span className="text-stone-500 font-bold text-[10px] uppercase block tracking-wider">
                              {lang === 'bn' ? 'মিল সামঞ্জস্যতা' : 'Compatibility'}
                            </span>
                            <span className="text-3xl font-extrabold text-red-800 mt-1">
                              {matchInfo.score}%
                            </span>
                            <div className="w-12 h-1 bg-red-800 rounded-full mt-2 mx-auto"></div>
                          </div>

                          {/* Center: Profile quick info */}
                          <div className="flex-grow space-y-3 text-center md:text-left">
                            <div className="flex flex-col md:flex-row items-center gap-2">
                              <h5 className="text-md font-bold text-stone-800">
                                {lang === 'bn' ? profile.nameBn : profile.name}
                              </h5>
                              <span className="text-xs bg-stone-100 text-stone-600 font-semibold px-2 py-0.5 rounded">
                                {profile.age} {t.yearsOld} • {profile.height}
                              </span>
                              <span className="text-xs bg-red-50 text-red-700 border border-red-100 font-semibold px-2 py-0.5 rounded">
                                {lang === 'bn' ? profile.religionBn : profile.religion}
                              </span>
                            </div>

                            {/* Ghotok advice paragraph */}
                            <div className="bg-amber-50/50 border-l-4 border-amber-500 p-4 rounded-r-xl relative">
                              <Sparkles className="absolute top-2 right-2 w-4 h-4 text-amber-500 fill-current opacity-40" />
                              <p className="text-xs font-bold text-stone-700 mb-1 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-current" />
                                {t.ghotokAdviceTitle}:
                              </p>
                              <p className="text-xs md:text-sm text-stone-600 italic leading-relaxed">
                                "{matchInfo.reasonBn}"
                              </p>
                            </div>

                            {/* Candidate Professional details */}
                            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-stone-500">
                              <span className="flex items-center gap-1">
                                <Briefcase className="w-3.5 h-3.5" />
                                {lang === 'bn' ? profile.professionBn : profile.profession}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5" />
                                {lang === 'bn' ? profile.locationBn : profile.location}
                              </span>
                            </div>
                          </div>

                          {/* Right: Actions */}
                          <div className="flex-shrink-0 self-center flex md:flex-col gap-2 w-full md:w-auto">
                            <button
                              id={`btn-ghotok-view-${profile.id}`}
                              onClick={() => setSelectedProfile(profile)}
                              className="flex-grow md:flex-grow-0 py-2.5 px-4 border border-stone-300 hover:bg-stone-50 rounded-xl font-bold text-xs text-stone-700 transition-colors"
                            >
                              {t.viewProfile}
                            </button>
                            <button
                              id={`btn-ghotok-chat-${profile.id}`}
                              onClick={() => handleStartChat(profile.id)}
                              className="flex-grow md:flex-grow-0 py-2.5 px-4 bg-red-800 hover:bg-red-900 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              {t.contactMatch}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
            
          </div>
        )}

        {/* TAB 4: SHORTLIST VIEW */}
        {activeTab === 'shortlist' && (
          <div id="shortlist-section" className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-stone-800">{t.shortlistTitle}</h3>
              <p className="text-xs text-stone-500 font-medium">{t.shortlistSubtitle}</p>
            </div>

            {shortlistedIds.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {preseededProfiles
                  .filter(p => shortlistedIds.includes(p.id))
                  .map((profile) => (
                    <div 
                      key={profile.id}
                      onClick={() => setSelectedProfile(profile)}
                      className="bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col group cursor-pointer relative"
                    >
                      {/* Shortlist Icon overlay (Remove) */}
                      <button
                        id={`btn-remove-shortlist-${profile.id}`}
                        onClick={(e) => toggleShortlist(profile.id, e)}
                        className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-stone-200 shadow-sm transition-all hover:scale-110"
                      >
                        <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
                      </button>

                      {/* Header banner */}
                      <div className="h-24 bg-stone-50 border-b border-stone-100 flex items-end justify-center pb-2 relative">
                        <div className={`w-16 h-16 rounded-full border-4 border-white shadow-md flex items-center justify-center font-bold text-xl ${profile.avatarColor}`}>
                          {profile.avatarSeed}
                        </div>
                      </div>

                      {/* Profile Body */}
                      <div className="p-5 flex-grow flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="text-center">
                            <h3 className="text-md font-bold text-stone-800 group-hover:text-red-800 transition-colors">
                              {lang === 'bn' ? profile.nameBn : profile.name}
                            </h3>
                            <p className="text-xs text-stone-400 mt-0.5">
                              {profile.age} {t.yearsOld} • {profile.height} • {lang === 'bn' ? profile.religionBn : profile.religion}
                            </p>
                          </div>

                          <div className="space-y-1.5 border-t border-b border-stone-100 py-3 text-xs text-stone-600">
                            <div className="flex items-center gap-1.5">
                              <Briefcase className="w-3.5 h-3.5 text-stone-400" />
                              <span className="truncate">{lang === 'bn' ? profile.professionBn : profile.profession}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-stone-400" />
                              <span>{lang === 'bn' ? profile.locationBn : profile.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-4">
                          <button
                            id={`btn-shortlist-view-${profile.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProfile(profile);
                            }}
                            className="text-xs font-semibold py-2 px-3 border border-stone-300 rounded-xl hover:bg-stone-50 transition-colors text-stone-700 text-center"
                          >
                            {t.viewProfile}
                          </button>
                          <button
                            id={`btn-shortlist-chat-${profile.id}`}
                            onClick={(e) => handleStartChat(profile.id, e)}
                            className="text-xs font-bold py-2 px-3 bg-red-800 hover:bg-red-900 text-white rounded-xl transition-colors text-center flex items-center justify-center gap-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            {t.chatNow}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="py-16 text-center space-y-3 bg-white border border-stone-200 border-dashed rounded-3xl">
                <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                  <Heart className="w-8 h-8 text-stone-300" />
                </div>
                <p className="text-stone-500 font-semibold max-w-sm mx-auto text-sm md:text-base">
                  {t.emptyShortlist}
                </p>
                <button
                  onClick={() => setActiveTab('search')}
                  className="text-xs font-bold text-red-800 underline hover:text-red-900"
                >
                  {lang === 'bn' ? 'পাত্র-পাত্রী খুঁজতে এখানে ক্লিক করুন' : 'Browse Grooms/Brides'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: CHAT SIMULATION VIEW */}
        {activeTab === 'chat' && (
          <div id="chat-section" className="bg-white border border-stone-200 rounded-2xl shadow-sm h-[550px] overflow-hidden grid grid-cols-1 md:grid-cols-3">
            
            {/* Left Side: Match Conversations List */}
            <div className="md:col-span-1 border-r border-stone-200 flex flex-col h-full bg-stone-50/50">
              <div className="p-4 border-b border-stone-200 bg-stone-50">
                <h4 className="font-bold text-stone-700 text-sm">
                  {lang === 'bn' ? 'সক্রিয় বার্তালাপ' : 'Conversations'}
                </h4>
              </div>

              <div className="flex-grow overflow-y-auto divide-y divide-stone-200/60">
                {Object.keys(conversations).map((profileId) => {
                  const targetCand = preseededProfiles.find(p => p.id === profileId);
                  const conversation = conversations[profileId];
                  const lastMsg = conversation.messages[conversation.messages.length - 1];
                  const isActive = activeChatProfileId === profileId;

                  if (!targetCand) return null;

                  return (
                    <div
                      key={profileId}
                      id={`chat-item-${profileId}`}
                      onClick={() => setActiveChatProfileId(profileId)}
                      className={`p-4 flex items-center gap-3 cursor-pointer transition-colors ${
                        isActive ? 'bg-amber-500/10 border-l-4 border-red-800' : 'hover:bg-stone-100'
                      }`}
                    >
                      {/* Avatar */}
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${targetCand.avatarColor}`}>
                        {targetCand.avatarSeed}
                      </div>

                      {/* Content info */}
                      <div className="flex-grow overflow-hidden text-left">
                        <div className="flex justify-between items-baseline">
                          <span className="font-bold text-stone-800 text-sm truncate">
                            {lang === 'bn' ? targetCand.nameBn : targetCand.name}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 truncate mt-0.5 font-medium">
                          {lastMsg ? lastMsg.content : ''}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {Object.keys(conversations).length === 0 && (
                  <div className="p-8 text-center space-y-2 text-stone-400">
                    <MessageSquare className="w-8 h-8 mx-auto opacity-30" />
                    <p className="text-xs font-semibold">
                      {lang === 'bn' ? 'কোনো বার্তালাপ নেই' : 'No chats active yet.'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Chat Window */}
            <div className="md:col-span-2 flex flex-col h-full bg-white relative">
              {activeChatProfileId ? (
                (() => {
                  const activeCand = preseededProfiles.find(p => p.id === activeChatProfileId);
                  const activeConv = conversations[activeChatProfileId];

                  if (!activeCand || !activeConv) return null;

                  return (
                    <>
                      {/* Active Profile Header */}
                      <div className="p-4 border-b border-stone-200 bg-stone-50 flex items-center justify-between shadow-xs">
                        <div className="flex items-center gap-3 text-left">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${activeCand.avatarColor}`}>
                            {activeCand.avatarSeed}
                          </div>
                          <div>
                            <h4 className="font-bold text-stone-800 text-sm flex items-center gap-1">
                              {lang === 'bn' ? activeCand.nameBn : activeCand.name}
                              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                                {t.verifiedMatch}
                              </span>
                            </h4>
                            <p className="text-[10px] text-stone-500 font-medium leading-tight">
                              {lang === 'bn' ? activeCand.professionBn : activeCand.profession} • {lang === 'bn' ? activeCand.locationBn : activeCand.location}
                            </p>
                          </div>
                        </div>

                        <button
                          id="btn-chat-view-profile"
                          onClick={() => setSelectedProfile(activeCand)}
                          className="text-xs font-bold text-red-800 hover:underline px-3 py-1 bg-white border border-stone-200 rounded-lg shadow-2xs"
                        >
                          {t.viewProfile}
                        </button>
                      </div>

                      {/* Message History area */}
                      <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-stone-50/20">
                        {activeConv.messages.map((msg) => {
                          const isMe = msg.role === 'user';
                          return (
                            <div 
                              key={msg.id}
                              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                            >
                              <div className={`max-w-[80%] rounded-2xl p-3 shadow-2xs ${
                                isMe 
                                  ? 'bg-red-800 text-white rounded-tr-none text-right' 
                                  : 'bg-white border border-stone-200 text-stone-800 rounded-tl-none text-left'
                              }`}>
                                <p className="text-xs md:text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                <span className="text-[9px] text-stone-400 block mt-1 font-semibold">
                                  {msg.timestamp}
                                </span>
                              </div>
                            </div>
                          );
                        })}

                        {/* Typing indicator */}
                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="bg-stone-100 text-stone-500 rounded-2xl rounded-tl-none p-3 border border-stone-200 text-xs italic flex items-center gap-1.5 shadow-2xs">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-stone-500" />
                              <span>{activeCand.name} {t.typing}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Input Bar */}
                      <form onSubmit={handleSendMessage} className="p-3 border-t border-stone-200 flex gap-2 bg-stone-50">
                        <input
                          id="chat-input"
                          type="text"
                          value={inputMessage}
                          onChange={(e) => setInputMessage(e.target.value)}
                          placeholder={t.typeMsgPlaceholder}
                          className="flex-grow p-2.5 bg-white border border-stone-300 rounded-xl text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-red-800 placeholder-stone-400"
                        />
                        <button
                          id="btn-chat-send"
                          type="submit"
                          disabled={!inputMessage.trim() || isTyping}
                          className="bg-red-800 hover:bg-red-900 text-white p-2.5 rounded-xl font-bold text-sm transition-all shadow-xs flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span className="hidden sm:inline">{t.sendBtn}</span>
                        </button>
                      </form>
                    </>
                  );
                })()
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-3 bg-stone-50/10">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
                    <MessageSquare className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-stone-700 text-md">{t.chatTitle}</h4>
                  <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
                    {t.noActiveChat}
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-8 px-4 text-center border-t border-stone-800 mt-12">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex justify-center items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-700 animate-pulse"></div>
            <span className="text-sm font-serif font-bold text-stone-300">{t.appName}</span>
          </div>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            {lang === 'bn' 
              ? 'নিরাপদ এবং মর্যাদাপূর্ণ বাঙালি পারিবারিক মেলবন্ধনের নির্ভরযোগ্য বিশ্বস্ত মাধ্যম। সর্বস্বত্ব সংরক্ষিত ২০২৬ পরিণয়।' 
              : 'The trusted platform for secure, respectable, and traditional family alliances. Copyright 2026 Parinoy.'}
          </p>
        </div>
      </footer>

      {/* DETAIL MODAL (Overlay) */}
      {selectedProfile && (
        <div id="profile-modal" className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header banner */}
            <div className="h-36 bg-gradient-to-br from-red-800/10 to-amber-500/10 border-b border-stone-100 p-6 flex justify-between items-end relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 to-amber-500/5"></div>
              
              <div className="flex items-center gap-4 relative z-10">
                <div className={`w-20 h-20 rounded-full border-4 border-white shadow-md flex items-center justify-center font-bold text-2xl ${selectedProfile.avatarColor}`}>
                  {selectedProfile.avatarSeed}
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-stone-800">
                    {lang === 'bn' ? selectedProfile.nameBn : selectedProfile.name}
                  </h3>
                  <p className="text-xs text-stone-500 font-medium">
                    {selectedProfile.age} {t.yearsOld} • {selectedProfile.height} • {lang === 'bn' ? selectedProfile.religionBn : selectedProfile.religion}
                  </p>
                </div>
              </div>

              {/* Heart Shortlist toggle on details */}
              <button
                id="btn-modal-shortlist"
                onClick={() => toggleShortlist(selectedProfile.id)}
                className="p-3 rounded-full bg-white border border-stone-200 shadow-sm transition-all hover:scale-110 relative z-10 active:scale-95"
              >
                <Heart 
                  className={`w-6 h-6 ${
                    shortlistedIds.includes(selectedProfile.id) ? 'text-rose-600 fill-rose-600' : 'text-stone-400'
                  }`} 
                />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-6 text-left">
              {/* About section */}
              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-red-800 flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {lang === 'bn' ? 'ব্যক্তিগত পরিচিতি' : 'About Me'}
                </h4>
                <p className="text-sm text-stone-600 leading-relaxed italic bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  " {lang === 'bn' ? selectedProfile.bioBn : selectedProfile.bio} "
                </p>
              </div>

              {/* Profile specifications grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm border-t border-b border-stone-100 py-5">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Briefcase className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase font-bold">{lang === 'bn' ? 'পেশা' : 'Profession'}</span>
                      <span className="font-semibold text-stone-700">{lang === 'bn' ? selectedProfile.professionBn : selectedProfile.profession}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase font-bold">{t.eduQualification}</span>
                      <span className="font-semibold text-stone-700">{lang === 'bn' ? selectedProfile.educationBn : selectedProfile.education}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <DollarSign className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase font-bold">{t.annualIncome}</span>
                      <span className="font-semibold text-stone-700">{lang === 'bn' ? selectedProfile.incomeBn : selectedProfile.income}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase font-bold">{t.nativePlace}</span>
                      <span className="font-semibold text-stone-700">{lang === 'bn' ? selectedProfile.locationBn : selectedProfile.location}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase font-bold">{t.heightLabel}</span>
                      <span className="font-semibold text-stone-700">{selectedProfile.height}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Globe className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-stone-400 uppercase font-bold">{t.religionLabel}</span>
                      <span className="font-semibold text-stone-700">{lang === 'bn' ? selectedProfile.religionBn : selectedProfile.religion}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Family and expectation cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  <h5 className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-red-800" />
                    {t.familyBg}
                  </h5>
                  <p className="text-xs text-stone-600 leading-relaxed font-medium">
                    {lang === 'bn' ? selectedProfile.familyBackgroundBn : selectedProfile.familyBackground}
                  </p>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  <h5 className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
                    {t.expectations}
                  </h5>
                  <p className="text-xs text-stone-600 leading-relaxed font-medium">
                    {lang === 'bn' ? selectedProfile.expectationsBn : selectedProfile.expectations}
                  </p>
                </div>
              </div>

              {/* Hobbies list */}
              <div className="space-y-2">
                <h5 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  {t.hobbies}
                </h5>
                <div className="flex flex-wrap gap-2">
                  {(lang === 'bn' ? selectedProfile.hobbiesBn : selectedProfile.hobbies).map((hobby, i) => (
                    <span 
                      key={i}
                      className="bg-amber-100 text-amber-900 border border-amber-200 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1"
                    >
                      <Coffee className="w-3 h-3 text-amber-700" />
                      {hobby}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal footer / Actions */}
              <div className="flex gap-3 border-t border-stone-100 pt-6">
                <button
                  id="btn-modal-close"
                  onClick={() => setSelectedProfile(null)}
                  className="flex-grow py-3 px-4 border border-stone-300 hover:bg-stone-50 text-stone-700 text-sm font-bold rounded-xl transition-colors shadow-2xs"
                >
                  {t.closeBtn}
                </button>
                <button
                  id="btn-modal-chat"
                  onClick={() => handleStartChat(selectedProfile.id)}
                  className="flex-grow py-3 px-4 bg-red-800 hover:bg-red-900 text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  {t.chatNow}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
