
/**
 * EmpresaD1 — Breadcrumb Component
 */

export function createBreadcrumb(items = []) {
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Ruta de navegación");

    const list = document.createElement("ol");
    list.className = "breadcrumb mb-3";

    items.forEach((item, index) => {
        const entry = document.createElement("li");
        entry.className = "breadcrumb-item";

        const isCurrent = index === items.length - 1;

        if (isCurrent) {
            entry.classList.add("active");
            entry.setAttribute("aria-current", "page");
            entry.textContent = item.label;
        } else if (item.path) {
            const link = document.createElement("a");
            link.href = item.path;
            link.textContent = item.label;

            entry.append(link);
        } else {
            entry.textContent = item.label;
        }

        list.append(entry);
    });

    nav.append(list);

    return nav;
}
