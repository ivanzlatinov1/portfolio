import Circle from '../components/Circle'
import SectionHeader from '../components/SectionHeader'
import { steps } from '../content/career'

const EngineeringWorkflow = () => (
    <section id="approach" aria-labelledby="approach-title" className="section">
        <div className="wrap">
            <SectionHeader
                id="approach-title"
                title="How I approach projects"
                description="Six steps, from the first design decision to what production teaches me afterwards."
            />
            <ol className="steps">
                {steps.map((step, i) => (
                    <Circle
                        key={step.title}
                        number={i + 1}
                        isLast={i === steps.length - 1}
                        {...step}
                    />
                ))}
            </ol>
        </div>
    </section>
)

export default EngineeringWorkflow
