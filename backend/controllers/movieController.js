import { fetchMovieDetails } from "../services/geminiService.js";

export const searchMovie = async (req, res) => {
  const { movieName } = req.body;

  if (!movieName || movieName.trim() === "") {
    return res.status(400).json({ error: "Movie name is required." });
  }

  if (movieName.trim().length < 2) {
    return res.status(400).json({ error: "Please enter a valid movie name (at least 2 characters)." });
  }

  try {
    const movieData = await fetchMovieDetails(movieName.trim());
    return res.status(200).json({ success: true, data: movieData });
  } catch (error) {
    console.error("Controller error:", error.message);

    if (error.message.includes("not found") || error.message.includes("invalid")) {
      return res.status(404).json({ error: error.message });
    }

    return res.status(500).json({ error: "Failed to fetch movie details. Please try again." });
  }
};
