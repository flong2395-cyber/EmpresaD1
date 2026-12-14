
"""EmpresaD1 — Corporate HTML validation."""

import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
FRONTEND = ROOT / "frontend"
PUBLIC = FRONTEND / "public"

PAGES = (
    "index.html",
    "company.html",
    "products.html",
    "careers.html",
    "contact.html",
    "legal.html",
    "privacy.html",
    "cookies.html",
    "accessibility.html",
)


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)

        self.ids = []
        self.references = []
        self.metadata = {}
        self.lang = ""
        self.title_count = 0
        self.h1_count = 0
        self.main_count = 0
        self.header_mounts = 0
        self.footer_mounts = 0
        self.labels = []
        self.images_without_alt = 0
        self.has_charset = False

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)

        if attributes.get("id"):
            self.ids.append(attributes["id"])

        if "data-layout-header" in attributes:
            self.header_mounts += 1

        if "data-layout-footer" in attributes:
            self.footer_mounts += 1

        if tag == "html":
            self.lang = attributes.get("lang", "")

        if tag == "title":
            self.title_count += 1

        if tag == "h1":
            self.h1_count += 1

        if tag == "main":
            self.main_count += 1

        if tag == "meta":
            if attributes.get("charset", "").lower() == "utf-8":
                self.has_charset = True

            name = attributes.get("name")

            if name:
                self.metadata[name.lower()] = attributes.get(
                    "content", ""
                )

        if tag == "label" and attributes.get("for"):
            self.labels.append(attributes["for"])

        if tag == "img" and "alt" not in attributes:
            self.images_without_alt += 1

        for attribute in ("href", "src"):
            value = attributes.get(attribute)

            if value:
                self.references.append(value)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)


def validate_reference(reference, page, parser):
    parsed = urlsplit(reference)

    if parsed.scheme or parsed.netloc:
        return None

    path = unquote(parsed.path)

    if not path:
        if parsed.fragment:
            fragment = unquote(parsed.fragment)

            if fragment not in parser.ids:
                return f"Missing fragment: {reference}"

        return None

    if path.startswith("/"):
        target = FRONTEND / path.lstrip("/")
    else:
        target = page.parent / path

    target = target.resolve()

    if not target.is_relative_to(FRONTEND.resolve()):
        return f"Reference outside frontend: {reference}"

    if target.is_dir():
        target = target / "index.html"

    if not target.is_file():
        return f"Missing resource: {reference}"

    if parsed.fragment and target.suffix == ".html":
        target_parser = PageParser()

        target_parser.feed(
            target.read_text(encoding="utf-8-sig")
        )

        fragment = unquote(parsed.fragment)

        if fragment not in target_parser.ids:
            return f"Missing target fragment: {reference}"

    return None


def validate_page(page):
    errors = []

    if not page.is_file():
        return ["HTML file does not exist"]

    parser = PageParser()

    try:
        parser.feed(page.read_text(encoding="utf-8-sig"))
        parser.close()
    except (UnicodeError, ValueError) as error:
        return [f"Cannot parse HTML: {error}"]

    checks = {
        "Language must be Spanish": parser.lang == "es",
        "Missing UTF-8 declaration": parser.has_charset,
        "Expected exactly one title": parser.title_count == 1,
        "Expected exactly one H1": parser.h1_count == 1,
        "Expected exactly one main": parser.main_count == 1,
        "Missing main-content ID": "main-content" in parser.ids,
        "Expected one header mount": parser.header_mounts == 1,
        "Expected one footer mount": parser.footer_mounts == 1,
        "Missing viewport": bool(
            parser.metadata.get("viewport")
        ),
        "Missing description": bool(
            parser.metadata.get("description")
        ),
        "Missing noindex directive": "noindex" in {
            item.strip().lower()
            for item in parser.metadata.get(
                "robots", ""
            ).split(",")
        },
        "Images missing alt attributes": (
            parser.images_without_alt == 0
        ),
        "Missing skip link target": (
            "#main-content" in parser.references
        ),
    }

    for message, passed in checks.items():
        if not passed:
            errors.append(message)

    duplicates = [
        identifier
        for identifier, count in Counter(parser.ids).items()
        if count > 1
    ]

    for identifier in duplicates:
        errors.append(f"Duplicate ID: {identifier}")

    for label in parser.labels:
        if label not in parser.ids:
            errors.append(f"Invalid label target: {label}")

    for reference in parser.references:
        error = validate_reference(
            reference,
            page,
            parser,
        )

        if error:
            errors.append(error)

    return errors


def main():
    passed = 0

    print("EmpresaD1 — Corporate HTML validation")
    print("-" * 50)

    for filename in PAGES:
        page = PUBLIC / filename
        errors = validate_page(page)

        if errors:
            print(f"FAIL: {filename}")

            for error in errors:
                print(f"  - {error}")
        else:
            passed += 1
            print(f"PASS: {filename}")

    print("-" * 50)
    print(f"Result: {passed}/{len(PAGES)} pages passed")

    return 0 if passed == len(PAGES) else 1


if __name__ == "__main__":
    sys.exit(main())
