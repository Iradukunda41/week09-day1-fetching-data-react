import { useEffect, useState } from "react"
import axios from "axios"
import { fetchCategories } from "../api/products"
import { useProducts } from "../hooks/useProducts"

function Featured() {
  const { products, status } = useProducts({ limit: 8 }) // request 2 starts only now
  if (status === "loading") return <p className="mt-6">Loading products...</p>
  if (status === "error") return <p className="mt-6 text-red-600">Could not load products</p>
  return (
    <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {products.map((p) => (
        <li key={p.id} className="rounded border p-3">{p.title}</li>
      ))}
    </ul>
  )
}

export default function HomeNested() {
  const [categories, setCategories] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchCategories({ signal: controller.signal }) // request 1
      .then(setCategories)
      .catch((e) => {
        if (!axios.isCancel(e)) console.error(e)
      })
    return () => controller.abort()
  }, [])

  if (!categories) return <p className="p-6">Loading categories...</p> // blocks the children

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600">Mini-shop (nested)</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {categories.slice(0, 8).map((c) => (
          <span key={c} className="rounded-full bg-gray-100 px-3 py-1 text-sm">{c}</span>
        ))}
      </div>
      <Featured />
    </div>
  )
}