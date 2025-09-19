
    // Sample Product Data
    const products = [
      {id:1,name:"Nike Air Max 270 React",brand:"Nike",price:299.43,img:"https://images.unsplash.com/photo-1711491559395-c82f70a68bfb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D.com%2Fnike-men-air-max-impact-4-basketball-shoes%2Fp%2F469685696_white%3Fsrsltid%3DAfmBOooQFJ3FrQvJSx8dMnqFCxbXoJ1V25jCU0sUJ_AWkJdMmeZVFOug&psig=AOvVaw10Es0gDN-6gnjmWJm62o22&ust=1758203763124000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIjt9sn5348DFQAAAAAhttps://images.unsplash.com/photo-1711491559395-c82f70a68bfb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:true},
      {id:2,name:"Adidas Running Shoes",brand:"Adidas",price:189.99,img:"https://images.unsplash.com/photo-1656057903797-175389ce695d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:true},
      {id:3,name:"Puma Sneakers",brand:"Puma",price:149.50,img:"https://images.unsplash.com/photo-1619253341026-74c609e6ce50?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:false},
      {id:4,name:"Nike Yellow Edition",brand:"Nike",price:289.99,img:"https://images.unsplash.com/photo-1610664676282-55c8de64f746?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:true},
      {id:5,name:"Adidas Travel Bag",brand:"Adidas",price:220.00,img:"https://images.unsplash.com/photo-1627803589917-65023f4a0e70?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:false},
      {id:6,name:"Nike Pro Max",brand:"Nike",price:450.00,img:"https://images.unsplash.com/photo-1683450771684-daf878a6b000?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:true},
      {id:7,name:"Puma Classic",brand:"Puma",price:120.00,img:"https://images.unsplash.com/photo-1669214769149-c54b4a63fa75?q=80&w=1334&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:false},
      {id:8,name:"Adidas Ultra Boost",brand:"Adidas",price:380.00,img:"https://images.unsplash.com/photo-16485015701hhttps://images.unsplash.com/p89-0359dab185e6?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",hot:true},
      {id: 9, name: "Apple iPhone 14 Pro", brand: "Apple", price: 1199.00, img: "https://images.unsplash.com/photo-1607936854279-55e8a4c64888?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Doto-1658494603398-2dehttps://images.unsplash.com/photo-1607936854279-55e8a4c64888?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Df8bb2742a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 10, name: "Samsung Galaxy S23", brand: "Samsung", price: 999.00, img: "https://images.unsplash.com/photo-1587958482280-3b8df53ad9db?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 11, name: "Sony WH-1000XM5 Headphones", brand: "Sony", price: 399.00, img: "https://images.unsplash.com/photo-1556452041-0df5eaa315f8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 12, name: "Dell XPS 15 Laptop", brand: "Dell", price: 1899.00, img: "https://images.unsplash.com/photo-1668095736405-f5ee77b40683?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 13, name: "Canon EOS R6 Camera", brand: "Canon", price: 2499.00, img: "https://images.unsplash.com/photo-1658715493106-026578f35262?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 14, name: "Rolex Submariner Watch", brand: "Rolex", price: 8999.00, img: "https://images.unsplash.com/photo-1712045312391-6457124f87eb?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 15, name: "Apple iPad Pro", brand: "Apple", price: 1099.00, img: "https://images.unsplash.com/photo-1585789720700-12aa07b4a58e?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
      {id: 16, name: "Samsung Smart TV 55\"", brand: "Samsung", price: 30000.00, img: "https://images.unsplash.com/photo-1716765758698-0684b5d186cc?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dttps://images.unsplash.com/premium_photo-1682274001252-cd39d7158ae3?q=80&w=1292&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dplus.unsplash.com/premium_photo-1682274001252-cd39d7158ae3?q=80&w=1292&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"},
    ]


  const perPage = 4;
    let currentPage = 1;
  
    let filteredProducts = [...products];

    const productList = document.getElementById("product-list");
    const pagination = document.getElementById("pagination");
    const search = document.getElementById("search");
    const sort = document.getElementById("sort");

    // Render Products
    function renderProducts(page=1){
      productList.innerHTML="";
      let start=(page-1)*perPage;
      let end=start+perPage;
      let items=filteredProducts.slice(start,end);

      if(items.length===0){
        productList.innerHTML="<p>No products found</p>";
        return;
      }

      items.forEach(p=>{
        const card=document.createElement("div");
        card.className="card";
        card.innerHTML=`
          ${p.hot?'<span class="badge">HOT</span>':""}
          <img src="${p.img}" alt="${p.name}">
          <h4>${p.name}</h4>
          <div><span class="price">$${p.price.toFixed(2)}</span></div>
        `;
        productList.appendChild(card);
      });
      renderPagination();
    }
   



    
    // Render Pagination
    function renderPagination(){
      pagination.innerHTML="";
      let pages=Math.ceil(filteredProducts.length/perPage);
      for(let i=1;i<=pages;i++){
        let btn=document.createElement("button");
        btn.textContent=i;
        if(i===currentPage) btn.classList.add("active");
        btn.addEventListener("click",()=>{currentPage=i;renderProducts(i);});
        pagination.appendChild(btn);
      }
    }

    // Apply Filters
    function applyFilters(){
      let brandFilters=[...document.querySelectorAll(".brand:checked")].map(b=>b.value);
      let priceFilter=document.querySelector(".price-range:checked").value;
      let keyword=search.value.toLowerCase();

      filteredProducts=products.filter(p=>{
        let brandOk=brandFilters.length?brandFilters.includes(p.brand):true;
        let priceOk=true;
        if(priceFilter!=="all"){
          let [min,max]=priceFilter.split("-").map(Number);
          priceOk=p.price>=min && p.price<=max;
        }
        let searchOk=p.name.toLowerCase().includes(keyword);
        return brandOk && priceOk && searchOk;
      });

      applySort();
    }

    // Apply Sorting
    function applySort(){
      let val=sort.value;
      if(val==="low-high") filteredProducts.sort((a,b)=>a.price-b.price);
      if(val==="high-low") filteredProducts.sort((a,b)=>b.price-a.price);
      currentPage=1;
      renderProducts();
    }

    // Event Listeners
    document.querySelectorAll(".brand,.price-range").forEach(el=>el.addEventListener("change",applyFilters));
    search.addEventListener("input",applyFilters);
    sort.addEventListener("change",applySort);

    // Initial Render
    renderProducts();
  // script.js
function startDealTimer(duration, display) {
  let timer = duration, hours, minutes, seconds;
  setInterval(function () {
    hours = parseInt(timer / 3600, 10);
    minutes = parseInt((timer % 3600) / 60, 10);
    seconds = parseInt(timer % 60, 10);

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    display.textContent = hours + ":" + minutes + ":" + seconds;

    if (--timer < 0) {
      display.textContent = "Deal Ended!";
    }
  }, 1000);
}

window.onload = function () {
  let dealTime = 6 * 3600, // 6 ghante ka deal
      display = document.querySelector('#deal-timer');
  startDealTimer(dealTime, display);
}
// JS for Trending Categories
document.addEventListener("DOMContentLoaded", () => {
  const trendCards = document.querySelectorAll(".trend-card");
  const products = document.querySelectorAll(".product");

  trendCards.forEach(card => {
    card.addEventListener("click", () => {
      const category = card.querySelector("p").innerText.toLowerCase();

      products.forEach(product => {
        if (product.dataset.category.toLowerCase() === category || category === "all") {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      });
    });
  });
});
// Simple Auto-Scroll Carousel for Trending
let scrollContainer = document.querySelector(".trending-grid");
let isDown = false;
let startX;
let scrollLeft;

scrollContainer.addEventListener("mousedown", (e) => {
  isDown = true;
  scrollContainer.classList.add("active");
  startX = e.pageX - scrollContainer.offsetLeft;
  scrollLeft = scrollContainer.scrollLeft;
});
scrollContainer.addEventListener("mouseleave", () => {
  isDown = false;
});
scrollContainer.addEventListener("mouseup", () => {
  isDown = false;
});
scrollContainer.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - scrollContainer.offsetLeft;
  const walk = (x - startX) * 2; // speed
  scrollContainer.scrollLeft = scrollLeft - walk;
});


// Auto-slide for customer reviews
const slider = document.getElementById("review-slider");
let scrollAmount = 0;

function autoSlideReviews() {
  if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
    scrollAmount = 0;
  } else {
    scrollAmount += 320; // ek card ke barabar move karega
  }
  slider.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });
}

setInterval(autoSlideReviews, 3000); // har 3 second me slide hoga

// -------------------- HERO BANNER SLIDER --------------------
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-banner img");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "block" : "none";
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Start Auto Slide
if (slides.length > 0) {
  showSlide(currentSlide);
  setInterval(nextSlide, 3000); // 3 sec
}

// -------------------- SEARCH FUNCTION --------------------
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    const query = searchInput.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");

    products.forEach((product) => {
      const title = product.querySelector("h3").innerText.toLowerCase();
      product.style.display = title.includes(query) ? "block" : "none";
    });
  });
}

// -------------------- SORT FUNCTION --------------------
const sortSelect = document.getElementById("sort");
if (sortSelect) {
  sortSelect.addEventListener("change", function () {
    const productsContainer = document.querySelector(".products");
    const products = Array.from(document.querySelectorAll(".product-card"));

    if (sortSelect.value === "low-high") {
      products.sort((a, b) => {
        return (
          parseFloat(a.dataset.price) - parseFloat(b.dataset.price)
        );
      });
    } else if (sortSelect.value === "high-low") {
      products.sort((a, b) => {
        return (
          parseFloat(b.dataset.price) - parseFloat(a.dataset.price)
        );
      });
    }

    products.forEach((p) => productsContainer.appendChild(p));
  });
}

// -------------------- ADD TO CART --------------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(productName + " added to cart!");
}

// Attach event listener to all Add to Cart buttons
document.querySelectorAll(".product-card button").forEach((btn) => {
  btn.addEventListener("click", function () {
    const product = btn.parentElement;
    const name = product.querySelector("h3").innerText;
    const price = parseFloat(product.dataset.price);
    addToCart(name, price);
  });
});

// -------------------- FORM VALIDATION --------------------
const forms = document.querySelectorAll("form");
forms.forEach((form) => {
  form.addEventListener("submit", function (e) {
    let valid = true;
    form.querySelectorAll("input[required], textarea[required]").forEach((input) => {
      if (!input.value.trim()) {
        input.style.border = "2px solid red";
        valid = false;
      } else {
        input.style.border = "1px solid #ccc";
      }
    });

    if (!valid) {
      e.preventDefault();
      alert("Please fill in all required fields!");
    }
  });
});
// Duplicate track for smooth infinite scroll
const track = document.querySelector(".category-track");
const clone = track.cloneNode(true);
track.parentElement.appendChild(clone);




function scrollGold(direction) {
  const container = document.getElementById("goldCategories");
  const scrollAmount = 200; // jitna slide hoga
  container.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth"
  });
}