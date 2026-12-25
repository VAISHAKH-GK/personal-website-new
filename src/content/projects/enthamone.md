---
title: "Enthamone"
description: "Random video chat with a Go signaling server."
category: "backend"
tags: []
status: "prototype"
startedDate: 2024-07-10
techStack: ["Go","Fiber","WebRTC","WebSocket","React"]
repoUrl: "https://github.com/FulgurCode/enthamone-backend"
---

## Overview

Enthamone connects two strangers for a random video chat.

## Features

Random matching and live peer-to-peer video and audio.

## Under the hood

A Go server on Fiber handles matchmaking and WebRTC signaling over WebSockets. Once the browsers have exchanged connection details, media flows directly between them. The client is built with [React](https://github.com/FulgurCode/enthamone-frontend).

## Status and next steps

I wrote the backend and worked on the client. Moderation and reporting are sensible next steps.
