---
title: "WiFi Scanner"
description: "A command-line scanner for nearby wireless networks."
category: "security"
featured: false
tags: []
status: "in-development"
startedDate: 2026-09-18
techStack: ["C","Linux","iw"]
repoUrl: "https://github.com/VAISHAKH-GK/wifi-scanner"
---

## Overview

A small Linux tool for learning wireless interfaces and IEEE 802.11.

## Features

Lists BSSID, SSID and signal strength, with optional frequency.

## Under the hood

Written in C; it filters the output of `iw dev <interface> scan`.

## Status and next steps

Input validation, direct result parsing and security type detection are next.
