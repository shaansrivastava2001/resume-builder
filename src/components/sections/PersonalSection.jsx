import React from 'react';
import { User } from 'lucide-react';
import { useResumeStore } from '../../store.js';
import { Section } from '../ui/Section.jsx';
import { TextField, FieldRow } from '../ui/Field.jsx';

export default function PersonalSection() {
  const personal = useResumeStore((s) => s.resume.personal);
  const update = useResumeStore((s) => s.updatePersonal);

  return (
    <Section
      title="Personal Info"
      icon={User}
      tip="Use a professional email and a clear job title that matches the role you want."
    >
      <FieldRow>
        <TextField
          label="Full name"
          value={personal.fullName}
          onChange={(v) => update('fullName', v)}
          placeholder="Jane Doe"
        />
        <TextField
          label="Job title"
          value={personal.title}
          onChange={(v) => update('title', v)}
          placeholder="Software Engineer"
        />
      </FieldRow>
      <FieldRow>
        <TextField
          label="Email"
          type="email"
          value={personal.email}
          onChange={(v) => update('email', v)}
          placeholder="jane@example.com"
        />
        <TextField
          label="Phone"
          value={personal.phone}
          onChange={(v) => update('phone', v)}
          placeholder="+1 (555) 123-4567"
        />
      </FieldRow>
      <FieldRow>
        <TextField
          label="Location"
          value={personal.location}
          onChange={(v) => update('location', v)}
          placeholder="City, Country"
        />
        <TextField
          label="Website / Portfolio"
          value={personal.website}
          onChange={(v) => update('website', v)}
          placeholder="janedoe.com"
        />
      </FieldRow>
      <TextField
        label="LinkedIn"
        value={personal.linkedin}
        onChange={(v) => update('linkedin', v)}
        placeholder="linkedin.com/in/janedoe"
      />
    </Section>
  );
}
