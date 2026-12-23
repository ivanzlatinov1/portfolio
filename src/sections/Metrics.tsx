import Metric from '../components/Metric'
import SectionHeader from '../components/SectionHeader'
import { metrics } from '../content/career'

const Metrics = () => (
    <section id="metrics" aria-labelledby="metrics-title" className="section">
        <div className="wrap">
            <SectionHeader
                id="metrics-title"
                title="Impact metrics"
                description="Three results, with where each number comes from."
            />
            <ul className="grid gap-5 md:grid-cols-3">
                {metrics.map((metric) => (
                    <Metric key={metric.source} {...metric} />
                ))}
            </ul>
        </div>
    </section>
)

export default Metrics
