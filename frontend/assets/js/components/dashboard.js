import { createDemoDashboardProvider } from "../modules/workspace/dashboard-provider.js";
import { createDashboardLoadController } from "../modules/workspace/dashboard-load-controller.js";
import { getCalendarController } from "../modules/workspace/calendar-controller.js";
import { initializeDashboardContent } from "./dashboard-content.js";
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
    title.tabIndex = -1;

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

function createNotificationsPanel() {
    const panel = createElement("section", "ed-dashboard-panel ed-dashboard-notifications-list");
    panel.id = "dashboard-notifications-list";
    panel.setAttribute("aria-labelledby", "dashboard-notifications-list-title");
    const title = createElement("h2", "", "Notificaciones recientes");
    title.id = "dashboard-notifications-list-title";
    title.tabIndex = -1;
    const body = createElement("div", "ed-dashboard-panel-body");
    body.dataset.dashboardPanel = "notifications-list";
    panel.append(title, body);
    return panel;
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

        createNotificationsPanel(),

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

const mountedDashboards = new WeakMap();
const dashboardInstances = new WeakMap();

export function renderEmployeeDashboard(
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

    const old = mountedDashboards.get(container);
    const priorState = old?.calendar?.getState() ?? old?.calendarState ?? null;
    const focused = old?.calendarTarget?.contains(document.activeElement) ? { date: document.activeElement?.dataset?.calendarDate, action: document.activeElement?.dataset?.calendarAction } : null;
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

    const calendarMounted = data.shifts === null
        ? (() => { const target = dashboard.querySelector('[data-dashboard-panel="calendar"]'); target.textContent = "Planificación laboral no disponible."; return true; })()
        : renderEmployeeCalendar(dashboard, data, priorState);

    if (!calendarMounted) {
        return false;
    }

    const content = initializeDashboardContent(dashboard, data, viewModel.summary);
    if (!content) return false;
    if (data.shifts === null || !data.referenceDate) {
        const target = dashboard.querySelector('[data-dashboard-panel="next-shift"]');
        target.textContent = "Información del próximo turno no disponible.";
    }
    const calendarTarget = dashboard.querySelector('[data-dashboard-panel="calendar"]');
    const calendar = getCalendarController(calendarTarget);
    old?.content?.destroy(); old?.calendar?.destroy();
    container.replaceChildren(dashboard);
    mountedDashboards.set(container, { content, calendar, calendarTarget, calendarState: priorState, source: data.source });
    if (focused?.date) calendarTarget.querySelector(`[data-calendar-date="${focused.date}"]`)?.focus();
    else if (focused?.action) calendarTarget.querySelector(`[data-calendar-action="${focused.action}"]`)?.focus();
    return true;
}


export function mountEmployeeDashboard(model, data) {
    if (arguments.length) return renderEmployeeDashboard(model, data);
    const container = document.getElementById('employee-dashboard');
    if (!container) return false;
    startEmployeeDashboard(container, createDemoDashboardProvider());
    return true;
}

export function startEmployeeDashboard(container, provider) {
    dashboardInstances.get(container)?.destroy();
    const status = document.createElement('section');
    status.className = 'ed-dashboard-load-status';
    status.setAttribute('aria-live', 'polite');
    const messages = {
        initializing: 'Inicializando Dashboard…', loading: 'Cargando Dashboard…',
        available: 'Dashboard disponible.', empty: 'No hay registros disponibles.',
        partial: 'Información parcialmente disponible; algunos datos no están disponibles.',
        error: 'No se pudo cargar el Dashboard.', offline: 'Sin conexión confirmada.',
        'simulated-offline': 'Desconexión simulada de demostración; no indica un fallo real de red.'
    };
    let controller;
    function update(state) {
        if (['available', 'empty', 'partial'].includes(state.status)) {
            const view = createDashboardViewModel(state.data);
            const d = state.data;
            if (!d.notifications || d.notifications.some(item => typeof item.read !== 'boolean')) view.summary.unreadNotifications = null;
            if (!d.documents || d.documents.some(item => typeof item.acknowledged !== 'boolean')) view.summary.pendingDocuments = null;
            if (!d.incidents || d.incidents.some(item => !['open','assigned','in_progress','resolved','closed'].includes(item.status))) view.summary.activeIncidents = null;
            renderEmployeeDashboard(view, d);
        }
        status.replaceChildren();
        const message = document.createElement('p'); message.textContent = messages[state.status]; status.append(message);
        if (['error', 'offline', 'simulated-offline', 'partial'].includes(state.status)) {
            const retry = document.createElement('button'); retry.type = 'button'; retry.textContent = 'Reintentar'; retry.className = 'ed-dashboard-action';
            retry.addEventListener('click', () => controller.load()); status.append(retry);
        }
        if (state.data) { const source = document.createElement('p'); source.textContent = 'Origen de datos: ' + state.data.source; status.append(source); }
        container.prepend(status);
    }
    controller = createDashboardLoadController({ provider, onChange: update });
    const instance = { load: () => controller.load(), getState: () => controller.getState(), destroy() {
        controller.destroy();
        const mounted = mountedDashboards.get(container); mounted?.content?.destroy(); mounted?.calendar?.destroy(); mountedDashboards.delete(container);
        status.remove(); if (dashboardInstances.get(container) === instance) dashboardInstances.delete(container);
    } };
    dashboardInstances.set(container, instance);
    update({ status: 'initializing', data: null });
    controller.load();
    return instance;
}
