import React, { useEffect, useRef, useState } from 'react';
import './App.css';
import Message from './components/Message';
import TypingIndicator from './components/TypingIndicator';
import { useChat } from './hooks/useChat';

const QUICK_OPTIONS = [
  '🏥 Post Surgery Care',
  '🫁 Breathing / Oxygen',
  '🩹 Wound Care',
  '🚶 Physiotherapy',
  '❤️ Vitals Monitoring',
  '🛁 Daily Care / Hygiene',
  '💊 Medication Help',
  '💉 Injections / IV',
];

function App() {
  const {
    messages,
    isTyping,
    inputDisabled,
    addMessages,
    sendToAI,
    handleOptionClick,
    handleBook,
    handleDetails,
    handleAdvisor,
    resetChat,
  } = useChat();

  const [inputVal, setInputVal]   = useState('');
  const [started, setStarted]     = useState(false);
  const chatEndRef                = useRef(null);
  const inputRef                  = useRef(null);

  // Welcome messages on mount
  useEffect(() => {
    if (started) return;
    setStarted(true);

    const delay = (ms) => new Promise(r => setTimeout(r, ms));

    (async () => {
      await delay(400);
      addMessages([{
        id: 'w1',
        type: 'bot',
        content: "Hi there! 👋 I'm your InstaCare AI assistant. I can help you find the right home healthcare service.",
      }]);

      await delay(700);
      addMessages([{
        id: 'w2',
        type: 'bot',
        content: "Tell me about the health concern — what kind of care is needed?",
      }]);

      await delay(500);
      addMessages([{
        id: 'w3',
        type: 'options',
        options: QUICK_OPTIONS,
      }]);
    })();
  }, [started, addMessages]);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    const text = inputVal.trim();
    if (!text || inputDisabled) return;
    setInputVal('');
    addMessages([{ id: `u_${Date.now()}`, type: 'user', content: text }]);
    sendToAI(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') { e.preventDefault(); handleSend(); }
  };

  const handleReset = () => {
    resetChat();
    setStarted(false);
  };

  return (
    <div className="phone-frame">
      {/* Status Bar */}
      <div className="status-bar">
        <span>9:41</span>
        <span>▲▲ 🔋</span>
      </div>

      {/* Header */}
      <div className="header">
        <div className="header-avatar">🏥</div>
        <div className="header-info">
          <div className="header-title">AI Care Chat</div>
          <div className="header-sub">
            <span className="status-dot" />
            Online · InstaCare
          </div>
        </div>
      </div>

      {/* Reset bar */}
      <div className="reset-bar">
        <button onClick={handleReset}>↺ Start new conversation</button>
      </div>

      {/* Chat area */}
      <div className="chat-area">
        <div className="date-divider">Today</div>

        {messages.map((msg) => (
          <Message
            key={msg.id}
            message={msg}
            onOptionClick={handleOptionClick}
            onBook={handleBook}
            onDetails={handleDetails}
            onAdvisor={handleAdvisor}
          />
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <div className="input-area">
        <div className="input-wrap">
          <input
            ref={inputRef}
            type="text"
            placeholder="Ask Care-ai…"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={inputDisabled}
          />
        </div>
        <button
          className="send-btn"
          onClick={handleSend}
          disabled={inputDisabled || !inputVal.trim()}
        >
          ➤
        </button>
      </div>
    </div>
  );
}

export default App;
