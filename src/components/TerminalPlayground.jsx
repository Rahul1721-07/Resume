import { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolio';

const TerminalPlayground = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', text: "Welcome to Rahul's interactive terminal shell!" },
    { type: 'output', text: "Type 'help' to see list of available commands." },
    { type: 'output', text: "" }
  ]);

  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom on output updates
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const command = input.trim();
    if (!command) return;

    const newHistory = [...history, { type: 'command', text: command }];
    const cmdClean = command.toLowerCase();

    let output;

    switch (cmdClean) {
      case 'help':
        output = `Available commands:
  about      - Learn more about Rahul
  skills     - View technical skillsets
  projects   - Summary of featured MERN projects
  education  - Academic background details
  socials    - Get direct social profile links
  clear      - Clear the terminal screen`;
        break;

      case 'about':
        output = `${portfolioData.personal.name} - ${portfolioData.personal.title}
--------------------------------------------------
${portfolioData.personal.bio}

Location: ${portfolioData.personal.location}
Email: ${portfolioData.personal.email}
Phone: ${portfolioData.personal.phone}`;
        break;

      case 'skills':
        output = `Technical Skills:
--------------------------------------------------
${portfolioData.skills.map(group => `• ${group.category}:\n  ${group.items.map(s => s.name).join(', ')}`).join('\n\n')}`;
        break;

      case 'projects':
        output = `Featured Projects:
--------------------------------------------------
${portfolioData.projects.map((p, idx) => `${idx + 1}. ${p.title} (${p.category})
   - Desc: ${p.description}
   - Tech: ${p.tags.join(', ')}`).join('\n\n')}`;
        break;

      case 'education':
        output = `Education Details:
--------------------------------------------------
${portfolioData.education.map(edu => `• ${edu.degree}
  School: ${edu.school}
  Period: ${edu.period}
  Grade:  ${edu.grade}`).join('\n\n')}`;
        break;

      case 'socials':
        output = `Profiles & Links:
--------------------------------------------------
• GitHub:   ${portfolioData.socials.github}
• LinkedIn: ${portfolioData.socials.linkedin}
• LeetCode: ${portfolioData.socials.leetcode}`;
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        output = `Command not found: '${command}'. Type 'help' to see list of valid commands.`;
    }

    setHistory([...newHistory, { type: 'output', text: output }]);
    setInput('');
  };

  return (
    <section id="terminal" className="terminal-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Interactive Playground</span>
          <h2 className="section-title">Developer Terminal</h2>
          <div className="title-underline"></div>
        </div>

        {/* Terminal Window */}
        <div className="terminal-window" onClick={focusInput}>
          {/* Header Panel */}
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="terminal-dot dot-red"></span>
              <span className="terminal-dot dot-yellow"></span>
              <span className="terminal-dot dot-green"></span>
            </div>
            <span className="terminal-title">visitor@rahul-kalia:~</span>
            <span style={{ width: '40px' }}></span> {/* spacer */}
          </div>

          {/* Console Body */}
          <div className="terminal-body" ref={bodyRef}>
            {history.map((log, idx) => (
              <div key={idx} className="terminal-log-output">
                {log.type === 'command' ? (
                  <span className="terminal-input-row">
                    <span className="terminal-prompt">visitor@rahul-kalia:~$</span>
                    <span className="terminal-log-command">{log.text}</span>
                  </span>
                ) : (
                  <span>{log.text}</span>
                )}
              </div>
            ))}

            {/* Input Row */}
            <form onSubmit={handleCommandSubmit} className="terminal-input-row">
              <span className="terminal-prompt">visitor@rahul-kalia:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="terminal-input-field"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                aria-label="Terminal Input"
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerminalPlayground;
