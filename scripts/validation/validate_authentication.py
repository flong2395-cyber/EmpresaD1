"""Validate EmpresaD1 authentication frontend integration."""

import argparse
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import URLError
from urllib.parse import unquote, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
FRONTEND = ROOT / "frontend"
BASE_URL = "http://127.0.0.1:5501"

PAGES = (
    "auth/login.html",
    "auth/mfa-verify.html",
    "auth/mfa-setup.html",
    "auth/recovery-codes.html",
    "auth/password-reset.html",
    "auth/password-reset-confirm.html",
    "auth/session-expired.html",
    "auth/access-denied.html",
    "design-system/authentication.html",
)


class PageParser(HTMLParser):
    """Collect relevant HTML metadata and references."""

    def __init__(self):
        super().__init__()
        self.language = ""
        self.title = ""
        self.in_title = False
        self.robots = ""
        self.ids = set()
        self.duplicate_ids = set()
        self.references = set()

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)

        if tag == "html":
            self.language = attributes.get("lang", "")

        if tag == "title":
            self.in_title = True

        if tag == "meta":
            if attributes.get("name", "").lower() == "robots":
                self.robots = attributes.get("content", "")

        element_id = attributes.get("id")

        if element_id:
            if element_id in self.ids:
                self.duplicate_ids.add(element_id)

            self.ids.add(element_id)

        if tag in {"a", "link"}:
            value = attributes.get("href")

            if value:
                self.references.add(value)

        if tag in {"script", "img"}:
            value = attributes.get("src")

            if value:
                self.references.add(value)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data


def resolve_reference(page, reference):
    """Resolve a local reference within the frontend."""

    parsed = urlsplit(reference)

    if parsed.scheme or parsed.netloc:
        raise ValueError(f"External reference: {reference}")

    path = unquote(parsed.path)

    if not path:
        return None

    if path.startswith("/"):
        target = FRONTEND / path.lstrip("/")
    else:
        target = (FRONTEND / page).parent / path

    target = target.resolve()

    if not target.is_relative_to(FRONTEND.resolve()):
        raise ValueError(f"Reference escapes frontend: {reference}")

    relative = target.relative_to(FRONTEND).as_posix()

    if relative.startswith(("workspace/", "administration/")):
        raise ValueError(f"Protected destination: {reference}")

    if not target.is_file():
        raise ValueError(f"Missing file: {reference}")

    return relative


def validate_page(page):
    """Validate metadata and direct local references."""

    errors = []
    resources = {page}
    path = FRONTEND / page

    if not path.is_file():
        return [f"Missing page: {page}"], set()

    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8-sig"))
    parser.close()

    if parser.language != "es":
        errors.append("Invalid or missing HTML language")

    if not parser.title.strip():
        errors.append("Missing page title")

    if "noindex" not in parser.robots.lower():
        errors.append("Missing noindex directive")

    if parser.duplicate_ids:
        errors.append(
            f"Duplicate IDs: {sorted(parser.duplicate_ids)}"
        )

    for reference in sorted(parser.references):
        try:
            resource = resolve_reference(page, reference)

            if resource:
                resources.add(resource)

        except ValueError as error:
            errors.append(str(error))

    return errors, resources


def validate_http(resources):
    """Check availability using the local development server."""

    failures = 0

    for resource in sorted(resources):
        url = f"{BASE_URL}/{resource}"

        try:
            with urlopen(url, timeout=5) as response:
                if response.status != 200:
                    raise ValueError(
                        f"Unexpected HTTP {response.status}"
                    )

                print(f"PASS HTTP 200 /{resource}")

        except (URLError, OSError, ValueError) as error:
            failures += 1
            print(f"FAIL HTTP /{resource}: {error}")

    print(
        f"HTTP: {len(resources) - failures}/"
        f"{len(resources)} passed"
    )

    return failures


def main():
    """Run authentication frontend checks."""

    arguments = argparse.ArgumentParser()

    arguments.add_argument(
        "--http",
        action="store_true",
        help="Validate resources using the local HTTP server.",
    )

    options = arguments.parse_args()

    failed_pages = 0
    resources = set()

    for page in PAGES:
        errors, page_resources = validate_page(page)

        resources.update(page_resources)

        if errors:
            failed_pages += 1
            print(f"FAIL HTML {page}")

            for error in errors:
                print(f"  - {error}")
        else:
            print(f"PASS HTML {page}")

    print()
    print(
        f"HTML: {len(PAGES) - failed_pages}/"
        f"{len(PAGES)} passed"
    )

    print(f"Unique local resources: {len(resources)}")

    http_failures = 0

    if options.http:
        print()
        http_failures = validate_http(resources)

    if failed_pages or http_failures:
        print("FAIL: Authentication integration")
        return 1

    print("PASS: Authentication integration")
    return 0


if __name__ == "__main__":
    sys.exit(main())
