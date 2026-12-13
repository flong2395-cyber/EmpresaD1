
import test from "node:test";
import assert from "node:assert/strict";

import {
    hasPermission,
    filterNavigation
} from "../assets/js/core/permissions.js";

const items = [
    {
        id: "public",
        label: "Página pública"
    },
    {
        id: "incidents",
        permission: "incidents.view_incident"
    },
    {
        id: "audit",
        permission: "audit.view_auditevent"
    }
];

test("Allows an explicitly granted permission", () => {
    assert.equal(
        hasPermission("incidents.view_incident", [
            "incidents.view_incident"
        ]),
        true
    );
});

test("Denies an absent permission", () => {
    assert.equal(
        hasPermission("audit.view_auditevent", []),
        false
    );
});

test("Denies malformed permissions", () => {
    assert.equal(hasPermission(null, []), false);
    assert.equal(hasPermission("", []), false);
    assert.equal(hasPermission("test", null), false);
});

test("Anonymous users cannot see protected navigation", () => {
    const result = filterNavigation(
        items,
        ["incidents.view_incident"],
        false
    );

    assert.deepEqual(
        result.map((item) => item.id),
        ["public"]
    );
});

test("Authenticated users see only permitted items", () => {
    const result = filterNavigation(
        items,
        ["incidents.view_incident"],
        true
    );

    assert.deepEqual(
        result.map((item) => item.id),
        ["public", "incidents"]
    );
});

test("Authentication alone grants no permissions", () => {
    const result = filterNavigation(items, [], true);

    assert.deepEqual(
        result.map((item) => item.id),
        ["public"]
    );
});

test("Invalid navigation input returns an empty list", () => {
    assert.deepEqual(
        filterNavigation(null, [], true),
        []
    );
});
