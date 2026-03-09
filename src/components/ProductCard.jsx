import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ product }) {

	return (
		<div className='bg-white border border-gray-400 rounded-md overflow-auto'>
			<img src={product.image} alt={product.name} className='w-80 h-72 border-b border-b-gray-400' />
			<div className='flex flex-col gap-2 p-4'>
				<h2 className='text-xl font-semibold'>{product.title}</h2>
				<p className='text-2xl font-semibold'>${product.price}</p>
				<Link to={`/product/${product.id}`} className='bg-blue-950 text-white py-2 text-center px-4 rounded-md inline-block'>View Details</Link>
			</div>
		</div>
	)
}

export default ProductCard