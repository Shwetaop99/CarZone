// ===========================
// CarZone Script
// ===========================

let allCars = [];

// Load cars from cars.json

fetch(window.location.pathname.includes("/pages/")
    ? "../cars.json"
    : "cars.json")
.then(response => response.json())
.then(data => {

    allCars = data;

    showFeaturedCars();

    showLatestCars();

    filterCars();

});


// ===========================
// Featured Cars
// ===========================

function showFeaturedCars(){

    let featured = document.getElementById("featuredCars");

    if(!featured) return;

    featured.innerHTML="";

    let cars = allCars;

    const page = window.location.pathname;

    if(page.includes("newcars.html")){

        cars = allCars.filter(car=>car.category==="New");

    }

    else if(page.includes("usedcars.html")){

        cars = allCars.filter(car=>car.category==="Used");

    }

    else if(page.includes("evcars.html")){

        cars = allCars.filter(car=>car.category==="EV");

    }

    cars.forEach(car=>{

        featured.innerHTML += createCard(car);

    });

}



// ===========================
// Latest Cars
// ===========================

function showLatestCars(){

    let latest = document.getElementById("latestCars");

    if(!latest) return;

    latest.innerHTML = "";

    allCars.slice(8,12).forEach(car=>{

        latest.innerHTML += createCard(car);

    });

}



// ===========================
// Card Design
// ===========================

function createCard(car){

return `

<div class="col-12 col-md-6 col-lg-3 mb-4">

<div class="car-card">

<img
src="${window.location.pathname.includes('/pages/')
? '../' + car.image
: car.image}"
class="img-fluid"
alt="${car.name}">

<div class="card-body">

<h5 class="car-name">

${car.name}

</h5>

<p class="price">

${car.price}

</p>

<p>

<b>Brand :</b> ${car.brand}

</p>

<p>

<b>Fuel :</b> ${car.fuel}

</p>

<p>

<b>Transmission :</b> ${car.transmission}

</p>

<p>

⭐ ${car.rating}

</p>

<div class="card-buttons">

<button class="btn btn-warning btn-sm">

View Details

</button>

<button class="btn btn-danger btn-sm"

onclick="addFavorite(${car.id})">

❤

</button>

</div>

</div>

</div>

</div>

`;

}



// ===========================
// Search
// ===========================

// ===========================
// Search + Brand Filter
// ===========================

const searchBox = document.getElementById("searchBox");
const brandFilter = document.getElementById("brandFilter");

function filterCars(){

    if(!document.getElementById("featuredCars")) return;

    let search = "";

    let brand = "All";

    if(searchBox){

        search = searchBox.value.toLowerCase();

    }

    if(brandFilter){

        brand = brandFilter.value;

    }

    let filtered = allCars.filter(car=>{

        let matchSearch =
            car.name.toLowerCase().includes(search) ||
            car.brand.toLowerCase().includes(search);

        let matchBrand =
            brand==="All" || car.brand===brand;

        return matchSearch && matchBrand;

    });

    let featured=document.getElementById("featuredCars");

    featured.innerHTML="";

    filtered.forEach(car=>{

        featured.innerHTML+=createCard(car);

    });

}

if(searchBox){

    searchBox.addEventListener("keyup",filterCars);

}

if(brandFilter){

    brandFilter.addEventListener("change",filterCars);

}



// ===========================
// Navbar: solid + blurred once you scroll past the hero
// ===========================

const navbarEl = document.querySelector(".navbar");

function updateNavbarOnScroll(){

    if(!navbarEl) return;

    if(window.scrollY > 60){

        navbarEl.classList.add("scrolled");

    }else{

        navbarEl.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbarOnScroll);

updateNavbarOnScroll();


// ===========================
// Scroll reveal animations
// ===========================

const revealEls = document.querySelectorAll(".reveal");

if(revealEls.length){

    const revealObserver = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("in-view");

                revealObserver.unobserve(entry.target);

            }

        });

    }, { threshold: 0.15 });

    revealEls.forEach(el=> revealObserver.observe(el));

}


// ===========================
// Brand pill filter (Popular Brands section)
// ===========================

function filterByBrand(brand){

    if(!searchBox) return;

    searchBox.value = brand;

    filterCars();

    const featured = document.getElementById("featuredCars");

    if(featured){

        featured.scrollIntoView({ behavior:"smooth", block:"start" });

    }

}


// ===========================
// Mobile menu: close after tapping a link
// ===========================

const navCollapseEl = document.getElementById("menu");

if(navCollapseEl){

    navCollapseEl.querySelectorAll(".nav-link").forEach(link=>{

        link.addEventListener("click", ()=>{

            if(navCollapseEl.classList.contains("show") && window.bootstrap){

                const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);

                collapseInstance.hide();

            }

        });

    });

}


// ===========================
// Favorites
// ===========================

function addFavorite(id){

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

if(!favorites.includes(id)){

favorites.push(id);

localStorage.setItem("favorites",JSON.stringify(favorites));

alert("Added to Favorites");

}else{

alert("Already Added");

}

}