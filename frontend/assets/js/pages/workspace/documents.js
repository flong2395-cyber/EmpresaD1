import {WORKSPACE_ROUTES} from '../../core/workspace-routes.js';
import {mountWorkspaceShell} from '../../components/workspace-shell.js';
import {initializeWorkspaceSidebar} from '../../modules/workspace/sidebar-controller.js';
import {mountDocumentsPage} from '../../components/documents.js';
async function initialize(){try{if(!mountWorkspaceShell(WORKSPACE_ROUTES.DOCUMENTS))throw new Error('Shell no disponible');if(!mountDocumentsPage(document.getElementById('documents-app')))throw new Error('Documentos no disponibles');if(!initializeWorkspaceSidebar())throw new Error('Sidebar no disponible');await import('../../components/theme.js');}catch(error){const target=document.getElementById('workspace-shell-error');if(target)target.hidden=false;console.error('Error al iniciar documentación',error);}}
initialize();
