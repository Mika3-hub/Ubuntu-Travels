let data = [];

// TASK 6: FETCH DATA
fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(result => {
        data = result;
        console.log(data); // check in console
    })
    .catch(error => console.log("Error:", error));


// TASK 7 & 8: SEARCH FUNCTION
function search() {
    const input = document.querySelector('input').value.toLowerCase();
    const resultsDiv = document.getElementById('results');

    resultsDiv.innerHTML = ""; // clear old results

    // BEACHES
    if (input.includes("beach")) {
        data.beaches.forEach(place => {
            displayCard(place);
        });
    }

    // TEMPLES
    else if (input.includes("temple")) {
        data.temples.forEach(place => {
            displayCard(place);
        });
    }

    // COUNTRIES → LOOP THROUGH CITIES
    else if (input.includes("country")) {
        data.countries.forEach(country => {
            country.cities.forEach(city => {
                displayCard(city);
            });
        });
    }
}


// FUNCTION TO DISPLAY CARDS
function displayCard(place) {
    const resultsDiv = document.getElementById('results');

    const card = document.createElement("div");
    card.classList.add("result-card");

    card.innerHTML = `
        <img src="${place.imageUrl}" alt="${place.name}">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
    `;

    resultsDiv.appendChild(card);
}


// TASK 9: CLEAR FUNCTION
function clearResults() {
    document.getElementById('results').innerHTML = "";
    document.querySelector('input').value = "";
}


// BUTTON CONNECTIONS
const buttons = document.querySelectorAll("button");

buttons[0].addEventListener("click", search);      // Search button
buttons[1].addEventListener("click", clearResults); // Reset button