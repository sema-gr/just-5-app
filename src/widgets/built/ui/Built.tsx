import { CardForBuilt } from '../../../shared/ui/cardForBuilt';
import { StarDecoration } from '../../../shared/ui/starDecoration';
import star from '@/shared/assets/icons/Star.svg';
import pazzle from '@/shared/assets/icons/Puzzle.svg';
import comment from '@/shared/assets/icons/Comment.svg';
import './Built.css';

export function Built() {
    return (
        <div className="built-container">
            <h1>
                Built for <span className="highlight">DEVELOPERS</span>
                <br /> Trusted in <span className="highlight">PRODUCTION</span>
            </h1>
            <p>
                High-quality, game-ready resources built to speed up your
                development.
            </p>
            <div className="builtSection">
                <StarDecoration />

                <div className="cards-wrapper">
                    <CardForBuilt
                        icon={<img src={star} alt="star" />}
                        title="4+ YEARS EXPERIENCE"
                        style={{ zIndex: '2' }}
                    />
                    <CardForBuilt
                        icon={<img src={pazzle} alt="puzzle" />}
                        title="100% UNITY COMPATIBLE"
                        style={{ zIndex: '2' }}
                    />
                    <CardForBuilt
                        icon={<img src={comment} alt="comment" />}
                        title="SUPPORT WITHIN 2 HOURS"
                        style={{ zIndex: '2' }}
                    />
                </div>
            </div>
        </div>
    );
}
