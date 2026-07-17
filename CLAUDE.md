# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This repository is a bare scaffold with no source code yet. It currently contains only:

- `README.md` — one-line project description
- `LICENSE` — BSD 2-Clause License

There is no build system, package manifest, source directory, test suite, or CI configuration in the repository. Do not assume any particular language, framework, or tooling until it is actually introduced — check for a package manifest (e.g. `package.json`, `pyproject.toml`, `go.mod`) or config files before proposing build/lint/test commands.

## Project intent

Per `README.md`, EnglishPathProd is meant to be an application to "Master English from A1 to C1 with interactive lessons" (i.e., an English-learning app spanning CEFR levels A1 through C1 via interactive lessons). No implementation choices (stack, architecture, data model) have been made in the repo yet.

## Working in this repo right now

- When the first real code lands (framework choice, package manifest, folder structure), update this file with actual build/lint/test commands and a description of the resulting architecture.
- Since there's no existing structure to conform to, establishing sensible conventions (directory layout, naming, tooling) as the first code is added is appropriate — check with the user on stack/framework choices if not already specified before scaffolding a full app.
