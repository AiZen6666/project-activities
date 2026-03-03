const mangaData = [
    {
        "name": "герой который вернулся чтобы уничтожить зло и поплатился за это!!!",
        "year": "2077",
        "status": "ongoing",
        "type": "manhwa",
        "rating": 9.05,
        "genres": ["Genre1", "Genre2"],
        "tags": ["Tag1", "Tag2"],
        "thumbnail": "https://cover.imglib.info/uploads/cover/player/cover/N1IRpJ7IVIr7_250x350.jpg"
    },
    {
        "name": "Manga 2",
        "year": "2025",
        "status": "completed",
        "type": "manga",
        "rating": 8.5,
        "genres": ["Action", "Drama"],
        "tags": ["Tag3", "Tag4"],
        "thumbnail": "https://cover.imglib.info/uploads/cover/gadeupaeseu/cover/2502a899-9c47-4673-8dc1-a261583a6957.jpg"
    }
];


//url ссылка создается по названию и ИСПРАВЛЕНА Чтоб название не полностью показывались
function renderCatalog(data, filter = "") {
    const catalog = document.getElementById("catalog");
    if (!catalog) return;

    catalog.innerHTML = "";  
    const fragment = document.createDocumentFragment();

    data.forEach(manga => {
        if (manga.name.toLowerCase().includes(filter.toLowerCase())) {
            const itemContainer = document.createElement("div");
            itemContainer.className = "item-container";

            const item = document.createElement("img");
            item.className = "item";
            item.src = manga.thumbnail;
            item.dataset.id = manga.id;
            item.addEventListener("click", () => {
                window.location.href = `description.html?manga=${manga.name}`;
            });
            item.title = manga.name

            const title = document.createElement("p");
            title.className = "title";
            const maxTitleLength = 15; // Максимальное количество символов для отображения
            if (manga.name.length > maxTitleLength) {
                title.textContent = manga.name.slice(0, maxTitleLength) + '...'; // Обрезаем название и добавляем многоточие
            } else {
                title.textContent = manga.name;
            }
            title.title = manga.name;

            itemContainer.appendChild(item);
            itemContainer.appendChild(title);
            fragment.appendChild(itemContainer);
        }
    });

    catalog.appendChild(fragment);
}
//Поменял фетч
function setupFilterButtons() {
    const applyFiltersBtn = document.getElementById("applyFilters");
    const resetFiltersBtn = document.getElementById("resetFilters");

    applyFiltersBtn.addEventListener("click", () => {
        const genres = document.getElementById("genres").value;
        const tags = document.getElementById("tags").value;

    
        const types = Array.from(document.querySelectorAll("input[name='type']:checked"))
            .map(input => input.value);
        const statuses = Array.from(document.querySelectorAll("input[name='status']:checked"))
            .map(input => input.value);
        const ageRatings = Array.from(document.querySelectorAll("input[name='age']:checked"))
            .map(input => input.value);
    
        let order_by = "";
        if (document.getElementById("year")?.checked) order_by = "year";
        if (document.getElementById("rating")?.checked) order_by = "rating";
        if (document.getElementById("popular")?.checked) order_by = "popular";
    
        const params = new URLSearchParams();
    
        if (genres && genres !== "Выбрать...") params.append("genres", genres);
        if (tags && tags !== "Выбрать...") params.append("tags", tags);
        if (order_by) params.append("order_by", order_by);
    
        types.forEach(type => params.append("type", type));
        statuses.forEach(status => params.append("status", status));
        ageRatings.forEach(age => params.append("age_rating", age));
    
        const url = `/api/titles/?${params.toString()}`;
        console.log("Формируемый URL:", url);
    
        fetch(url, { method: "GET" })
            .then(response => response.json())
            .then(data => {
                renderCatalog(data);
            })
            .catch(error => console.error("Ошибка при получении данных:", error));
    });

    


    resetFiltersBtn?.addEventListener("click", () => {
        document.querySelectorAll(".sidebar input, .sidebar select").forEach(input => {
            if (input.type === "checkbox") input.checked = false;
            else input.value = "";

            if (input.type === "radio") input.checked = false;
            else input.value = "";
        });
        renderCatalog(mangaData);
    });
}

//Полностью поменял фетч поиска
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-input");
    const searchButton = document.getElementById("search");

    if (searchButton && searchInput) {
        searchButton.addEventListener("click", () => {
            const query = searchInput.value.trim();
            if (query !== "") {
                const params = new URLSearchParams();
                params.append("search", query);

                const url = `/api/titles/?${params.toString()}`;
                console.log("Поисковый URL:", url);

                fetch(url, { method: "GET" })
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Ошибка запроса");
                        }
                        return response.json();
                    })
                    .then(data => {
                        renderCatalog(data); 
                    })
                    .catch(error => {
                        console.error("Ошибка при поиске:", error);
                    });
            }
        });
    }

    renderCatalog(mangaData); 
    setupFilterButtons();
});