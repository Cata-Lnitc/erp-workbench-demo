<div align="right"><a href="README.md">English</a> · 中文</div>

# ERP Workbench

面向定制外贸的订单履约系统，从询盘跟进到分批出运。

[在线播放](https://cata-lnitc.github.io/erp-workbench-demo/?lang=zh) · [模拟装箱](https://cata-lnitc.github.io/erp-workbench-demo/?lang=zh#try) · [架构与数据模型](ENGINEERING.md#中文)

## 🎥 功能演示

[![播放 48 秒订单履约实录](media/cover.jpg)](https://cata-lnitc.github.io/erp-workbench-demo/?lang=zh)

[浏览器播放 · 48 秒](https://cata-lnitc.github.io/erp-workbench-demo/?lang=zh)　/　[下载 MP4](https://github.com/Cata-Lnitc/erp-workbench-demo/raw/main/media/demo.mp4)

使用虚构订单和模拟物流响应在 ERP 中录制。无声视频，配中英文字幕。

## 📖 项目介绍

客户分两张订单订了六件窗帘，第一箱先发四件。装箱单上该写几件？这箱货什么时候可以出厂？

视频记录了销售、生产、财务和发运岗位如何处理这两个问题。打开[交互示例](https://cata-lnitc.github.io/erp-workbench-demo/?lang=zh#try)，可以自行调整核销金额与装箱数量，无需登录。

## ✨ 核心功能

| 环节 | 实际操作 |
| --- | --- |
| 销售 | 从询盘发起建单申请，提交审核。 |
| 生产 | 分别指定生产员和质检员。 |
| 财务 | 到账 100 美元，只核销 40 美元时暂缓放行。 |
| 发运 | SO-1048 取 1 件，与 SO-1049 的 3 件合箱，余下 2 件随第二批出运。 |

## 🚀 进阶功能

- **单证追溯**　按批次签发装箱单，换版后保留原件明细。
- **权限隔离**　按岗位分发任务，分开处理收款复核与发运。
- **并发冲突**　识别过期写入，避免重复入账。[查看本地压力测试结果](ENGINEERING.md#中文)

录屏中的 ERP 使用 Java、Spring、Vue 和 MySQL。公开仓库提供实录和独立编写的 JavaScript 示例，完整 ERP 保持私有。
