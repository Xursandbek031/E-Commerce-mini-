import {useState} from 'react'
import { useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { useCart } from "../hooks/useCart";


function ProductDetail() {
	const { addToCart } = useCart()
	const [quantity, setQuantity] = useState(1)
	const { id } = useParams()
	
	const { data, loading, err } = useFetch(`http://localhost:3000/products?id=${id}`)

	return (
		<div>
			{loading && <p>Loading</p>}
			{err && <p>{err}</p>}
			{data && data.length === 0 && <p className='container pt-8 text-2xl'>No product found</p>}
			{data && data.map((product) => (
				<div key={product.id} className='container flex justify-between items-center py-8'>
					<div className='w-1/2'>
						<img src={"."+product.image} alt={product.title} className='w-5/6' />
					</div>
					<div className='w-1/2 pl-8'>
						<h2 className='text-5xl font-bold mb-4'>{product.title}</h2>
						<p className='text-4xl font-semibold mb-4'>${product.price}</p>
						<hr />
						<p className='text-xl text-gray-700 mt-3 mb-4'>{product.description}</p>
						<h3 className='text-2xl font-bold mb-3'>Quantity</h3>
						<div className='flex items-center'>
							<button className='bg-gray-300 text-black py-2 px-4 rounded-tl-md rounded-bl-md' onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}>-</button>
							<input type="number" value={quantity} min={1} className='text-center w-20 py-2 h-10 px-3 border border-gray-400 text-lg' onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} />
							<button className='bg-gray-300 text-black py-2 px-4 rounded-tr-md rounded-br-md' onClick={() => setQuantity(quantity + 1)}>+</button>
						</div>
						<br />
						<button onClick={()=>addToCart(product, quantity)} className='bg-orange-600 text-white py-2 px-4 rounded-md'>Add to Cart</button>
					</div>
				</div>
			))}
		</div>
	)
}

export default ProductDetail