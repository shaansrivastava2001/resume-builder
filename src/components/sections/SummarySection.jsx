import React from 'react';
import { FileText } from 'lucide-react';
import { useResumeStore } from '../../store.js';
import { Section } from '../ui/Section.jsx';
import { TextArea } from '../ui/Field.jsx';

export default function SummarySection() {
  const summary = useResumeStore((s) => s.resume.summary);
  const update = useResumeStore((s) => s.updateSummary);

  return (
    <Section
      title="Professional Summary"
      icon={FileText}
      tip="2–4 sentences. Mention your role, years of experience, and what you're best at."
    >
      <TextArea
        label="Summary"
        value={summary}
        onChange={update}
        rows={5}
        placeholder="Customer support specialist with 4 years of experience helping SaaS users get unstuck. Known for clear writing and turning angry tickets into 5-star reviews."
      />
    </Section>
  );
}
