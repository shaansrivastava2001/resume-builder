import React from 'react';

export default function MinimalTemplate({ resume, accent }) {
  const { personal, summary, experience, education, skills, projects } = resume;

  return (
    <div className="resume-sheet px-12 py-12 font-sans text-[10.5pt] leading-snug text-gray-900">
      <header className="mb-8">
        <h1 className="text-[28pt] font-light leading-none tracking-tight">
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.title && (
          <p className="mt-2 text-sm font-medium" style={{ color: accent }}>
            {personal.title}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
          {personal.website && <span>{personal.website}</span>}
          {personal.linkedin && <span>{personal.linkedin}</span>}
        </div>
      </header>

      {summary && (
        <Section title="About" accent={accent}>
          <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
        </Section>
      )}

      {experience.length > 0 && (
        <Section title="Experience" accent={accent}>
          <div className="space-y-5">
            {experience.map((e) => (
              <article key={e.id} className="grid grid-cols-[110px_1fr] gap-4">
                <div className="text-xs text-gray-500">
                  {[e.startDate, e.endDate].filter(Boolean).join(' – ')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{e.role}</p>
                  <p className="text-sm text-gray-600">
                    {e.company}
                    {e.location ? ` · ${e.location}` : ''}
                  </p>
                  {e.bullets.filter(Boolean).length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
                      {e.bullets.filter(Boolean).map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects" accent={accent}>
          <div className="space-y-3">
            {projects.map((p) => (
              <article key={p.id} className="grid grid-cols-[110px_1fr] gap-4">
                <div className="text-xs text-gray-500">{p.link || ''}</div>
                <div>
                  <p className="text-sm font-semibold">{p.name}</p>
                  {p.description && <p className="mt-0.5 text-sm text-gray-700">{p.description}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education" accent={accent}>
          <div className="space-y-3">
            {education.map((e) => (
              <article key={e.id} className="grid grid-cols-[110px_1fr] gap-4">
                <div className="text-xs text-gray-500">
                  {[e.startDate, e.endDate].filter(Boolean).join(' – ')}
                </div>
                <div>
                  <p className="text-sm font-semibold">{e.degree}</p>
                  <p className="text-sm text-gray-600">
                    {e.school}
                    {e.location ? ` · ${e.location}` : ''}
                  </p>
                  {e.details && <p className="mt-1 text-sm text-gray-700">{e.details}</p>}
                </div>
              </article>
            ))}
          </div>
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Skills" accent={accent}>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="rounded border px-2 py-0.5 text-xs"
                style={{ borderColor: accent, color: accent }}
              >
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ title, accent, children }) {
  return (
    <section className="mb-6">
      <h2
        className="mb-3 text-[10pt] font-semibold uppercase tracking-[0.18em]"
        style={{ color: accent }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
