import { useState } from 'react';

export function Test() {

    const [count, setCount] = useState(() => 4);

    function decrementCount(): void {
        setCount(prevCount => prevCount - 1);
    }

    function incrementCount(): void {
        setCount(prevCount => prevCount + 2);
    }

    return (
        <>
            <button onClick={decrementCount}>-</button>
            <span>{count}</span>
            <button onClick={incrementCount}>+</button>
        </>
    );
}