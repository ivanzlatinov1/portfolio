import { profile } from '../content/profile'
import portrait from '@/assets/portrait.webp'

const Logo = () => (
    <div className="relative size-34 shrink-0 sm:size-36">
        <img
            src={portrait}
            alt="Ivan Zlatinov"
            width={336}
            height={336}
            fetchPriority="high"
            className="size-full rounded-full border-2 border-edge object-cover"
        />
        <p className="now absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center rounded-full border border-city/50 bg-night px-3 py-1 text-sm leading-tight font-semibold whitespace-nowrap text-city">
            {profile.status}
        </p>
    </div>
)

export default Logo
