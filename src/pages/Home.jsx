import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'
import ProductCard from '../components/ProductCard'

function Home() {
	const { data, loading, err } = useFetch("http://localhost:3000/products")

	const [search, setSearch] = useState("")

	const filteredProducts = data ? data.filter(product => 
		product.title.toLowerCase().includes(search.toLowerCase())
	) : [];

	return (
		<div className="container mx-auto py-4">
			<div className="mb-6">
				<input
					type="text"
					placeholder="Search products..."
					value={search}
					onChange={e => setSearch(e.target.value)}
					className="w-1/3 py-3 px-4 border border-gray-400 rounded-md text-lg"
				/>
			</div>
			<h2 className="text-2xl font-bold mb-8">Featured Products</h2>
			{loading && <p>Loading</p>}
			
			{err && <p>{err}</p>}
			{data && data.length === 0 && <p>No products found</p>}
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6'>
				{filteredProducts && filteredProducts.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</div>
	)
}

export default Home