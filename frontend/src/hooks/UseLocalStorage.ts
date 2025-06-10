import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {

    const [value, setValue] = useState(() => {
        const foo = localStorage.getItem(key);
        if (foo) {
            return JSON.parse(foo);
        }
        return initialValue
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [value, key]);

    return [value, setValue];
}