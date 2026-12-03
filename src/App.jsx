import { useEffect, useState } from "react";
import Handlebars from "handlebars";

// Register the helper at module level, before the App component renders.
Handlebars.registerHelper("formatCurrency", function (amount) {
  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return "$0.00";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
});

// The Handlebars template loops through tags and uses the built-in @first
// data variable to add a special class to the first tag only.
const productTemplate = Handlebars.compile(`
  <article class="product-card">
    <div class="product-card__top">
      <span class="eyebrow">Featured product</span>
      <span class="discount-badge">{{discountPercentage}}% OFF</span>
    </div>

    <h2 class="product-card__title">{{title}}</h2>

    <div class="price-row">
      <span class="price">{{formatCurrency price}}</span>
      <span class="price-caption">Current price</span>
    </div>

    <div class="tags-section">
      <h3>Product tags</h3>
      <div class="tag-list">
        {{#each tags}}
          <span class="tag {{#if @first}}tag--first{{/if}}">{{this}}</span>
        {{/each}}
      </div>
    </div>
  </article>
`);

export default function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://dummyjson.com/products/1", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong while loading the product.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <main className="page-shell">
        <p className="status-message" role="status">Loading product details...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-shell">
        <div className="error-message" role="alert">
          <h2>Unable to load product</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try again</button>
        </div>
      </main>
    );
  }

  // Handlebars is called only after the API has returned a product object.
  const productMarkup = product ? productTemplate(product) : "";

  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="page-kicker">React + Handlebars practical</p>
        <h1>Product details</h1>
        <p className="page-description">
          Product information fetched from the DummyJSON API and formatted with a Handlebars template.
        </p>
      </header>

      {product && (
        <section
          className="rendered-product"
          aria-label="Product card"
          dangerouslySetInnerHTML={{ __html: productMarkup }}
        />
      )}

      <footer className="page-footer">
        Data source: <a href="https://dummyjson.com/products/1" target="_blank" rel="noreferrer">DummyJSON Products API</a>
      </footer>
    </main>
  );
}
