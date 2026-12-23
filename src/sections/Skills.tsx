import SectionHeader from '../components/SectionHeader'
import Skill from '../components/Skill'
import { skillGroups } from '../content/skills'
import {
    faCloud,
    faCode,
    faDatabase,
    faNetworkWired,
    faRobot,
    faServer,
    faShieldHalved,
    faVial,
} from '@fortawesome/free-solid-svg-icons'

const icons: Record<string, typeof faCode> = {
    ai: faRobot,
    backend: faServer,
    frontend: faCode,
    data: faDatabase,
    cloud: faCloud,
    testing: faVial,
    security: faShieldHalved,
    network: faNetworkWired,
}

const Skills = () => (
    <section id="skills" aria-labelledby="skills-title" className="section">
        <div className="wrap">
            <SectionHeader id="skills-title" title="Skills" />
            <p className="-mt-4 mb-8 max-w-[72ch] text-soft md:-mt-6 md:mb-10">
                A <span className="now ml-1 text-ink">lit skill</span> is part
                of my current work at Denshi. The rest come from earlier roles,
                my own projects and my studies.
            </p>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {skillGroups.map((group) => (
                    <Skill key={group.id} icon={icons[group.id]} {...group} />
                ))}
            </ul>
        </div>
    </section>
)

export default Skills
