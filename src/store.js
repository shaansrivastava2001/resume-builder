import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sampleResume, emptyResume } from './data/sampleData.js';

const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

export const useResumeStore = create(
  persist(
    (set, get) => ({
      resume: sampleResume,
      template: 'modern',
      accentColor: '#2a55d8',

      setTemplate: (template) => set({ template }),
      setAccentColor: (accentColor) => set({ accentColor }),

      // Personal
      updatePersonal: (field, value) =>
        set((s) => ({ resume: { ...s.resume, personal: { ...s.resume.personal, [field]: value } } })),

      // Summary
      updateSummary: (value) => set((s) => ({ resume: { ...s.resume, summary: value } })),

      // Experience
      addExperience: () =>
        set((s) => ({
          resume: {
            ...s.resume,
            experience: [
              ...s.resume.experience,
              {
                id: uid('exp'),
                role: '',
                company: '',
                location: '',
                startDate: '',
                endDate: '',
                bullets: [''],
              },
            ],
          },
        })),
      updateExperience: (id, field, value) =>
        set((s) => ({
          resume: {
            ...s.resume,
            experience: s.resume.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
          },
        })),
      removeExperience: (id) =>
        set((s) => ({
          resume: { ...s.resume, experience: s.resume.experience.filter((e) => e.id !== id) },
        })),
      moveExperience: (id, dir) =>
        set((s) => ({ resume: { ...s.resume, experience: moveItem(s.resume.experience, id, dir) } })),
      updateExperienceBullet: (id, idx, value) =>
        set((s) => ({
          resume: {
            ...s.resume,
            experience: s.resume.experience.map((e) =>
              e.id === id
                ? { ...e, bullets: e.bullets.map((b, i) => (i === idx ? value : b)) }
                : e
            ),
          },
        })),
      addExperienceBullet: (id) =>
        set((s) => ({
          resume: {
            ...s.resume,
            experience: s.resume.experience.map((e) =>
              e.id === id ? { ...e, bullets: [...e.bullets, ''] } : e
            ),
          },
        })),
      removeExperienceBullet: (id, idx) =>
        set((s) => ({
          resume: {
            ...s.resume,
            experience: s.resume.experience.map((e) =>
              e.id === id ? { ...e, bullets: e.bullets.filter((_, i) => i !== idx) } : e
            ),
          },
        })),

      // Education
      addEducation: () =>
        set((s) => ({
          resume: {
            ...s.resume,
            education: [
              ...s.resume.education,
              {
                id: uid('edu'),
                degree: '',
                school: '',
                location: '',
                startDate: '',
                endDate: '',
                details: '',
              },
            ],
          },
        })),
      updateEducation: (id, field, value) =>
        set((s) => ({
          resume: {
            ...s.resume,
            education: s.resume.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
          },
        })),
      removeEducation: (id) =>
        set((s) => ({
          resume: { ...s.resume, education: s.resume.education.filter((e) => e.id !== id) },
        })),
      moveEducation: (id, dir) =>
        set((s) => ({ resume: { ...s.resume, education: moveItem(s.resume.education, id, dir) } })),

      // Skills
      addSkill: (value) =>
        set((s) => {
          const trimmed = value.trim();
          if (!trimmed || s.resume.skills.includes(trimmed)) return s;
          return { resume: { ...s.resume, skills: [...s.resume.skills, trimmed] } };
        }),
      removeSkill: (value) =>
        set((s) => ({ resume: { ...s.resume, skills: s.resume.skills.filter((sk) => sk !== value) } })),

      // Projects
      addProject: () =>
        set((s) => ({
          resume: {
            ...s.resume,
            projects: [
              ...s.resume.projects,
              { id: uid('proj'), name: '', link: '', description: '' },
            ],
          },
        })),
      updateProject: (id, field, value) =>
        set((s) => ({
          resume: {
            ...s.resume,
            projects: s.resume.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
          },
        })),
      removeProject: (id) =>
        set((s) => ({
          resume: { ...s.resume, projects: s.resume.projects.filter((p) => p.id !== id) },
        })),
      moveProject: (id, dir) =>
        set((s) => ({ resume: { ...s.resume, projects: moveItem(s.resume.projects, id, dir) } })),

      // Bulk
      loadSample: () => set({ resume: sampleResume }),
      clearAll: () => set({ resume: emptyResume }),
      importJSON: (data) => set({ resume: { ...emptyResume, ...data } }),
    }),
    {
      name: 'resume-builder-storage',
      version: 1,
    }
  )
);

function moveItem(arr, id, dir) {
  const idx = arr.findIndex((x) => x.id === id);
  if (idx === -1) return arr;
  const newIdx = dir === 'up' ? idx - 1 : idx + 1;
  if (newIdx < 0 || newIdx >= arr.length) return arr;
  const next = [...arr];
  [next[idx], next[newIdx]] = [next[newIdx], next[idx]];
  return next;
}
