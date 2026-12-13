
/**
 * EmpresaD1 — Job Offer Card
 */

import {
    getDepartmentLabel,
    getScheduleLabel
} from "../modules/corporate/careers.js";

const departmentIcons = new Map([
    ["production", "bi-gear"],
    ["maintenance", "bi-tools"],
    ["logistics", "bi-box-seam"],
    ["administration", "bi-clipboard"]
]);

export function createJobCard(
    job,
    departments = []
) {
    const article = document.createElement("article");
    article.className = "ed-job-card";

    const header = document.createElement("div");
    header.className = "ed-job-header";

    const iconBox = document.createElement("div");
    iconBox.className = "ed-job-icon";

    const icon = document.createElement("i");

    const iconName =
        departmentIcons.get(job.department) ??
        "bi-briefcase";

    icon.className = `bi ${iconName}`;
    icon.setAttribute("aria-hidden", "true");

    iconBox.append(icon);

    const information = document.createElement("div");
    information.className = "ed-job-information";

    const department = document.createElement("span");
    department.className = "ed-job-department";

    department.textContent = getDepartmentLabel(
        job.department,
        departments
    );

    const title = document.createElement("h3");
    title.className = "h5";
    title.textContent = job.title;

    const schedule = document.createElement("p");
    schedule.className = "ed-job-schedule";
    schedule.textContent = getScheduleLabel(job.schedule);

    information.append(
        department,
        title,
        schedule
    );

    header.append(iconBox, information);

    const description = document.createElement("p");
    description.className = "ed-job-description";
    description.textContent = job.description;

    const details = document.createElement("details");
    details.className = "ed-job-details";

    const summary = document.createElement("summary");
    summary.textContent = "Ver detalles de la oferta";

    const content = document.createElement("div");
    content.className = "ed-job-detail-content";

    const heading = document.createElement("h4");
    heading.className = "h6";
    heading.textContent = "Responsabilidades";

    const responsibilities = document.createElement("ul");

    if (Array.isArray(job.responsibilities)) {
        job.responsibilities.forEach((responsibility) => {
            const item = document.createElement("li");
            item.textContent = responsibility;
            responsibilities.append(item);
        });
    }

    const reference = document.createElement("p");
    reference.className = "small";
    reference.textContent = `Referencia: ${job.id}`;

    const applyButton = document.createElement("button");
    applyButton.type = "button";
    applyButton.className = "btn btn-primary w-100";
    applyButton.disabled = true;
    applyButton.textContent = "Inscripción no disponible";

    const notice = document.createElement("p");
    notice.className = "small mt-3 mb-0";

    notice.textContent =
        "Oferta de demostración. No se admiten candidaturas.";

    content.append(
        heading,
        responsibilities,
        reference,
        applyButton,
        notice
    );

    details.append(summary, content);

    article.append(
        header,
        description,
        details
    );

    return article;
}
