import { useEffect, useState } from "react"
import axios from "axios"
import { fetchCategories, fetchProducts } from "../api/products"

export default function HomeParallel() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    const controller = new AbortController()
    Promise.all([
      fetchCategories({ signal: controller.signal }),
      fetchProducts({ limit: 8, signal: controller.signal }),
    ])
      .then(([cats, productsRes]) => {
        setCategories(cats)
        setProducts(productsRes.products)
        setStatus("success")
      })
      .catch((e) => {
        if (!axios.isCancel(e)) setStatus("error")
      })
    return () => controller.abort()
  }, [])

  if (status === "loading") return <p className="p-6">Loading...</p>
  if (status === "error") return <p className="p-6 text-red-600">Could not load the page</p>

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600">Mini-shop (parallel)</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.slice(0, 8).map((c) => (
          <span key={c} className="rounded-full bg-gray-100 px-3 py-1 text-sm">{c}</span>
        ))}
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {products.map((p) => (
          <li key={p.id} className="rounded border p-3">{p.title}</li>
        ))}
      </ul>
    </div>
  )
}