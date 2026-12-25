---
title: "BadgerRF"
description: "A modular, portable platform for authorized wireless penetration testing."
category: "security"
tags: []
status: "in-development"
startedDate: 2026-11-30
techStack: ["Raspberry Pi","ESP32","CC1101","KiCad"]
repoUrl: "https://github.com/BadgerRF/BadgerRF"
---

## Overview

BadgerRF is an open-source hardware and software project for wireless security research, authorized testing and protocol experiments. A Raspberry Pi core is kept separate from the radio interfaces, so each can be developed and replaced on its own.

## Features

The planned modules are:

- Wi-Fi (IEEE 802.11) through an RTL8188EUS adapter.
- Bluetooth and BLE through an ESP32.
- Sub-GHz radio through a CC1101 transceiver.
- A universal expansion interface, with Zigbee (CC2530) as the first add-on.
- A mobile app to control the device.

## Under the hood

The hardware is designed around a Raspberry Pi 3B+. The schematic and PCB are drawn in KiCad and published in the [hardware repository](https://github.com/BadgerRF/hardware).

## Status and next steps

Hardware design is under way. Firmware, device software, the mobile app and documentation are still to come.
