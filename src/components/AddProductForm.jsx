import { useState } from "react"
import { createProduct } from "../api/products"

export default function AddProductForm({ onAdded }) {
  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    setError(null)
    try {
      const created = await createProduct({ title: title.trim(), price: Number(price) || 0 })
      onAdded(created) // parent puts it at the top of the list
      setTitle("")
      setPrice("")
    } catch (err) {
      setError(err.userMessage || err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex flex-wrap items-end gap-3 rounded border p-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded border px-3 py-1"
          placeholder="New product name"
        />
      </div>
      <div>
        <label htmlFor="price" className="block text-sm font-medium">Price</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-28 rounded border px-3 py-1"
          placeholder="0"
        />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="rounded bg-blue-600 px-4 py-1 text-white disabled:opacity-50"
      >
        {saving ? "Adding..." : "Add product"}
      </button>
      {error && <p className="w-full text-sm text-red-600">{error}</p>}
    </form>
  )
}