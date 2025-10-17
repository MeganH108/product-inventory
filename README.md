**Product Inventory System**
A simple full-stack Product Inventory Management System built with Node.js, Express, and EJS.
This project provides a backend API and a front-end interface to add, update, search, sort, and filter products, with all data stored persistently in a local products.json file.

**Features**
Core Functionality
Add Products — Add new products to the inventory (saved to products.json)
Update Products — Modify product details (price, category, quantity)
Search Products — Find items by name or category using binary search
Sort Products — Sort inventory by name, price, or category using quicksort
Filter Products — Retrieve a product by its unique ID
Persistent Data — Products are stored in and retrieved from a local JSON file

**Frontend**
Built using EJS templating for dynamic rendering
Displays all products in a clean HTML table
Includes a form for adding new products via a POST request to the backend API


**Installation & Setup**
Clone the repository
git clone https://github.com/MeganH108/product-inventory.git
cd product-inventory
Install dependencies
npm install
Start the server
npm start
Open in your browser
http://localhost:3000/products

**API Endpoints**
Method	Endpoint	Description
GET	/products	Render the EJS product list
POST	/api/products	Add a new product
PUT	/api/products/:id	Update product details
GET	/api/products/search?name=Shoes	Search by name or category
GET	/api/products/sort?key=price	Sort products by key
GET	/api/products/:id	Filter by product ID

**Technologies Used**
Node.js – Server runtime
Express.js – Web framework
EJS – Front-end templating engine
HTML / CSS / JavaScript – Client interface
fs (File System) – For reading/writing JSON data

**Algorithms Implemented**
Binary Search – For efficient product lookup by name/category
Quicksort – For sorting by name, price, or category

**Future Improvements**
Implement product deletion functionality
Add database support (MongoDB)
Include authentication for admin users
Enhance UI with client-side rendering or React frontend
