const searchInput = document.getElementById("recipeSearch");
const recipeCards = document.querySelectorAll(".recipe-card");
const noResults = document.getElementById("noResults");

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category");

function filterRecipes() {
    const searchValue = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    recipeCards.forEach(function (card) {
        const recipeText = card.textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = recipeText.includes(searchValue);
        const matchesCategory =
            !selectedCategory || category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterRecipes);

filterRecipes();