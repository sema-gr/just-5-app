import { type AssetCardProps } from '.';
import { Button } from '../button';
import icon from '@/shared/assets/icons/bi_unity.svg';
import cls from './AssetCard.module.css';

export function AssetCard({
    title,
    image,
    isFeatured,
    className,
}: AssetCardProps) {
    console.log(image);

    return (
        <div
            className={`${cls.AssetCard} ${isFeatured ? cls.featured : ''} ${className || ''}`}
        >
            <div className={cls.imageWrapper}>
                <img src={image} alt={title} className={cls.image} />
            </div>

            <div className={cls.content}>
                <h3 className={cls.title}>{title}</h3>

                {isFeatured && (
                    <Button className={cls.getAssetsBtn} variant="primary">
                        <img src={icon} alt="" />
                        Get Assets
                    </Button>
                )}
            </div>
        </div>
    );
}
