const cardContainer = document.querySelector(".cardContainer");
const loadingScreen = document.querySelector(".Loading");
const secondBody = document.querySelector(".secondBody");
const inputValue = document.querySelector(".inputValue");
const formEvent = document.querySelector(".formBtn");
const mainContainerTwo = document.querySelector(".mainContainerTwo");
const filterContainer = document.querySelectorAll(".filteringDiv input");
const recentCardContainer = document.getElementById(
  "recently-viewed-container",
);
let recentView = JSON.parse(localStorage.getItem("storeRecentView")) || [];
const sortingInput = document.querySelectorAll(".sortingDiv input");
const sortingResetBtn = document.querySelector(".sortReset");

function headingAnimation() {
  const mainHeading = document.querySelector(".heading");
  let wordList = ["Fresh Groceries,"];
  let listWord = 0;
  let wordLetter = 0;
  let reverseType = false;

  setInterval(() => {
    const current = wordList[listWord];

    if (!reverseType) {
      wordLetter++;
    } else {
      wordLetter--;
    }

    mainHeading.innerText = current.slice(0, wordLetter);

    if (wordLetter === current.length) {
      reverseType = true;
    }

    if (wordLetter === 0 && reverseType) {
      reverseType = false;
      listWord = (listWord + 1) % wordList.length;
    }
  }, 200);
}
headingAnimation();

let fetchData = [];
let searchData = [];
let recentValue = [];
let storeFiltering = [];
let sortData = [];

let isSortingActive = Array.from(sortingInput).some((el) => {
  return el.checked;
});

async function apiCall() {
  loadingScreen.classList.remove("hidden");
  secondBody.classList.add("hidden");

  try {
    const response = await fetch("data.json");
    if (!response.ok) {
      throw new Error("Faild to fetch data");
    }
    const data = await response.json();

    fetchData = data.data.products;
    const elements = fetchData.slice(0, 12);

    // filtering logic -
    filterContainer.forEach((el) => {
      el.addEventListener("change", () => {

        cardContainer.innerHTML = "";

        const values = Array.from(filterContainer)

          .filter((input) => input.checked)
          .map((input) => input.value.toLowerCase());

        const filtering = fetchData.filter((fl) => {
          return (
            values.length === 0 ||
            values.some((value) => fl.name.toLowerCase().includes(value))
          );
        });

        console.log(isSortingActive);
        storeFiltering = filtering
        if (!isSortingActive) {
          sortData = storeFiltering;
          filtering.forEach((product) => {
            cards(product);
          });
        } else {

          sortingLogicfn(filtering);
        }
      });
    });

    const getRecentProducts = fetchData.filter((el) => {
      return recentView.includes(el.id);
    });

    getRecentProducts.forEach((el) => {
      recentsCards(el);
    });

    // Search Filter logic -
    inputValue.addEventListener("input", () => {
      cardContainer.innerHTML = "";
      const searchFilter = fetchData.filter((find) => {
        // you should change para name to find.
        return find.name.toLowerCase().includes(inputValue.value.toLowerCase());
      });

      if (searchFilter.length === 0) {
        cardContainer.classList.add("noResult");
        cardContainer.innerHTML = `
           No Result Found
                <i class="fa-regular fa-face-frown"></i>

                `;
      }

      storeFiltering = searchFilter;
      if (!isSortingActive) {
        sortData = storeFiltering;
        searchFilter.forEach((el) => {
          cards(el);
        });
      } else {
        sortingLogicfn(searchFilter);
      }
    });

    sortingLogicfn(fetchData);
    formEvent.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputVal = inputValue.value.trim();
      if (inputVal.length < 3) return;

      window.location.href = "search.html?query=" + inputVal;
    });

    elements.forEach((el) => {
      cards(el);
      cardTwo(el);
    });
    hideLoading();

    wishlistCart();
    recentviewStore();
  } catch (error) {
    setTimeout(() => {
      hideLoading();
      errorMessage();
    }, 2000);
    console.log(error);
  }
}

apiCall();

function sortingLogicfn(SortVal) {
  console.log(sortData);
  sortData = SortVal;
  const priceAsc = [...SortVal].sort((a, b) => a.mrp - b.mrp);
  const priceDsc = [...SortVal].sort((a, b) => b.mrp - a.mrp);
  const sortRating = [...SortVal].sort((a, b) => b.rating - a.rating);
  const AtoZSorting = [...SortVal].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { numeric: true }),
  );

  sortingInput.forEach((e) => {

    if (e.checked) {
      cardContainer.innerHTML = "";
      if (e.value === "rating") {
        sortRating.forEach((el) => {
          cards(el);
        });
      } else if (e.value === "price-asc") {
        return priceAsc.forEach((el) => {
          cards(el);
        });
      } else if (e.value === "price-desc") {
        return priceDsc.forEach((el) => {
          cards(el);
        });
      } else if (e.value === 'AtoZ') {
        return AtoZSorting.forEach((el) => {
          cards(el)
        })
      }
    }
  });
}


// sorting Reset button logic -

sortingInput.forEach((e) => {
  e.addEventListener("click", () => {
    cardContainer.innerHTML = "";
    isSortingActive = true
    sortingLogicfn(sortData);

  });
});


sortingResetBtn.addEventListener("click", () => {
  cardContainer.innerHTML = "";
  sortingInput.forEach((el) => {
    isSortingActive = false
    el.checked = false;
  });
  sortData.forEach((el) => {
    cards(el);
  });
});


// sortingLogicfn()

function hideLoading() {
  loadingScreen.classList.add("hidden");
  secondBody.classList.remove("hidden");
}

function errorMessage() {
  const btn = document.createElement("button");
  secondBody.classList.add("bodyClass");
  secondBody.textContent =
    "Please check your internet connection and try again.";
  btn.classList.add("reloadBtn");
  btn.textContent = "⟳";
  secondBody.append(btn);
  btn.addEventListener("click", () => {
    apiCall();
    secondBody.textContent = "";
  });
}

function cards(val) {
  const cardDiv = document.createElement("div");
  cardDiv.classList.add("product-card");
  // image & delivery tag
  const imageAnddeliveryDiv = document.createElement("div");
  imageAnddeliveryDiv.classList.add("product-image-box");
  imageAnddeliveryDiv.dataset.id = val.id;
  const deliverySpan = document.createElement("span");
  deliverySpan.classList.add("delivery-badge");
  deliverySpan.textContent = `${Math.floor(val.rating)}⭐`;
  const img = document.createElement("img");
  img.classList.add("product-image");
  img.src = val.images;
  imageAnddeliveryDiv.append(deliverySpan, img);

  // Title & Quantity

  const titleAndQuantityDiv = document.createElement("div");
  titleAndQuantityDiv.classList.add("product-info");
  const title = document.createElement("p");
  title.classList.add("product-title");
  title.textContent = val.name;
  const Quantity = document.createElement("h3");
  Quantity.classList.add("product-weight");
  Quantity.textContent = val.quantity;
  titleAndQuantityDiv.append(Quantity, title);

  // Price & Add Button

  const priceAndButtonDiv = document.createElement("div");
  priceAndButtonDiv.classList.add("product-footer");
  const price = document.createElement("span");
  price.classList.add("product-price");
  price.textContent = `₹${val.mrp}`;
  const button = document.createElement("button");
  button.classList.add("add-to-cart-btn");
  button.textContent = "Add";
  button.dataset.id = val.id;
  priceAndButtonDiv.append(price, button);

  cardDiv.append(imageAnddeliveryDiv, titleAndQuantityDiv, priceAndButtonDiv);

  cardContainer.append(cardDiv);

  imageAnddeliveryDiv.addEventListener("click", () => {
    window.location.href = `product.html?id=${val.id}`;
  });

  recentviewStore();
  addTwoCart(button);
}

function recentviewStore() {
  const addClick = document.querySelectorAll(".product-image-box");

  addClick.forEach((el) => {
    el.addEventListener("click", (e) => {
      if (recentView.includes(el.dataset.id)) return;

      recentView.push(e.currentTarget.dataset.id);
      localStorage.setItem("storeRecentView", JSON.stringify(recentView));
      addToCart.classList.add("bgGreen");
      addToCart.textContent = recentView.length;
    });
  });
}

function cardTwo(valTwo) {
  const card = document.createElement("div");
  card.className = "card";

  const discount = document.createElement("span");
  discount.className = "discount";
  discount.textContent = `-50%`;

  const imageContainer = document.createElement("div");
  imageContainer.className = "imageContainer";

  const image = document.createElement("img");
  image.className = "imgClassTwo";
  image.src = valTwo.images[0];
  image.alt = "Ruplestrime";
  image.loading = "lazy"

  const title = document.createElement("h3");
  title.className = "title";
  title.textContent = valTwo.name;

  const quantity = document.createElement("p");
  quantity.className = "quantity";
  quantity.textContent = valTwo.quantity;

  const bottom = document.createElement("div");
  bottom.className = "bottom";

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = `₹${valTwo.mrp}`;
  const buttonDiv = document.createElement("div");
  buttonDiv.classList.add("buttonDiv");
  const li = document.createElement("li");
  li.classList.add("fa-solid", "fa-heart");
  li.classList.add("wishlist");
  li.dataset.id = valTwo.id;
  const button = document.createElement("button");
  button.className = "addButton";
  button.textContent = "ADD";
  button.dataset.id = valTwo.id;
  buttonDiv.append(li, button);
  imageContainer.append(image);
  bottom.append(price, buttonDiv);
  card.append(discount, imageContainer, title, quantity, bottom);
  mainContainerTwo.append(card);

  imageContainer.addEventListener("click", () => {
    window.location.href = `product.html?id=${valTwo.id}`;
  });
  addTwoCart(button);
}

function carousel() {
  const rightArrow = document.querySelector(".rightArrow");
  const lefttArrow = document.querySelector(".leftArrow");

  rightArrow.addEventListener("click", () => {
    cardContainer.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  });

  lefttArrow.addEventListener("click", () => {
    cardContainer.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  });
}

carousel();

// save addToCart in LocalStorage..
const addToCart = document.querySelector(".addToCart");
let addToCartId = JSON.parse(localStorage.getItem("addCart")) || [];
let addWishlistId = JSON.parse(localStorage.getItem("addCartWishlist")) || [];
window.addEventListener("pageshow", () => {
  const recentProductAfterReload = fetchData.filter((el) => {
    return recentView.includes(el.id);
  });
  recentCardContainer.innerHTML = "";
  recentProductAfterReload.forEach((el) => {
    recentsCards(el);
  });

  // recentView = JSON.parse(localStorage.getItem('storeRecentView')) || []

  const wishlist = document.querySelectorAll(".wishlist");
  addWishlistId = JSON.parse(localStorage.getItem("addCartWishlist")) || [];

  wishlist.forEach((el) => {
    if (addWishlistId.includes(el.dataset.id)) {
      el.style.color = "red";
    } else {
      el.style.color = "grey";
    }
  });
  addToCartId = JSON.parse(localStorage.getItem("addCart")) || [];
  addToCart.classList.add("bgGreen");
  addToCart.textContent = addToCartId.length;
  if (addToCartId.length === 0) {
    addToCart.textContent = "";
    addToCart.classList.remove("bgGreen");
  }
});

function wishlistCart() {
  const wishlist = document.querySelectorAll(".wishlist");
  const itemAddedToast = document.querySelector(".itemAddedToast");
  const toastMessage = document.querySelector(".toastMessage");

  wishlist.forEach((el) => {
    if (addWishlistId.includes(el.dataset.id)) {
      el.style.color = "red";
    } else {
      el.style.color = "grey";
    }
  });

  let intervalID = null;
  wishlist.forEach((el) => {
    el.addEventListener("click", (e) => {
      if (addWishlistId.includes(el.dataset.id)) {
        if (intervalID) return;
        intervalID = setTimeout(() => {
          itemAddedToast.classList.add("hidden");
          intervalID = null;
        }, 2000);
        itemAddedToast.classList.remove("hidden");
        toastMessage.classList.add("text-orange-500");

        return (toastMessage.textContent = "item already in Wishlist");
      } else {
        clearTimeout(intervalID);
        intervalID = setTimeout(() => {
          itemAddedToast.classList.add("hidden");
          intervalID = null;
        }, 2000);
        itemAddedToast.classList.remove("hidden");
        toastMessage.classList.remove("text-orange-500");
        toastMessage.textContent = "Added in Wishlist ❤️";
        el.style.color = "red";
      }

      addWishlistId.push(e.currentTarget.dataset.id);
      localStorage.setItem("addCartWishlist", JSON.stringify(addWishlistId));
    });
  });
}

function addTwoCart(buttons) {
  const itemAddedToast = document.querySelector(".itemAddedToast");
  const toastMessage = document.querySelector(".toastMessage");

  let intervalID = null;

  buttons.addEventListener("click", (e) => {
    if (addToCartId.includes(buttons.dataset.id)) {
      if (intervalID) return;
      intervalID = setTimeout(() => {
        itemAddedToast.classList.add("hidden");
        intervalID = null;
      }, 2000);
      itemAddedToast.classList.remove("hidden");
      toastMessage.classList.add("text-orange-500");

      return (toastMessage.textContent = "item already added");
    } else {
      clearTimeout(intervalID);
      intervalID = setTimeout(() => {
        itemAddedToast.classList.add("hidden");
        intervalID = null;
      }, 2000);
      itemAddedToast.classList.remove("hidden");
      toastMessage.classList.remove("text-orange-500");
      toastMessage.textContent = "item added";
    }

    addToCartId.push(e.currentTarget.dataset.id);
    localStorage.setItem("addCart", JSON.stringify(addToCartId));
    addToCart.classList.add("bgGreen");
    addToCart.textContent = addToCartId.length;
  });
}



function recentsCards(dataVal) {
  const innerContainer = document.createElement("div");
  innerContainer.classList.add("innerContainer");
  const div = document.createElement("div");
  div.classList.add("class");
  div.dataset.id = dataVal.id;
  const img = document.createElement("img");
  img.classList.add("imgClass");
  img.src = dataVal.images[0];
  const p = document.createElement("p");
  p.classList.add("paragraph");
  p.textContent = dataVal.name;
  div.append(img);
  innerContainer.append(div, p);
  recentCardContainer.append(innerContainer);
}

function sayHello(firstVal, ...othersVal) {
  console.log(firstVal, othersVal);
}

sayHello('deon', 'suraj', 'deepak', 'harish', 'rajesh')