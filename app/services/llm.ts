import OpenAI from 'openai';

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY || 'dummy-key-for-build',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
}

export interface RemixPrompt {
  content: string;
  format: string;
  tone: string;
  extractedSection?: string;
}

const FORMAT_INSTRUCTIONS = {
  'farcaster-post': 'Create a concise, engaging Farcaster post (max 280 characters). Include relevant emojis and make it shareable.',
  'twitter-thread': 'Create a Twitter thread (3-5 tweets, each max 280 characters). Number each tweet and use engaging hooks.',
  'linkedin-update': 'Create a professional LinkedIn post (max 1300 characters). Include business insights and call-to-action.',
  'blog-summary': 'Create a comprehensive blog summary with key points, insights, and takeaways. Use bullet points.',
  'email-snippet': 'Create email-friendly content with clear subject line suggestion and concise, actionable content.',
};

const TONE_INSTRUCTIONS = {
  'casual': 'Use relaxed, conversational language. Be approachable and friendly.',
  'professional': 'Use business-appropriate language. Be clear, confident, and authoritative.',
  'technical': 'Use precise, detailed language. Include specific terminology and be comprehensive.',
  'witty': 'Use humor, wordplay, and clever observations. Be entertaining while informative.',
  'persuasive': 'Use compelling arguments and emotional appeals. Focus on benefits and outcomes.',
  'friendly': 'Use warm, welcoming language. Be helpful and encouraging.',
};

export async function remixContent({
  content,
  format,
  tone,
  extractedSection,
}: RemixPrompt): Promise<string> {
  const contentToProcess = extractedSection || content;
  
  const formatInstruction = FORMAT_INSTRUCTIONS[format as keyof typeof FORMAT_INSTRUCTIONS] || 'Reformat the content appropriately.';
  const toneInstruction = TONE_INSTRUCTIONS[tone as keyof typeof TONE_INSTRUCTIONS] || 'Use an appropriate tone.';

  const prompt = `
You are ContentSynth AI, an expert content remixer. Your task is to transform the given content according to specific format and tone requirements.

CONTENT TO REMIX:
${contentToProcess}

FORMAT REQUIREMENT:
${formatInstruction}

TONE REQUIREMENT:
${toneInstruction}

INSTRUCTIONS:
1. Extract the key message and value from the original content
2. Adapt it to the specified format while maintaining the core message
3. Apply the requested tone consistently throughout
4. Ensure the output is platform-appropriate and engaging
5. If content is from a URL or article, focus on the most valuable insights
6. Make it actionable and shareable

OUTPUT ONLY THE REMIXED CONTENT - NO EXPLANATIONS OR METADATA.
`;

  try {
    const openai = getOpenAIClient();
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are ContentSynth AI, a professional content remixer that transforms content for different platforms and audiences. Always output only the requested content without explanations.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 800,
    });

    const remixedContent = response.choices[0]?.message?.content?.trim();
    
    if (!remixedContent) {
      throw new Error('No content generated');
    }

    return remixedContent;
  } catch (error) {
    console.error('LLM API error:', error);
    throw new Error('Failed to remix content. Please try again.');
  }
}
