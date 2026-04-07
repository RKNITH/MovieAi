import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const fetchMovieDetails = async (movieName) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }

  const maxTokens = parseInt(process.env.GEMINI_MAX_TOKENS) || 8192;

  const model = genAI.getGenerativeModel(
    { model: "gemini-flash-latest" },
    { timeout: 60000 } // 60 second request timeout
  );

  const prompt = `
You are a movie database expert. Provide detailed information about the movie titled: "${movieName}".

Respond ONLY with a valid JSON object (no markdown, no code blocks, no extra text) using exactly this structure:

{
  "title": "Official movie title",
  "year": "Release year (e.g., 2010)",
  "director": "Director's full name",
  "cast": ["Actor 1", "Actor 2", "Actor 3", "Actor 4"],
  "genre": ["Genre 1", "Genre 2"],
  "imdbRating": "Approximate IMDb rating out of 10 (e.g., 8.5/10)",
  "language": "Original language",
  "country": "Country of origin",
  "runtime": "Duration (e.g., 148 min)",
  "storyline": "A detailed 3-4 sentence plot summary without major spoilers.",
  "hindiSummary": "फिल्म का एक संक्षिप्त और सरल हिंदी सारांश (5 वाक्य में)।",
  "interestingFacts": [
    "Interesting fact 1 about the movie",
    "Interesting fact 2 about the movie",
    "Interesting fact 3 about the movie"
  ],
  "awards": "Notable awards or nominations summary",
  "tagline": "Official movie tagline if known"  
}

If the movie "${movieName}" does not exist or is completely unrecognizable, respond with:
{ "error": "Movie not found. Please check the movie name and try again." }

Do not include any text outside the JSON object. No markdown, no backticks, no code fences.
`;

  const generationConfig = {
    maxOutputTokens: maxTokens,
    temperature: 0.7,
    topP: 0.9,
  };

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
    });

    const response = await result.response;
    let text = response.text().trim();

    // Strip any markdown code fences if present
    text = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();

    const parsed = JSON.parse(text);

    if (parsed.error) {
      throw new Error(parsed.error);
    }

    return parsed;
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error("Failed to parse movie data from AI. Please try again.");
    }
    throw err;
  }
};