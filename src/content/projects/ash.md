---
title: "ASH, a shell"
description: "A small Unix-like shell written in C."
category: "systems"
tags: []
status: "in-development"
startedDate: 2026-06-07
techStack: ["C","Linux","Make"]
repoUrl: "https://github.com/VAISHAKH-GK/ash"
---

## Overview

ASH is a small Unix-like shell, written to understand what happens between typing a command and seeing its output.

## Features

- Interactive prompt and command execution.
- Command chaining with `;`, `&&` and `||`.
- Background jobs with `&`.

## Under the hood

The parser splits input into tokens. The shell creates a child with `fork`, runs the program with `execvp` and waits for foreground commands.

## Status and next steps

Early development, packaged on the AUR as `a-shell-git`. Pipes and redirection are next.
