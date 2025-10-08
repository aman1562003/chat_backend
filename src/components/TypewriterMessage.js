import React, { useState, useEffect } from 'react';
import { formatResumeText } from '../utils/formatting';

export default function TypewriterMessage({ text, onFinish, scrollToBottom }) {
  const [displayed, setDisplayed] = useState('');
  const speed = 16;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, index));
      if (scrollToBottom) {
        scrollToBottom();
      }
      index++;
      if (index > text.length) {
        clearInterval(interval);
        if (onFinish) onFinish();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, onFinish, scrollToBottom]);

  return (
    // <div
    //   className="ai-bubble"
    //   dangerouslySetInnerHTML={{ __html: formatResumeText(displayed) }}
    // />
    <div className="ai-bubble" dangerouslySetInnerHTML={{ __html: formatResumeText(displayed) }} />

  );
}
