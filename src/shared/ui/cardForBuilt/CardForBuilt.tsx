import type { CardForBuiltProps } from './type';
import './CardForBuilt.css';

export function CardForBuilt(props: CardForBuiltProps) {
    const { icon, title, description, style } = props;
    return (
        <div className="card" style={style}>
            <div className="card-icon">{icon}</div>
            <div className="card-title">{title}</div>
            {description && (
                <div className="card-description">{description}</div>
            )}
        </div>
    );
}
