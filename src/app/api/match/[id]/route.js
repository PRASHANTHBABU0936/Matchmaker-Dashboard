import { NextResponse } from 'next/server';
import profiles from '@/data/profiles.json';
import OpenAI from 'openai';

export async function GET(request, { params }) {
  const { id } = await params;
  const customer = profiles.find(p => p.id === id);

  if (!customer) {
    return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
  }

  // Basic Match Filtering Logic
  const customerAge = new Date().getFullYear() - new Date(customer.dateOfBirth).getFullYear();
  const customerIncome = customer.incomeValue;
  const customerHeight = customer.height;

  let pool = profiles.filter(p => p.gender !== customer.gender && p.id !== customer.id);

  if (customer.gender === 'Male') {
    // Male matching logic: women who are younger, earn less, shorter, and matching views on children
    pool = pool.filter(p => {
      const pAge = new Date().getFullYear() - new Date(p.dateOfBirth).getFullYear();
      if (pAge >= customerAge) return false;
      if (p.height >= customerHeight) return false;
      if (p.incomeValue >= customerIncome) return false;
      if (customer.wantKids !== 'Maybe' && p.wantKids !== 'Maybe' && p.wantKids !== customer.wantKids) return false;
      return true;
    });
  } else {
    // Female matching logic: men who are older/same age, taller, earn same/more, compatible diet/relocation
    pool = pool.filter(p => {
      const pAge = new Date().getFullYear() - new Date(p.dateOfBirth).getFullYear();
      if (pAge < customerAge) return false;
      if (p.height < customerHeight) return false;
      if (p.incomeValue < customerIncome) return false;
      
      // Strict filters for diet if Jain/Veg
      if (customer.diet === 'Jain' && p.diet !== 'Jain') return false;
      if (customer.diet === 'Veg' && p.diet === 'Non-Veg') return false;
      
      return true;
    });
  }

  // Get Top 3 matches
  const topMatches = pool.slice(0, 3);

  // Fallback AI generation if API key is missing
  if (!process.env.OPENAI_API_KEY) {
    const formattedMatches = topMatches.map(m => ({
      ...m,
      score: Math.floor(Math.random() * 3) + 7, // 7 to 9
      explanation: `Mock AI: High Potential Match. ${m.firstName} matches your basic criteria. They are ${m.designation} and share similar views on lifestyle.`,
      emailDraft: `Hi ${customer.firstName},\n\nI have found a great match for you! Meet ${m.firstName}, a ${m.designation} based in ${m.city}. \n\nThey have a similar lifestyle and values. Let me know if you want an introduction.\n\nBest,\nMatchmaker`
    }));
    return NextResponse.json({ matches: formattedMatches });
  }

  // Real OpenAI Integration
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const enrichedMatches = await Promise.all(topMatches.map(async (m) => {
    try {
      const prompt = `
      You are an expert Indian Matchmaker AI. 
      Customer: ${customer.firstName}, ${customerAge}yo ${customer.gender}, ${customer.designation}, Height: ${customer.height}cm, Income: ${customer.income}. Diet: ${customer.diet}, Family: ${customer.familyType}.
      Match Candidate: ${m.firstName}, ${new Date().getFullYear() - new Date(m.dateOfBirth).getFullYear()}yo ${m.gender}, ${m.designation}, Height: ${m.height}cm, Income: ${m.income}. Diet: ${m.diet}, Family: ${m.familyType}.

      Provide a JSON output with:
      1. "score": A compatibility score from 1 to 10 (int)
      2. "explanation": A 2-sentence explanation of why they are a good match based on the provided attributes.
      3. "emailDraft": A short, personalized email draft to the Customer introducing the Match Candidate. Include specific shared traits. Keep it under 50 words.
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const aiData = JSON.parse(response.choices[0].message.content);
      return {
        ...m,
        score: aiData.score,
        explanation: aiData.explanation,
        emailDraft: aiData.emailDraft,
      };
    } catch (err) {
      console.error('OpenAI error', err);
      return {
        ...m,
        score: 7,
        explanation: "AI matching temporarily unavailable. This is a fallback explanation.",
        emailDraft: `Hi ${customer.firstName}, check out ${m.firstName}'s profile!`
      };
    }
  }));

  // Sort by score
  enrichedMatches.sort((a, b) => b.score - a.score);

  return NextResponse.json({ matches: enrichedMatches });
}
