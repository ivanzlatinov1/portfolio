/* One list feeds the Skills section and the skill check in the Ask section. */

export interface Skill {
    name: string
    /** Part of my current work at Denshi. Otherwise: earlier roles, projects, study. */
    current?: boolean
    /** Other spellings a visitor might type or paste. */
    aliases?: string[]
}

export interface SkillGroup {
    id: string
    name: string
    skills: Skill[]
}

const now = (name: string, ...aliases: string[]): Skill => ({
    name,
    current: true,
    aliases,
})
const earlier = (name: string, ...aliases: string[]): Skill => ({
    name,
    aliases,
})

export const skillGroups: SkillGroup[] = [
    {
        id: 'ai',
        name: 'AI engineering',
        skills: [
            now(
                'Agents and tool calling',
                'ai agents',
                'agents',
                'tool calling',
                'function calling'
            ),
            now('RAG', 'retrieval augmented generation', 'retrieval-augmented'),
            now('Vector search', 'embeddings', 'semantic search'),
            now('Prompt engineering', 'prompting'),
            now('Evaluation', 'llm evaluation', 'llm-as-judge', 'evals'),
            now('Azure OpenAI', 'openai', 'gpt'),
            now('Microsoft Agent Framework', 'agent framework'),
        ],
    },
    {
        id: 'backend',
        name: 'Backend',
        skills: [
            now('C#', 'csharp', 'c sharp'),
            now(
                '.NET',
                '.net core',
                'dotnet',
                '.net 10',
                '.net 9',
                '.net 8',
                '.net framework'
            ),
            now('ASP.NET Core', 'asp.net', 'aspnet', 'asp.net core web api'),
            now('Minimal APIs', 'rest', 'rest api', 'rest apis', 'web api'),
            now('EF Core', 'entity framework core', 'entity framework'),
            earlier('Clean Architecture'),
            earlier('Domain-Driven Design', 'ddd', 'domain driven design'),
            earlier('Python'),
        ],
    },
    {
        id: 'frontend',
        name: 'Frontend',
        skills: [
            now('React', 'react.js', 'reactjs'),
            now('TypeScript'),
            now('Vite'),
            now('Material UI', 'mui'),
            now('TanStack Query', 'react query'),
            now('Web Components', 'shadow dom'),
            earlier('Tailwind CSS', 'tailwind'),
            earlier('HTML and CSS', 'html', 'css', 'html5', 'css3', 'html/css'),
        ],
    },
    {
        id: 'data',
        name: 'Data',
        skills: [
            now('PostgreSQL', 'postgres'),
            now('SQL'),
            now('Redis'),
            now('Azure Blob Storage', 'blob storage'),
            earlier('SQL Server', 'mssql', 'ms sql', 'ms sql server', 't-sql'),
            earlier('MySQL'),
            earlier('SQLite'),
        ],
    },
    {
        id: 'cloud',
        name: 'Cloud and DevOps',
        skills: [
            now('Azure', 'azure app service', 'app service', 'microsoft azure'),
            now('Azure DevOps', 'azure pipelines', 'azure devops pipelines'),
            now('Application Insights', 'app insights'),
            now('Docker', 'containers', 'containerization'),
            now('CI/CD', 'cicd', 'ci cd', 'continuous integration'),
            earlier('GitHub Actions'),
            earlier('Jenkins'),
            earlier('Terraform', 'infrastructure as code'),
        ],
    },
    {
        id: 'testing',
        name: 'Testing',
        skills: [
            now('xUnit'),
            now('Vitest'),
            now('Playwright', 'end-to-end testing', 'e2e testing', 'e2e'),
            now('Testing Library', 'react testing library'),
            now('Contract tests', 'contract testing'),
            now('Golden tests', 'golden testing', 'snapshot tests'),
        ],
    },
    {
        id: 'security',
        name: 'Application security',
        skills: [
            now('Prompt-injection defense', 'prompt injection'),
            now('Entra ID', 'microsoft entra id', 'azure ad', 'msal'),
            now('Role-based access', 'rbac', 'authorization'),
            now('Managed identities', 'managed identity'),
            now('Rate limiting'),
            earlier('OWASP Top 10', 'owasp'),
            earlier('Input validation'),
            earlier('NIST CSF', 'nist'),
        ],
    },
    {
        id: 'network',
        name: 'Networking and Linux',
        skills: [
            earlier('TCP/IP', 'osi model', 'osi', 'networking'),
            earlier('DNS'),
            earlier('Wireshark'),
            earlier('tcpdump'),
            earlier('SIEM tools', 'siem'),
            earlier('Linux', 'ubuntu'),
            earlier('Bash', 'shell scripting'),
        ],
    },
]

/** True, but too detailed for the cards. Only the skill check uses these. */
export const moreSkills: Skill[] = [
    now('Microsoft.Extensions.AI'),
    now('LLMs', 'llm', 'large language models', 'generative ai', 'genai'),
    now('Azure AI Foundry', 'ai foundry'),
    now('Azure AI Content Safety', 'content safety', 'prompt shields'),
    now('Key Vault', 'azure key vault'),
    now('Azure Static Web Apps', 'static web apps'),
    now('Microsoft Graph', 'graph api'),
    now('PowerShell'),
    now('Serilog'),
    now('Moq'),
    now('NSubstitute'),
    now('FluentAssertions', 'shouldly'),
    now('React Router'),
    now('i18next', 'i18n', 'internationalization', 'localization'),
    now('OpenAPI', 'swagger'),
    now('NuGet'),
    now('npm'),
    now('Git'),
    now('Unit testing', 'unit tests', 'automated testing', 'automated tests'),
    now('Claude Code'),
    earlier('JavaScript', 'js', 'es6'),
    earlier('Bootstrap'),
    earlier('MariaDB'),
    earlier('Prometheus'),
    earlier('JWT', 'json web tokens'),
    earlier('Incident response'),
    earlier('Log analysis'),
    earlier('Threat detection', 'intrusion detection'),
    earlier('AutoCAD'),
    earlier('Excel'),
]

/** Common requirements that my experience does not cover, so the answer can say so. */
export const notListed: Skill[] = [
    { name: 'Java' },
    { name: 'Kotlin' },
    { name: 'Spring', aliases: ['spring boot'] },
    { name: 'Go', aliases: ['golang'] },
    { name: 'Rust' },
    { name: 'C++', aliases: ['cpp'] },
    { name: 'PHP' },
    { name: 'Laravel' },
    { name: 'Ruby', aliases: ['ruby on rails', 'rails'] },
    { name: 'Scala' },
    { name: 'Node.js', aliases: ['node', 'nodejs', 'express.js', 'nestjs'] },
    { name: 'Next.js', aliases: ['nextjs'] },
    { name: 'Angular', aliases: ['angularjs'] },
    { name: 'Vue', aliases: ['vue.js', 'vuejs'] },
    { name: 'Svelte' },
    { name: 'Blazor' },
    { name: 'WPF' },
    { name: 'MAUI', aliases: ['.net maui', 'xamarin'] },
    { name: 'React Native' },
    { name: 'Flutter' },
    { name: 'iOS development', aliases: ['ios', 'swiftui'] },
    { name: 'Android development', aliases: ['android'] },
    { name: 'Django' },
    { name: 'Flask' },
    { name: 'FastAPI' },
    { name: 'AWS', aliases: ['amazon web services'] },
    { name: 'Google Cloud', aliases: ['gcp', 'google cloud platform'] },
    { name: 'Kubernetes', aliases: ['k8s', 'aks'] },
    { name: 'Helm' },
    { name: 'Ansible' },
    { name: 'GitLab CI', aliases: ['gitlab'] },
    { name: 'Grafana' },
    { name: 'MongoDB', aliases: ['mongo'] },
    { name: 'Cosmos DB', aliases: ['cosmosdb'] },
    { name: 'Oracle' },
    { name: 'Elasticsearch', aliases: ['elastic search'] },
    { name: 'Kafka' },
    { name: 'RabbitMQ' },
    { name: 'Azure Service Bus', aliases: ['service bus'] },
    { name: 'GraphQL' },
    { name: 'gRPC' },
    { name: 'SignalR' },
    { name: 'Selenium' },
    { name: 'Cypress' },
    { name: 'Jest' },
    { name: 'NUnit' },
    { name: 'LangChain' },
    { name: 'Semantic Kernel' },
    { name: 'PyTorch' },
    { name: 'TensorFlow' },
    { name: 'Machine learning', aliases: ['ml models'] },
    { name: 'Power BI' },
    { name: 'Salesforce' },
    { name: 'SharePoint' },
    { name: 'Figma' },
    { name: 'Burp Suite' },
    { name: 'Splunk' },
    { name: 'OSCP' },
    { name: 'CISSP' },
]
