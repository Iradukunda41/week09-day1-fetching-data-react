import { useEffect, useState } from "react"
import axios from "axios"
import { fetchProducts, fetchProductsByCategory } from "../api/products"

export function useProducts({ category = "", limit = 12, skip = 0 } = {}) {
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [status, setStatus] = useState("loading") // "loading" | "success" | "error"
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    setStatus("loading") // reset on every change, so no stale data is shown as fresh
    setError(null)

    const request = category
      ? fetchProductsByCategory(category, { limit, skip, signal: controller.signal })
      : fetchProducts({ limit, skip, signal: controller.signal })

    request
      .then((data) => {
        setProducts(data.products)
        setTotal(data.total)
        setStatus("success")
      })
      .catch((err) => {
        if (axios.isCancel(err)) return // cancelled on purpose, ignore
        setError(err.userMessage || err.message)
        setStatus("error")
      })

    return () => controller.abort() // cancel the old request when inputs change
  }, [category, limit, skip])

  // setProducts is returned so Step 5 (Add and Delete) can update the list locally
  return { products, setProducts, total, status, error }
}