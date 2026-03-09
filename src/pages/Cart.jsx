import { useCart } from "../hooks/useCart"

function Cart() {
	const { cart: product, changeQuantity, removeFromCart, clearCart } = useCart()
	return (
		<div className='container'>
			<h2 className='text-4xl font-bold my-4 border-b pb-3'>Shopping Cart</h2>
			<table className='w-full'>
				<thead>
					<tr className='border-b-2 text-3xl'>
						<th className='text-left py-3'>Product</th>
						<th className='text-center py-3'>Price</th>
						<th className='text-center py-3'>Quantity</th>
						<th className='text-center py-3'>Total</th>
						<th className='text-center py-3'>Delete</th>
					</tr>
				</thead>
				<tbody>
					{product.map((item) => {
						return (
							<tr className='border-b-2 text-2xl'>
								<td className='text-left py-3'>{item.title}</td>
								<td className='text-center py-3'>{item.price}$</td>
								<td className='text-center py-3'>
									<button onClick={() => changeQuantity(item.id, "dec")} className='bg-gray-300 text-black py-2 px-4 rounded-tl-md rounded-bl-md'>-</button>
									<input type="number" value={item.quantity} className='text-center w-16 py-2 h-12 px-3 border border-gray-400' />
									<button onClick={() => changeQuantity(item.id, "inc")} className='bg-gray-300 text-black py-2 px-4 rounded-tr-md rounded-br-md'>+</button>
								</td>
								<td className='text-center py-3'>{(item.price * item.quantity)}$</td>
								<td className='text-center py-3'><button onClick={() => removeFromCart(item.id)}><i className="fa-solid fa-trash text-red-600"></i></button></td>
							</tr>
						)
					})}
					{product.length === 0 && (
						<tr>
							<td colSpan="5" className='text-center py-4 text-2xl'>Your cart is empty</td>	
						</tr>
					)}
					<tr>
						<td colSpan="4" className='text-right py-4 text-2xl'>Total:</td>
						<td className='text-center py-4 text-2xl'>
							{product.reduce((acc, item) => acc + item.price * item.quantity, 0)}$
						</td>
					</tr>
				</tbody>
				{product.length > 0 && <button onClick={clearCart} className='bg-red-500 text-white px-4 py-2 rounded-lg mt-4'>Clear All</button>}
			</table>

		</div>
	)
}

export default Cart