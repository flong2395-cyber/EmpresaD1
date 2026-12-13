/**
 * EmpresaD1 - Workspace Sidebar Tooltips
 * F4-C05-F03-D03
 */

import {
    normalizeNavigationLabel,
    getSidebarAccessibilityModel
} from "./sidebar-accessibility.js";

export const SIDEBAR_TOOLTIP_CONFIG = Object.freeze({
    placement: "right",
    trigger: "hover focus",
    showDelay: 200,
    hideDelay: 100,
    customClass: "ed-sidebar-tooltip",
    selector: "[data-sidebar-tooltip]"
});

export function getSidebarTooltipText({
    label = "",
    available = true
} = {}) {
    const name =
        normalizeNavigationLabel(label);

    if (!name) {
        return "";
    }

    return available === true
        ? name
        : `${name} — Próximamente`;
}

export function shouldEnableSidebarTooltips(state) {
    return getSidebarAccessibilityModel(
        state
    ).showTooltips;
}

export function createSidebarTooltipOptions(title) {
    return {
        title: normalizeNavigationLabel(title),
        placement: SIDEBAR_TOOLTIP_CONFIG.placement,
        trigger: SIDEBAR_TOOLTIP_CONFIG.trigger,

        delay: {
            show: SIDEBAR_TOOLTIP_CONFIG.showDelay,
            hide: SIDEBAR_TOOLTIP_CONFIG.hideDelay
        },

        container: "body",
        boundary: "viewport",
        html: false,
        sanitize: true,
        animation: false,

        customClass:
            SIDEBAR_TOOLTIP_CONFIG.customClass
    };
}

export function createSidebarTooltipManager(
    sidebar,
    Tooltip = globalThis.bootstrap?.Tooltip
) {
    const instances = new Map();

    let destroyed = false;

    function clear() {
        for (const instance of instances.values()) {
            instance.dispose();
        }

        instances.clear();
    }

    function sync(state) {
        if (destroyed) {
            return 0;
        }

        if (
            !sidebar ||
            typeof sidebar.querySelectorAll !== "function" ||
            typeof Tooltip !== "function" ||
            !shouldEnableSidebarTooltips(state)
        ) {
            clear();

            return 0;
        }

        const elements = Array.from(
            sidebar.querySelectorAll(
                SIDEBAR_TOOLTIP_CONFIG.selector
            )
        );

        const targets = new Set(elements);

        for (const [element, instance] of instances) {
            if (!targets.has(element)) {
                instance.dispose();
                instances.delete(element);
            }
        }

        for (const element of elements) {
            if (instances.has(element)) {
                continue;
            }

            const title = normalizeNavigationLabel(
                element.dataset.sidebarTooltip
            );

            if (!title) {
                continue;
            }

            const instance = new Tooltip(
                element,
                createSidebarTooltipOptions(title)
            );

            instances.set(element, instance);
        }

        return instances.size;
    }

    function hideAll() {
        for (const instance of instances.values()) {
            instance.hide();
        }
    }

    function destroy() {
        if (destroyed) {
            return;
        }

        clear();

        destroyed = true;
    }

    return {
        sync,
        hideAll,
        destroy,

        getCount() {
            return instances.size;
        }
    };
}
