# From receipt to shipment

[Overview](README.md) · [中文](#中文)

## Architecture

The recorded system serves a Vue client and a Spring application from one executable JAR. Java services check permissions and record state transitions in MySQL. Carrier events in this recording come from a simulator.

```mermaid
flowchart LR
  U[Vue workspace] --> A[Spring API]
  A --> F[Orders and factory tasks]
  A --> R[Receipts and release]
  R --> S[Dispatch]
  F --> S
  S --> D[Shipment documents]
  S --> T[Simulated tracking]
  F --> M[(MySQL)]
  R --> M
  D --> M
```

## Data model

A simplified view of the relationships used in the example. The key is the quantity on a carton line. An order total alone cannot describe a split shipment.

```mermaid
erDiagram
    SALES_ORDER ||--o{ ORDER_LINE : contains
    SALES_ORDER ||--o{ INVOICE_VERSION : references
    INVOICE_VERSION ||--o{ APPLICATION : receives
    RECEIPT ||--o{ APPLICATION : funds
    ORDER_LINE ||--o{ CARTON_LINE : supplies
    CARTON ||--|{ CARTON_LINE : holds
    SHIPMENT ||--|{ CARTON : carries
    SHIPMENT ||--o{ DOCUMENT_VERSION : records
```

| Order | Ordered | Batch 1 | Batch 2 |
| --- | ---: | ---: | ---: |
| SO-1048 | 3 | 1 | 2 |
| SO-1049 | 3 | 3 | 0 |
| Total | 6 | 4 | 2 |

A worker sees assigned tasks and due dates. A payment reviewer checks which invoice version a receipt applies to. Dispatch checks release eligibility again before shipment. Reissuing a packing list preserves the earlier copy.

## Concurrency

A local financial workload on the ERP at v2.51.0 used 32 sessions and 128 requests per wave over 600.455 seconds. Of 76,032 requests, 73,656 succeeded and 2,376 returned expected version conflicts. Each competing pair committed once. The 95th percentile latency was 282 ms. These measurements describe one synthetic workload. Production capacity depends on the deployment.

## Browser example

[workflow.js](workflow.js) models one payment hold and two orders. The second order is ready. The first has a $100 balance to cover. The example only previews the split and never transfers funds or sends a shipment. Open [index.html](index.html) locally or [use the live player](https://cata-lnitc.github.io/erp-workbench-demo/). No API keys, database or installation are needed.

## 中文

实录系统将 Vue 前端和 Spring 服务打包为一个可执行 JAR。Java 服务负责权限校验和状态流转，MySQL 保存业务记录。视频中的物流节点来自模拟服务。

上图展示了简化的数据关系。订单行对应多个装箱明细，装箱单按批次读取明细数量。第一批为 1 + 3 件，第二批为 2 + 0 件。核销关联具体发票版本，出运前重新检查放行条件，重新签发单证时保留旧版。

ERP v2.51.0 的本地财务混合压测使用 32 个会话，每轮 128 个请求，持续约 10 分钟。76,032 次请求中，73,656 次成功，2,376 次为预期版本冲突。每组竞争只成功写入一次，P95 延迟为 282 毫秒。这组数据仅描述该次虚构数据演练。

网页示例独立运行，假设第二张订单已可发运。第一张需核销满 100 美元。修改示例只影响当前页面，不执行收款或发货。
