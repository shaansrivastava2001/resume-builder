import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useResumeStore } from '../../store.js';
import { Section } from '../ui/Section.jsx';

export default function SkillsSection() {
  const skills = useResumeStore((s) => s.resume.skills);
  const add = useResumeStore((s) => s.addSkill);
  const remove = useResumeStore((s) => s.removeSkill);
  const [input, setInput] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    // Allow comma-separated bulk add
    input.split(',').forEach((s) => add(s));
    setInput('');
  };

  return (
    <Section
      title="Skills"
      icon={Sparkles}
      tip="Mix hard skills (tools you use) and soft skills (e.g. communication, leadership)."
    >
      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a skill and press Enter (or paste comma-separated)"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
        <button
          type="submit"
          className="rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Add
        </button>
      </form>
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="group inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700 ring-1 ring-brand-100"
            >
              {skill}
              <button
                type="button"
                onClick={() => remove(skill)}
                className="rounded-full p-0.5 text-brand-700 hover:bg-brand-100"
                title="Remove"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </Section>
  );
}
