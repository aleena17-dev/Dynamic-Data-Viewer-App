const productContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");
const loading = document.getElementById("loading");

let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 8;

// Fetch Products
async function fetchProducts() {

    loading.classList.remove("hidden");

    try {

        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        allProducts = data.products;
        filteredProducts = [...allProducts];

        loadCategories();
        displayProducts();

    } catch (error) {

        productContainer.innerHTML = `
        <div class="col-span-full text-center py-10">
            <h2 class="text-3xl font-bold text-red-600">
                Failed To Load Products
            </h2>

            <p class="text-gray-500 mt-2">
                Please check your internet connection.
            </p>
        </div>
        `;

        console.log(error);

    } finally {

        loading.classList.add("hidden");

    }

}

// Load Categories
function loadCategories() {

    const categories = [...new Set(allProducts.map(product => product.category))];

    categories.forEach(category => {

        categoryFilter.innerHTML += `
        <option value="${category}">
            ${category}
        </option>
        `;

    });

}

// Display Products
function displayProducts() {

    productContainer.innerHTML = "";

    if (filteredProducts.length === 0) {

        productContainer.innerHTML = `
        <div class="col-span-full text-center py-10">
            <h2 class="text-2xl font-bold text-red-500">
                No Products Found
            </h2>
        </div>
        `;

        return;
    }

    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;

    const productsToShow = filteredProducts.slice(start, end);

    productsToShow.forEach(product => {productContainer.innerHTML += `

        <div class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <img
                src="${product.thumbnail}"
                alt="${product.title}"
                class="w-full h-52 object-cover">

            <div class="p-4">

                <h2 class="text-xl font-bold mb-2">
                    ${product.title}
                </h2>

                <p class="text-gray-600 text-sm mb-3">
                    ${product.description.substring(0,80)}...
                </p>

                <div class="flex justify-between items-center">

                    <span class="text-green-600 font-bold text-lg">
                        $${product.price}
                    </span>


                    <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                        ${product.category}
                    </span>
                    <button
onclick="toggleFavorite(${product.id})"
class="mt-4 w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg transition">

❤️ Add to Favorites

</button>

                </div>

            </div>

        </div>

        `;

    });

    createPagination();

}

// Search
searchInput.addEventListener("input", () => {

    currentPage = 1;

    filterProducts();

});

// Category Filter
categoryFilter.addEventListener("change", () => {

    currentPage = 1;

    filterProducts();

});

// Price Sorting
sortPrice.addEventListener("change", () => {

    filterProducts();

});
function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    filteredProducts = allProducts.filter(product => {

        const matchSearch =
            product.title.toLowerCase().includes(searchValue);

        const matchCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchSearch && matchCategory;

    });

    if (sortPrice.value === "low") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }

    if (sortPrice.value === "high") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    displayProducts();

}

function createPagination() {

    const oldPagination =
        document.getElementById("pagination");

    if (oldPagination) {

        oldPagination.remove();

    }

    const totalPages =
        Math.ceil(filteredProducts.length / productsPerPage);

    const pagination =
        document.createElement("div");

    pagination.id = "pagination";

    pagination.className =
        "flex justify-center gap-2 mt-8 flex-wrap";

    for (let i = 1; i <= totalPages; i++) {

        pagination.innerHTML += `
        <button
        onclick="changePage(${i})"
        class="px-4 py-2 rounded-lg ${
            currentPage === i
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
        }">

        ${i}

        </button>
        `;

    }

    productContainer.after(pagination);

}

function changePage(page) {

    currentPage = page;

    displayProducts();

}

fetchProducts();
// ===========================
// LocalStorage Favorites
// ===========================

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

function toggleFavorite(id){

    if(favorites.includes(id)){

        favorites =
        favorites.filter(item => item !== id);

        alert("Removed from Favorites");

    }else{

        favorites.push(id);

        alert("Added to Favorites");

    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}

console.log("Favorites:", favorites);