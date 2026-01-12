import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import MessageInput from './MessageInput';
import './Chat.css';

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Sofy, your AI assistant. How can I help you today?",
      sender: 'sofy',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await axios.post('http://localhost:8000/api/chat', {
        message: text.trim(),
        conversation_history: messages.slice(1).map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text,
        })),
      });

      const sofyMessage = {
        id: Date.now() + 1,
        text: response.data.reply,
        sender: 'sofy',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
      };

      setMessages(prev => [...prev, sofyMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      let errorText = "I'm sorry, I encountered an error. ";
      if (error.response) {
        errorText += `Server responded with: ${error.response.status} - ${error.response.data?.detail || error.response.statusText}`;
      } else if (error.request) {
        errorText += "Could not reach the backend server. Please make sure it's running on http://localhost:8000";
      } else {
        errorText += error.message || "Please check the console for details.";
      }
      const errorMessage = {
        id: Date.now() + 1,
        text: errorText,
        sender: 'sofy',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-left">
          <div className="header-logo">
            <div className="header-logo-icon">✨</div>
            <div>
              <div className="header-title">Sofy</div>
              <div className="header-subtitle">Your AI Assistant</div>
            </div>
          </div>
        </div>
        <div className="header-right">
          <div className="status-indicator">
            <span className="status-dot"></span>
            <span className="status-text">Online</span>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender === 'user' ? 'user-message' : 'sofy-message'}`}>
            {message.sender === 'sofy' && (
              <div className="message-avatar">
                <div className="avatar-icon">✨</div>
              </div>
            )}
            <div className="message-content">
              <div className="message-bubble">
                {message.text}
              </div>
              <div className="message-timestamp">{message.timestamp}</div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message sofy-message">
            <div className="message-avatar">
              <div className="avatar-icon">✨</div>
            </div>
            <div className="message-content">
              <div className="message-bubble typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-footer">
        <MessageInput onSend={sendMessage} />
        <div className="footer-disclaimer">
          Sofy can make mistakes. Consider checking important information.
        </div>
      </div>
    </div>
  );
};

export default Chat;

