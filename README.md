# React E-commerce Website

A lightweight React storefront built with Vite.

## Available Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run server`

## Backend

The project includes a simple Express backend in `server.js`.

- `GET /api/products` - fetch product catalog
- `POST /api/products` - add a new product
- `DELETE /api/products/:id` - remove a product
- `POST /api/checkout` - mock payment processing

The backend stores data in `server/data/products.json`.

## Deployment

1. Install dependencies:
   - `npm install`
2. Build the frontend:
   - `npm run build`
3. Start the production server:
   - `npm start`

The Express server serves the production build from `dist` and exposes the API.

## Payment gateways

- Mock payment integration for Credit Card, PayPal, and Google Pay
- Processing handled by `POST /api/checkout`
- Cart clears automatically after successful payment

## Features

- Product listing
- Add items to cart
- Cart drawer with totals
- Responsive layout
