var recipes = [
    {
        title: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
        rating: 4.6,
        reviews: 421,
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "American",
        extendedPrep: false,
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        nutrition: {
            calories: "650 kcal",
            protein: "38g",
            carbohydrates: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },
    {
        title: "Creamy Garlic Pasta",
        description: "Rich and comforting pasta tossed in garlic parmesan cream",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 318,
        prepTime: "10 min",
        cookTime: "15 min",
        servings: "3 people",
        difficulty: "Easy",
        cuisine: "Italian",
        extendedPrep: false,
        ingredients: [
            "350g fettuccine or penne pasta",
            "2 tbsp butter",
            "4 cloves garlic, minced",
            "1 cup heavy cream",
            "1/2 cup grated parmesan cheese",
            "Salt, black pepper, and fresh parsley"
        ],
        instructions: [
            "Boil pasta in salted water until al dente, then reserve a little pasta water.",
            "Melt butter in a pan over medium heat and sauté minced garlic for 1 minute.",
            "Pour in heavy cream and simmer gently for 3-4 minutes.",
            "Stir in parmesan cheese, salt, and pepper until smooth.",
            "Toss cooked pasta into the sauce and top with parsley."
        ],
        nutrition: {
            calories: "580 kcal",
            protein: "19g",
            carbohydrates: "64g",
            fat: "27g",
            fiber: "3g",
            sodium: "640mg"
        },
        tips: [
            "Save a splash of pasta water to loosen the sauce if needed",
            "Grate fresh parmesan for smoother melting",
            "Avoid boiling the cream rapidly after adding cheese"
        ]
    },
    {
        title: "Crispy Chicken Tacos",
        description: "Flavorful seasoned chicken in warm tortillas with fresh toppings",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 289,
        prepTime: "15 min",
        cookTime: "15 min",
        servings: "4 people",
        difficulty: "Easy",
        cuisine: "Mexican",
        extendedPrep: false,
        ingredients: [
            "500g chicken breast strips",
            "8 small tortillas",
            "1 tsp paprika and 1 tsp cumin",
            "Diced tomatoes and cilantro",
            "Avocado slices and lime wedges"
        ],
        instructions: [
            "Season chicken strips with paprika, cumin, salt, and pepper.",
            "Pan-sear chicken in hot oil until golden and cooked through.",
            "Warm tortillas on a skillet for 20 seconds per side.",
            "Fill tortillas with chicken, avocado, tomatoes, and cilantro.",
            "Serve immediately with fresh lime juice."
        ],
        nutrition: {
            calories: "490 kcal",
            protein: "34g",
            carbohydrates: "40g",
            fat: "20g",
            fiber: "6g",
            sodium: "590mg"
        },
        tips: [
            "Warm tortillas right before serving so they stay soft",
            "Squeeze fresh lime just before eating for brightness"
        ]
    },
    {
        title: "Margherita Pizza",
        description: "Classic wood-fired style pizza with fresh tomatoes, mozzarella, and basil",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
        rating: 4.9,
        reviews: 512,
        prepTime: "35 min",
        cookTime: "15 min",
        servings: "2 people",
        difficulty: "Medium",
        cuisine: "Italian",
        extendedPrep: true,
        ingredients: [
            "1 pizza dough ball",
            "1/2 cup crushed tomato sauce",
            "200g fresh mozzarella cheese, sliced",
            "Fresh basil leaves",
            "1 tbsp olive oil",
            "Salt to taste"
        ],
        instructions: [
            "Preheat the oven to 240°C (465°F) and stretch the dough on a baking sheet.",
            "Spread a thin layer of tomato sauce over the dough.",
            "Arrange mozzarella slices evenly across the top.",
            "Bake for 12-15 minutes until the crust is golden and cheese bubbles.",
            "Top with fresh basil and a drizzle of olive oil before serving."
        ],
        nutrition: {
            calories: "720 kcal",
            protein: "31g",
            carbohydrates: "82g",
            fat: "29g",
            fiber: "4g",
            sodium: "980mg"
        },
        tips: [
            "Don't overload the sauce so the crust stays crisp",
            "Let the pizza rest 2 minutes before slicing"
        ]
    },
    {
        title: "Grilled Chicken Caesar Salad",
        description: "Crisp romaine lettuce with grilled chicken, parmesan, and creamy dressing",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop",
        rating: 4.5,
        reviews: 274,
        prepTime: "15 min",
        cookTime: "12 min",
        servings: "2 people",
        difficulty: "Easy",
        cuisine: "American",
        extendedPrep: false,
        ingredients: [
            "2 chicken breasts",
            "1 large head romaine lettuce, chopped",
            "1/2 cup grated parmesan cheese",
            "1 cup croutons",
            "3 tbsp Caesar dressing",
            "Salt, black pepper, and lemon wedge"
        ],
        instructions: [
            "Season chicken breasts with salt, pepper, and a little oil, then grill for 5-6 minutes per side.",
            "Let the grilled chicken rest for 5 minutes, then slice into strips.",
            "Place chopped romaine in a large bowl and toss with Caesar dressing.",
            "Add croutons, parmesan cheese, and sliced chicken on top."
        ],
        nutrition: {
            calories: "460 kcal",
            protein: "41g",
            carbohydrates: "22g",
            fat: "23g",
            fiber: "4g",
            sodium: "760mg"
        },
        tips: [
            "Dry the washed lettuce well so the dressing sticks nicely",
            "Add croutons right before serving to keep them crunchy"
        ]
    },
    {
        title: "Chicken Stir Fry Noodles",
        description: "Quick wok-tossed noodles with tender chicken and colorful vegetables",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
        rating: 4.7,
        reviews: 365,
        prepTime: "30 min",
        cookTime: "20 min",
        servings: "3 people",
        difficulty: "Easy",
        cuisine: "Asian",
        extendedPrep: true,
        ingredients: [
            "300g egg noodles",
            "350g chicken breast, thinly sliced",
            "1 red bell pepper, sliced",
            "1 carrot, julienned",
            "3 tbsp soy sauce",
            "1 tbsp sesame oil and 2 cloves garlic"
        ],
        instructions: [
            "Cook the noodles according to package instructions, drain, and set aside.",
            "Heat oil in a wok over high heat and stir-fry chicken until cooked through.",
            "Add garlic, bell pepper, and carrot and toss for 2-3 minutes.",
            "Add noodles and soy sauce, tossing everything together for 2 minutes."
        ],
        nutrition: {
            calories: "540 kcal",
            protein: "35g",
            carbohydrates: "62g",
            fat: "16g",
            fiber: "5g",
            sodium: "1050mg"
        },
        tips: [
            "Prep all veggies and sauces before turning on the heat",
            "Use high heat for quick searing without making veggies soggy"
        ]
    }
];

var currentRecipeIndex = 0;
var activeTabName = "ingredients";

var mealTabs = document.getElementById("mealTabs");
var navLinks = document.querySelectorAll("#mealTabs .nav-link");
var tabContent = document.getElementById("tabContent");
var tryAnotherBtn = document.getElementById("tryAnotherBtn");

function getRandomRecipeIndex(list, excludeIndex) {
    if (list.length <= 1) return 0;

    var randomIndex = Math.floor(Math.random() * list.length);
    while (randomIndex === excludeIndex) {
        randomIndex = Math.floor(Math.random() * list.length);
    }
    return randomIndex;
}

function renderPrepAlert(recipe) {
    var prepAlertEl = document.getElementById("prepAlert");
    if (!prepAlertEl) return;

    if (recipe.extendedPrep === true) {
        prepAlertEl.classList.remove("d-none");
        prepAlertEl.classList.add("d-flex");
    } else {
        prepAlertEl.classList.remove("d-flex");
        prepAlertEl.classList.add("d-none");
    }
}

function renderRecipeDetails(recipe) {
    document.getElementById("mealImage").src = recipe.image;
    document.getElementById("mealImage").alt = recipe.title;
    document.getElementById("mealRating").textContent = recipe.rating;
    document.getElementById("mealReviews").textContent = "(" + recipe.reviews + " reviews)";
    document.getElementById("prepTime").textContent = recipe.prepTime;
    document.getElementById("cookTime").textContent = recipe.cookTime;
    document.getElementById("mealServings").textContent = recipe.servings;
    document.getElementById("mealDifficulty").textContent = recipe.difficulty;
    document.getElementById("mealCuisine").textContent = recipe.cuisine;
    document.getElementById("mealTitle").textContent = recipe.title;
    document.getElementById("mealDescription").textContent = recipe.description;
    renderPrepAlert(recipe);
}

function renderActiveTab(recipe, tabName) {
    var htmlOutput = "";

    if (tabName === "ingredients") {
        for (var i = 0; i < recipe.ingredients.length; i++) {
            htmlOutput +=
                '<div class="d-flex align-items-center gap-3 mb-3">' +
                '<span class="step-number rounded-circle text-white fw-bold small d-inline-flex align-items-center justify-content-center flex-shrink-0">' +
                (i + 1) +
                "</span>" +
                "<span>" +
                recipe.ingredients[i] +
                "</span>" +
                "</div>";
        }
    } else if (tabName === "instructions") {
        for (var j = 0; j < recipe.instructions.length; j++) {
            htmlOutput +=
                '<div class="d-flex align-items-center gap-3 mb-3">' +
                '<span class="step-number rounded-circle text-white fw-bold small d-inline-flex align-items-center justify-content-center flex-shrink-0">' +
                (j + 1) +
                "</span>" +
                "<span>" +
                recipe.instructions[j] +
                "</span>" +
                "</div>";
        }
    } else if (tabName === "nutrition") {
        var nutritionItems = [
            {
                label: "Calories",
                value: recipe.nutrition.calories,
                iconClass: "fa-solid fa-fire-flame-curved",
                boxClass: "nut-calories"
            },
            {
                label: "Protein",
                value: recipe.nutrition.protein,
                iconClass: "fa-solid fa-dumbbell",
                boxClass: "nut-protein"
            },
            {
                label: "Carbohydrates",
                value: recipe.nutrition.carbohydrates,
                iconClass: "fa-solid fa-wheat-awn",
                boxClass: "nut-carbs"
            },
            {
                label: "Fat",
                value: recipe.nutrition.fat,
                iconClass: "fa-solid fa-droplet",
                boxClass: "nut-fat"
            },
            {
                label: "Fiber",
                value: recipe.nutrition.fiber,
                iconClass: "fa-solid fa-seedling",
                boxClass: "nut-fiber"
            },
            {
                label: "Sodium",
                value: recipe.nutrition.sodium,
                iconClass: "fa-solid fa-cube",
                boxClass: "nut-sodium"
            }
        ];

        htmlOutput += '<div class="row g-3">';
        for (var k = 0; k < nutritionItems.length; k++) {
            htmlOutput +=
                '<div class="col-md-6">' +
                '<div class="bg-white border rounded-3 p-3 d-flex align-items-center justify-content-between">' +
                '<div class="d-flex align-items-center gap-2">' +
                '<span class="nutrition-icon-box rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0 ' +
                nutritionItems[k].boxClass +
                '">' +
                '<i class="' +
                nutritionItems[k].iconClass +
                '"></i>' +
                "</span>" +
                '<span class="text-secondary">' +
                nutritionItems[k].label +
                "</span>" +
                "</div>" +
                '<span class="fw-bold">' +
                nutritionItems[k].value +
                "</span>" +
                "</div>" +
                "</div>";
        }
        htmlOutput += "</div>";
    } else if (tabName === "tips") {
        for (var t = 0; t < recipe.tips.length; t++) {
            htmlOutput +=
                '<div class="tip-row rounded-3 p-3 mb-2 d-flex align-items-center gap-2">' +
                '<i class="fa-solid fa-circle-check tip-check-icon"></i>' +
                "<span>" +
                recipe.tips[t] +
                "</span>" +
                "</div>";
        }
    }

    tabContent.innerHTML = htmlOutput;
}

function handleTabSwitch(event) {
    var clickedLink = event.target.closest(".nav-link");
    if (!clickedLink || clickedLink.classList.contains("disabled")) return;

    event.preventDefault();

    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");
        navLinks[i].removeAttribute("aria-current");
    }

    clickedLink.classList.add("active");
    clickedLink.setAttribute("aria-current", "page");

    activeTabName = clickedLink.getAttribute("data-tab");
    renderActiveTab(recipes[currentRecipeIndex], activeTabName);
}

function animateRecipeSwap(el) {
    if (!el) return;

    var fadeOut = el.animate(
        [
            { opacity: 1 },
            { opacity: 0 }
        ],
        {
            duration: 200,
            fill: "forwards"
        }
    );

    fadeOut.onfinish = function () {
        el.animate(
            [
                { opacity: 0 },
                { opacity: 1 }
            ],
            {
                duration: 200,
                fill: "forwards"
            }
        );
    };
}

function handleTryAnotherRecipe() {
    var imageEl = document.getElementById("mealImage");
    var swapAreaEl = document.getElementById("recipeSwapArea");

    animateRecipeSwap(imageEl);
    animateRecipeSwap(swapAreaEl);

    setTimeout(function () {
        currentRecipeIndex = getRandomRecipeIndex(recipes, currentRecipeIndex);
        renderRecipeDetails(recipes[currentRecipeIndex]);
        renderActiveTab(recipes[currentRecipeIndex], activeTabName);
    }, 200);
}

mealTabs.addEventListener("click", handleTabSwitch);
tryAnotherBtn.addEventListener("click", handleTryAnotherRecipe);

renderRecipeDetails(recipes[currentRecipeIndex]);
renderActiveTab(recipes[currentRecipeIndex], activeTabName);