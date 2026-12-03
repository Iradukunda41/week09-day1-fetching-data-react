import { useEffect, useState } from "react"
import axios from "axios"
import { fetchCategories, deleteProduct } from "../api/products"
import { useProducts } from "../hooks/useProducts"
import AddProductForm from "../components/AddProductForm"

const LIMIT = 12

function getSearchParam(name, fallback) {
  return new URLSearchParams(window.location.search).get(name) ?? fallback
}

export default function ProductsPage() {
  const [category, setCategory] = useState(() => getSearchParam("category", ""))
  const [page, setPage] = useState(() => Math.max(1, Number(getSearchParam("page", 1)) || 1))
  const [categories, setCategories] = useState([])
  const [actionError, setActionError] = useState(null)

  const { products, setProducts, total, status, error } = useProducts({
    category,
    limit: LIMIT,
    skip: (page - 1) * LIMIT,
  })
  const totalPages = Math.max(1, Math.ceil(total / LIMIT))

  useEffect(() => {
    const controller = new AbortController()
    fetchCategories({ signal: controller.signal })
      .then(setCategories)
      .catch((e) => {
        if (!axios.isCancel(e)) console.error(e)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const url = new URL(window.location.href)
    if (category) url.searchParams.set("category", category)
    else url.searchParams.delete("category")
    url.searchParams.set("page", page)
    window.history.replaceState(null, "", url)
  }, [category, page])

  function handleCategoryChange(e) {
    setCategory(e.target.value)
    setPage(1)
  }

  // Add: use the product returned by the server, put it at the top
  function handleAdded(created) {
    setActionError(null)
    setProducts((prev) => [created, ...prev])
  }

  // Delete: optimistic removal, roll back on error
  async function handleDelete(id) {
    setActionError(null)
    const previous = products
    setProducts((prev) => prev.filter((p) => p.id !== id)) // optimistic
    try {
      await deleteProduct(id)
    } catch (err) {
      setProducts(previous) // roll back
      setActionError("Couldn't delete the product. Please try again.")
    }
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600">Mini-shop</h1>

      <AddProductForm onAdded={handleAdded} />

      <div className="mt-6">
        <label className="mr-2 text-sm font-medium" htmlFor="category">Category:</label>
        <select
          id="category"
          value={category}
          onChange={handleCategoryChange}
          className="rounded border px-3 py-1"
        >
          <option value="">All products</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {actionError && <p className="mt-4 text-red-600">{actionError}</p>}
      {status === "loading" && <p className="mt-6">Loading products...</p>}
      {status === "error" && <p className="mt-6 text-red-600">{error}</p>}

      {status === "success" && (
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {products.map((p) => (
            <li key={p.id} className="flex flex-col justify-between gap-3 rounded border p-3">
              <span>{p.title}</span>
              <button
                onClick={() => handleDelete(p.id)}
                className="self-start rounded border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page <= 1}
          className="rounded border px-4 py-1 disabled:opacity-40"
        >
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= totalPages}
          className="rounded border px-4 py-1 disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  )
}