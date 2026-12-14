
import {
    STATES
} from '../modules/workspace/documents-model.js';

import {
    validCivilDate
} from '../modules/workspace/documents-indicators.js';


/* ==================================================
   Configuración de estados documentales
   ================================================== */

const DOCUMENT_STATUS = Object.freeze({
    draft: {
        tone: 'neutral',
        icon: 'bi-pencil-square'
    },
    in_review: {
        tone: 'info',
        icon: 'bi-search'
    },
    pending_approval: {
        tone: 'warning',
        icon: 'bi-hourglass-split'
    },
    approved: {
        tone: 'success',
        icon: 'bi-check-circle'
    },
    published: {
        tone: 'success',
        icon: 'bi-patch-check'
    },
    rejected: {
        tone: 'danger',
        icon: 'bi-x-circle'
    },
    archived: {
        tone: 'neutral',
        icon: 'bi-archive'
    },
    superseded: {
        tone: 'neutral',
        icon: 'bi-arrow-repeat'
    }
});


/* ==================================================
   Estados de confirmación de lectura
   ================================================== */

const CONFIRMATION_STATUS = Object.freeze({
    pending: {
        label: 'Lectura pendiente',
        tone: 'warning',
        icon: 'bi-clock'
    },
    acknowledged: {
        label: 'Lectura confirmada',
        tone: 'success',
        icon: 'bi-check-circle'
    },
    overdue: {
        label: 'Lectura vencida',
        tone: 'danger',
        icon: 'bi-exclamation-circle'
    }
});


/* ==================================================
   Iconografía de indicadores
   ================================================== */

const INDICATOR_ICONS = Object.freeze({
    current: 'bi-files',
    pendingReads: 'bi-book',
    pendingApprovals: 'bi-clipboard-check',
    upcoming: 'bi-calendar-event'
});


/* ==================================================
   Creación segura de elementos visuales
   ================================================== */

export function createDocumentIcon(name) {
    const icon = document.createElement('i');

    icon.className = `bi ${name}`;

    icon.setAttribute(
        'aria-hidden',
        'true'
    );

    return icon;
}


export function createDocumentIndicatorIcon(key) {
    const icon = createDocumentIcon(
        INDICATOR_ICONS[key] || 'bi-info-circle'
    );

    icon.classList.add(
        'ed-documents-indicator-icon'
    );

    return icon;
}


function createStatusBadge(label, tone, iconName) {
    const badge = document.createElement('span');

    badge.className =
        `ed-documents-status ed-documents-status--${tone}`;

    const text = document.createElement('span');

    text.textContent = label;

    badge.append(
        createDocumentIcon(iconName),
        text
    );

    return badge;
}


/* ==================================================
   Representación de estados documentales
   ================================================== */

export function createDocumentStatus(status) {
    if (!Object.hasOwn(DOCUMENT_STATUS, status)) {
        return createStatusBadge(
            'No disponible',
            'neutral',
            'bi-question-circle'
        );
    }

    const config = DOCUMENT_STATUS[status];

    return createStatusBadge(
        STATES[status],
        config.tone,
        config.icon
    );
}


/* ==================================================
   Representación de confirmaciones
   ================================================== */

export function confirmationLabel(status) {
    if (!Object.hasOwn(CONFIRMATION_STATUS, status)) {
        return 'No disponible';
    }

    return CONFIRMATION_STATUS[status].label;
}


export function createConfirmationStatus(status) {
    if (!Object.hasOwn(CONFIRMATION_STATUS, status)) {
        return createStatusBadge(
            'No disponible',
            'neutral',
            'bi-question-circle'
        );
    }

    const config = CONFIRMATION_STATUS[status];

    return createStatusBadge(
        config.label,
        config.tone,
        config.icon
    );
}


/* ==================================================
   Formato de fechas civiles
   ================================================== */

export function formatDocumentDate(
    value,
    fallback = 'No disponible'
) {
    if (!validCivilDate(value)) {
        return fallback;
    }

    const [year, month, day] = value.split('-');

    return `${day}/${month}/${year}`;
}


/* ==================================================
   Formato de fechas y horas
   Zona horaria: Atlantic/Canary
   ================================================== */

const dateTimeFormatter = new Intl.DateTimeFormat(
    'es-ES',
    {
        timeZone: 'Atlantic/Canary',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    }
);


export function formatDocumentDateTime(
    value,
    fallback = 'No disponible'
) {
    if (validCivilDate(value)) {
        return formatDocumentDate(value, fallback);
    }

    if (
        typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) ||
        !validCivilDate(value.slice(0, 10))
    ) {
        return fallback;
    }

    const timestamp = Date.parse(value);

    if (!Number.isFinite(timestamp)) {
        return fallback;
    }

    return dateTimeFormatter.format(
        new Date(timestamp)
    );
}


/* ==================================================
   Formato de porcentajes
   ================================================== */

export function formatDocumentPercent(value) {
    if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 100
    ) {
        return 'No disponible';
    }

    return `${value.toLocaleString('es-ES', {
        maximumFractionDigits: 2
    })} %`;
}
