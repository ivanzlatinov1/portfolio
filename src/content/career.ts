/* Client and product names are left out on purpose. Check with Denshi before adding any. */

export interface Work {
    title: string
    summary: string
    details: string[]
}

export interface Role {
    company: string
    title: string
    period: string
    summary: string
    current?: boolean
    work?: Work[]
}

export const roles: Role[] = [
    {
        company: 'Denshi',
        title: 'Full-Stack Developer, AI assistants',
        period: '2026 to present',
        current: true,
        summary:
            'I work on the assistants, on the shared platform underneath them, and on the tools people use to run them. Some of it is team work, some of it I built from the first commit.',
        work: [
            {
                title: 'Customer assistant for an airline',
                summary:
                    'Answers passengers about flights, bookings, baggage and claims, and hands over to a person when needed. The chat is live in production. Team project.',
                details: [
                    'Built the live flight status tool. It asks the airline’s own system first and uses a second source only for gaps.',
                    'Extended flight search to round trips, flexible dates, connections and alternatives when there is no direct flight.',
                    'Built major parts of the React analytics app: failing topics, conversation drill-down, and model usage and cost.',
                ],
            },
            {
                title: 'Shared AI platform',
                summary:
                    'The .NET packages the company’s assistants are built on. Team project.',
                details: [
                    'Moved client-specific tools, prompts and rules out of the core, so each client registers its own.',
                    'Protected that refactor with golden tests that capture exactly what the model receives.',
                    'Built a second-model answer reviewer, compared it in staging, and retired it when the results did not justify the cost.',
                ],
            },
            {
                title: 'Embeddable chat product',
                summary:
                    'A web widget, a configurable server and a documented API that any client can add to a website. I built it from the first commit to release 1.0.0.',
                details: [
                    'Ships as one script tag or an npm package, with no runtime dependencies for the client.',
                    'Uses Shadow DOM, so the host page and the widget cannot break each other’s styles.',
                    'Never stores message text in the browser. Only a session token and its expiry are kept.',
                ],
            },
            {
                title: 'Help assistant for ERP software',
                summary:
                    'Answers how-to questions strictly from its knowledge base and cites the source articles. I built most of the service.',
                details: [
                    'Built the knowledge search: articles are read from Git, embedded, cached in Redis and re-indexed when content changes.',
                    'Measured its “I don’t know” threshold on a 121-question test set instead of guessing it.',
                    'Made ticket actions safe: the assistant drafts, and nothing is sent until the user approves.',
                ],
            },
            {
                title: 'Content editor for assistants',
                summary:
                    'A web editor where business users maintain an assistant’s menus and articles without a developer. I built most of the authoring experience.',
                details: [
                    'Added undo and redo, a chat preview, validation and a review of changes before publishing.',
                    'Built version history that shows what changed, who published it and what a restore would do.',
                    'Made publishing refuse to overwrite, so two editors cannot silently erase each other’s work.',
                ],
            },
        ],
    },
    {
        company: 'Alkosclima Engineering',
        title: 'HVAC Engineering Intern',
        period: 'May to September 2025',
        summary:
            'Designed and deployed HVACrate, an ASP.NET Core MVC app that replaced manual Excel calculations of heating and cooling loads and cut calculation time by around 50%. I ran the full lifecycle, including Git, a basic CI pipeline and Docker.',
    },
    {
        company: 'CustomCADs',
        title: 'Frontend UI/UX Developer',
        period: 'November 2024 to April 2025',
        summary:
            'Refactored and deployed a 30-page React and TypeScript site, and built the reusable component library behind it. I worked directly with the stakeholder to turn requirements into interfaces.',
    },
]

export const education = [
    {
        school: 'Technical University of Sofia',
        title: 'Cybersecurity Engineering',
        period: '2025 to present',
        note: 'Admitted with a perfect score in the international informatics exam.',
    },
    {
        school: 'Software University',
        title: 'Software Engineer with C#',
        period: '2024 to 2026',
        note: 'Completed every C# and DevOps module with an average of 5.98 out of 6.00.',
    },
    {
        school: 'Google, on Coursera',
        title: 'Cybersecurity Professional Certificate',
        period: '2026',
        note: 'Network security, SIEM tools, Linux and incident response.',
    },
]

export const metrics = [
    {
        stat: '30 of 30',
        label: 'unanswerable questions correctly refused',
        context:
            'An ERP help assistant, up from 17 of 30, while keeping 88 of 91 correct answers. Measured on a model-written test set.',
        source: 'Denshi, 2026',
    },
    {
        stat: '50%',
        label: 'less time spent on manual calculations',
        context:
            'HVACrate replaced a manual Excel process for heating and cooling loads.',
        source: 'Alkosclima, 2025',
    },
    {
        stat: '40%+',
        label: 'less duplicated code',
        context:
            'A reusable React component library shared across a 30-page site.',
        source: 'CustomCADs, 2025',
    },
]

export const steps = [
    {
        title: 'Architecture and data model',
        short: 'Decisions and contracts first',
        detail: 'Before writing code, I design the system and the data model, and write down the API contract and the reasoning behind it.',
    },
    {
        title: 'Security planning',
        short: 'Access and input, from the start',
        detail: 'Authentication, authorization, input validation and data handling are part of the design. The server decides who can see what.',
    },
    {
        title: 'Choosing the stack',
        short: 'As lean as the project allows',
        detail: 'I pick tools for the project’s requirements and long-term maintenance, and leave out what it does not need.',
    },
    {
        title: 'Building and testing',
        short: 'Tests alongside features',
        detail: 'I write clean, maintainable code with automated tests next to it, and try each feature myself before it is pushed.',
    },
    {
        title: 'Staged release',
        short: 'Flags and staging before production',
        detail: 'Larger features sit behind flags and are checked on staging first, then released gradually through a CI/CD pipeline.',
    },
    {
        title: 'Learning from production',
        short: 'Real use becomes regression tests',
        detail: 'I watch quality and cost, review real conversations, and turn what I find into fixes and regression tests.',
    },
]
