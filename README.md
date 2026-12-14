# ShopNest

A responsive React storefront built with Vite, React Router, Axios, and the Context API.

## Run locally

```sh
npm install
npm run dev
```

By default, the storefront loads products from Fake Store API. To connect it to the Phase 4 backend, create a `.env` file and set the products endpoint:

```sh
VITE_PRODUCTS_API_URL=https://your-backend.example/api/products
```

The endpoint should return a JSON array of products with `id`, `title`, `price`, `description`, `category`, and `image` properties. The product detail route appends `/:id` to this endpoint.

## Build and deploy

```sh
npm run build
```

The production bundle is generated in `dist`. To deploy on Netlify, create a new site from this repository, set the base directory to `assigment_6/shopnest` if deploying from the repository root, set the build command to `npm run build`, and the publish directory to `dist`. Add `VITE_PRODUCTS_API_URL` to the site's environment variables when using the Phase 4 backend. `public/_redirects` is included so direct visits and refreshes on React Router routes are served by the app.
# e_commerce_shopNest
