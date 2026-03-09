import { Link } from 'react-router-dom'

function Navbar() {
	return (
		<div className='bg-white shadow-md py-4'>
			<div className='container mx-auto'>
				<nav className='flex justify-between'>
					<h2 className='text-3xl font-bold'>Mini<span className='text-orange-600'>Shop</span></h2>
					<div className='text-2xl font-semibold flex gap-14 items-center'>
						<Link to='/'>Home</Link>
						<Link to='/cart'>Cart</Link>
						{/* <i className="fa-solid fa-cart-shopping"></i> */}
					</div>
				</nav>
			</div>
		</div>
	)
}

export default Navbar