import styles from "./Counter.module.css"
import { useState } from "react"

function Counter() {
    const [count, setCount] = useState(0);
    const reset = () => {
        setCount(0);
    }
    const increment = () => {
        setCount(count + 1);
    }
    const decrement = () => {
        setCount(count - 1);
    }
    return(
        <>
            <p className={styles.counter} >{count}</p>
            <div className={styles.buttons}>
                <button className={styles.btn} onClick={decrement} >decrement</button>
                <button className={styles.btn} onClick={reset} >reset</button>
                <button className={styles.btn} onClick={increment} >increment</button>
            </div>
        </>
    );
}

export default Counter;
