---
title: "SysTune"
description: "A GTK settings manager that works across Linux desktops and window managers."
category: "systems"
tags: []
status: "launched"
startedDate: 2025-02-12
techStack: ["C","GTK","Linux"]
repoUrl: "https://github.com/FulgurCode/SysTune"
---

## Overview

SysTune gives Linux users one settings panel on any desktop or window manager, including GNOME, KDE Plasma, XFCE, Hyprland and Sway. It won a ₹10,000 cash prize at FOSS Hack 2025.

## Features

- Display resolution, brightness and themes.
- Audio volume, Wi-Fi and Bluetooth.
- Firewall and SSH management.
- Startup apps, default apps and keyboard shortcuts.
- User group membership and configuration backup.

## Under the hood

Written in C with GTK 4 and libadwaita. Each settings area is its own module, working with PulseAudio, BlueZ, the Linux wireless tools and UFW.

## Status and next steps

A team project under FulgurCode, also packaged for Arch Linux.
