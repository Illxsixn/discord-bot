#!/usr/bin/env python3
"""Perform lightweight validation of the Nucleus handler source."""

from __future__ import annotations

import re
import sys
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
HANDLER_PATH = PROJECT_ROOT / "handler.js"

REQUIRED_ASSIGNMENTS = {
    "Game.ExecutableName": '"Bookshop Simulator.exe"',
    "Game.SteamID": '"3467040"',
    "Game.GUID": '"BookshopSimulator"',
    "Game.GameName": '"Bookshop Simulator"',
    "Game.MaxPlayers": "4",
    "Game.MaxPlayersOneMonitor": "4",
    "Game.SymlinkGame": "true",
    "Game.UseGoldberg": "true",
    "Game.GoldbergLobbyConnect": "true",
    "Game.UseNucleusEnvironment": "true",
    "Game.ProtoInput.XinputHook": "true",
    "Game.ProtoInput.UseOpenXinput": "true",
}


def validate_handler(path: Path = HANDLER_PATH) -> list[str]:
    """Return validation errors without changing the source."""
    if not path.is_file():
        return [f"Missing handler source: {path}"]

    source = path.read_text(encoding="utf-8")
    errors: list[str] = []

    for name, expected in REQUIRED_ASSIGNMENTS.items():
        pattern = rf"(?m)^\s*{re.escape(name)}\s*=\s*{re.escape(expected)}\s*;"
        matches = re.findall(pattern, source)
        if len(matches) != 1:
            errors.append(
                f"{name} must be assigned {expected} exactly once "
                f"(found {len(matches)})"
            )

    if "Game.Play = function" not in source:
        errors.append("Game.Play function is missing")

    if "Context.StartArguments" not in source:
        errors.append("Game.Play does not set Context.StartArguments")

    if source.count("{") != source.count("}"):
        errors.append("Curly braces are unbalanced")

    if source.count("[") != source.count("]"):
        errors.append("Square brackets are unbalanced")

    if "\x00" in source:
        errors.append("Handler contains a NUL byte")

    if not source.endswith("\n"):
        errors.append("Handler must end with a newline")

    return errors


def main() -> int:
    errors = validate_handler()
    if errors:
        print("Handler validation failed:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print(f"Handler validation passed: {HANDLER_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
