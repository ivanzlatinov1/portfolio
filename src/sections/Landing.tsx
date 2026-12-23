import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import {
    faCommentDots,
    faDownload,
    faEnvelope,
    faShieldHalved,
} from '@fortawesome/free-solid-svg-icons'
import Logo from '../components/Logo'
import { links, profile } from '../content/profile'

const external = { target: '_blank', rel: 'noopener noreferrer' }

const profiles = [
    { icon: faLinkedinIn, label: 'LinkedIn', href: links.linkedin },
    { icon: faGithub, label: 'GitHub', href: links.github },
    {
        icon: faShieldHalved,
        label: 'Cybersecurity portfolio',
        href: links.security,
    },
]

const Landing = () => (
    <section
        id="about"
        aria-labelledby="name"
        className="wrap pt-24 pb-10 md:pt-32 md:pb-14"
    >
        <div className="flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:gap-9">
            <Logo />
            <div>
                <h1
                    id="name"
                    className="text-[clamp(2.125rem,1.2rem+4.2vw,3.75rem)] leading-[1.05] font-extrabold tracking-[-0.04em]"
                >
                    {profile.name}
                </h1>
                <p className="mt-3 font-mono text-base leading-snug text-accent sm:text-lg">
                    {profile.role}
                </p>
            </div>
        </div>

        <div className="mt-10 grid gap-x-14 gap-y-8 md:grid-cols-[1fr_16rem] lg:gap-x-20">
            <div className="max-w-[62ch] space-y-4 text-lg">
                {profile.intro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>

            <dl className="border-t border-line pt-6 max-md:order-last sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-y-2.5 md:max-w-[66ch]">
                {profile.facts.map(({ label, value, now }) => (
                    <div key={label} className="max-sm:mb-3 sm:contents">
                        <dt className="font-mono text-[0.9375rem] leading-[1.8] text-soft">
                            {label}
                        </dt>
                        <dd className={now ? 'now' : undefined}>{value}</dd>
                    </div>
                ))}
            </dl>

            <div className="flex flex-col gap-3 md:col-start-2 md:row-span-2 md:row-start-1">
                <a href="#chat" className="button button-primary">
                    <FontAwesomeIcon icon={faCommentDots} /> Ask about my work
                </a>
                <a href={links.cv} className="button">
                    <FontAwesomeIcon icon={faDownload} /> Download my CV
                </a>
                <a href={`mailto:${links.email}`} className="button">
                    <FontAwesomeIcon icon={faEnvelope} /> Email me
                </a>
                <ul className="mt-2 border-t border-line pt-2">
                    {profiles.map(({ icon, label, href }) => (
                        <li key={label}>
                            <a
                                href={href}
                                {...external}
                                className="group flex min-h-11 items-center gap-3 text-soft hover:text-ink"
                            >
                                <FontAwesomeIcon
                                    icon={icon}
                                    fixedWidth
                                    className="text-accent"
                                />
                                <span className="group-hover:underline group-hover:underline-offset-4">
                                    {label}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
)

export default Landing
