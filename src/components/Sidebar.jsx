import React from 'react';
import PersonalSection from './sections/PersonalSection.jsx';
import SummarySection from './sections/SummarySection.jsx';
import ExperienceSection from './sections/ExperienceSection.jsx';
import EducationSection from './sections/EducationSection.jsx';
import SkillsSection from './sections/SkillsSection.jsx';
import ProjectsSection from './sections/ProjectsSection.jsx';

export default function Sidebar() {
  return (
    <aside className="thin-scroll flex h-full flex-col gap-3 overflow-y-auto bg-gray-50 p-4">
      <PersonalSection />
      <SummarySection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <p className="px-1 py-4 text-center text-xs text-gray-400">
        Your changes are saved automatically in your browser.
      </p>
    </aside>
  );
}
