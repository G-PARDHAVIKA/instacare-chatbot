import { useState, useCallback } from 'react';
import { ALL_SERVICES, SYSTEM_PROMPT } from '../data/services';

const API_KEY = process.env.REACT_APP_ANTHROPIC_API_KEY;

// Parse AI response into structured message parts
function parseAIResponse(text) {
  const parts = [];

  // Extract RECOMMEND:[ServiceName]
  const recommendRegex = /RECOMMEND:\[([^\]]+)\]/g;
  const recommendations = [];
  let m;
  while ((m = recommendRegex.exec(text)) !== null) {
    recommendations.push(m[1].trim());
  }

  // Extract options [opt1|opt2|...]
  const optionsRegex = /\[([^\]]+\|[^\]]+)\]/g;
  const optionSets = [];
  let om;
  while ((om = optionsRegex.exec(text)) !== null) {
    optionSets.push(om[1].split('|').map(o => o.trim()));
  }

  // Clean text
  const cleanText = text
    .replace(/RECOMMEND:\[[^\]]+\]/g, '')
    .replace(/\[([^\]]+\|[^\]]+)\]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (cleanText) {
    const html = cleanText
      .replace(/\n/g, '<br/>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    parts.push({ type: 'text', content: html });
  }

  // Add service cards
  recommendations.forEach(recName => {
    const svc = ALL_SERVICES.find(s =>
      s.name.toLowerCase().includes(recName.toLowerCase()) ||
      recName.toLowerCase().includes(s.name.toLowerCase())
    );
    if (svc) parts.push({ type: 'card', card: svc });
  });

  // Add advisor card if mentioned
  if (text.toLowerCase().includes('care advisor') || text.toLowerCase().includes('talk to advisor')) {
    parts.push({ type: 'advisor' });
  }

  // Add last option set
  if (optionSets.length > 0) {
    parts.push({ type: 'options', options: optionSets[optionSets.length - 1] });
  }

  return parts;
}

// Local fallback when API unavailable
function localFallback(message) {
  const msg = message.toLowerCase();
  const match = ALL_SERVICES.find(s => s.keywords.some(k => msg.includes(k)));

  if (match) {
    return `Based on what you've described, here's what I recommend:\n\nRECOMMEND:[${match.name}]\n\nWould you like to proceed?\n\n[Book Now|View Details|Talk to Care Advisor]`;
  }

  return `I'm here to help find the right care. Could you tell me more about the situation?\n\n[For Myself|For Someone Else]\n\nWhat type of care is needed?\n\n[After Surgery|Breathing Issues|Wound Care|Daily Care|Physiotherapy|Monitoring]`;
}

export function useChat() {
  const [messages, setMessages]     = useState([]);
  const [history, setHistory]       = useState([]);
  const [isTyping, setIsTyping]     = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);

  const addMessages = useCallback((newMsgs) => {
    setMessages(prev => [...prev, ...newMsgs]);
  }, []);

  const sendToAI = useCallback(async (userText) => {
    if (isTyping) return;
    setIsTyping(true);
    setInputDisabled(true);

    const newHistory = [...history, { role: 'user', content: userText }];
    setHistory(newHistory);

    let aiText = '';

    try {
      if (!API_KEY || API_KEY === 'your_api_key_here') {
        throw new Error('No API key');
      }

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': API_KEY,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          system: SYSTEM_PROMPT,
          messages: newHistory,
        }),
      });

      const data = await response.json();
      aiText = data.content?.[0]?.text || localFallback(userText);
    } catch {
      aiText = localFallback(userText);
    }

    setHistory(prev => [...prev, { role: 'assistant', content: aiText }]);

    const parts = parseAIResponse(aiText);
    const newMessages = parts.map((part, i) => ({
      id: `${Date.now()}_${i}`,
      type: part.type === 'text' ? 'bot' : part.type,
      content: part.content,
      card: part.card,
      options: part.options,
      advisor: part.type === 'advisor',
    }));

    setIsTyping(false);
    setInputDisabled(false);

    // Stagger messages slightly for natural feel
    newMessages.forEach((msg, i) => {
      setTimeout(() => {
        setMessages(prev => [...prev, msg]);
      }, i * 200);
    });
  }, [history, isTyping]);

  const handleOptionClick = useCallback((text, msgId) => {
    // Mark option as selected
    setMessages(prev =>
      prev.map(m => m.id === msgId ? { ...m, selected: text } : m)
    );
    // Add user bubble
    const userMsg = { id: `u_${Date.now()}`, type: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    sendToAI(text);
  }, [sendToAI]);

  const handleBook = useCallback((service) => {
    const botMsg = {
      id: `b_${Date.now()}`,
      type: 'bot',
      content: `✅ Great! You've selected <strong>${service.name}</strong>.<br/><br/>Our team will call you within 30 minutes to confirm. Anything else you need?`,
    };
    const optsMsg = {
      id: `bo_${Date.now()}`,
      type: 'options',
      options: ['Book Another Service', 'Talk to Care Advisor', 'That\'s all, thanks!'],
    };
    setMessages(prev => [...prev, botMsg, optsMsg]);
  }, []);

  const handleDetails = useCallback((service) => {
    const botMsg = {
      id: `d_${Date.now()}`,
      type: 'bot',
      content: `<strong>${service.icon} ${service.name}</strong><br/><br/>${service.desc}<br/><br/>⏱ Duration: <strong>${service.duration}</strong><br/>💰 Starting from <strong>₹${service.price}</strong>`,
    };
    const optsMsg = {
      id: `do_${Date.now()}`,
      type: 'options',
      options: ['Book Now', 'Talk to Care Advisor'],
    };
    setMessages(prev => [...prev, botMsg, optsMsg]);
  }, []);

  const handleAdvisor = useCallback(() => {
    const msg = {
      id: `adv_${Date.now()}`,
      type: 'bot',
      content: '📞 Please call us at <strong>1800-XXX-XXXX</strong> or WhatsApp us — our Care Advisors are available 24/7 and will get back to you within 15 minutes! 🙏',
    };
    setMessages(prev => [...prev, msg]);
  }, []);

  const resetChat = useCallback(() => {
    setMessages([]);
    setHistory([]);
  }, []);

  return {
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
  };
}
