
/**
 * EmpresaD1 — Navigation Permission Helpers
 *
 * Presentation layer only.
 * Backend authorization remains mandatory.
 */

export function hasPermission(permission, permissions = []) {
    if (
        typeof permission !== "string" ||
        permission.length === 0 ||
        !Array.isArray(permissions)
    ) {
        return false;
    }

    return permissions.includes(permission);
}

export function filterNavigation(
    items,
    permissions = [],
    authenticated = false
) {
    if (!Array.isArray(items)) {
        return [];
    }

    return items.filter((item) => {
        if (!item.permission) {
            return true;
        }

        return authenticated === true &&
            hasPermission(item.permission, permissions);
    });
}
