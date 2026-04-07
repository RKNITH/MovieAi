# 🎬 CineAI — Intelligent Movie Search

A modern, fully responsive movie search web application powered by **Google Gemini AI**.  
Search any movie and get rich details including a **हिंदी सारांश (Hindi Summary)** — instantly.

---

## ✨ Features

- 🔍 **AI-Powered Search** — Uses Google Gemini 1.5 Flash for intelligent movie data
- 🇮🇳 **Hindi Summary** — Every result includes a short Hindi plot summary
- 🎨 **Dark Cinematic UI** — Film-grain overlay, gold accents, smooth animations
- 📱 **Mobile-First** — Fully responsive with Tailwind CSS
- ⚡ **Fast** — Vite + React for blazing-fast frontend
- 🛡️ **Error Handling** — Empty input, invalid movies, API failures all handled gracefully
- 🎞️ **Framer Motion** — Staggered reveals, skeleton loading, smooth transitions

---

## 🧱 Tech Stack

| Layer     | Technology                         |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS, Framer Motion, Axios |
| Backend   | Node.js, Express.js (ES Modules)   |
| AI        | Google Gemini 1.5 Flash API        |
| Deploy    | Vercel (Frontend + Backend)        |

---

## 📁 Project Structure

```
movie-app/
├── frontend/               # React + Vite app
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # API utility
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── vercel.json
│   └── package.json
│
└── backend/                # Node.js + Express API
    ├── routes/             # Express routes
    ├── controllers/        # Request handlers
    ├── services/           # Gemini API service
    ├── server.js
    ├── .env
    ├── vercel.json
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

---

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Create/edit `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev    # development (nodemon)
npm start      # production
```

---

### 2. Setup Frontend

```bash
cd frontend
npm install
```

Create/edit `.env`:
```env
VITE_API_URL=http://localhost:5000
```

Start frontend:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) 🎉

---

## ☁️ Deployment on Vercel

### Backend

1. Push `backend/` folder to GitHub
2. Import into [Vercel](https://vercel.com)
3. Set environment variables:
   - `GEMINI_API_KEY` → your Gemini key
   - `FRONTEND_URL` → your deployed frontend URL
4. Deploy

### Frontend

1. Push `frontend/` folder to GitHub
2. Import into Vercel
3. Set environment variables:
   - `VITE_API_URL` → your deployed backend URL (e.g. `https://your-api.vercel.app`)
4. Deploy

---

## 🔌 API Reference

### `POST /api/movie/search`

**Request:**
```json
{ "movieName": "Inception" }
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Inception",
    "year": "2010",
    "director": "Christopher Nolan",
    "cast": ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page", "Tom Hardy"],
    "genre": ["Sci-Fi", "Action", "Thriller"],
    "imdbRating": "8.8/10",
    "language": "English",
    "country": "USA/UK",
    "runtime": "148 min",
    "storyline": "A thief who steals...",
    "hindiSummary": "इंसेप्शन एक...",
    "interestingFacts": ["Fact 1", "Fact 2", "Fact 3"],
    "awards": "4 Academy Awards...",
    "tagline": "Your mind is the scene of the crime."
  }
}
```

**Error Response:**
```json
{ "error": "Movie not found. Please check the movie name and try again." }
```

---

## 🎨 UI Highlights

- **Film grain texture** — subtle CSS SVG overlay for cinematic feel
- **Animated film strips** — decorative side panels
- **Skeleton loading** — smooth shimmer placeholders while fetching
- **Gold IMDb badge** — color-coded by rating quality
- **Hindi block** — prominently styled with Indian flag emoji

---

## 📝 Environment Variables

### Backend `.env`
| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `PORT` | Server port (default: 5000) |
| `FRONTEND_URL` | Allowed CORS origin |

### Frontend `.env`
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

---

## 🤝 Contributing

Pull requests are welcome! Please open an issue first to discuss what you'd like to change.

---

## 📄 License

MIT © 2024 CineAI

---

> Built with ❤️ using React, Node.js & Google Gemini AI
