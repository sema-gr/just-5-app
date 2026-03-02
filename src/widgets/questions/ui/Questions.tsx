import { Button } from '../../../shared/ui/button';
import { QuestionDecoration } from '../../../shared/ui/questionDecoration';
import { photos } from '../model';
import './Questions.css';

export function Questions() {
    return (
        <section className="questions-section">
            <QuestionDecoration />
            <div className="questions-container">
                <div className="questions-content">
                    <h2 className="questions-title">
                        HAVE <span>QUESTIONS?</span>
                    </h2>

                    <p className="questions-text">
                        Get in touch via email or join our Discord for fast
                        support and updates.
                    </p>

                    <div className="questions-buttons">
                        <Button>Email Us</Button>

                        <Button variant="secondary">Join Discord</Button>
                    </div>
                </div>
                <div className="questions-image">
                    {photos.map((photo, index) => (
                        <img
                            key={index}
                            src={photo.url}
                            className={photo.className}
                            alt="Phones preview"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
