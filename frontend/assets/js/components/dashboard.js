/**
 * EmpresaD1 - Employee Dashboard Component
 * F4-C05-F04-B
 */

import {
    createDashboardViewModel
} from "../modules/workspace/dashboard.js";

import {
    renderDashboardIndicators
} from "./dashboard-indicators.js";

import {
    createDemoDashboardData
} from "../modules/workspace/dashboard-data.js";

import {
    renderEmployeeCalendar
} from "./calendar.js";

export const DASHBOARD_PANELS = Object.freeze([
    Object.freeze({
        id: "next-shift",
        title: "Próximo turno",
        icon: "bi-clock"
    }),
    Object.freeze({
        id: "notifications",
        title: "Notificaciones",
        icon: "bi-bell"
    }),
    Object.freeze({
        id: "pending-documents",
        title: "Documentos pendientes",
        icon: "bi-file-earmark-text"
    }),
    Object.freeze({
        id: "active-incidents",
        title: "Incidencias activas",
        icon: "bi-clipboard-check"
    }),
    Object.freeze({
        id: "calendar",
        title: "Calendario laboral",
        icon: "bi-calendar3"
    }),
    Object.freeze({
        id: "announcements",
        title: "Comunicados recientes",
        icon: "bi-megaphone"
    }),
    Object.freeze({
        id: "documents",
        title: "Mi documentación",
        icon: "bi-folder2-open"
    }),
    Object.freeze({
        id: "incidents",
        title: "Mis incidencias",
        icon: "bi-clipboard-list"
    }),
    Object.freeze({
        id: "shortcuts",
        title: "Accesos rápidos",
        icon: "bi-grid"
    })
]);

function createElement(
    tag,
    className = "",
    text = ""
) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

function createIcon(iconName) {
    const icon = createElement(
        "i",
        `bi ${iconName}`
    );

    icon.setAttribute("aria-hidden", "true");

    return icon;
}

export function getDashboardPanelDefinition(id) {
    const panel = DASHBOARD_PANELS.find(
        item => item.id === id
    );

    return panel ? { ...panel } : null;
}

function createEmployeeContext(employee) {
    const list = createElement(
        "ul",
        "ed-dashboard-employee-context"
    );

    const items = [
        {
            icon: "bi-building",
            value: employee.department
        },
        {
            icon: "bi-person-badge",
            value: employee.position
        },
        {
            icon: "bi-geo-alt",
            value: employee.workCenter
        }
    ];

    items.forEach(item => {
        const element = createElement("li");

        element.append(
            createIcon(item.icon),
            createElement("span", "", item.value)
        );

        list.append(element);
    });

    return list;
}

export function createDashboardHeading(model) {
    const header = createElement(
        "header",
        "ed-dashboard-heading"
    );

    const content = createElement("div");

    const title = createElement(
        "h1",
        "",
        `Bienvenido, ${model.employee.displayName}`
    );

    title.id = "workspace-title";

    const description = createElement(
        "p",
        "text-body-secondary mb-3",
        "Consulta tu actividad laboral y las novedades de la empresa."
    );

    content.append(
        title,
        description,
        createEmployeeContext(model.employee)
    );

    header.append(content);

    return header;
}

export function createDashboardPlaceholder(
    message = "Disponible próximamente."
) {
    const placeholder = createElement(
        "div",
        "ed-dashboard-placeholder"
    );

    placeholder.append(
        createIcon("bi-hourglass-split"),
        createElement("p", "", message)
    );

    return placeholder;
}

export function createDashboardPanel(id) {
    const definition =
        getDashboardPanelDefinition(id);

    if (!definition) {
        return null;
    }

    const panel = createElement(
        "section",
        `ed-dashboard-panel ed-dashboard-${id}`
    );

    panel.id = `dashboard-${id}`;

    const titleId = `dashboard-${id}-title`;

    panel.setAttribute(
        "aria-labelledby",
        titleId
    );

    const header = createElement(
        "header",
        "ed-dashboard-panel-header"
    );

    const icon = createElement(
        "span",
        "ed-dashboard-panel-icon"
    );

    icon.append(createIcon(definition.icon));

    const title = createElement(
        "h2",
        "",
        definition.title
    );

    title.id = titleId;

    header.append(icon, title);

    const body = createElement(
        "div",
        "ed-dashboard-panel-body"
    );

    body.dataset.dashboardPanel = id;

    body.append(createDashboardPlaceholder());

    panel.append(header, body);

    return panel;
}

function createDashboardGroup(
    className,
    panelIds
) {
    const group = createElement(
        "div",
        className
    );

    panelIds.forEach(id => {
        const panel = createDashboardPanel(id);

        if (panel) {
            group.append(panel);
        }
    });

    return group;
}

export function createEmployeeDashboard(
    model = createDashboardViewModel()
) {
    const dashboard = createElement(
        "div",
        "ed-dashboard"
    );

    dashboard.append(
        createDashboardHeading(model),

        createDashboardGroup(
            "ed-dashboard-summary",
            [
                "next-shift",
                "notifications",
                "pending-documents",
                "active-incidents"
            ]
        ),

        createDashboardGroup(
            "ed-dashboard-grid",
            [
                "calendar",
                "announcements"
            ]
        ),

        createDashboardGroup(
            "ed-dashboard-grid ed-dashboard-grid-equal",
            [
                "documents",
                "incidents"
            ]
        ),

        createDashboardPanel("shortcuts")
    );

    return dashboard;
}

export function mountEmployeeDashboard(
    model,
    data = createDemoDashboardData()
) {
    const viewModel =
        model ?? createDashboardViewModel(data);

    const container = document.getElementById(
        "employee-dashboard"
    );

    if (!container) {
        return false;
    }

    const dashboard =
        createEmployeeDashboard(viewModel);

    const indicatorsMounted =
        renderDashboardIndicators(
            dashboard,
            viewModel.summary
        );

    if (!indicatorsMounted) {
        return false;
    }

    const calendarMounted =
        renderEmployeeCalendar(
            dashboard,
            data
        );

    if (!calendarMounted) {
        return false;
    }

    container.replaceChildren(dashboard);

    return true;
}
