---
layout: doc
permalink: /qr-verify/
---
<div align="center">

<img src="https://guide.rtxk.us/wp-content/uploads/2026/07/00a928a977cfaad.png" alt="Google Antigravity 扫码验证排障笔记" width="720"/>

# Google Antigravity 扫码验证 · 中文排障笔记

记录 Google **Antigravity（反重力）** 登录时弹出「扫码验证 / 设备二次验证（device verification）」卡住的**成因分析**与**解决思路**——为什么会要你扫码、为什么扫了码也没用、以及几种可行的处理方式。

![类型](https://img.shields.io/badge/类型-排障笔记-1f6feb)
![适用](https://img.shields.io/badge/适用-Antigravity-0969da)
![更新](https://img.shields.io/badge/更新-2026--07-2ea44f)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

[![完整图文版](https://img.shields.io/badge/📖_完整图文版·含截图-1f6feb?style=for-the-badge)](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html)

</div>

---

**🦁 合作推荐 · Leonis AI 中转站 —— 一个端点，抵达所有模型**

[![Leonis AI · 一个端点，抵达所有模型](https://img.shields.io/badge/🦁_Leonis_AI-一个端点，抵达所有模型-F7B441?style=for-the-badge&labelColor=9C5606)](https://i.rtxk.us/i/r37kbkg)
[![免费注册领体验额度](https://img.shields.io/badge/免费注册-领体验额度-9C5606?style=for-the-badge)](https://i.rtxk.us/i/r37kbkg)

**把各家大模型的订阅额度，统一成同一个 API 端点。** 不改代码、不换客户端，只替换一行 Base URL——Claude、GPT、Gemini、Grok、Antigravity 等 **6+ 模型共用一把 `sk-` 密钥**。官方 CLI 原生直连、全程流式不缓冲、后端多账号池调度；邮箱注册几十秒完成，**注册即送体验额度**。

```bash
export ANTHROPIC_BASE_URL=https://ai.svtun.cn
export ANTHROPIC_AUTH_TOKEN=sk-你的密钥
claude
```

OpenAI 兼容客户端（Codex CLI / Cherry Studio / NextChat / OpenAI SDK）Base URL 用 `https://ai.svtun.cn/v1`。

👉 [Leonis AI · 免费注册领体验额度 ↗](https://i.rtxk.us/i/r37kbkg) · [cc-switch 接入教程 ↗](https://guide.rtxk.us/tutorial/ai-coding/leonis-ai-cc-switch-guide.html)

---

> 这份笔记只讲清「原理 + 思路」；带高清截图的**完整图文步骤**在[主站教程](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html)，遇到新情况也会在那里持续更新。

---

## 目录

- [一、为什么突然要你扫码验证](#一为什么突然要你扫码验证)
- [二、为什么扫了码也没用](#二为什么扫了码也没用)
- [三、根子常在网络环境：IP 干不干净](#三根子常在网络环境ip-干不干净)
- [四、几种解决思路（诚实对比）](#四几种解决思路诚实对比)
- [五、FAQ 常见问题](#五faq-常见问题)
- [相关笔记](#相关笔记)
- [参考与免责声明](#参考与免责声明)

---

## 一、为什么突然要你扫码验证

很多人第一反应是「Antigravity 出 bug 了」，其实不是。

> **扫码不是故障，是 Google 的「设备二次验证（device verification）」。** 系统认为这次登录「不够可信」，于是要求你用一台可信设备（手机）发一条短信来确认「账号确实是你在操作」。麻烦不在扫码本身，而在于——**这条确认短信，很多人根本发不出去。**

![反重力扫码验证触发流程](https://guide.rtxk.us/wp-content/uploads/2026/07/98652de219e6a6a.png)

风控为什么突然对你拉满？常见诱因就这几条：

- **IP 乱跳**：一会儿香港一会儿美国，登录环境飘忽，被判「可疑登录」。
- **账号注册地 / ToS 归属被判为中国**：地区敏感，验证强度自动上一档。
- **新号 + 高强度登录**：刚注册就频繁登录、切设备，触发保护机制。
- **环境不干净**：脏 IP、指纹异常、被大量标记过的机房线路。

风控一旦拉满，Google 会**砍掉普通短信验证码这种简单方式，只留下「扫码 → 用手机发短信」这一条最硬的路**。所以往往不是运气差，是登录环境被系统盯上了。

---

## 二、为什么扫了码也没用

扫码成功 ≠ 验证通过。真正的卡点在扫码之后：**你要用手机给一个国际短号（如 244xxx）发一条短信**。绝大多数人就死在这一步。

![扫不了码 / 发不出短信的 6 个原因](https://guide.rtxk.us/wp-content/uploads/2026/07/0aaeb5b87c1a07a.png)

发不出、扫不了的 6 个高频原因：

1. **国产手机缺原生谷歌框架（GMS）**，扫码流程走不通。
2. **平板 / 电脑没有 SIM 卡**，能扫码但发不了短信。
3. **运营商静默拦截国际短号**，短信像发出去了，其实石沉大海。
4. **+86 号码成功率极低**，通道基本不通。
5. **接码平台早已失效**，这类短号根本收发不了。
6. **电脑端没有摄像头**，二维码扫都扫不了。

> **一句话本质：门槛是同时凑齐「原生谷歌系统 + 能发国际短信 + IP 与登录端一致」这三件套。** 能扫码只是第一关，能把那条国际短信真正发出去，才是真正的坎。

---

## 三、根子常在网络环境：IP 干不干净

把上面的诱因串起来看，**「IP / 网络环境」是你最能自己控制、也最该先排查的一环**。逻辑很直白：

> 弹码 = 登录环境被判「可疑」；而环境可疑与否，很大程度取决于你用的**线路 IP 干不干净**。

Google 风控看的是登录环境。**共享 IP、被大量标记的机房 IP、频繁跳区的线路**，都容易被判定为可疑登录，于是反复弹扫码。换成一条 **IP 纯净、晚高峰稳定、落地固定** 的线路，弹码概率通常会明显下降——这不是玄学，是把「可疑信号」从源头去掉。

怎么判断一条线路干不干净？别只靠感觉，看**实测延迟、丢包、晚高峰稳定性**。具体的节点选择标准、测速对比与 TUN 全局配置，整理在了[网络配置笔记](docs/network-config.md)里（主站完整图文见 <https://guide.rtxk.us/?p=539>）。

> 补充：即便验证过了，正常使用 Antigravity 还需要 **IP 在支持地区 + 开启 TUN 全局 + 账号归属地非中国**。线路是地基，地基不稳，后面每一步都晃。

---

## 四、几种解决思路（诚实对比）

社区里能过验证的方式其实有几种，这里不吹不黑，把门槛和成功率都摆出来：

![几种解法门槛对比](https://guide.rtxk.us/wp-content/uploads/2026/07/d67d32600414fb2.png)

| 思路 | 做法 | 门槛 / 成功率 |
| :-- | :-- | :-- |
| 同美区 IP + 手机 Chrome 扫码 | 让手机与登录端 IP 一致，用手机 Chrome 扫码 | 需干净美区 IP，成功率一般 |
| 插国外 SIM 卡的手机发短信 | 用能发国际短信的实体卡走短信确认 | 要额外 SIM 卡，成本高 |
| 原生谷歌机（Pixel/三星）+ 干净 IP | 原生 GMS 系统配纯净线路 | 成功率较高，但要备设备 |
| 租云手机扫码 | 用云手机完成扫码流程 | 要会配置、要花钱租 |
| 电脑端 `g.co/verifyaccount` 替代 | 走网页替代验证入口 | 不一定弹出，看账号状态 |

> **共同点：门槛高、常要额外硬件、成功率不稳。** 而且这些方式**过了验证也只是起点**——后面还得满足「IP 在支持地区 + 开 TUN 全局 + 账号归属地非中国」，任何一环没到位照样用不了。

原理搞懂、设备也齐全的朋友，[照着完整图文一步步操作即可](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html)。

如果你没有原生谷歌机、发不出国际短信，也有人会选择**请他人代为完成验证**这条路。这里要提醒一句 ⚠️：把账号交给第三方，本质是账号访问共享，存在**授权与安全风险**，也需自行判断是否符合 Google 服务条款；若确实要用，务必**事后第一时间自行修改密码、检查登录设备与安全设置**，且仅限自己正常登录使用。相关利弊与注意事项在[主站教程](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html)里有更完整的说明。

---

## 五、FAQ 常见问题

**Q1：为什么我换了设备还是一直弹码？**
八成是网络环境的问题。IP 乱跳、机房 IP 被标记、线路不干净都会持续触发验证——先把线路换成干净稳定的，再看[网络配置笔记](docs/network-config.md)对照排查。

**Q2：过了验证就能正常用 Antigravity 吗？**
验证只是第一步，还需要 **IP 在支持地区 + 开 TUN 全局 + 账号归属地非中国**。完整配置见[主站教程](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html)。

**Q3：接码平台 / +86 号码为什么发不出去？**
Google 这轮风控升级后，这类国际短号的短信通道对国内号和接码平台基本失效，属于已知情况，不是你操作错了。

**Q4：一直卡在二维码页、连码都扫不了怎么办？**
多半是登录设备是电脑（没摄像头）或手机缺 GMS。可尝试电脑端 `g.co/verifyaccount` 替代入口，或换一台原生谷歌系统的手机扫码。

---

## 相关笔记

本仓库已把主站系列教程整理成独立文档，建议优先看**仓库内版本**（彼此交叉链接、便于对照）；每篇都附主站高清图文版：

- 📘 [Antigravity 是什么 · 下载安装 · 中文汉化](docs/what-is-antigravity.md) · 主站图文 <https://guide.rtxk.us/?p=538>
- 🌐 [国内使用：代理 / TUN 模式 / 节点配置全攻略](docs/network-config.md) · 主站图文 <https://guide.rtxk.us/?p=539>
- 🪪 [账号资格「not eligible」与地区限制怎么解决](docs/not-eligible-region.md) · [主站图文](https://guide.rtxk.us/tutorial/antigravity-not-eligible-region.html)
- 📊 [免费额度用完怎么办？配额机制与 5 个解法](docs/quota-free-limits.md) · 主站图文 <https://guide.rtxk.us/?p=541>
- 📱 [扫码验证 · 一步步实操详解](docs/qr-verify-guide.md)（本文的实操配套） · [主站图文](https://guide.rtxk.us/tutorial/antigravity/antigravity-qr-verify.html)

> 全部文档导航见 [`docs/`](docs/README.md)；报错速查见 [`docs/troubleshooting.md`](docs/troubleshooting.md)。

---

## 参考与免责声明

本仓库是社区整理的 **Google Antigravity 中文使用与排障笔记**，与 Google / Antigravity 官方无隶属关系；「Antigravity」「Google」等商标归各自权利人所有。

内容仅供学习与参考，账号相关操作存在风险，请在遵守相关平台服务条款的前提下**自行判断、注意账号安全与信息备份，风险自负**。

图文出处与持续更新：<https://guide.rtxk.us>

<sub>MIT License · 文档内容可自由转载，保留出处即可 · 最后更新 2026-07</sub>
