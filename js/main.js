const searchInput = document.querySelector(".controls__search-input");
const tabButtons = document.querySelectorAll(".controls__tab");
const cards = document.querySelectorAll(".course-card");

let activeCategory = "all";

function filterCards() {
	const searchValue = searchInput.value.trim().toLowerCase();

	cards.forEach((card) => {
		const title = card.dataset.title.toLowerCase();
		const category = card.dataset.category;

		const matchesSearch = title.includes(searchValue);
		const matchesCategory =
			activeCategory === "all" || category === activeCategory;

		if (matchesSearch && matchesCategory) {
			card.style.display = "";
		} else {
			card.style.display = "none";
		}
	});
}

if (searchInput) {
	searchInput.addEventListener("input", filterCards);
}

tabButtons.forEach((button) => {
	button.addEventListener("click", () => {
		tabButtons.forEach((btn) => btn.classList.remove("controls__tab--active"));

		button.classList.add("controls__tab--active");

		activeCategory = button.dataset.category;
		filterCards();
	});
});
