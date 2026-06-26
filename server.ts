import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { preseededProfiles, MatrimonyProfile } from './src/profilesData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Initialize Gemini client safely (lazy loaded & error-guarded)
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (GEMINI_API_KEY && GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
  try {
    ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    console.log('Gemini API client initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize Gemini API client:', err);
  }
} else {
  console.log('GEMINI_API_KEY not configured or placeholder detected. Running in resilient fallback mode.');
}

// 1. Matchmaker Consultation Endpoint
app.post('/api/matchmaker', async (req, res) => {
  try {
    const { userProfile, targetGender } = req.body;

    if (!userProfile) {
      return res.status(400).json({ error: 'User profile is required.' });
    }

    // Filter profiles by target gender
    const candidates = preseededProfiles.filter(p => p.gender === targetGender);

    if (ai) {
      try {
        // Build prompt for Gemini
        const systemPrompt = `You are "AI Ghotok" (আইটি ঘটক) - an extremely wise, charming, and highly skilled traditional Bengali wedding matchmaker. 
Your goal is to analyze a user's personal profile and compare it with our database of grooms/brides (candidates) to find the best matches.
You must assess their compatibility based on age, religion, height, location, education, income, hobbies, and mutual expectations.

Provide a compatibility score (0-100) for EACH of the candidate profiles and write a highly personalized matchmaking advice note in beautiful Bengali (with occasional warm English words, as typical in modern Bengali conversations).
Make your tone encouraging, humorous, culturally authentic (using traditional blessings like "শুভ মহরত", "সোনায় সোহাগা"), and highly insightful.

IMPORTANT: You MUST return the result in STRICT JSON format matching this schema exactly:
{
  "matches": [
    {
      "profileId": "candidate-id-here",
      "score": 85,
      "reasonBn": "এখানে চমৎকার বাংলা ভাষায় পরামর্শ লিখুন। উদাহরণস্বরূপ: 'তোমাদের দুজনেরই চা পানের অভ্যাস আর পাহাড়ে ঘুরে বেড়ানোর শখ মিলে গেছে। এটি সোনায় সোহাগা!'"
    }
  ]
}
Make sure the "reasonBn" is 2-3 sentences, pointing out concrete shared connections (e.g. tech profession, shared hobbies, same hometown, or aligned expectations). Ensure JSON syntax is valid.`;

        const userContext = `User Profile:
- Name: ${userProfile.name}
- Gender: ${userProfile.gender}
- Age: ${userProfile.age}
- Height: ${userProfile.height}
- Location: ${userProfile.location}
- Profession: ${userProfile.profession}
- Religion: ${userProfile.religion}
- Education: ${userProfile.education}
- Income: ${userProfile.income}
- Hobbies: ${userProfile.hobbies?.join(', ')}
- Bio: ${userProfile.bio}
- Partner Expectations: ${userProfile.expectations}

Candidate Profiles to match against:
${candidates.map(c => `ID: ${c.id}
- Name: ${c.name} (${c.nameBn})
- Age: ${c.age}
- Height: ${c.height}
- Location: ${c.location}
- Profession: ${c.profession}
- Religion: ${c.religion}
- Education: ${c.education}
- Income: ${c.income}
- Hobbies: ${c.hobbies.join(', ')}
- Bio: ${c.bio}
- Partner Expectations: ${c.expectations}`).join('\n\n')}

Analyze all candidates. Return compatibility scores and tailored matchmaking notes in JSON format.`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: userContext,
          config: {
            systemInstruction: systemPrompt,
            responseMimeType: 'application/json',
          }
        });

        const textResponse = response.text || '';
        const parsedData = JSON.parse(textResponse);
        
        return res.json(parsedData);
      } catch (geminiError) {
        console.error('Gemini Matchmaker call failed, falling back to rule-based matchmaking:', geminiError);
        // Fall through to rule-based fallback
      }
    }

    // Rule-based Fallback Matchmaker
    const fallbackMatches = candidates.map(c => {
      let score = 55; // base score

      // Religion match
      if (userProfile.religion?.toLowerCase() === c.religion?.toLowerCase()) {
        score += 20;
      }

      // Age difference check (preferred within 5 years)
      const ageDiff = Math.abs((userProfile.age || 26) - c.age);
      if (ageDiff <= 2) score += 15;
      else if (ageDiff <= 4) score += 10;
      else if (ageDiff <= 6) score += 5;

      // Location match (same city or same country)
      const userLoc = (userProfile.location || '').toLowerCase();
      const candLoc = c.location.toLowerCase();
      if (userLoc.includes(c.location.split(',')[0].toLowerCase())) {
        score += 15;
      } else if ((userLoc.includes('bangladesh') && candLoc.includes('bangladesh')) || (userLoc.includes('india') && candLoc.includes('india'))) {
        score += 8;
      }

      // Profession / Tech alignment
      const userProf = (userProfile.profession || '').toLowerCase();
      const candProf = c.profession.toLowerCase();
      if ((userProf.includes('engineer') || userProf.includes('software') || userProf.includes('tech') || userProf.includes('developer') || userProf.includes('ux') || userProf.includes('design')) && 
          (candProf.includes('engineer') || candProf.includes('software') || candProf.includes('tech') || candProf.includes('developer') || candProf.includes('ux') || candProf.includes('design'))) {
        score += 10;
      } else if ((userProf.includes('doctor') || userProf.includes('dentist') || userProf.includes('medical') || userProf.includes('health')) && 
                 (candProf.includes('doctor') || candProf.includes('dentist') || candProf.includes('medical') || candProf.includes('health'))) {
        score += 12;
      }

      // Shared Hobbies calculation
      const userHobbies: string[] = userProfile.hobbies || [];
      const sharedHobbies = userHobbies.filter(h => c.hobbies.some(ch => ch.toLowerCase().includes(h.toLowerCase()) || h.toLowerCase().includes(ch.toLowerCase())));
      score += Math.min(sharedHobbies.length * 5, 15);

      // Max score cap at 98%
      score = Math.min(score, 98);

      // Construct a beautiful personalized reason based on matched aspects
      let reasonBn = '';
      if (userProfile.religion?.toLowerCase() === c.religion?.toLowerCase()) {
        reasonBn += `আপনাদের দুজনেরই ধর্মীয় বিশ্বাস (${c.religionBn}) ও মূল্যবোধ মিলে গেছে। `;
      }

      if (sharedHobbies.length > 0) {
        reasonBn += `সবচেয়ে মজার বিষয় হলো, আপনাদের উভয়ের শখের মধ্যেই মিল রয়েছে! বিশেষ করে ${sharedHobbies.slice(0, 2).join(' ও ')} নিয়ে আপনারা দারুণ কিছু সময় কাটাতে পারবেন। `;
      } else {
        reasonBn += `আপনাদের উভয়ের জীবনমুখী ও গোছানো দৃষ্টিভঙ্গি খুবই প্রশংসনীয়। `;
      }

      if (candProf.includes('engineer') && userProf.includes('tech')) {
        reasonBn += `আপনারা দুজনেই প্রযুক্তি জগতের মানুষ, তাই কাজের পরিধি ও ব্যস্ততা একে অপরকে খুব সহজে অনুধাবন করতে পারবেন। এটি আপনাদের বন্ধনকে শক্তিশালী করবে!`;
      } else {
        reasonBn += `সব মিলিয়ে ঘটক মশাইয়ের পরামর্শ অনুযায়ী এই পাত্রী/পাত্র আপনার জন্য চমৎকার ও সোনায় সোহাগা একটি ম্যাচ হতে পারে! শুভ মহরত দেখে যোগাযোগ করতে পারেন।`;
      }

      return {
        profileId: c.id,
        score,
        reasonBn
      };
    });

    // Sort by highest score
    fallbackMatches.sort((a, b) => b.score - a.score);

    return res.json({ matches: fallbackMatches });

  } catch (error) {
    console.error('Error in /api/matchmaker:', error);
    res.status(500).json({ error: 'Internal server error in matchmaking.' });
  }
});

// 2. Chat Simulation Endpoint with Matches
app.post('/api/chat', async (req, res) => {
  try {
    const { profileId, messageHistory, userProfile } = req.body;

    if (!profileId || !messageHistory) {
      return res.status(400).json({ error: 'Profile ID and message history are required.' });
    }

    // Find candidate details
    const candidate = preseededProfiles.find(p => p.id === profileId);
    if (!candidate) {
      return res.status(404).json({ error: 'Profile not found.' });
    }

    if (ai) {
      try {
        const systemPrompt = `You are ${candidate.name} (${candidate.nameBn}), a ${candidate.age} year old ${candidate.religion} ${candidate.gender === 'male' ? 'groom (পাত্র)' : 'bride (পাত্রী)'} living in ${candidate.location}.
Your profession is ${candidate.profession}, educational qualification is ${candidate.education}, and income is ${candidate.income}.
Your personal bio: ${candidate.bio}
Your family background: ${candidate.familyBackground}
Your partner expectations: ${candidate.expectations}
Your hobbies include: ${candidate.hobbies.join(', ')}

You have matched with the user on a traditional and highly respected Bengali matrimonial application named "Parinoy".
The user's profile details are:
- Name: ${userProfile?.name || 'User'}
- Age: ${userProfile?.age || 'similar age'}
- Profession: ${userProfile?.profession || 'Professional'}
- Location: ${userProfile?.location || 'Nearby'}
- Bio: ${userProfile?.bio || ''}

CRITICAL RULES:
1. Speak as ${candidate.name} directly. Respond to the user's latest message in a polite, humble, respectful, and family-oriented manner.
2. Maintain character strictly. Do NOT state that you are an AI or a language model.
3. Use a natural blend of Bengali and English (Benglish) or pure Bengali/English, matching the user's style. Be welcoming and genuine.
4. Keep answers short and human-like (2 to 3 sentences maximum, or about 40-60 words).
5. Gently ask relevant questions as a potential partner (about their career, favorite food, hobbies, family, values, or ideas on life) to simulate an interactive wedding matchmaking conversation.`;

        // Format message history for @google/genai SDK
        // Map roles to 'user' or 'model'
        const contents = messageHistory.map((m: any) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents,
          config: {
            systemInstruction: systemPrompt,
            maxOutputTokens: 200,
            temperature: 0.7,
          }
        });

        const reply = response.text || '';
        return res.json({ reply: reply.trim() });

      } catch (geminiError) {
        console.error('Gemini Chat call failed, falling back to rule-based chat simulation:', geminiError);
        // Fall through to fallback replies
      }
    }

    // Resilient fallback conversational engine
    const latestUserMessage = messageHistory[messageHistory.length - 1]?.content || '';
    const userMsgClean = latestUserMessage.toLowerCase();

    let reply = '';
    
    // Simple greeting matching
    if (userMsgClean.includes('hello') || userMsgClean.includes('hi') || userMsgClean.includes('আসসালামু আলাইকুম') || userMsgClean.includes('নমস্কার') || userMsgClean.includes('কেমন আছেন') || userMsgClean.includes('kemon achen')) {
      reply = `নমস্কার/সালাম! আমি ${candidate.nameBn} বলছি। আমাদের প্রোফাইল ম্যাচ হওয়াতে আমি খুব খুশি হয়েছি। আপনার সাথে পরিচিত হতে পেরে বেশ ভালো লাগছে। আপনি কেমন আছেন এবং এখন কোথায় কর্মরত আছেন?`;
    } else if (userMsgClean.includes('পেশা') || userMsgClean.includes('job') || userMsgClean.includes('কাজ') || userMsgClean.includes('work') || userMsgClean.includes('profession') || userMsgClean.includes('ইঞ্জিনিয়ার') || userMsgClean.includes('ডাক্তার')) {
      reply = `আমি মূলত ${candidate.professionBn} হিসেবে কাজ করছি। কাজটি আমি খুব উপভোগ করি, যদিও মাঝেমধ্যে বেশ ব্যস্ততা থাকে। আপনার কর্মক্ষেত্র এবং অফিসের কাজের চাপ কেমন থাকে?`;
    } else if (userMsgClean.includes('পরিবার') || userMsgClean.includes('family') || userMsgClean.includes('বাবা') || userMsgClean.includes('মা') || userMsgClean.includes('parents')) {
      reply = `আমার পরিবার আমাদের কাছে অনেক বড় শক্তির জায়গা। ${candidate.familyBackgroundBn} আমরা বিশ্বাস করি পারস্পরিক বন্ধন ও শ্রদ্ধাবোধে। আপনার পরিবার নিয়ে কিছু শুনতে পারলে খুব ভালো লাগতো।`;
    } else if (userMsgClean.includes('শখ') || userMsgClean.includes('hobby') || userMsgClean.includes('hobbies') || userMsgClean.includes('ঘুরতে') || userMsgClean.includes('গান') || userMsgClean.includes('রান্না') || userMsgClean.includes('travel')) {
      reply = `আমার শখের তালিকায় রয়েছে ${candidate.hobbiesBn.slice(0, 3).join(', ')}। অবসর সময়ে এগুলো করতে দারুণ লাগে। আপনার ছুটির দিনগুলো সাধারণত কীভাবে কাটে? কোনো বিশেষ শখ আছে কি?`;
    } else if (userMsgClean.includes('বিয়ে') || userMsgClean.includes('marriage') || userMsgClean.includes('partner') || userMsgClean.includes('expectations') || userMsgClean.includes('আশা')) {
      reply = `বিয়ে নিয়ে আমি মনে করি দুজনের বোঝাপড়াটা সবচেয়ে জরুরি। আমার প্রত্যাশা হলো: ${candidate.expectationsBn}। আপনি জীবনসঙ্গী নির্বাচনের ক্ষেত্রে কোন বিষয়গুলোকে সবচেয়ে বেশি গুরুত্ব দেন?`;
    } else {
      // Default conversational follow-ups
      const generalReplies = [
        `আপনার কথাগুলো শুনে খুব ভালো লাগলো। বিয়ে এবং ভবিষ্যতের পথচলা নিয়ে আপনার চিন্তা ভাবনাগুলো বেশ পরিপক্ব। অবসর সময়ে আপনি সাধারণত কী করতে পছন্দ করেন?`,
        `সুন্দর উত্তরের জন্য ধন্যবাদ। আমি মনে করি একটি সুখী দাম্পত্য জীবনের মূল ভিত্তি হলো বন্ধুত্ব ও খোলামেলা আলোচনা। আপনার পরিবার ও বন্ধুমহলে আপনার প্রিয় কাজগুলো কী কী?`,
        `খুবই সুন্দর কথা! আপনার সাথে কথা বলে বোঝা যাচ্ছে আপনি সম্পর্ককে অনেক মূল্য দেন। আপনার ভবিষ্যৎ পরিকল্পনা এবং ক্যারিয়ার লক্ষ্য নিয়ে কিছু জানতে পারলে ভালো হতো।`,
        `আপনার মতামতটি আমার দারুণ লেগেছে। আমার জীবন নিয়েও আমি এভাবেই ভাবি। ঢাকা/কলকাতার ব্যস্ত জীবনের বাইরে ছুটির দিনে আপনি শান্তিতে সময় কাটাতে কোন জায়গায় যেতে পছন্দ করেন?`
      ];
      // pick reply based on history length to simulate progression
      const index = Math.min(Math.floor(messageHistory.length / 2), generalReplies.length - 1);
      reply = generalReplies[index];
    }

    return res.json({ reply });

  } catch (error) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({ error: 'Internal server error in chat simulation.' });
  }
});

// Serve frontend assets
const isProd = process.env.NODE_ENV === 'production';
if (!isProd) {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://0.0.0.0:${PORT} in ${isProd ? 'production' : 'development'} mode`);
});
