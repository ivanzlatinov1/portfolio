import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { faShieldHalved } from '@fortawesome/free-solid-svg-icons'
import { links, profile, sections } from '../content/profile'

const socialLinks = [
    { icon: faLinkedinIn, href: links.linkedin, label: 'LinkedIn' },
    { icon: faGithub, href: links.github, label: 'GitHub' },
    {
        icon: faShieldHalved,
        href: links.security,
        label: 'Cybersecurity portfolio',
    },
]

const Footer = () => (
    <footer className="mt-8 border-t border-line bg-[#070d20]">
        <div className="wrap pt-14 pb-8">
            <div className="flex flex-col justify-between gap-12 md:flex-row">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        Get in touch
                    </h2>
                    <p className="mt-3 max-w-[46ch] text-soft">
                        For a role, a project, or a question this page did not
                        answer.
                    </p>
                    <a
                        href={`mailto:${links.email}`}
                        className="link mt-5 inline-block py-1 font-mono text-[clamp(1rem,4.2vw,1.25rem)] font-medium"
                    >
                        {links.email}
                    </a>
                    <ul className="mt-4 -ml-2.5 flex gap-1">
                        {socialLinks.map(({ icon, href, label }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    className="grid size-11 place-items-center rounded-lg text-xl text-soft hover:bg-raised hover:text-ink"
                                >
                                    <FontAwesomeIcon icon={icon} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <nav aria-label="Footer">
                    <ul className="grid grid-cols-2 gap-x-12">
                        {sections.map(({ id, label }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    className="flex min-h-10 items-center text-soft hover:text-ink hover:underline hover:underline-offset-4"
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-1 border-t border-line pt-6 text-[0.9375rem] text-soft sm:flex-row">
                <p>
                    © {new Date().getFullYear()} {profile.name}
                </p>
                <p>Built with React, TypeScript and Tailwind CSS</p>
            </div>
        </div>
    </footer>
)

export default Footer
