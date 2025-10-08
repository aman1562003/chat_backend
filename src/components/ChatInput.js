import React, { useState, useRef, useEffect } from 'react';
import '../css/ChatInput.css';

export default function ChatInput({ onSend }) {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput('');

    // Refocus input after sending
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }

  return (
    <form className="chat-input" onSubmit={handleSend}>
      <input
        ref={inputRef}
        type="text"
        value={input}
        placeholder="Type your question..."
        onChange={e => setInput(e.target.value)}
      />
      <button type="submit">
        <span role="img" aria-label="send">✈️</span>
      </button>
    </form>
  );
}
