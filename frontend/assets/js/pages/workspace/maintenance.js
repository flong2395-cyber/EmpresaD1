import {WORKSPACE_ROUTES} from '../../core/workspace-routes.js';
import {mountWorkspaceShell} from '../../components/workspace-shell.js';
import {initializeWorkspaceSidebar} from '../../modules/workspace/sidebar-controller.js';
import {mountMaintenancePage} from '../../components/maintenance.js';
async function initialize(){try{if(!mountWorkspaceShell(WORKSPACE_ROUTES.MAINTENANCE))throw new Error('Shell no disponible');if(!mountMaintenancePage(document.getElementById('maintenance-app')))throw new Error('Mantenimiento no disponible');if(!initializeWorkspaceSidebar())throw new Error('Sidebar no disponible');await import('../../components/theme.js');}catch(error){const target=document.getElementById('workspace-shell-error');if(target)target.hidden=false;console.error('Error al iniciar mantenimiento',error);}}
initialize();
