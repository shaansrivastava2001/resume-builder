import React from 'react';
import { Briefcase, Plus, X } from 'lucide-react';
import { useResumeStore } from '../../store.js';
import { Section, ItemCard, AddButton } from '../ui/Section.jsx';
import { TextField, FieldRow } from '../ui/Field.jsx';

export default function ExperienceSection() {
  const experience = useResumeStore((s) => s.resume.experience);
  const add = useResumeStore((s) => s.addExperience);
  const remove = useResumeStore((s) => s.removeExperience);
  const update = useResumeStore((s) => s.updateExperience);
  const move = useResumeStore((s) => s.moveExperience);
  const updateBullet = useResumeStore((s) => s.updateExperienceBullet);
  const addBullet = useResumeStore((s) => s.addExperienceBullet);
  const removeBullet = useResumeStore((s) => s.removeExperienceBullet);

  return (
    <Section
      title="Work Experience"
      icon={Briefcase}
      tip="Start each bullet with a strong verb. Where possible, include numbers (%, $, time saved)."
    >
      {experience.map((item, idx) => (
        <ItemCard
          key={item.id}
          title={item.role || item.company || 'New role'}
          onRemove={() => remove(item.id)}
          onMoveUp={idx > 0 ? () => move(item.id, 'up') : null}
          onMoveDown={idx < experience.length - 1 ? () => move(item.id, 'down') : null}
        >
          <FieldRow>
            <TextField
              label="Job title"
              value={item.role}
              onChange={(v) => update(item.id, 'role', v)}
              placeholder="Marketing Manager"
            />
            <TextField
              label="Company"
              value={item.company}
              onChange={(v) => update(item.id, 'company', v)}
              placeholder="Acme Inc."
            />
          </FieldRow>
          <FieldRow>
            <TextField
              label="Location"
              value={item.location}
              onChange={(v) => update(item.id, 'location', v)}
              placeholder="New York, NY"
            />
            <div className="grid grid-cols-2 gap-2">
              <TextField
                label="Start"
                value={item.startDate}
                onChange={(v) => update(item.id, 'startDate', v)}
                placeholder="Jan 2022"
              />
              <TextField
                label="End"
                value={item.endDate}
                onChange={(v) => update(item.id, 'endDate', v)}
                placeholder="Present"
              />
            </div>
          </FieldRow>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">What you did</span>
              <button
                type="button"
                onClick={() => addBullet(item.id)}
                className="flex items-center gap-1 text-xs font-medium text-brand-700 hover:text-brand-600"
              >
                <Plus className="h-3 w-3" /> Add bullet
              </button>
            </div>
            <div className="space-y-2">
              {item.bullets.map((b, i) => (
                <div key={i} className="flex gap-2">
                  <textarea
                    value={b}
                    onChange={(e) => updateBullet(item.id, i, e.target.value)}
                    placeholder="Improved checkout conversion by 18% by simplifying the form."
                    rows={2}
                    className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                  {item.bullets.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBullet(item.id, i)}
                      className="self-start rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-red-600"
                      title="Remove bullet"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ItemCard>
      ))}
      <AddButton onClick={add} label="Add work experience" />
    </Section>
  );
}
