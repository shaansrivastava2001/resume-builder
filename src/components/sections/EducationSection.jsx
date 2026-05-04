import React from 'react';
import { GraduationCap } from 'lucide-react';
import { useResumeStore } from '../../store.js';
import { Section, ItemCard, AddButton } from '../ui/Section.jsx';
import { TextField, TextArea, FieldRow } from '../ui/Field.jsx';

export default function EducationSection() {
  const education = useResumeStore((s) => s.resume.education);
  const add = useResumeStore((s) => s.addEducation);
  const remove = useResumeStore((s) => s.removeEducation);
  const update = useResumeStore((s) => s.updateEducation);
  const move = useResumeStore((s) => s.moveEducation);

  return (
    <Section title="Education" icon={GraduationCap} tip="List your most recent degree first.">
      {education.map((item, idx) => (
        <ItemCard
          key={item.id}
          title={item.degree || item.school || 'New entry'}
          onRemove={() => remove(item.id)}
          onMoveUp={idx > 0 ? () => move(item.id, 'up') : null}
          onMoveDown={idx < education.length - 1 ? () => move(item.id, 'down') : null}
        >
          <FieldRow>
            <TextField
              label="Degree"
              value={item.degree}
              onChange={(v) => update(item.id, 'degree', v)}
              placeholder="B.Sc. in Computer Science"
            />
            <TextField
              label="School"
              value={item.school}
              onChange={(v) => update(item.id, 'school', v)}
              placeholder="State University"
            />
          </FieldRow>
          <FieldRow>
            <TextField
              label="Location"
              value={item.location}
              onChange={(v) => update(item.id, 'location', v)}
              placeholder="Boston, MA"
            />
            <div className="grid grid-cols-2 gap-2">
              <TextField
                label="Start"
                value={item.startDate}
                onChange={(v) => update(item.id, 'startDate', v)}
                placeholder="2018"
              />
              <TextField
                label="End"
                value={item.endDate}
                onChange={(v) => update(item.id, 'endDate', v)}
                placeholder="2022"
              />
            </div>
          </FieldRow>
          <TextArea
            label="Highlights (optional)"
            value={item.details}
            onChange={(v) => update(item.id, 'details', v)}
            rows={2}
            placeholder="GPA 3.8, Dean's List, Capstone on accessibility in mobile apps."
          />
        </ItemCard>
      ))}
      <AddButton onClick={add} label="Add education" />
    </Section>
  );
}
