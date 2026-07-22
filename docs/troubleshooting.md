---
layout: doc
---
# Antigravity 常见报错速查表

Google Antigravity（反重力）在国内使用时高频遇到的报错与卡点，按「现象 → 可能原因 → 快速处理」整理，方便对号入座。带截图的完整图文详解见对应笔记链接。

> 说明：本表为社区经验整理，Google 侧策略时有调整，以实际情况为准。

## 登录 / 验证类

| 现象 | 可能原因 | 快速处理 |
| :-- | :-- | :-- |
| 登录后弹「Further action is required」+ 二维码，要求扫码/发短信 | 触发 Google 设备二次验证（device verification）；登录环境被判可疑 | 先保证 IP 干净稳定、扫码设备与登录端同区；详见 [扫码验证排障](../README.md)、[实操详解](qr-verify-guide.md) |
| 扫码后跳短信，短信一直发送失败 | 国产机缺 GMS / 无 SIM / 运营商拦国际短号 / +86 通道失效 | 换原生谷歌系统手机 + 能发国际短信的环境；或走 `g.co/verifyaccount` 替代 |
| 卡在二维码页，连码都扫不出 | 登录设备是电脑（无摄像头）或手机缺谷歌框架 | 电脑端试 `g.co/verifyaccount`；或换原生安卓手机扫码 |
| 提示账号「not eligible」/ 地区不支持 | 账号资格或所在地区限制 | 见 [not eligible 与地区限制](not-eligible-region.md) |
| 反复要求验证、换设备也没用 | IP 乱跳 / 机房 IP 被标记 / 线路不干净 | 换 IP 纯净、晚高峰稳定的线路，见 [网络配置](network-config.md) |

## 网络 / 使用类

| 现象 | 可能原因 | 快速处理 |
| :-- | :-- | :-- |
| 能登录但功能报错 / 拉不到模型 | 节点不在支持地区，或未开全局 | 开 **TUN 全局模式**，用支持地区的干净节点 |
| 请求报 `429` / 提示额度用完 | 免费层配额触顶 | 等配额刷新 / 切换更宽松模型，见 [额度机制与解法](quota-free-limits.md) |
| 刚升级付费仍偶发 429 | 层级切换后配额校准延迟（已知 bug） | 等待 24–48h，别反复退订重登 |
| 客户端打不开 / 下载安装卡住 | 网络不通或安装环节问题 | 见 [下载安装 + 中文汉化教程](what-is-antigravity.md) |

## 排查顺序建议

1. **先看网络**：IP 干不干净、是否全局、地区对不对——大部分验证类问题根子在这。
2. **再看账号**：注册地区、资格（not eligible）、是否新号高频操作。
3. **最后看设备**：扫码验证这类，设备是否有原生 GMS、能否发国际短信。

---

更完整的分主题文档见 [`docs/` 索引](README.md)：[下载安装](what-is-antigravity.md) · [网络 / TUN](network-config.md) · [not eligible](not-eligible-region.md) · [额度机制](quota-free-limits.md) · [扫码实操](qr-verify-guide.md)。

完整图文教程与持续更新：<https://guide.rtxk.us>
