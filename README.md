# Portfolio Website + AI Chatbot

## 1) Install dependencies
npm install

## 2) Configure environment
Copy `.env.example` to `.env` and set your OpenAI key.

## 3) Run backend chatbot API
npm run server

## 4) Run frontend
In a second terminal:
npm run dev

Frontend: http://localhost:5173
Chat API: http://localhost:8787/api/chat

## Vercel deployment
1. Push this project to GitHub.
2. Import the repo in Vercel.
3. Add environment variable in Vercel project settings:
   - `OPENAI_API_KEY=your_openai_key`
4. Deploy.

Notes:
- In production on Vercel, chatbot requests use `"/api/chat"` via `api/chat.js`.
- Locally, Vite proxies `"/api"` to `http://localhost:8787`, so continue using:
  - `npm run server`
  - `npm run dev`
