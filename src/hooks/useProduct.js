import { useEffect, useState } from "react"
import axios from "axios"
import { fetchProduct } from "../api/products"

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [status, setStatus] = useState(id ? "loading" : "idle")
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return // the "enabled" pattern: do nothing until we have an id

    const controller = new AbortController()
    setStatus("loading")
    setError(null)

    fetchProduct(id, { signal: controller.signal })
      .then((data) => {
        setProduct(data)
        setStatus("success")
      })
      .catch((err) => {
        if (axios.isCancel(err)) return
        setError(err.userMessage || err.message)
        setStatus("error")
      })

    return () => controller.abort()
  }, [id])

  return { product, status, error }
}