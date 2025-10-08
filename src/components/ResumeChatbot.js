import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import '../css/ResumeChatbot.css';

export default function ResumeChatbot() {
  const [selected, setSelected] = useState("Skills");
  const [messages, setMessages] = useState([
    { id: 1, sender: "User", text: "Example:- What is your experience?" },
    { id: 2, sender: "AI", text: "I have 1+ years of experience in software development, specializing in web applications..." }
  ]);

  async function handleSend(msg) {
    const userId = Date.now();
    setMessages(prev => [...prev, { id: userId, sender: "User", text: msg }]);

    const loadingId = userId + 1;
    setMessages(prev => [...prev, { id: loadingId, sender: "AI", loading: true }]);

    try {
      const response = await fetch("http://localhost:8080/api/resume/resume-ask", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: msg,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }

      const answer = await response.text();

      // Remove loading bubble and add actual AI response
      setMessages(prev => [
        ...prev.filter(m => m.id !== loadingId),
        { id: Date.now(), sender: "AI", text: answer }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev.filter(m => m.id !== loadingId),
        { id: Date.now(), sender: "AI", text: `Error: ${error.message}` }
      ]);
    }
  }

  // New handler for sidebar clicks: update selection AND send prompt
  function handleSidebarSelect(item) {
    setSelected(item);
    handleSend(item); // send sidebar name as chat prompt
  }

  return (
    <div className="resume-chatbot">
      <Sidebar selected={selected} onSelect={handleSidebarSelect} />
      <div className="main-chat-area">
        <ChatHeader />
        <ChatMessages messages={messages} />
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}
