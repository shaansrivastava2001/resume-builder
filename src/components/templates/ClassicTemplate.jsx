import React from 'react';

export default function ClassicTemplate({ resume, accent }) {
  const { personal, summary, experience, education, skills, projects } = resume;

  const contact = [personal.email, personal.phone, personal.location, personal.website, personal.linkedin]
    .filter(Boolean)
    .join('  •  ');

  return (
    <div className="resume-sheet px-12 py-10 text-[11pt] leading-snug text-gray-900" style={{ fontFamily: 'Lora, Georgia, serif' }}>
      <header className="border-b-2 pb-4 text-center" style={{ borderColor: accent }}>
        <h1 className="text-3xl font-bold tracking-wide" style={{ color: accent }}>
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.title && (
          <p className="mt-1 text-sm uppercase tracking-[0.2em] text-gray-600">{personal.title}</p>
        )}
        {contact && <p className="mt-3 text-xs text-gray-700">{contact}</p>}
      </header>

      {summary && (
        <Section title="Summary" accent={accent}>
          <p className="text-sm leading-relaxed">{summary}</p>
        </Section>
      )}

      {experience.length > 0 && (
        <Section title="Professional Experience" accent={accent}>
          <div className="space-y-4">
            {experience.map((e) => (
              <article key={e.id}>
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-semibold">
                    {e.role}
                    {e.company && <span className="font-normal italic">, {e.company}</span>}
                  </p>
                  <p className="text-xs text-gray-600">
                    {[e.startDate, e.endDate].filter(Boolean).join(' – ')}
                  </p>
                </div>
                {e.location && <p className="text-xs italic text-gray-600">{e.location}</p>}
                {e.bullets.filter(Boolean).length > 0 && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm">
                    {e.bullets.filter(Boolean).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </Section>
      )}

      {education.length > 0 && (
        <Section title="Education" accent={accent}>
          <div className="space-y-3">
            {education.map((e) => (
              <article key={e.id}>
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-semibold">
                    {e.degree}
                    {e.school && <span className="font-normal italic">, {e.school}</span>}
                  </p>
                  <p className="text-xs text-gray-600">
                    {[e.startDate, e.endDate].filter(Boolean).join(' – ')}
                  </p>
                </div>
                {e.location && <p className="text-xs italic text-gray-600">{e.location}</p>}
                {e.details && <p className="mt-1 text-sm">{e.details}</p>}
              </article>
            ))}
          </div>
        </Section>
      )}

      {skills.length > 0 && (
        <Section title="Skills" accent={accent}>
          <p className="text-sm">{skills.join('  •  ')}</p>
        </Section>
      )}

      {projects.length > 0 && (
        <Section title="Projects" accent={accent}>
          <div className="space-y-3">
            {projects.map((p) => (
              <article key={p.id}>
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-semibold">{p.name}</p>
                  {p.link && <p className="text-xs italic text-gray-600">{p.link}</p>}
                </div>
                {p.description && <p className="mt-0.5 text-sm">{p.description}</p>}
              </article>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ title, accent, children }) {
  return (
    <section className="mt-6">
      <h2
        className="mb-2 text-xs font-bold uppercase tracking-[0.25em]"
        style={{ color: accent }}
      >
        {title}
      </h2>
      <hr className="mb-3 border-t" style={{ borderColor: accent }} />
      {children}
    </section>
  );
}
