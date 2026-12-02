'use client';

import { useState } from 'react';

export default function Counter({ increment, color }) {
    const [count, setCount] = useState(0);

    function incrementCount() {
        const newCount = count + increment;

        if (newCount > 10) {
            setCount(0);
        } else {
            setCount(newCount);
        }
    }

    return (
        <div>
            <h2>Count: {count}</h2>

            <button
                onClick={incrementCount}
                style={{ backgroundColor: color }}
            >
                Increment +{increment}
            </button>
        </div>
    );
}
