#!/usr/bin/env python3
"""Offline-Verifikation: DB, Cogs und Slash-Commands ohne Discord-Login."""

from __future__ import annotations

import asyncio
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from main import COGS, DiscordBot  # noqa: E402


async def main() -> int:
    bot = DiscordBot()
    await bot.db.connect()
    await bot.db.initialize()
    for extension in COGS:
        await bot.load_extension(extension)
    commands = bot.tree.get_commands()
    print(f"OK: {len(COGS)} Cogs, {len(commands)} top-level Slash-Commands")
    await bot.db.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
