import { useEffect, useRef, useState } from "react"
import { OnChangeArgs, ProductProps } from "../interfaces/products.interfaces"


interface UseProductProps {
    product: ProductProps,
    onChange?: (args: OnChangeArgs) => void
    value?: number
}


export const useProduct = ({ onChange, product, value = 0 }: UseProductProps) => {

    const [counter, setCounter] = useState(value)

    const isControlled = useRef(!!onChange)


    const increaseBy = (valeu: number) => {

        if (isControlled.current) {
            return onChange!({ count: valeu, product })
        }

        const newValue = Math.max(counter + valeu, 0)
        setCounter(newValue)

        onChange && onChange({ count: newValue, product })

    }

    useEffect(() => {
        setCounter(value)
    }, [value])



    return {
        counter,
        increaseBy
    }
}
