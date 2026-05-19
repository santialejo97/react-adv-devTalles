
import { ProductButtons, ProductCard, ProductImage, ProductTitle } from "../components"
import "../styles/custom-style.css";
import { useShopping } from "../hooks/useShopping";
import { products } from "../data/products";




export const ShoppingPage = () => {

    const { onProductCountChange, shoppingCard } = useShopping()

    return (
        <div >
            <h1>Shopping Store Page </h1>
            <hr />

            <div style={{
                display: "flex",
                flexDirection: 'row',
                flexWrap: 'wrap'
            }}>

                {
                    products.map(product => (

                        <ProductCard
                            key={product.id}
                            product={product}
                            className="bg-dark text-white"
                            onChange={(event) => onProductCountChange(event)}
                            value={shoppingCard ? shoppingCard[product.id]?.count : 0}
                        >
                            <ProductImage className="custom-image" />
                            <ProductTitle className="text-white" />
                            <ProductButtons className="custom-buttons" />
                        </ProductCard>
                    ))
                }

                <div className="shopping-cart">

                    {
                        shoppingCard && Object.entries(shoppingCard).flatMap(([key, product]) =>
                        (
                            <ProductCard
                                product={product}
                                className="bg-dark text-white"
                                style={{ width: '100px' }}
                                key={key}
                                value={product.count}
                                onChange={onProductCountChange}
                            >
                                <ProductImage className="custom-image" />
                                <ProductButtons className="custom-buttons" />
                            </ProductCard>
                        ))

                    }
                </div>

            </div>

        </div>
    )
}


export default ShoppingPage