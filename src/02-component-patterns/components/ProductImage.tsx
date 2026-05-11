import { useContext } from "react";
import noImage from "../assets/no-image.jpg";
import { productContext } from "./ProductCard";
import styles from "../styles/styles.module.css";

export const ProductImage = ({ img = '' }) => {

    const { product: { img: imageProduct } } = useContext(productContext)
    let imgToShow: string = '';
    if (img) {
        imgToShow = img
    } else if (imageProduct) {
        imgToShow = imageProduct
    }

    return (
        <>
            <img src={imgToShow ? imgToShow : noImage} alt="Product Image" className={styles.productImg} />
        </>
    )
}