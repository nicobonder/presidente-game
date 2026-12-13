import React from 'react';
import { REGLAMENTO } from '../data/boardConfig';

function renderMarkdown(text) {
  // Minimal markdown renderer for the rules
  return text.split('\n').map((line, i) => {
    if (line.startsWith('# '))
      return <h2 className="help-h2"  key={i}>{line.slice(2)}</h2>;
    if (line.startsWith('## '))
      return <h3 className="help-h3" key={i}>{line.slice(3)}</h3>;
    if (line.startsWith('### '))
      return <h4 className="help-h4" key={i}>{line.slice(4)}</h4>;
    if (line.startsWith('- '))
      return <li className="help-li" key={i}>
        {renderInline(line.slice(2))}
      </li>;
    if (line.trim() === '') return <br key={i} />;
    return <p className="help-text" key={i}>
      {renderInline(line)}
    </p>;
  });
}

function renderInline(text) {
  // Bold **text**
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((p, i) =>
    i % 2 === 1 ? <strong key={i} className="bold-text" >{p}</strong> : p
  );
}

export default function HelpModal({ onClose }) {
  return (
    <div className="main-onclose"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="help-onclose-div">
        <button className="help-close-btn" onClick={onClose}>X</button>
        <div>{renderMarkdown(REGLAMENTO)}</div>
      </div>
    </div>
  );
}
