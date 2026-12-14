
const VIEWS = [
    {
        id: 'library',
        label: 'Biblioteca',
        icon: 'bi-folder2-open'
    },
    {
        id: 'mine',
        label: 'Mis documentos',
        icon: 'bi-file-earmark-person'
    },
    {
        id: 'management',
        label: 'Gestión documental',
        icon: 'bi-folder-plus'
    },
    {
        id: 'distribution',
        label: 'Distribución',
        icon: 'bi-diagram-3'
    }
];

export function createDocumentsNavigation() {
    const nav = document.createElement('nav');

    nav.className = 'ed-documents-navigation';

    nav.setAttribute(
        'aria-label',
        'Navegación documental'
    );

    const panels = new Map();
    const buttons = new Map();

    let active = 'library';

    function activate(id) {
        if (!panels.has(id)) return;

        active = id;

        for (const [key, panel] of panels) {
            panel.hidden = key !== active;
        }

        for (const [key, button] of buttons) {
            button.classList.toggle(
                'is-active',
                key === active
            );

            button.setAttribute(
                'aria-pressed',
                String(key === active)
            );
        }
    }

    for (const view of VIEWS) {
        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'ed-documents-nav-button';

        button.setAttribute(
            'aria-controls',
            `documents-view-${view.id}`
        );

        const icon = document.createElement('i');

        icon.className = `bi ${view.icon}`;
        icon.setAttribute('aria-hidden', 'true');

        const label = document.createElement('span');

        label.textContent = view.label;

        button.append(icon, label);

        button.addEventListener('click', () => {
            activate(view.id);
        });

        nav.append(button);

        buttons.set(view.id, button);

        const panel = document.createElement('section');

        panel.id = `documents-view-${view.id}`;
        panel.className = 'ed-documents-view';

        panel.setAttribute(
            'aria-label',
            view.label
        );

        panels.set(view.id, panel);
    }

    activate('library');

    return {
        nav,
        panels,
        activate,
        getActive: () => active
    };
}
