import { Spot } from '../../../shared/ui/spot';
import './About.css';

export function About() {
    return (
        <div className="about-container">
            <div className="about-logo">
                <Spot />
            </div>
            <div className="about-content">
                <h2>
                    ABOUT <span>JUST5</span>
                </h2>
                <p>
                    JUST5 was created with one idea in mind — development should
                    feel creative, not exhausting. <br />
                    We build assets that remove friction from your workflow and
                    let you focus on what really matters: making great games.
                </p>
            </div>
        </div>
    );
}
