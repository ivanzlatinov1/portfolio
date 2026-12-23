interface SectionHeaderProps {
    title: string
    description?: string | null
    id?: string
}

const SectionHeader = ({
    title,
    description = null,
    id,
}: SectionHeaderProps) => (
    <div className="mb-8 md:mb-10">
        <div className="flex items-center gap-4">
            <h2
                id={id}
                className="text-[clamp(1.25rem,5.4vw,1.75rem)] leading-tight font-bold tracking-tight"
            >
                <span aria-hidden="true" className="text-accent">
                    //{' '}
                </span>
                {title}
            </h2>
            <div className="h-px flex-1 bg-line" />
        </div>
        {description && (
            <p className="mt-3 max-w-[72ch] text-left text-soft">
                {description}
            </p>
        )}
    </div>
)

export default SectionHeader
