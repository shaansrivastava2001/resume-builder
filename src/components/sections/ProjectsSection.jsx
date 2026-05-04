import React from 'react';
import { FolderGit2 } from 'lucide-react';
import { useResumeStore } from '../../store.js';
import { Section, ItemCard, AddButton } from '../ui/Section.jsx';
import { TextField, TextArea } from '../ui/Field.jsx';

export default function ProjectsSection() {
  const projects = useResumeStore((s) => s.resume.projects);
  const add = useResumeStore((s) => s.addProject);
  const remove = useResumeStore((s) => s.removeProject);
  const update = useResumeStore((s) => s.updateProject);
  const move = useResumeStore((s) => s.moveProject);

  return (
    <Section
      title="Projects (optional)"
      icon={FolderGit2}
      defaultOpen={false}
      tip="Add side projects, volunteer work, or anything that shows what you can build."
    >
      {projects.map((item, idx) => (
        <ItemCard
          key={item.id}
          title={item.name || 'New project'}
          onRemove={() => remove(item.id)}
          onMoveUp={idx > 0 ? () => move(item.id, 'up') : null}
          onMoveDown={idx < projects.length - 1 ? () => move(item.id, 'down') : null}
        >
          <TextField
            label="Project name"
            value={item.name}
            onChange={(v) => update(item.id, 'name', v)}
            placeholder="Personal Finance Tracker"
          />
          <TextField
            label="Link (optional)"
            value={item.link}
            onChange={(v) => update(item.id, 'link', v)}
            placeholder="github.com/you/project"
          />
          <TextArea
            label="Description"
            value={item.description}
            onChange={(v) => update(item.id, 'description', v)}
            rows={2}
            placeholder="Built a budgeting web app used by 200+ people. Tracks spending and sends weekly summaries."
          />
        </ItemCard>
      ))}
      <AddButton onClick={add} label="Add project" />
    </Section>
  );
}
