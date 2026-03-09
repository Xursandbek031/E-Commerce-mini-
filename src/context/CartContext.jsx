import { createContext, useState, useEffect } from "react"

export const CartContext = createContext()

export function CartProvider({ children }) {
	const [cart, setCart] = useState(
		JSON.parse(localStorage.getItem("cart")) || []
	)

	// localStorage saqlash
	useEffect(() => {
		localStorage.setItem("cart", JSON.stringify(cart))
	}, [cart])

	// Add to cart
	const addToCart = (product, quantity) => {
		const exist = cart.find(item => item.id === product.id)

		if (exist) {
			setCart(
				cart.map(item =>
					item.id === product.id
						? { ...item, quantity: item.quantity + quantity }
						: item
				)
			)
			alert("Product quantity increased")
		} else {
			setCart([...cart, { ...product, quantity: quantity }])
			alert("Product added to cart")
		}
	}

	// Remove
	const removeFromCart = (id) => {
		setCart(cart.filter(item => item.id !== id))
	}

	// clear cart
	const clearCart = () => {
		setCart([])
		alert("Cart cleared")
	}
	// Quantity
	const changeQuantity = (id, type) => {
		setCart(
			cart.map(item =>
				item.id === id
					? {
						...item,
						quantity:
							type === "inc"
								? item.quantity + 1
								: item.quantity - 1
					}
					: item
			)
			.filter(item => item.quantity > 0)
		)
	}

	return (
		<CartContext.Provider
			value={{ cart, addToCart, removeFromCart, changeQuantity, clearCart }}
		>
			{children}
		</CartContext.Provider>
	)
}
