import { useEffect, useRef, useState } from "react"
import { InitialValues, OnChangeArgs, ProductProps } from "../interfaces/products.interfaces"


interface UseProductProps {
    product: ProductProps,
    onChange?: (args: OnChangeArgs) => void
    value?: number,
    initialValues?: InitialValues
}


export const useProduct = ({ onChange, product, value, initialValues }: UseProductProps) => {
    const initialValue = initialValues?.count || value || 0

    const [counter, setCounter] = useState<number>(initialValue)

    console.log({ counter })

    const isMounted = useRef(false)

    const increaseBy = (valeu: number) => {

        let newValue = 0

        newValue = Math.max(counter + valeu, 0)

        if (initialValues?.maxCount) {
            newValue = Math.min(newValue, initialValues.maxCount)
        }

        setCounter(newValue)

        onChange && onChange({ count: newValue, product })

    }

    const reset = () => {
        setCounter(initialValue)
    }

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            return
        }
        setCounter(value || initialValue)
    }, [value])


    return {
        counter,
        isMaxCountReached: !!initialValues?.count && initialValues.maxCount === counter,
        maxCount: initialValues?.maxCount,
        increaseBy,
        reset
    }
}
