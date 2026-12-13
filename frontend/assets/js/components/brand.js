
/**
 * EmpresaD1 — Brand Component
 */

export function createBrand({
    href = "/public/index.html",
    caption = "Portal corporativo"
} = {}) {
    const brand = document.createElement("a");
    brand.className = "ed-brand";
    brand.href = href;

    const logo = document.createElement("img");
    logo.className = "ed-brand-logo";
    logo.src = "/assets/images/brand/logo.svg";
    logo.alt = "";
    logo.width = 44;
    logo.height = 48;

    const text = document.createElement("span");

    const name = document.createElement("span");
    name.className = "ed-brand-name";
    name.textContent = "Empresa S.L.";

    const subtitle = document.createElement("span");
    subtitle.className = "ed-brand-caption";
    subtitle.textContent = caption;

    text.append(name, subtitle);
    brand.append(logo, text);

    return brand;
}
