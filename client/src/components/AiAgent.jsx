import { useState } from 'react';
import api from '../services/api';

export default function AiAgent() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!question.trim()) return;
    const q = question.trim();
    setMessages((m) => [...m, { from: 'user', text: q }]);
    setQuestion('');
    setLoading(true);
    try {
      // Include recent conversation history to help the AI provide context-aware answers
      const recent = [...messages, { from: 'user', text: q }].slice(-8); // keep last 8 messages
      const history = recent.map((m) => ({ role: m.from === 'ai' ? 'assistant' : 'user', content: m.text }));

      const res = await api.post('/ai/help', { question: q, history });
      const answer = res?.data?.answer || 'No answer received.';
      setMessages((m) => [...m, { from: 'ai', text: answer }]);
    } catch (e) {
      setMessages((m) => [...m, { from: 'ai', text: 'Sorry, I could not reach the helper.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className={`fixed right-6 bottom-6 z-50 ${open ? 'pointer-events-auto' : ''}`}>
        {open && (
          <div className="w-80 max-h-96 bg-slate-900 text-white rounded-xl shadow-lg p-3 flex flex-col border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <strong className="text-sm">AI Assistant</strong>
              <button aria-label="close" onClick={() => setOpen(false)} className="text-slate-300">✕</button>
            </div>
            <div className="flex-1 overflow-auto text-sm space-y-2 mb-2 pr-1">
              {messages.length === 0 && <div className="text-xs text-slate-400">Ask me about resume tips, formats, or improving keywords.</div>}
              {messages.map((m, i) => (
                <div key={i} className={`p-2 rounded max-w-full ${m.from === 'ai' ? 'bg-slate-800 text-slate-100 self-start' : 'bg-indigo-600 text-white self-end'}`}>
                  <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{m.text}</div>
                </div>
              ))}

              {loading && (
                <div className="p-2 rounded bg-slate-800 text-slate-300 text-sm">AI is typing<span className="ml-1 animate-pulse">...</span></div>
              )}
            </div>
            <div className="flex gap-2">
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="flex-1 px-2 py-1 rounded border border-slate-700 bg-slate-800 text-sm text-white placeholder:text-slate-400"
                placeholder="Ask a question..."
                onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
              />
              <button onClick={send} disabled={loading} className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-sm disabled:opacity-60">{loading ? 'Sending' : 'Send'}</button>
            </div>
          </div>
        )}

        <button onClick={() => setOpen((s) => !s)} title="AI Assistant" className="w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-700 shadow-lg flex items-center justify-center text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
