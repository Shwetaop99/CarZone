

let allCars = [];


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


function showLatestCars(){

    let latest = document.getElementById("latestCars");

    if(!latest) return;

    latest.innerHTML = "";

    allCars.slice(8,12).forEach(car=>{

        latest.innerHTML += createCard(car);

    });

}



function createCard(car){

return `

<div class="col-lg-3 col-md-6 mb-4">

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


function filterByBrand(brand){

    if(!searchBox) return;

    searchBox.value = brand;

    filterCars();

    const featured = document.getElementById("featuredCars");

    if(featured){

        featured.scrollIntoView({ behavior:"smooth", block:"start" });

    }

}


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