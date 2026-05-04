export const sampleResume = {
  personal: {
    fullName: 'Alex Morgan',
    title: 'Senior Product Designer',
    email: 'alex.morgan@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'alexmorgan.design',
    linkedin: 'linkedin.com/in/alexmorgan',
  },
  summary:
    'Product designer with 7+ years of experience crafting intuitive web and mobile experiences for SaaS companies. Skilled at turning complex problems into clean, user-friendly products that move business metrics.',
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Product Designer',
      company: 'Northwind Labs',
      location: 'San Francisco, CA',
      startDate: 'Mar 2022',
      endDate: 'Present',
      bullets: [
        'Led the redesign of the core dashboard, increasing weekly active users by 38%.',
        'Built and maintained a 120+ component design system used across 4 product teams.',
        'Mentored 3 junior designers and ran weekly design critiques.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Product Designer',
      company: 'BrightPath',
      location: 'Remote',
      startDate: 'Jul 2019',
      endDate: 'Feb 2022',
      bullets: [
        'Shipped the onboarding flow that lifted activation from 41% to 67%.',
        'Partnered with engineering on accessibility audits — moved app to WCAG AA.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.A. in Visual Communication Design',
      school: 'University of California, Berkeley',
      location: 'Berkeley, CA',
      startDate: '2014',
      endDate: '2018',
      details: 'Graduated with honors. Thesis on inclusive interface design.',
    },
  ],
  skills: [
    'Figma',
    'User Research',
    'Prototyping',
    'Design Systems',
    'HTML & CSS',
    'Accessibility (WCAG)',
    'Workshop Facilitation',
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'OpenKit Design System',
      link: 'github.com/alexmorgan/openkit',
      description:
        'Open-source React component library with 60+ accessible components. 2.3k GitHub stars.',
    },
  ],
};

export const emptyResume = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
};
