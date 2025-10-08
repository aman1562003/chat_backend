import React, { useState, useLayoutEffect, useRef } from 'react';
import '../css/ChatMessages.css';
import { formatResumeText } from '../utils/formatting';
import TypewriterMessage from './TypewriterMessage';

export default function ChatMessages({ messages }) {
    const [typingId, setTypingId] = useState(null);
    const [animatedIds, setAnimatedIds] = useState(new Set());
    const chatEndRef = useRef(null);

    // Scroll instantly to bottom after messages update (base fallback)
    useLayoutEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'auto' });
        }
    }, [messages]);

    React.useEffect(() => {
        const newAI = messages
            .filter(m => m.sender === 'AI' && !m.loading && !animatedIds.has(m.id))
            .slice(-1)[0];

        if (newAI?.id) {
            setTypingId(newAI.id);
        }
    }, [messages, animatedIds]);

    function onAnimationFinish(id) {
        setAnimatedIds(prev => new Set(prev).add(id));
        setTypingId(null);
    }

    // Scroll-to-bottom function to pass down and call during typing
    function scrollToBottom() {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <div className="chat-messages" style={{ overflowY: 'auto', maxHeight: '90vh' }}>
            {messages.map((msg) => {
                if (msg.loading) {
                    return (
                        <div key={msg.id} className="chat-bubble ai-bubble loading-bubble">
                            <span className="typing-loader">•••</span>
                        </div>
                    );
                }

                // Render TypewriterMessage as standalone without re-formatting
                if (msg.id === typingId && msg.sender === 'AI') {
                    return (
                        <TypewriterMessage
                            key={msg.id}
                            text={msg.text}
                            onFinish={() => onAnimationFinish(msg.id)}
                            scrollToBottom={scrollToBottom}
                        />
                    );
                }

                // Render fully formatted static AI messages normally, using dangerouslySetInnerHTML
                if (msg.sender === "AI") {
                    return (
                        <div
                            key={msg.id}
                            className="chat-bubble ai-bubble"
                            dangerouslySetInnerHTML={{ __html: formatResumeText(msg.text) }}
                        />
                    );
                }



                // Render user messages
                return (
                    <div key={msg.id} className="chat-bubble user-bubble">
                        <span>{msg.text}</span>
                    </div>
                );
            })}
            <div ref={chatEndRef} />
        </div>
    );
}
