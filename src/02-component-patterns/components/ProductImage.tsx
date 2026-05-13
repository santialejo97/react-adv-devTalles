import { useContext } from "react";
import noImage from "../assets/no-image.jpg";
import { productContext } from "./ProductCard";
import styles from "../styles/styles.module.css";

export interface ProductImageProps {
    img?: string,
    className?: string
    style?: React.CSSProperties
}

export const ProductImage = ({ img = '', className, style }: ProductImageProps) => {

    const { product: { img: imageProduct } } = useContext(productContext)
    let imgToShow: string = '';
    if (img) {
        imgToShow = img
    } else if (imageProduct) {
        imgToShow = imageProduct
    }

    return (
        <>
            <img
                src={imgToShow ? imgToShow : noImage}
                alt="Product Image"
                className={`${styles.productImg} ${className}`}
                style={style} />
        </>
    )
}