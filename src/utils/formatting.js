// src/utils/formatting.js

import React from 'react';
import { marked } from 'marked';

export function formatResumeText(text) {
  return marked.parse(text);
}

