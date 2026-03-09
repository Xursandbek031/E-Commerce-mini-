import { useEffect, useState } from 'react'

export function useFetch(url) {
	const [data, setData] =useState(null)
	const [loading, setLoading] = useState(true)
	const [err, setErr] = useState(null)

	useEffect(()=>{
		const fetchData=async ()=>{
			setLoading(true)
			try {
				const response=await fetch(url)
				if(!response.ok){
					throw new Error(response.statusText)
				}
				const data=await response.json()
				setData(data)
				setLoading(false)	
			}
			catch (err) {
				setErr(err.message)
				setLoading(false)
			}
		}
		fetchData()
	},[url])
	
	return {data, loading, err}
}
