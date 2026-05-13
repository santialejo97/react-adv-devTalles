import { useContext } from "react"
import { productContext } from "./ProductCard"
import styles from "../styles/styles.module.css";

export interface ProductTitleProps {
    title?: string,
    className?: string
    style?: React.CSSProperties
}

export const ProductTitle = ({ title = '', className, style }: ProductTitleProps) => {

    const { product: { title: titleProduct } } = useContext(productContext)

    return (
        <>
            <span
                className={`${styles.productDescription} ${className}`}
                style={style}
            >{title ? title : titleProduct}</span>
        </>
    )
}