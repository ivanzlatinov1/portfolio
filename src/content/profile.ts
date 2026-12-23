/* Everything a visitor reads about who I am. Edit text here, not in components. */

export const profile = {
    name: 'Ivan Zlatinov',
    role: 'Full-Stack Developer, AI assistants and secure software',
    status: 'Now at Denshi',
    intro: [
        'I build AI assistants end to end: the agent and its tools, the search over company knowledge, the APIs and databases behind them, the interfaces people use, and the monitoring that shows whether the answers are right and what they cost.',
        'I work mostly in .NET, React and Azure, with a security-first mindset. A prompt can ask for a behavior, but code has to guarantee the important ones.',
    ],
    facts: [
        { label: 'Now', value: 'Building AI assistants at Denshi', now: true },
        {
            label: 'Stack',
            value: 'C#, .NET, React, TypeScript, PostgreSQL, Azure',
        },
        {
            label: 'Studying',
            value: 'Cybersecurity Engineering, Technical University of Sofia',
        },
        { label: 'Based in', value: 'Sofia, Bulgaria' },
    ],
}

export const links = {
    email: 'ivanzlatinov006@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ivanzlatinov1',
    github: 'https://github.com/ivanzlatinov1',
    security: 'https://github.com/ivanzlatinov1/cybersecurity-portfolio',
    cv: 'https://github.com/ivanzlatinov1/portfolio/releases/download/v1/IvanZlatinovCV.pdf',
}

export const sections = [
    { id: 'about', label: 'About' },
    { id: 'chat', label: 'Ask' },
    { id: 'career', label: 'Career' },
    { id: 'metrics', label: 'Metrics' },
    { id: 'approach', label: 'Approach' },
    { id: 'skills', label: 'Skills' },
]
