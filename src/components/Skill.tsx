import {
    FontAwesomeIcon,
    type FontAwesomeIconProps,
} from '@fortawesome/react-fontawesome'
import type { SkillGroup } from '../content/skills'

interface SkillProps extends SkillGroup {
    icon: FontAwesomeIconProps['icon']
}

const Skill = ({ icon, name, skills }: SkillProps) => (
    <li className="rounded-xl border border-line bg-panel p-5">
        <h3 className="flex items-center gap-3 font-bold">
            <FontAwesomeIcon icon={icon} fixedWidth className="text-accent" />
            {name}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 sm:block sm:space-y-1.5">
            {skills.map(({ name, current }) => (
                <li
                    key={name}
                    className={
                        current
                            ? 'now leading-snug sm:pl-[1em] sm:-indent-[1em]'
                            : 'leading-snug text-soft sm:pl-[1em]'
                    }
                >
                    {name}
                    {current && (
                        <span className="sr-only"> (current work)</span>
                    )}
                </li>
            ))}
        </ul>
    </li>
)

export default Skill
