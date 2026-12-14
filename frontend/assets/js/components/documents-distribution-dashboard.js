
import {
    createDocumentIcon,
    formatDocumentPercent
} from './documents-presentation.js';


function el(tag, text = '', className = '') {
    const node = document.createElement(tag);

    if (text) node.textContent = text;
    if (className) node.className = className;

    return node;
}


function formatNumber(value) {
    return typeof value === 'number' &&
        Number.isFinite(value)
        ? value.toLocaleString('es-ES', {
            maximumFractionDigits: 2
        })
        : 'No disponible';
}


function metricCard(label, value, iconName, tone) {
    const card = el(
        'article',
        '',
        `ed-documents-metric ed-documents-metric--${tone}`
    );

    const header = el(
        'div',
        '',
        'ed-documents-metric-header'
    );

    const icon = createDocumentIcon(iconName);

    header.append(
        el('span', label),
        icon
    );

    card.append(
        header,
        el(
            'strong',
            formatNumber(value),
            'ed-documents-metric-value'
        )
    );

    return card;
}


function metricRow(label, value) {
    const row = el(
        'div',
        '',
        'ed-documents-metric-row'
    );

    row.append(
        el('span', label),
        el('strong', formatNumber(value))
    );

    return row;
}


function panel(title) {
    const section = el(
        'section',
        '',
        'ed-documents-dashboard-panel'
    );

    section.append(el('h3', title));

    return section;
}


function compliancePanel(metrics) {
    const section = panel(
        'Cumplimiento de lectura obligatoria'
    );

    const layout = el(
        'div',
        '',
        'ed-documents-compliance-layout'
    );

    const percent = metrics.compliancePercent;

    const valid =
        typeof percent === 'number' &&
        Number.isFinite(percent) &&
        percent >= 0 &&
        percent <= 100;

    const ring = el(
        'div',
        '',
        'ed-documents-compliance-ring'
    );

    ring.style.setProperty(
        '--completion',
        valid ? `${percent}%` : '0%'
    );

    if (!valid) {
        ring.classList.add(
            'ed-documents-compliance-ring--unknown'
        );
    }

    ring.append(
        el(
            'strong',
            formatDocumentPercent(percent)
        )
    );

    const details = el(
        'div',
        '',
        'ed-documents-compliance-details'
    );

    details.append(
        metricRow(
            'Confirmaciones completadas',
            metrics.completed
        ),
        metricRow(
            'Confirmaciones pendientes',
            metrics.pending
        ),
        metricRow(
            'Confirmaciones vencidas',
            metrics.overdue
        )
    );

    layout.append(ring, details);
    section.append(layout);

    section.append(
        el(
            'p',
            'El porcentaje considera las confirmaciones obligatorias según el modelo documental.',
            'ed-documents-dashboard-note'
        )
    );

    return section;
}


function reviewsPanel(metrics) {
    const section = panel('Control de revisiones');

    const grid = el(
        'div',
        '',
        'ed-documents-review-grid'
    );

    grid.append(
        metricCard(
            'Próximas revisiones',
            metrics.upcomingReviews,
            'bi-calendar-event',
            'warning'
        ),
        metricCard(
            'Revisiones vencidas',
            metrics.overdueReviews,
            'bi-calendar-x',
            'danger'
        )
    );

    section.append(
        grid,
        metricRow(
            'Tiempo medio de aprobación (horas)',
            metrics.meanApprovalHours
        )
    );

    return section;
}


function departmentsPanel(metrics) {
    const section = panel(
        'Documentos vigentes por departamento'
    );

    const source = metrics.byDepartment;

    if (!source || typeof source !== 'object') {
        section.append(
            el('p', 'Información no disponible.')
        );

        return section;
    }

    const entries = Object.entries(source);

    if (!entries.length) {
        section.append(
            el('p', 'Sin documentos vigentes.')
        );

        return section;
    }

    const valid = entries.every(
        ([, value]) =>
            typeof value === 'number' &&
            Number.isFinite(value) &&
            value >= 0
    );

    if (!valid) {
        section.append(
            el('p', 'Información no disponible.')
        );

        return section;
    }

    const total = entries.reduce(
        (sum, [, value]) => sum + value,
        0
    );

    for (const [department, value] of entries) {
        const item = el(
            'div',
            '',
            'ed-documents-department-item'
        );

        const track = el(
            'div',
            '',
            'ed-documents-department-track'
        );

        track.setAttribute('aria-hidden', 'true');

        const bar = el(
            'div',
            '',
            'ed-documents-department-bar'
        );

        bar.style.width = total > 0
            ? `${value / total * 100}%`
            : '0%';

        track.append(bar);

        item.append(
            metricRow(department, value),
            track
        );

        section.append(item);
    }

    section.append(
        metricRow(
            'Total de documentos vigentes',
            metrics.current
        )
    );

    return section;
}


export function createDistributionDashboard(metrics) {
    const dashboard = el(
        'div',
        '',
        'ed-documents-distribution-dashboard'
    );

    if (!metrics) {
        dashboard.append(
            el('p', 'Indicadores no disponibles.')
        );

        return dashboard;
    }

    const cards = el(
        'div',
        '',
        'ed-documents-metrics-grid'
    );

    cards.append(
        metricCard(
            'Distribuciones activas',
            metrics.activeDistributions,
            'bi-diagram-3',
            'info'
        ),
        metricCard(
            'Lecturas pendientes',
            metrics.pending,
            'bi-clock',
            'warning'
        ),
        metricCard(
            'Lecturas completadas',
            metrics.completed,
            'bi-check-circle',
            'success'
        ),
        metricCard(
            'Lecturas vencidas',
            metrics.overdue,
            'bi-exclamation-circle',
            'danger'
        )
    );

    const analytics = el(
        'div',
        '',
        'ed-documents-analytics-grid'
    );

    analytics.append(
        compliancePanel(metrics),
        reviewsPanel(metrics)
    );

    dashboard.append(
        cards,
        analytics,
        departmentsPanel(metrics)
    );

    return dashboard;
}
