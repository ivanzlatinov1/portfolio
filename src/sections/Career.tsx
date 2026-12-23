import SectionHeader from '../components/SectionHeader'
import { education, roles, type Role, type Work } from '../content/career'
import worldImage from '@/assets/world.webp'

const NightMap = () => (
    <div className="relative">
        <div className="map">
            <img src={worldImage} alt="" width={1200} height={375} />
        </div>
        <svg
            aria-hidden="true"
            className="route-reveal pointer-events-none absolute inset-0 size-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
        >
            <path className="route" d="M 56.3 31 C 53 78, 0.62 58, 0.62 101" />
        </svg>
        <div className="absolute top-[29.2%] left-[56.3%]">
            <span className="absolute size-3 -translate-1/2 rounded-full bg-city shadow-[0_0_0_4px_rgb(243_205_116/0.25),0_0_24px_6px_rgb(243_205_116/0.55)]" />
            <p className="absolute top-4 -translate-x-1/2 rounded bg-night/80 px-2 py-0.5 font-mono text-[0.9375rem] font-medium whitespace-nowrap sm:top-0 sm:left-5 sm:translate-x-0 sm:-translate-y-1/2">
                Sofia, Bulgaria
            </p>
        </div>
    </div>
)

const WorkItem = ({ title, summary, details }: Work) => (
    <details className="group border-t border-line">
        <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-4 [&::-webkit-details-marker]:hidden">
            <h4 className="font-semibold group-hover:text-accent">{title}</h4>
            <span
                aria-hidden="true"
                className="row-span-2 grid size-7 place-items-center rounded-full border border-edge font-mono leading-none text-accent transition-transform duration-200 group-open:rotate-45"
            >
                +
            </span>
            <p className="max-w-[68ch] text-soft">{summary}</p>
        </summary>
        <ul className="max-w-[68ch] list-disc space-y-2 pb-5 pl-5 marker:text-accent">
            {details.map((detail) => (
                <li key={detail}>{detail}</li>
            ))}
        </ul>
    </details>
)

const RoleItem = ({ role }: { role: Role }) => (
    <li className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
        <span
            aria-hidden="true"
            className={`absolute top-2 left-0 size-3.5 rounded-full border-2 ${
                role.current
                    ? 'border-city bg-city shadow-[0_0_14px_rgb(243_205_116/0.6)]'
                    : 'border-edge bg-night'
            }`}
        />
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-lg font-bold sm:text-xl">{role.company}</h3>
            <p
                className={`font-mono text-[0.9375rem] ${role.current ? 'text-city' : 'text-soft'}`}
            >
                {role.period}
            </p>
        </div>
        <p className="mt-0.5 text-accent">{role.title}</p>
        <p className="mt-3 max-w-[68ch]">{role.summary}</p>
        {role.work && (
            <div className="mt-6 border-b border-line">
                {role.work.map((work) => (
                    <WorkItem key={work.title} {...work} />
                ))}
            </div>
        )}
    </li>
)

const Career = () => (
    <section id="career" aria-labelledby="career-title" className="section">
        <div className="wrap">
            <SectionHeader
                id="career-title"
                title="Career"
                description="From frontend, to an engineering internship, to building AI assistants. Open a project to see what I did."
            />
            <NightMap />
            <ol className="relative before:absolute before:top-0 before:bottom-0 before:left-1.5 before:border-l-2 before:border-line">
                {roles.map((role) => (
                    <RoleItem key={role.company} role={role} />
                ))}
            </ol>

            <h3 className="mt-14 mb-5 text-lg font-bold sm:text-xl">
                Education
            </h3>
            <ul className="grid gap-x-10 gap-y-7 md:grid-cols-3">
                {education.map(({ school, title, period, note }) => (
                    <li key={school} className="border-t border-line pt-4">
                        <h4 className="font-semibold">{title}</h4>
                        <p className="text-accent">{school}</p>
                        <p className="mt-2 text-soft">{note}</p>
                        <p className="mt-2 font-mono text-[0.9375rem] text-soft">
                            {period}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    </section>
)

export default Career
