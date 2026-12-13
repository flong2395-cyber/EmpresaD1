import { WORKSPACE_ROUTES } from '../../core/workspace-routes.js';
import { mountWorkspaceShell } from '../../components/workspace-shell.js';
import { initializeWorkspaceSidebar } from '../../modules/workspace/sidebar-controller.js';
import { mountIncidentsPage } from '../../components/incidents.js';
async function initialize() {
    try {
        if (!mountWorkspaceShell(WORKSPACE_ROUTES.INCIDENTS)) throw new Error('No se pudo montar shell de incidencias');
        if (!mountIncidentsPage(document.getElementById('incidents-app'))) throw new Error('No se pudo montar listado de incidencias');
        if (!initializeWorkspaceSidebar()) throw new Error('No se pudo montar sidebar de incidencias');
        await import('../../components/theme.js');
    } catch (error) { const target=document.getElementById('workspace-shell-error'); if(target)target.hidden=false; console.error('Error al iniciar incidencias',error); }
}
initialize();
