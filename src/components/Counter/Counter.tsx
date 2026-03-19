import { useState } from "react";

export const Counter = () => {
    const [counter, setCounter] = useState(0);

    return <div>
        <div>Счет: {counter}</div>
        <div>
            <button onClick={() => setCounter(counter + 1)}>+</button>
            <button onClick={() => setCounter(counter - 1)}>-</button>
        </div>
    </div>
}