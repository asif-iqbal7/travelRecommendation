// include navbar to home page

fetch("nav.html")
  .then((res) => res.text())
  .then((html) => {
    document.getElementById("nav").innerHTML = html;

    // include searchbar to home page
    if (window.location.pathname.endsWith("travel_recommendation.html")) {
      document.getElementById("search-bar").innerHTML = ` <div id="container">
      <input id="searchElement" type="text" placeholder="Enter a destination or keyword" />
      <i class="fa-solid fa-magnifying-glass"></i>
      <button onclick='handleSearch()'>Search</button>
      <button id="clear" onclick='handleOnClick()'>Clear</button>
    </div>`;
    }
  });

///clear text
function handleOnClick() {
  let searchElement = document.getElementById("searchElement");
  searchElement.value = "";

  let recommendatioContainer = document.querySelector(
    ".recommendatio-outer-container"
  );
  recommendatioContainer.innerHTML = "";
}

//Handle Search
function handleSearch() {
  let recommendatioContainer = document.querySelector(
    ".recommendatio-outer-container"
  );
  recommendatioContainer.innerHTML = "";

  let searchKeyword = document.getElementById("searchElement").value;
  console.log(searchKeyword);
  fetch("travel_recommendation_api.json")
    .then((res) => res.json())
    .then((travelAPi) => {
      if (
        searchKeyword.toLowerCase() === "countries" ||
        searchKeyword.toLowerCase() === "country"
      ) {
        apidata = travelAPi.countries.slice(0, 2);
      } else if (
        searchKeyword.toLowerCase() === "beach" ||
        searchKeyword.toLowerCase() === "beaches"
      ) {
        apidata = travelAPi.beaches.slice(0, 2);
      } else if (
        searchKeyword.toLowerCase() === "temple" ||
        searchKeyword.toLowerCase() === "temples"
      ) {
        apidata = travelAPi.temples.slice(0, 2);
      }

      console.log(recommendatioContainer);
      apidata.forEach((currentValue) => {
        // if it's a country → loop its cities
        if (currentValue.cities) {
          currentValue.cities.forEach((city) => {
            recommendatioContainer.innerHTML += `
        <div class="recommendatio-container">
          <div id="image"><img src="./${city.imageUrl}" alt=""></div>
          <div id="footer">
            <h2>${city.name}</h2>
            <p id="Description">${city.description}</p>
            <button id="visit-btn">Visit</button>
          </div>
        </div>
      `;
          });
        } else {
          // for temples and beaches
          recommendatioContainer.innerHTML += `
      <div class="recommendatio-container">
        <div id="image"><img src="./${currentValue.imageUrl}" alt=""></div>
        <div id="footer">
          <h2>${currentValue.name}</h2>
          <p id="Description">${currentValue.description}</p>
          <button id="visit-btn">Visit</button>
        </div>
      </div>
    `;
        }
      });
    });
}
