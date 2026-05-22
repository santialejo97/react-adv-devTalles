
import styles from "../styles/styles.module.css";
import { useProduct } from "../hooks/useProduct";
import { createContext, JSX } from "react";
import { ProductContextProps, ProductProps, OnChangeArgs, InitialValues, ProductCardHandlers } from '../interfaces/products.interfaces';

export const productContext = createContext({} as ProductContextProps)
const { Provider } = productContext

export interface ProductCardProps {
    product: ProductProps;
    className?: string;
    // children?: ReactElement | ReactElement[];
    children: (args: ProductCardHandlers) => JSX.Element;
    style?: React.CSSProperties,
    onChange?: (arg: OnChangeArgs) => void,
    value?: number,
    initialValues?: InitialValues
}



export const ProductCard = ({ children, product, className, style, onChange, value, initialValues }: ProductCardProps) => {

    const { counter, increaseBy, maxCount, isMaxCountReached, reset } = useProduct({ onChange, product, value, initialValues })

    return (
        <Provider value={{
            counter,
            increaseBy,
            product,
            maxCount
        }}>

            <div className={`${styles.productCard} ${className}`}
                style={style}
            >
                {children({
                    count: counter,
                    maxCount: initialValues?.maxCount,
                    isMaxCountReached,
                    product,
                    increaseBy,
                    reset
                })}
            </div>
        </Provider>
    )
}



