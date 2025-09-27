const productCard = document.getElementById("menu");
const btnEl = document.querySelectorAll(".filter-btn")
const Api = "https://dummyjson.com/recipes";


let allRecipes = [];
const ApiFun = () => {
    fetch(Api)
        .then((success) => {
            return success.json()
        })
        .then((actualData) => {

            allRecipes = actualData.recipes

            DisplayCards(allRecipes)

        })
        .catch((err) => {
            console.log("error :", err)
        })
}

const DisplayCards = (allRespies) => {
    productCard.innerHTML = allRespies.map((item) => {
        return `

    <div class="card">
        <img src="${item.image}" class="card-img-top" alt="${item.name}">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text">${item.ingredients.splice(0, 3)}...</p>
              <button type="button" class="btn btn-info">${item.mealType}</button>
              <a href="#" class="btn btn-primary">${item.cuisine}</a>
            </div>
    </div>
                `
    }).join("")

}

btnEl.forEach((button) => {
    button.addEventListener('click', function (e) {
        // console.log(e.target.id);

        const category = e.target.innerHTML

        if (category === "All") {
            DisplayCards(allRecipes);
        } else {
            const filtered = allRecipes.filter((recipe) => (recipe.mealType.includes(category)));

            DisplayCards(filtered);
        }

    })
})

ApiFun()
