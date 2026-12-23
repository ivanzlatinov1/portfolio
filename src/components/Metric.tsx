interface MetricProps {
    stat: string
    label: string
    context: string
    source: string
}

const Metric = ({ stat, label, context, source }: MetricProps) => (
    <li className="flex flex-col rounded-xl border border-line bg-panel p-6">
        <p>
            <span className="block font-mono text-[2.5rem] leading-none font-extrabold tracking-[-0.04em]">
                {stat}
            </span>
            <span className="mt-3 block text-lg leading-snug font-semibold">
                {label}
            </span>
        </p>
        <p className="mt-3 text-soft">{context}</p>
        <p className="mt-auto pt-5 font-mono text-[0.9375rem] text-accent">
            {source}
        </p>
    </li>
)

export default Metric
