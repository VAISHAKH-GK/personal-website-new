---
title: "SyncDraft"
description: "A collaborative document editor for the browser."
category: "backend"
featured: false
tags: []
status: "prototype"
startedDate: 2026-04-22
techStack: ["Go","Gin","WebSocket","Vue 3","Tiptap"]
repoUrl: "https://github.com/VAISHAKH-GK/syncdraft-core"
---

## Overview

A browser editor where several people work on one document.

## Features

Rich text editing with live updates between clients.

## Under the hood

A Go server on Gin keeps documents in memory and broadcasts changes over WebSockets to a Vue 3 and Tiptap client.

## Status and next steps

A prototype. Saving documents and merging concurrent edits are next.
