# 🏥 InstaCare AI Chatbot

An AI-powered home healthcare service recommendation chatbot built with React and Claude AI.

## ✨ Features
- AI-powered service recommendations from patient symptoms
- 60+ healthcare services (Nursing, Physiotherapy, Caretaker)
- Clickable option chips for guided conversation
- Service cards with booking flow
- Mobile-first UI matching the InstaCare design

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/instacare-chatbot.git
cd instacare-chatbot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your Anthropic API key
```bash
cp .env.example .env
```
Then open `.env` and replace `your_api_key_here` with your key from [console.anthropic.com](https://console.anthropic.com).

```
REACT_APP_ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
```

### 4. Start the app
```bash
npm start
```
Opens at **http://localhost:3000** 🎉

## 📁 Project Structure
```
instacare-chatbot/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Message.jsx         # Renders all message types
│   │   ├── ServiceCard.jsx     # Service recommendation card
│   │   └── TypingIndicator.jsx # Animated typing dots
│   ├── data/
│   │   └── services.js         # All 60+ services from Excel + AI prompt
│   ├── hooks/
│   │   └── useChat.js          # AI chat logic, API calls, state
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # All styles
│   └── index.js                # React entry point
├── .env                        # ⚠️ Never commit this!
├── .env.example                # Safe to commit
├── .gitignore
└── package.json
```

## ⚠️ Security Note
Never commit your `.env` file. It's already in `.gitignore`.

## 🛠 Built With
- React 18
- Claude AI (claude-sonnet-4)
- DM Sans + Playfair Display fonts
