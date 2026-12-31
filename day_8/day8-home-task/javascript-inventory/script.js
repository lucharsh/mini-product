const API_URL = "api.php";

let products = [];

const productForm = document.getElementById("productForm");
const productNameInput = document.getElementById("productName");
const productPriceInput = document.getElementById("productPrice");
const productQuantityInput = document.getElementById("productQuantity");
const productCategoryInput = document.getElementById("productCategory");
const productList = document.getElementById("productList");
const productNames = document.getElementById("productNames");
const searchInput = document.getElementById("searchInput");
const totalProducts = document.getElementById("totalProducts");
const inventoryValue = document.getElementById("inventoryValue");
const lowStockCount = document.getElementById("lowStockCount");
const emptyState = document.getElementById("emptyState");
const toastBanner = document.getElementById("toastBanner");
const toastMessage = document.getElementById("toastMessage");
const dismissToast = document.getElementById("dismissToast");

function showToast(message, type) {
    toastMessage.textContent = message;
    toastBanner.className = "mb-6 flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium fade-in ";
    toastBanner.className += type === "success"
        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
        : "border-rose-500/40 bg-rose-500/10 text-rose-300";
}

dismissToast.addEventListener("click", function () {
    toastBanner.classList.add("hidden");
});

function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function displayProducts(productArray) {
    productList.replaceChildren();

    if (productArray.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    productArray.forEach(function (product) {
        const isLowStock = product.quantity < 5;
        const card = document.createElement("article");
        card.className = "flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition-all hover:border-cyan-500/50";

        const topRow = document.createElement("div");
        topRow.className = "mb-3 flex items-start justify-between gap-2";

        const title = document.createElement("h3");
        title.className = "text-base font-semibold text-white";
        title.textContent = product.name;

        const badge = document.createElement("span");
        badge.className = isLowStock
            ? "whitespace-nowrap rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-mono font-semibold text-amber-400"
            : "whitespace-nowrap rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-mono font-semibold text-emerald-400";
        badge.textContent = isLowStock ? "Low Stock" : "Stock Available";
        topRow.append(title, badge);

        const details = document.createElement("div");
        details.className = "mb-4 space-y-1.5 font-mono text-xs text-slate-300";
        details.innerHTML =
            "<p><span class='text-slate-500'>ID:</span> #" + product.id + "</p>" +
            "<p><span class='text-slate-500'>Price:</span> <span class='text-emerald-400'>" + formatINR(product.price) + "</span></p>" +
            "<p><span class='text-slate-500'>Quantity:</span> " + product.quantity + "</p>" +
            "<p><span class='text-slate-500'>Category:</span> " + product.category + "</p>";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete Product";
        deleteButton.className = "w-full cursor-pointer rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-500/20";
        deleteButton.addEventListener("click", function () {
            deleteProduct(product.id);
        });

        card.append(topRow, details, deleteButton);
        productList.appendChild(card);
    });
}

async function fetchProducts(searchText = "") {
    const query = searchText !== "" ? "?search=" + encodeURIComponent(searchText) : "";
    const response = await fetch(API_URL + query);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to fetch products from MySQL.");
    }

    return Array.isArray(data.products) ? data.products : [];
}

productForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = productNameInput.value.trim();
    const price = Number(productPriceInput.value);
    const quantity = Number(productQuantityInput.value);
    const category = productCategoryInput.value.trim();

    if (
        name === "" ||
        category === "" ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(quantity) ||
        quantity < 0
    ) {
        showToast("Please enter valid product details.", "error");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: name,
                price: price,
                quantity: quantity,
                category: category
            })
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to save product.");
        }

        productForm.reset();
        showToast("Product saved to MySQL via api.php.", "success");
        await updateInventory();
    } catch (error) {
        showToast(error.message, "error");
    }
});

async function deleteProduct(productId) {
    try {
        const response = await fetch(API_URL + "?id=" + encodeURIComponent(productId), {
            method: "DELETE"
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Failed to delete product.");
        }

        showToast("Product deleted from MySQL.", "success");
        await updateInventory();
    } catch (error) {
        showToast(error.message, "error");
    }
}

let searchTimer = null;
searchInput.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
        updateInventory();
    }, 200);
});

function calculateInventoryValue() {
    let totalValue = 0;
    products.forEach(function (product) {
        totalValue += product.price * product.quantity;
    });
    return totalValue;
}

function calculateLowStock() {
    return products.filter(function (product) {
        return product.quantity < 5;
    }).length;
}

function displayProductNames() {
    const names = products.map(function (product) {
        return product.name;
    });

    productNames.replaceChildren();
    names.forEach(function (name) {
        const listItem = document.createElement("li");
        listItem.className = "rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200";
        listItem.textContent = name;
        productNames.appendChild(listItem);
    });
}

async function updateInventory() {
    const searchText = searchInput.value.trim().toLowerCase();

    try {
        products = await fetchProducts(searchText);
        totalProducts.textContent = String(products.length);
        inventoryValue.textContent = formatINR(calculateInventoryValue());
        lowStockCount.textContent = String(calculateLowStock());
        displayProducts(products);
        displayProductNames();
    } catch (error) {
        showToast(error.message, "error");
    }
}

updateInventory();
