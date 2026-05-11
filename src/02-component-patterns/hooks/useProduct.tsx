import { useState } from "react"


export const useProduct = () => {

    const [counter, setCounter] = useState(0)


    const increaseBy = (valeu: number) => {
        setCounter(prev => Math.max(prev + valeu, 0))
    }


    return {
        counter,
        increaseBy
    }
}
