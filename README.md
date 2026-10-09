# RetailTrend Vista AI

**A smart stock and sales dashboard for small retailers and warehouse operators**

Many small shops and warehouses still track stock in notebooks and spreadsheets. That makes it easy to run out of a best-seller, or to sit on stock that never sells, and by the time anyone notices, the sale is gone. RetailTrend is a final-year project that imagines a better way: a clear, modern dashboard that shows what is in stock, what is selling, what is running low, and what to reorder.

> Final-year Bachelor of Engineering project, Department of Computer Science and Engineering, Vivekananda Institute of Technology (VKIT), 2024–2025. 

---

## What you can do in the app

- **Log in as a user or an admin**, with sign-up and forgotten-password options.
- **See a dashboard at a glance:** total revenue, number of products, low-stock items, and a sales overview you can switch between weekly, monthly and quarterly views.
- **Manage inventory:** browse products with SKU, category, quantity, price and supplier, and filter by All, Low Stock, Reorder or Overstock. Each item has a colour-coded status such as Good, Medium or Low.
- **Manage products:** add, edit and delete items, grouped by category such as Clothing, Festival and Home & Kitchen.
- **Check stock health:** a stock-level view shows how full each product is and flags items that need reordering.
- **Review sales:** online versus offline sales, top-performing products and categories, best-selling day and average order value.
- **Explore the ML Insights area,** with four views: *Sales Predictions*, *Inventory Optimization*, *Festival Impact* and *Advanced Analysis*.
- **See customer segments** such as premium shoppers, festival shoppers, repeat customers and occasional buyers.
- **Customise the look:** light, dark or system theme, accent colours, and a compact or comfortable layout.



## Why it is designed this way

The idea behind the project is to move inventory control from *reacting* to *planning ahead*. Instead of finding out an item has run out, the dashboard is meant to warn you earlier and suggest what to do. It is aimed at small and mid-sized businesses in India, where smart inventory tools tend to be expensive or built for large companies, and the sample data is Indian retail: sarees, kurtas, festival items and regional products.

## What the full system is designed to do

The project report lays out the complete design for a system that would:

1. Take in sales and stock data from barcode scanners, point-of-sale systems, sensors or CSV uploads.
2. Clean and normalise it.
3. Forecast demand with time-series models (ARIMA for smaller datasets, LSTM for larger ones).
4. Send low-stock and overstock alerts, and suggest how much to reorder using simple rules combined with the forecast.
5. Store everything in a database and show it in charts and reports.

This design is documented in the block diagram, sequence diagram, flowchart and pseudocode in the report.

## What is actually built *(please edit this section so it is true)*

This is the most important section for anyone reading your repository. Be exact about it.

- **Built:** the web application's interface and screens listed above. It is a front-end built with React and TypeScript.
- **Sample data:** the figures shown on the dashboards, such as revenue, forecast accuracy and the savings estimate, come from **sample data used to demonstrate the design**, not from a model trained on real retail data. *(If that is wrong, and you really trained ARIMA, XGBoost or BERT models, tell me which and on what data, and I will rewrite this section and the results.)*
- **Designed but not built:** IoT sensors, live marketplace connections, ERP syncing, email and SMS alerts, and automatic purchase orders. They are described in the report as the design and future scope. *(Edit this list to match what you actually did.)*

## Tech stack

React · TypeScript · Vite · Tailwind CSS · Recharts · Node.js

## Run it yourself

```bash
git clone https://github.com/Sumu28/<your-repo-name>.git
cd <your-repo-name>
npm install
npm run dev
```

Then open the local address that Vite prints in your terminal. *(Check the exact commands against the scripts in `package.json`.)*

You need a modern browser and Node.js, and the report suggests at least 4 GB of RAM.

## Where this could go next

- Connect it to a real backend and database so stock changes save and persist
- Train and evaluate forecasting models on a real or public retail dataset, and report the actual error
- Add real alerts by email or SMS
- Integrate with point-of-sale and e-commerce platforms
- Add a mobile-friendly layout and multilingual support for regional shopkeepers

## Authors

Sumukha S, Darshan K, Lavanya G k, Kavya K
Department of Computer Science and Engineering, Vivekananda Institute of Technology
