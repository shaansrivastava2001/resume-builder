import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react';

export default function ModernTemplate({ resume, accent }) {
  const { personal, summary, experience, education, skills, projects } = resume;
  const accentStyle = { color: accent };
  const accentBg = { backgroundColor: accent };

  return (
    <div className="resume-sheet font-sans text-[11pt] text-gray-800">
      <div className="grid flex-1 grid-cols-3 gap-0" style={{ gridTemplateRows: '1fr' }}>
        {/* Sidebar */}
        <aside className="col-span-1 px-6 py-8 text-white" style={accentBg}>
          <h1 className="text-2xl font-bold leading-tight">{personal.fullName || 'Your Name'}</h1>
          {personal.title && (
            <p className="mt-1 text-sm opacity-90">{personal.title}</p>
          )}

          <div className="mt-6 space-y-2 text-xs">
            {personal.email && (
              <ContactLine icon={<Mail className="h-3.5 w-3.5" />}>{personal.email}</ContactLine>
            )}
            {personal.phone && (
              <ContactLine icon={<Phone className="h-3.5 w-3.5" />}>{personal.phone}</ContactLine>
            )}
            {personal.location && (
              <ContactLine icon={<MapPin className="h-3.5 w-3.5" />}>{personal.location}</ContactLine>
            )}
            {personal.website && (
              <ContactLine icon={<Globe className="h-3.5 w-3.5" />}>{personal.website}</ContactLine>
            )}
            {personal.linkedin && (
              <ContactLine icon={<Linkedin className="h-3.5 w-3.5" />}>
                {personal.linkedin}
              </ContactLine>
            )}
          </div>

          {skills.length > 0 && (
            <div className="mt-8">
              <h2 className="text-[10pt] font-semibold uppercase tracking-wider opacity-90">Skills</h2>
              <ul className="mt-3 space-y-1.5 text-xs">
                {skills.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-white opacity-80" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {education.length > 0 && (
            <div className="mt-8">
              <h2 className="text-[10pt] font-semibold uppercase tracking-wider opacity-90">
                Education
              </h2>
              <div className="mt-3 space-y-4 text-xs">
                {education.map((e) => (
                  <div key={e.id}>
                    <p className="font-semibold">{e.degree}</p>
                    <p className="opacity-90">{e.school}</p>
                    <p className="opacity-75">
                      {[e.startDate, e.endDate].filter(Boolean).join(' – ')}
                      {e.location ? ` · ${e.location}` : ''}
                    </p>
                    {e.details && <p className="mt-1 opacity-90">{e.details}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Main */}
        <main className="col-span-2 px-8 py-8">
          {summary && (
            <Block title="Profile" accent={accentStyle}>
              <p className="text-sm leading-relaxed text-gray-700">{summary}</p>
            </Block>
          )}

          {experience.length > 0 && (
            <Block title="Experience" accent={accentStyle}>
              <div className="space-y-5">
                {experience.map((e) => (
                  <div key={e.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-gray-900">{e.role}</p>
                      <p className="shrink-0 text-xs text-gray-500">
                        {[e.startDate, e.endDate].filter(Boolean).join(' – ')}
                      </p>
                    </div>
                    <p className="text-sm text-gray-700">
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
                ))}
              </div>
            </Block>
          )}

          {projects.length > 0 && (
            <Block title="Projects" accent={accentStyle}>
              <div className="space-y-4">
                {projects.map((p) => (
                  <div key={p.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-semibold text-gray-900">{p.name}</p>
                      {p.link && <p className="text-xs text-gray-500">{p.link}</p>}
                    </div>
                    {p.description && (
                      <p className="mt-1 text-sm text-gray-700">{p.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </Block>
          )}
        </main>
      </div>
    </div>
  );
}

function ContactLine({ icon, children }) {
  return (
    <div className="flex items-center gap-2">
      <span className="opacity-90">{icon}</span>
      <span className="break-all">{children}</span>
    </div>
  );
}

function Block({ title, accent, children }) {
  return (
    <section className="mb-6">
      <h2
        className="mb-3 border-b-2 pb-1 text-[11pt] font-bold uppercase tracking-wider"
        style={{ ...accent, borderColor: accent.color }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
