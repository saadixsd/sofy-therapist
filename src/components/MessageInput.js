import React, { useState, useRef, useEffect } from 'react';
import './MessageInput.css';

const MessageInput = ({ onSend }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(message);
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <div className="message-input-container">
        <button type="button" className="input-icon-btn attachment-btn" title="Attach file">
          📎
        </button>
        <textarea
          ref={textareaRef}
          className="message-input"
          placeholder="Message Sofy..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          rows={1}
        />
        <div className="input-actions">
          <button type="button" className="input-icon-btn mic-btn" title="Voice input">
            🎤
          </button>
          <button type="submit" className="send-btn" disabled={!message.trim()}>
            ✈️
          </button>
        </div>
      </div>
    </form>
  );
};

export default MessageInput;

