import React from 'react';
import { TICKER_ITEMS } from '../model';
import './Ticket.css';

export function Ticket() {
    const repeatCount = 3;
    const items = Array.from(
        { length: repeatCount },
        () => TICKER_ITEMS
    ).flat();

    return (
        <div className="ticker">
            <div className="ticker__track">
                {items.map((item, index) => (
                    <React.Fragment key={index}>
                        <span>{item}</span>
                        <span className="dot" />
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}
