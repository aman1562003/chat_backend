import React from 'react';
import '../css/ChatHeader.css';

export default function ChatHeader() {
  return (
    <div className="chat-header">
      <h2>
        Hello! I'm your <span className="highlight">interactive resume chatbot.</span>
      </h2>
      <p>Ask me about my experience, education, or anything else.</p>
    </div>
  );
}
