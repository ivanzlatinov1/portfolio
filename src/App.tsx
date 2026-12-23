import Header from './components/Header'
import Landing from './sections/Landing'
// To bring the previous AI chatbot back, import './sections/ChatBot' here instead.
import Assistant from './sections/Ask'
import Career from './sections/Career'
import Metrics from './sections/Metrics'
import EngineeringWorkflow from './sections/EngineeringWorkflow'
import Skills from './sections/Skills'
import Footer from './components/Footer'

const App = () => (
    <>
        <a
            href="#career"
            className="button button-primary fixed top-2 left-2 z-60 -translate-y-20 focus:translate-y-0"
        >
            Skip to career
        </a>
        <Header />
        <main>
            <Landing />
            <Assistant />
            <Career />
            <Metrics />
            <EngineeringWorkflow />
            <Skills />
        </main>
        <Footer />
    </>
)

export default App
