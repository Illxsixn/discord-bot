#!/usr/bin/env python3
"""Build a deterministic Nucleus Co-op .nc package."""

from __future__ import annotations

import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from validate import HANDLER_PATH, PROJECT_ROOT, validate_handler


VERSION = "0.1.0"
OUTPUT_PATH = (
    PROJECT_ROOT / "dist" / f"bookshop-simulator-handler-v{VERSION}.nc"
)


def build() -> Path:
    """Validate and package handler.js, returning the archive path."""
    errors = validate_handler()
    if errors:
        formatted = "\n".join(f"- {error}" for error in errors)
        raise RuntimeError(f"Handler validation failed:\n{formatted}")

    source = HANDLER_PATH.read_bytes()
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    entry = ZipInfo("handler.js", date_time=(1980, 1, 1, 0, 0, 0))
    entry.compress_type = ZIP_DEFLATED
    entry.external_attr = 0o100644 << 16

    with ZipFile(OUTPUT_PATH, mode="w") as archive:
        archive.writestr(entry, source)

    return OUTPUT_PATH


def main() -> int:
    try:
        output = build()
    except RuntimeError as error:
        print(error, file=sys.stderr)
        return 1

    print(f"Built Nucleus handler package: {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
