---
title: "Stitch"
description: "An online ordering site for a clothing shop."
category: "backend"
featured: true
tags: []
status: "prototype"
startedDate: 2024-08-21
techStack: ["Go","Echo","Templ","HTMX","MySQL"]
repoUrl: "https://github.com/FulgurCode/stitch"
---

## Overview

Stitch is an online ordering site for a clothing shop, with a storefront for customers and an admin panel for the shop.

## Features

- Browse collections and search by product or category.
- Pick a size, see whether it is in stock and get a size recommendation.
- Add to cart, change quantities and order the whole cart.
- Admins manage products, stock and home page banners.
- Orders move through pending, shipped and delivered.

## Under the hood

A Go server built on Echo renders pages with Templ, and HTMX handles interactions. Data is stored in MySQL, admin passwords are hashed with bcrypt and admin pages sit behind session checks.

## Status and next steps

A team project under FulgurCode, developed from August 2024 to January 2025.
