import { GoogleGenAI, Type } from "@google/genai";
import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

// Define an interface for the expected JSON response from Gemini
interface WordDefinition {
  definition: string;
  sentence: string;
}

const handler: Handler = async (event: HandlerEvent, context: HandlerContext) => {
  // 1. Check for the correct method and body
  if (event.httpMethod !== 'POST' || !event.body) {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  // 2. Securely get the API key from environment variables
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "API key is not configured." }),
    };
  }
  
  const ai = new GoogleGenAI({ apiKey });

  try {
    // 3. Parse the incoming word from the request body
    const { word } = JSON.parse(event.body);
    if (!word || typeof word !== 'string') {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: "Invalid 'word' provided in request body." }),
        };
    }

    const prompt = `Geef een eenvoudige definitie en een voorbeeldzin voor het Nederlandse woord "${word}". De doelgroep zijn mensen die Nederlands leren. De definitie moet makkelijk te begrijpen zijn.`;

    // 4. Call the Gemini API from the secure server environment
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingBudget: 0 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              definition: {
                type: Type.STRING,
                description: "Een eenvoudige definitie van het woord.",
              },
              sentence: {
                type: Type.STRING,
                description: "Een duidelijke voorbeeldzin met het woord erin.",
              },
            },
          },
        },
      });
  
    const jsonText = response.text.trim();
    const parsed: WordDefinition = JSON.parse(jsonText);

    // 5. Return the successful response to the frontend
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(parsed),
    };

  } catch (error) {
    console.error("Error in Netlify function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to get definition from Gemini API." }),
    };
  }
};

export { handler };