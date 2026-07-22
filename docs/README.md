# Antigravity 中文文档索引

Google **Antigravity（反重力）** 国内使用与排障的中文文档合集。每篇都力求「讲清原理 + 给出可操作步骤 + 诚实标注门槛与风险」，并附主站高清图文版链接。

> 返回仓库首页（扫码验证排障总览）：[`../README.md`](../README.md)

---

## 文档一览

| 文档 | 讲什么 | 主站图文 |
| :-- | :-- | :-- |
| [是什么 · 下载安装 · 中文汉化](what-is-antigravity.md) | Antigravity 定位、与 Cursor/VS Code 的关系、三平台下载安装、登录、一键汉化 | [?p=538](https://guide.rtxk.us/?p=538) |
| [代理 / TUN 模式 / 节点配置](network-config.md) | 为什么必须走支持地区 IP + 全局代理、TUN 原理、常见客户端开 TUN 全局、如何挑干净线路 | [?p=539](https://guide.rtxk.us/?p=539) |
| [not eligible 与地区限制](not-eligible-region.md) | 账号「无资格 / 地区不支持」的成因、改归属地区表单、账号地区 IP 三方一致 | [图文版](https://guide.rtxk.us/tutorial/antigravity-not-eligible-region.html) |
| [免费额度 / 配额机制](quota-free-limits.md) | 配额怎么算、429 含义、5 个解法（含省额度心法）、幽灵 429 | [?p=541](https://guide.rtxk.us/?p=541) |
| [扫码验证 · 实操详解](qr-verify-guide.md) | 弹码后一步步怎么做：自检 → 决策图 → 六种解法详细步骤 → 排查清单 | [图文版](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html) |
| [常见报错速查表](troubleshooting.md) | 登录/网络/使用类高频报错「现象 → 原因 → 快速处理」对照 | — |
| [扫码验证 · 原理篇](../README.md) | 为什么弹码、为什么扫了也没用、根子在哪（思路对比） | [图文版](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html) |

---

## 建议阅读顺序

1. **第一次上手** → 先看 [是什么 · 下载安装 · 汉化](what-is-antigravity.md)，把软件跑起来。
2. **装好却连不上 / 登录转圈** → [代理 / TUN / 节点配置](network-config.md)，把网络地基打稳。
3. **提示 not eligible / 地区不支持** → [not eligible 与地区限制](not-eligible-region.md)。
4. **登录弹二维码、要扫码发短信** → 先读 [原理篇](../README.md)，再照 [实操详解](qr-verify-guide.md) 动手。
5. **用着用着报 429 / 额度用完** → [免费额度 / 配额机制](quota-free-limits.md)。
6. **随手查报错** → [常见报错速查表](troubleshooting.md)。

> 一条主线贯穿全部文档：**网络（干净稳定的支持地区 IP + TUN 全局）是地基，账号（归属地 / 资格）是门槛，设备是最后一环。** 排障时按「先网络 → 再账号 → 后设备」的顺序走，能少踩九成坑。

---

## 参考与免责声明

本仓库是社区整理的 **Google Antigravity 中文使用与排障笔记**，与 Google / Antigravity 官方**无隶属关系**；「Antigravity」「Google」「Gemini」等商标归各自权利人所有。

内容仅供**学习与参考**，账号与网络相关操作存在风险，请在遵守相关平台服务条款的前提下**自行判断、注意账号安全与信息备份，风险自负**。软件与官方策略更新较快，**以官网与实际界面为准**。

图文出处与持续更新：<https://guide.rtxk.us>

<sub>最后更新 2026-07 · MIT License · 文档内容可自由转载，保留出处即可</sub>
