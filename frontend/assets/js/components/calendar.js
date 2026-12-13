import { initializeCalendarController } from "../modules/workspace/calendar-controller.js";
import { getCalendarDetails } from "../modules/workspace/calendar-state.js";
/**
 * EmpresaD1 - Employee Calendar Component
 * F4-C05-F04-D02
 */

import {
    CALENDAR_SHIFT_TYPES,
    createCalendarMonth
} from "../modules/workspace/calendar.js";

import {
    isValidCalendarDate
} from "../modules/workspace/dashboard.js";

export const CALENDAR_PRESENTATION = Object.freeze({
    morning: Object.freeze({
        abbreviation: "M",
        label: "Mañana"
    }),
    afternoon: Object.freeze({
        abbreviation: "T",
        label: "Tarde"
    }),
    night: Object.freeze({
        abbreviation: "N",
        label: "Noche"
    }),
    rest: Object.freeze({
        abbreviation: "D",
        label: "Descanso"
    }),
    vacation: Object.freeze({
        abbreviation: "V",
        label: "Vacaciones"
    }),
    unassigned: Object.freeze({
        abbreviation: "",
        label: "Sin asignar"
    })
});

function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

export function getCalendarShiftPresentation(type) {
    const key = Object.hasOwn(
        CALENDAR_PRESENTATION,
        type
    ) ? type : CALENDAR_SHIFT_TYPES.UNASSIGNED;

    return {
        type: key,
        ...CALENDAR_PRESENTATION[key]
    };
}

export function getCalendarDayLabel(cell) {
    if (
        !cell?.isCurrentMonth ||
        !isValidCalendarDate(cell.date)
    ) {
        return "";
    }

    const date = new Intl.DateTimeFormat("es-ES", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    }).format(
        new Date(`${cell.date}T00:00:00Z`)
    );

    const presentation =
        getCalendarShiftPresentation(cell.type);

    const parts = [
        date,
        presentation.label
    ];

    if (cell.hasIncompleteAssignments) parts[1] = "Asignación con datos incompletos";

    if (cell.isOvernight) {
        parts.push("Finaliza al día siguiente");
    }

    if (cell.hasMultipleAssignments) {
        parts.push(
            `${cell.assignments.length} asignaciones`
        );
    }

    if (cell.isReferenceDate) {
        parts.push("Fecha de referencia");
    }

    return parts.join(". ");
}

export function createCalendarViewModel(data = {}) {
    const source = data ?? {};

    if (!isValidCalendarDate(source.referenceDate)) {
        return null;
    }

    const [year, month] = source.referenceDate
        .split("-")
        .map(Number);

    return createCalendarMonth({
        year,
        month,
        shifts: source.shifts,
        referenceDate: source.referenceDate
    });
}

export function createCalendarHeader(model, interactive = false) {
    const header = createElement(
        "div",
        "ed-calendar-header"
    );

    const title = createElement(
        "h3",
        "ed-calendar-month-title",
        model.title
    );

    if (interactive) {
        const previous = createElement("button", "ed-calendar-control", "‹");
        previous.type = "button"; previous.dataset.calendarAction = "previous";
        previous.setAttribute("aria-label", "Mes anterior");
        previous.disabled = model.year === 1900 && model.month === 1;
        const next = createElement("button", "ed-calendar-control", "›");
        next.type = "button"; next.dataset.calendarAction = "next";
        next.setAttribute("aria-label", "Mes siguiente");
        next.disabled = model.year === 2100 && model.month === 12;
        title.setAttribute("aria-live", "polite");
        const reference = createElement("button", "ed-calendar-control", "Fecha de referencia");
        reference.type = "button"; reference.dataset.calendarAction = "reference";
        header.append(previous, title, next, reference);
    } else header.append(title);

    return header;
}

export function createCalendarWeekday(label) {
    const cell = createElement(
        "th",
        "ed-calendar-weekday"
    );

    cell.scope = "col";

    const abbreviation = createElement(
        "abbr",
        "",
        label.slice(0, 3)
    );

    abbreviation.title = label;

    cell.append(abbreviation);

    return cell;
}

export function createCalendarDayCell(cell, state = null) {
    const tableCell = createElement(
        "td",
        "ed-calendar-cell"
    );

    if (!cell?.isCurrentMonth) {
        tableCell.classList.add(
            "ed-calendar-cell-empty"
        );

        return tableCell;
    }

    const presentation =
        getCalendarShiftPresentation(cell.type);

    const day = createElement(
        state ? "button" : "div",
        "ed-calendar-day"
    );

    day.dataset.calendarDate = cell.date;
    if (state) {
        day.type = "button";
        day.tabIndex = cell.date === state.focusDate ? 0 : -1;
        day.setAttribute("aria-pressed", String(cell.date === state.selectedDate));
        if (cell.date === state.selectedDate) day.classList.add("ed-calendar-selected");
    }
    day.dataset.shiftType = presentation.type;

    if (cell.isReferenceDate) {
        day.classList.add(
            "ed-calendar-reference-date"
        );

        day.setAttribute("aria-current", "date");
    }

    const number = createElement(
        "span",
        "ed-calendar-day-number",
        String(cell.day)
    );

    number.setAttribute("aria-hidden", "true");

    const abbreviation = createElement(
        "span",
        "ed-calendar-shift-code",
        presentation.abbreviation
    );

    abbreviation.setAttribute("aria-hidden", "true");

    const accessibleLabel = createElement(
        "span",
        "visually-hidden",
        getCalendarDayLabel(cell)
    );

    day.append(
        number,
        abbreviation,
        accessibleLabel
    );

    if (cell.hasMultipleAssignments) {
        const multiple = createElement(
            "span",
            "ed-calendar-multiple",
            "+"
        );

        multiple.setAttribute("aria-hidden", "true");

        day.append(multiple);
    }

    tableCell.append(day);

    return tableCell;
}

export function createCalendarTable(model, state = null) {
    const table = createElement(
        "table",
        "ed-calendar-table"
    );

    const caption = createElement(
        "caption",
        "visually-hidden",
        `Planificación laboral: ${model.title}`
    );

    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");

    model.weekdays.forEach(label => {
        headerRow.append(
            createCalendarWeekday(label)
        );
    });

    head.append(headerRow);

    const body = document.createElement("tbody");

    for (
        let index = 0;
        index < model.cells.length;
        index += 7
    ) {
        const row = document.createElement("tr");

        model.cells
            .slice(index, index + 7)
            .forEach(cell => {
                row.append(
                    createCalendarDayCell(cell, state)
                );
            });

        body.append(row);
    }

    table.append(caption, head, body);

    return table;
}

export function createCalendarDetail(state, shifts) {
    const section = createElement("section", "ed-calendar-detail");
    section.setAttribute("aria-live", "polite");
    const date = new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(state.selectedDate + "T00:00:00Z"));
    section.append(createElement("h4", "", date));
    const details = getCalendarDetails(shifts, state.selectedDate);
    if (!details.length) section.append(createElement("p", "", "Sin asignar"));
    for (const detail of details) {
        const item = createElement("div", "ed-calendar-assignment");
        item.append(createElement("strong", "", detail.label));
        if (detail.start || detail.end || detail.incomplete) {
            item.append(createElement("p", "", "Inicio: " + (detail.start ?? "No disponible") + " · Finalización: " + (detail.end ?? "No disponible") + (detail.overnight ? " (día siguiente)" : "")));
            item.append(createElement("p", "", detail.duration === null ? "Duración programada nominal: no disponible" : "Duración programada nominal: " + Math.floor(detail.duration / 60) + " h " + detail.duration % 60 + " min"));
        }
        if (detail.incomplete) item.append(createElement("p", "", "Datos incompletos o no válidos"));
        section.append(item);
    }
    section.append(createElement("p", "ed-calendar-note", "La duración programada no representa horas efectivamente trabajadas."));
    return section;
}

export function createCalendarLegend() {
    const section = createElement("section", "ed-calendar-legend");
    section.setAttribute("aria-label", "Leyenda del calendario");
    section.append(createElement("h4", "", "Leyenda"));
    const list = createElement("ul");
    Object.entries(CALENDAR_PRESENTATION).forEach(([type, item]) => {
        const entry = createElement("li", "", (item.abbreviation ? item.abbreviation + ": " : "") + item.label);
        entry.dataset.shiftType = type;
        list.append(entry);
    });
    section.append(list);
    return section;
}

export function createCalendarComponent(model, state = null, shifts = []) {
    const calendar = createElement(
        "div",
        "ed-calendar"
    );

    if (!model) {
        calendar.append(
            createElement(
                "p",
                "ed-calendar-empty-message",
                "Planificación laboral no disponible."
            )
        );

        return calendar;
    }

    calendar.append(
        createCalendarHeader(model, Boolean(state)),
        createCalendarTable(model, state)
    );

    if (state) calendar.append(createCalendarDetail(state, shifts), createCalendarLegend());
    return calendar;
}

export function renderEmployeeCalendar(
    container,
    data,
    previousState = null
) {
    if (!container) {
        return false;
    }

    const target = container.querySelector(
        '[data-dashboard-panel="calendar"]'
    );

    if (!target) {
        return false;
    }

    const model = createCalendarViewModel(data);

    if (model && initializeCalendarController(target, data, previousState)) return true;
    target.replaceChildren(createCalendarComponent(model));

    return true;
}
