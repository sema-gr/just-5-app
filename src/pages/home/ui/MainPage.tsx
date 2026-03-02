import { Footer } from '../../../shared/ui/footer';
import { Header } from '../../../shared/ui/header';
import { About } from '../../../widgets/about/ui';
import { Built } from '../../../widgets/built/ui';
import { Hero } from '../../../widgets/hero/ui';
import { Questions } from '../../../widgets/questions/ui';
import { Slider } from '../../../widgets/slider/ui/Slider';
import { Ticket } from '../../../widgets/ticker/ui';
import './MainPage.css';

export function MainPage() {
    return (
        <div className="main-container">
            <Header />
            <Hero />
            <Ticket />
            <About />
            <Built />
            <Slider />
            <Questions />
            <Footer />
        </div>
    );
}
