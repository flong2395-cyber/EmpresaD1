import {
    DEMO_CATEGORIES,
    getDemoScreens,
    getDemoSummary,
    isKnownDemoCategory
} from "../modules/auth/demo-navigation.js";

function createDemoCard(screen) {
    const card = document.createElement("article");
    card.className = "ed-demo-card";

    const header = document.createElement("div");
    header.className = "ed-demo-card-header";

    const iconContainer = document.createElement("div");
    iconContainer.className = "ed-demo-icon";
    iconContainer.setAttribute("aria-hidden", "true");

    const icon = document.createElement("i");
    icon.className = `bi ${screen.icon}`;

    iconContainer.append(icon);

    const reference = document.createElement("span");
    reference.className = "ed-demo-reference";
    reference.textContent = screen.reference;

    header.append(iconContainer, reference);

    const title = document.createElement("h2");
    title.textContent = screen.title;

    const description = document.createElement("p");
    description.textContent = screen.description;

    const link = document.createElement("a");
    link.className = "btn btn-outline-primary";
    link.href = screen.href;

    link.setAttribute(
        "aria-label",
        `Abrir interfaz: ${screen.title}`
    );

    const label = document.createElement("span");
    label.textContent = "Abrir interfaz";

    const arrow = document.createElement("i");
    arrow.className = "bi bi-arrow-right";
    arrow.setAttribute("aria-hidden", "true");

    link.append(label, arrow);

    card.append(
        header,
        title,
        description,
        link
    );

    return card;
}

function initializeDemoNavigation() {
    const grid = document.getElementById("demo-grid");
    const count = document.getElementById("demo-count");

    const filters = document.getElementById(
        "demo-filters"
    );

    if (!grid || !count || !filters) {
        return;
    }

    const buttons = Array.from(
        filters.querySelectorAll(
            "button[data-demo-category]"
        )
    );

    const summary = getDemoSummary();

    function render(category) {
        if (!isKnownDemoCategory(category)) {
            return;
        }

        const screens = getDemoScreens(category);

        const cards = screens.map(createDemoCard);

        grid.replaceChildren(...cards);

        count.textContent =
            `${screens.length} de ${summary.total} interfaces`;

        buttons.forEach(button => {
            const active =
                button.dataset.demoCategory === category;

            button.classList.toggle(
                "btn-primary",
                active
            );

            button.classList.toggle(
                "btn-outline-primary",
                !active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            render(button.dataset.demoCategory);
        });

        button.disabled = false;
    });

    render(DEMO_CATEGORIES.ALL);
}

initializeDemoNavigation();
