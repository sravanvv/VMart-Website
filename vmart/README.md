# V Mart website

The V Mart website presents current store offers, product photos, contact
details, and directions for the Porumamilla store.

## Run locally

From this directory:

```sh
npm ci
npm run dev
```

From the repository root, first enter the app directory:

```sh
cd vmart
```

## Update the offer list

Product names, categories, flyer prices, images, and the campaign date range are
kept in `src/data/anniversaryOffers.js`. Product photos are stored in
`public/images/offers/`. Update the dates and prices to match the latest
approved flyer before publishing a new campaign.

## Validate

```sh
npm run lint
npm run build
```
