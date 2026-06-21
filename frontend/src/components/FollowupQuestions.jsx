import React from 'react';
import { HelpCircle, ArrowRight } from 'lucide-react';

export default function FollowupQuestions({ questions, onSelectQuestion }) {
  if (!questions || questions.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-xs uppercase font-mono tracking-widest text-slate-500 font-semibold flex items-center gap-2">
        <HelpCircle size={14} className="text-accentCyan" /> Suggested Follow-ups
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => onSelectQuestion(question)}
            className="glass-card p-4 rounded-xl text-left text-xs font-semibold text-slate-300 hover:text-white border border-white/5 hover:border-accentCyan/30 flex items-center justify-between group transition-all"
          >
            <span className="pr-4 line-clamp-2 leading-relaxed">{question}</span>
            <span className="p-1 rounded-lg bg-white/5 text-slate-400 group-hover:text-accentCyan group-hover:bg-accentCyan/10 transition-colors flex-shrink-0">
              <ArrowRight size={12} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
