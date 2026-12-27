<div align="right">English · <a href="README.zh-CN.md">中文</a></div>

# ERP Workbench

Order fulfillment for made-to-order exports, from the first inquiry to the last carton.

[Watch online](https://cata-lnitc.github.io/erp-workbench-demo/) · [Try packing](https://cata-lnitc.github.io/erp-workbench-demo/#try) · [Architecture & data model](ENGINEERING.md)

## 🎥 Feature Demonstration

[![Play the 48-second order fulfillment walkthrough](media/cover.jpg)](https://cata-lnitc.github.io/erp-workbench-demo/)

[Play in browser · 48 seconds](https://cata-lnitc.github.io/erp-workbench-demo/)　/　[Download MP4](https://github.com/Cata-Lnitc/erp-workbench-demo/raw/main/media/demo.mp4)

Recorded in the ERP with fictional orders and simulated carrier responses. Silent video with English and Chinese captions.

## 📖 Project Introduction

A customer orders six linen panels across two orders. Four go into the first carton. What should the packing list show, and when can that carton leave the factory?

The walkthrough follows those decisions across sales, production, finance and dispatch. The [interactive example](https://cata-lnitc.github.io/erp-workbench-demo/#try) lets you change the payment and packing split without signing in.

## ✨ Core Features

| Step | What happens |
| --- | --- |
| Sales | Convert an inquiry into an order for review. |
| Production | Assign a maker and a separate inspector. |
| Finance | Hold shipment while only $40 of a $100 receipt is applied. |
| Dispatch | Pack one panel from SO-1048 with three from SO-1049. Reserve two for the next shipment. |

## 🚀 Advanced Features

- **Traceability** — Issue a packing list for the selected batch and preserve its contents on reissue.
- **Access control** — Scope tasks by assignment and separate payment review from dispatch.
- **Concurrent edits** — Detect stale writes before posting a financial entry. [Read the local load-test results](ENGINEERING.md#concurrency).

The recorded ERP uses Java, Spring, Vue and MySQL. This repository contains the recording and a standalone JavaScript example. The full ERP remains private.
