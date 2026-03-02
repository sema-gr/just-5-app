import { useEffect, useState } from 'react';
import { Button } from '../../../shared/ui/button';
import { HeroVisual } from '../../../shared/ui/HeroDecoration/';
import { PhoneDecoration } from '../../../shared/ui/PhoneDecoration';
import { LaptopDecoration1 } from '../../../shared/ui/LaptopDecoration1';
import { LaptopDecoration2 } from '../../../shared/ui/LaptopDecoration2';
import { LaptopDecoration3 } from '../../../shared/ui/LaptopDecoration3';
import { slides } from '../model';
import cls from './Hero.module.css';

export function Hero() {
    const [active, setActive] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % slides.length);
        }, 7000);
        return () => clearInterval(interval);
    }, []);

    const currentSlide = slides[active];

    const renderDecoration = () => {
        switch (active) {
            case 0:
                return <HeroVisual />;
            case 1:
                return <PhoneDecoration />;
            case 2:
                return <LaptopDecoration1 />;
            case 3:
                return <LaptopDecoration2 />;
            case 4:
                return <LaptopDecoration3 />;
            default:
                return null;
        }
    };

    const getDeviceClass = () => {
        if (active === 0) return cls.phoneOne;
        if (active === 1) return cls.phoneThree;
        if (active === 2) return cls.laptopOne;
        if (active === 3) return cls.laptopTwo;
        if (active === 4) return cls.laptopThree;
        return '';
    };

    return (
        <div className={cls.hero}>
            <div className={cls.container}>
                <div className={cls.content}>
                    <h1 className={cls.title}>
                        <span className={cls.line1}>HIGH QUALITY</span>
                        <span className={cls.line2}>
                            <span> GAME ASSETS </span>
                        </span>
                        <span className={cls.line3}>FOR FAST</span>
                        <span className={cls.line4}>DEVELOPMENT</span>
                    </h1>
                    <p className={cls.description}>
                        <span className={cls.d1}>
                            Premium 2D assets, UI kits and
                        </span>
                        <span className={cls.d2}>
                            game-ready packs for indie
                        </span>
                        <span className={cls.d3}> developers</span>
                    </p>
                    <div className={cls.actions}>
                        <Button>Get Assets</Button>
                        <Button variant="secondary">Contact Us</Button>
                    </div>
                </div>

                <div className={cls.visual}>
                    <div key={`decor-${active}`} className={cls.fade}>
                        {renderDecoration()}
                    </div>

                    <img
                        src={currentSlide[0]}
                        className={`${getDeviceClass()} ${cls.fade}`}
                        alt="Primary device"
                        key={`main-${active}`}
                    />

                    {currentSlide[1] && (
                        <img
                            src={currentSlide[1]}
                            className={`${cls.phoneTwo} ${cls.fade}`}
                            alt="Secondary device"
                            key={`secondary-${active}`}
                        />
                    )}

                    <div className={cls.foggy} />
                </div>
            </div>
        </div>
    );
}
