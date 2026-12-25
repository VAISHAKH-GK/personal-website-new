---
title: "Qryptell"
description: "An open-source chat platform built as microservices."
category: "backend"
tags: []
status: "prototype"
startedDate: 2023-12-26
techStack: ["Go","Node.js","Next.js","ScyllaDB","Redis","RabbitMQ","Docker","Kubernetes"]
repoUrl: "https://github.com/qryptell"
---

## Overview

Qryptell is an open-source chat application designed as a set of independent services with a web client.

## Features

User accounts, email through a dedicated mail service, real-time chat over WebSockets and stored message history.

## Under the hood

Authentication, user, chat, WebSocket and mail services are split apart. ScyllaDB stores chat data, Redis passes messages and RabbitMQ queues mail. Docker images and Kubernetes manifests support deployment.

## Status and next steps

A team project; I worked across the services, including the Go WebSocket service. End-to-end encryption is a goal still to be implemented.
