/**
 * EmpresaD1 - Workspace Entry Point
 * F4-C05-F04-B
 */

import {
    WORKSPACE_ROUTES
} from "../../core/workspace-routes.js";

import {
    mountWorkspaceShell
} from "../../components/workspace-shell.js";

import {
    initializeWorkspaceSidebar
} from "../../modules/workspace/sidebar-controller.js";

import {
    mountEmployeeDashboard
} from "../../components/dashboard.js";

async function initializeWorkspace() {
    const error = document.getElementById(
        "workspace-shell-error"
    );

    try {
        const mounted = mountWorkspaceShell(
            WORKSPACE_ROUTES.DASHBOARD
        );

        if (!mounted) {
            throw new Error(
                "Workspace shell initialization failed."
            );
        }

        const dashboard =
            mountEmployeeDashboard();

        if (!dashboard) {
            throw new Error(
                "Employee dashboard initialization failed."
            );
        }

        const sidebar =
            initializeWorkspaceSidebar();

        if (!sidebar) {
            throw new Error(
                "Workspace sidebar initialization failed."
            );
        }

        await import("../../components/theme.js");

    } catch (exception) {
        if (error) {
            error.hidden = false;
        }

        console.error(
            "Workspace initialization failed:",
            exception
        );
    }
}

initializeWorkspace();
