import { useState } from "react"
import { OnChangeArgs, ProductInCard } from "../interfaces/products.interfaces"

export const useShopping = () => {

    const [shoppingCard, setShoppingCard] = useState<{ [key: string]: ProductInCard }>()

    const onProductCountChange = ({ count, product }: OnChangeArgs) => {

        // setShoppingCard(oldShoppingCard => {

        //     let productInCard: ProductInCard = { ...product, count: 0 }

        //     if (oldShoppingCard) {
        //         productInCard = oldShoppingCard[product.id] || { ...product, count: 0 }
        //     }


        //     if (Math.max(productInCard.count + count, 0) > 0) {
        //         productInCard.count += count
        //         return {
        //             ...oldShoppingCard,
        //             [product.id]: productInCard
        //         }
        //     }

        //     if (oldShoppingCard) {
        //         const { [product.id]: toDelete, ...rest } = oldShoppingCard
        //         return { ...rest }
        //     }


        // })


        if (count == 0) {

            setShoppingCard(prev => {

                if (prev) {
                    const key = product.id

                    const { [key]: toDelete, ...rest } = prev

                    return { ...rest }
                }

            })

            return
        }

        setShoppingCard(prev => ({ ...prev, [product.id]: { ...product, count } }))

    }

    return {
        shoppingCard,
        onProductCountChange
    }
}
