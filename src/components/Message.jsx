import React from 'react';
import ServiceCard from './ServiceCard';

const Message = ({ message, onOptionClick, onBook, onDetails, onAdvisor }) => {
  const { type, content, options, card, advisor, selected } = message;

  if (card) {
    return (
      <div className="msg-row bot">
        <div className="bot-icon">🏥</div>
        <ServiceCard service={card} onBook={onBook} onDetails={onDetails} />
      </div>
    );
  }

  if (advisor) {
    return (
      <div className="msg-row bot">
        <div className="bot-icon">🏥</div>
        <div className="advisor-card" onClick={onAdvisor}>
          <div className="advisor-icon">👩‍⚕️</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>Talk to a Care Advisor</div>
            <div style={{ fontSize: 12, marginTop: 2, opacity: 0.8 }}>Our experts are available 24/7</div>
          </div>
          <span className="advisor-arrow">›</span>
        </div>
      </div>
    );
  }

  if (options) {
    return (
      <div className="msg-row bot">
        <div className="bot-icon">🏥</div>
        <div className="options-wrap">
          {options.map((opt, i) => (
            <button
              key={i}
              className={`option-btn ${selected === opt ? 'selected' : ''}`}
              disabled={!!selected}
              onClick={() => onOptionClick(opt, message.id)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`msg-row ${type}`}>
      {type === 'bot' && <div className="bot-icon">🏥</div>}
      <div
        className={`bubble ${type}`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default Message;
