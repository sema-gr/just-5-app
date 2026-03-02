import { useState } from 'react';
import { AssetCard, type AssetCategory } from '../../../shared/ui/assetCard';
import { MOCK_ASSETS } from '../model';
import arrow from '@/shared/assets/icons/arrow.svg';
import './Slider.css';

export function Slider() {
    const [index, setIndex] = useState(0);
    const CARD_WIDTH = 360;
    const GAP = 32;

    const offset = index * (CARD_WIDTH + GAP);

    const next = () => {
        setIndex((prev) => (prev < MOCK_ASSETS.length - 1 ? prev + 1 : prev));
    };

    const prev = () => {
        setIndex((prev) => (prev > 0 ? prev - 1 : prev));
    };

    return (
        <section className="slider-section">
            <div className="slider-header">
                <h2 className="slider-title">
                    EXPLORE <span>OUR ASSETS</span>
                </h2>
                <p className="slider-subtitle">
                    High-quality, game-ready resources built to speed up your
                    development.
                </p>
            </div>

            <div className="slider-wrapper">
                <div className="slider-window">
                    <div
                        className="slider-track"
                        style={{
                            transform: `translateX(calc(50% - ${offset}px - ${CARD_WIDTH / 2}px))`,
                        }}
                    >
                        {MOCK_ASSETS.map((asset, i) => {
                            const distance = Math.abs(i - index);

                            return (
                                <div
                                    className={`slide ${i === index ? 'active' : ''}`}
                                    key={asset.id}
                                    style={{
                                        transform: `scale(${distance === 0 ? 1 : 0.85})`,
                                        transition: 'all 1.2s ease',
                                    }}
                                >
                                    <AssetCard
                                        {...asset}
                                        category={
                                            asset.category as AssetCategory
                                        }
                                        isFeatured={i === index}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="buttons-div">
                    <button className="nav-btn prev" onClick={prev}>
                        <img className="prev" src={arrow} alt="" />
                    </button>
                    <button className="nav-btn next" onClick={next}>
                        <img src={arrow} alt="" />
                    </button>
                </div>
            </div>
        </section>
    );
}
