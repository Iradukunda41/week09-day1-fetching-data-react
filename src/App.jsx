import HomeNested from "./pages/HomeNested"
import HomeParallel from "./pages/HomeParallel"
import ProductsPage from "./pages/ProductsPage"

const VERSION = "products" // "nested" | "parallel" | "products"

function App() {
  if (VERSION === "nested") return <HomeNested />
  if (VERSION === "parallel") return <HomeParallel />
  return <ProductsPage />
}

export default App