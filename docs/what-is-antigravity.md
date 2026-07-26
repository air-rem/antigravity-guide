---
layout: doc
---
<div align="center">

<img src="https://guide.rtxk.us/wp-content/uploads/2026/07/d09ac3b546e87a2.png" alt="Google Antigravity 是什么 · 下载安装 · 中文汉化" width="720"/>

# Google Antigravity 是什么 · 下载安装 · 中文汉化 保姆级教程

一篇写给中文用户的 **Google Antigravity（反重力）** 上手笔记：先讲清它到底是什么、和 VS Code / Cursor 是什么关系，再手把手带你完成**下载 → 安装 → 登录 → 切中文**四步，最后把国内使用最容易踩的**网络与报错坑**一次性说透。

![类型](https://img.shields.io/badge/类型-上手教程-1f6feb)
![适用](https://img.shields.io/badge/适用-Antigravity-0969da)
![平台](https://img.shields.io/badge/平台-Win_·_macOS_·_Linux-8250df)
![更新](https://img.shields.io/badge/更新-2026--07-2ea44f)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

[![完整图文版·含截图](https://img.shields.io/badge/📖_完整图文版·含高清截图-1f6feb?style=for-the-badge)](https://guide.rtxk.us/?p=538)

</div>

> 这份笔记把「原理 + 步骤 + 坑」讲清楚；带高清截图的**完整图文版**在[主站教程](https://guide.rtxk.us/?p=538)，遇到新情况也会在那里持续更新。

---

## 目录

- [一、Google Antigravity 到底是什么](#一google-antigravity-到底是什么)
- [二、开始之前：系统要求与准备](#二开始之前系统要求与准备)
- [三、第一步：认准唯一官网下载](#三第一步认准唯一官网下载)
- [四、第二步：安装与初始化设置](#四第二步安装与初始化设置)
- [五、第三步：登录 Google 账号](#五第三步登录-google-账号)
- [六、第四步：一键把界面切成中文（汉化）](#六第四步一键把界面切成中文汉化)
- [七、国内使用：先把网络代理配好](#七国内使用先把网络代理配好)
- [八、常见报错速查](#八常见报错速查)
- [九、FAQ 常见问题](#九faq-常见问题)
- [相关笔记](#相关笔记)
- [参考与免责声明](#参考与免责声明)

---

## 一、Google Antigravity 到底是什么

一句话先给结论：

> **Antigravity 不是又一个 VS Code 插件，而是 Google 基于 VS Code 深度魔改、把 Gemini 3 摆在正中央的「智能体优先（agent-first）」编程 IDE。** 它是一个独立应用，不是装在 VS Code 里的扩展。

![Google Antigravity 到底强在哪](https://guide.rtxk.us/wp-content/uploads/2026/07/428c8bf41b5192e.png)

几个关键事实，帮你快速建立认知：

- **谁做的、什么时候出的**：2025 年 11 月 18 日，Google 与旗舰模型 **Gemini 3** 一同发布 Antigravity；据多家媒体报道，它构建在开源 VS Code 的一个分支（fork）之上，并吸收了 Google 收购的 **Windsurf** 团队的经验（Google 官方未逐条确认技术细节，但界面观感与 VS Code 高度一致，用过 VS Code 的人几乎零学习成本）。
- **核心理念：从「码农」变「项目管理者」**。传统 IDE 以「文本编辑器」为中心，Antigravity 以「Agent（智能体）」为中心——你用自然语言描述任务，智能体自己规划步骤、写代码、跑终端、再用浏览器验证结果。
- **两个视图**：
  - **Editor（编辑器视图）**：带 Agent 侧边栏的熟悉编辑器，体验类似 Cursor。
  - **Manager（管理器视图 / Agent Manager）**：可编排多个代理**并行**工作、分派与测试任务，这是它区别于普通 AI 插件的最大特色。
- **不止 Gemini 一个模型**：核心引擎是 Gemini 3 Pro，但在 Agent 环境里通常还能选 **Anthropic Claude Sonnet 4.5**、以及 OpenAI 系的 **GPT-OSS**，在同一个环境内做模型级选择。
- **能开浏览器**：内置浏览器让代理调用 Gemini 3 Pro 的能力做端到端网页测试，无需人工逐步点。
- **价格**：公开预览阶段**免费**，并对 Gemini 3 Pro 给了较宽松的速率额度；初期面向个人开发者。

> 和邻居们的关系一句话区分：**Cursor / Copilot 是「插件/编辑器 + AI」，Antigravity 是「AI 智能体 + 顺带给你一个编辑器」。** 它和 Windsurf 同源（都出自 Windsurf 团队的积累），定位比「AI 补全」更激进。

| 对比项 | Google Antigravity | Cursor | VS Code + Copilot |
| :-- | :-- | :-- | :-- |
| 形态 | 独立 IDE（VS Code 分支） | 独立 IDE（VS Code 分支） | 插件 |
| 中心 | 智能体（Agent-first） | 编辑器 + AI 助手 | 编辑器 + AI 补全 |
| 多代理并行 | ✅ Agent Manager | 部分支持 | ❌ |
| 默认模型 | Gemini 3 Pro（可切换） | 多模型可选 | GPT / Claude 系 |
| 浏览器自动化 | ✅ 内置 | 有限 | ❌ |
| 当前价格 | 预览期免费 | 免费 + 订阅 | 免费 + 订阅 |

---

## 二、开始之前：系统要求与准备

Antigravity 支持 **Windows / macOS / Linux** 三平台。下表是官方与社区整理的最低要求，装之前先对一眼，能省掉一大半「装不上 / 跑不动」的问题：

| 平台 | 最低要求 | 备注 |
| :-- | :-- | :-- |
| Windows | Windows 10 / 11，**仅 64 位**（x64 或 ARM64） | 沙箱能力依赖 **WSL2**，这是最容易被忽略的前置条件 |
| macOS | **macOS 12（Monterey）** 或更新 | 分 Apple Silicon 与 Intel 两个安装包；老 x86 逐步不再支持 |
| Linux | glibc 2.28+ / glibcxx 3.4.25+ | 覆盖 Ubuntu 20.04+、Debian 10+、Fedora 36+、RHEL 8+ |
| 通用 | 已安装 **Chrome**、一个可用的**个人 Gmail 账号** | 浏览器自动化要用 Chrome；登录只认个人 Gmail，企业 Workspace 号常被管理员禁用实验功能 |

> **两个高频「隐形门槛」提前说**：Windows 用户请确认 **WSL2** 已启用（沙箱执行要用）；所有平台都建议**先装好 Chrome**，否则代理的浏览器测试功能会缺胳膊少腿。

---

## 三、第一步：认准唯一官网下载

![认准唯一官网，别下错加速站](https://guide.rtxk.us/wp-content/uploads/2026/07/e0523f2249a4bf0.png)

> **唯一官网是 `antigravity.google`（下载页 `antigravity.google/download`）。** 别去搜索引擎里点那些「XX 加速下载站」，它们要么塞广告，要么打包篡改过的安装包。

在下载页选择与你系统匹配的版本：

- **Windows**：多数现代 PC 选 **Download for x64**；Surface Pro X 等 ARM 设备选 **ARM64**。下载 `.exe`，双击按向导安装即可。
- **macOS**：区分 **Apple Silicon** 与 **Intel** 两个 `.dmg`，选对芯片再下。
- **Linux**：Ubuntu 系用 `.deb`，Fedora / RHEL 系用 `.rpm`，也提供压缩包（tarball）手动放置。

> 国内网络直连官网通常很慢甚至打不开，**下载前先把网络工具的节点配好**（见[第七节](#七国内使用先把网络代理配好)），否则卡在下载这一步就很劝退。

---

## 四、第二步：安装与初始化设置

**新手心法：全程默认，一路「下一步」就对了。** 装好首次启动会有一段初始化引导，逐项含义如下（拿不准就保持默认）：

1. **导入现有配置**：支持从 **Cursor 或 VS Code 一键导入**主题、快捷键、扩展——老用户强烈建议导入，省去重配。
2. **Setup 方式**：`Start Fresh`（全新开始）或载入现有配置，二选一。
3. **编辑器风格**：纯外观主题，随意选，后面能改。
4. **Agent 使用方式**：`Agent Driven`（代理主导，更自动）或 `Agent Assistant`（代理辅助，更可控）。**新手建议先选辅助**，看得见每一步再放权。
5. **终端执行策略**：建议先设为**需手动确认**，避免代理未经允许就跑命令。
6. **键盘模式**：默认即可；习惯 Vim 的可切 Vim。
7. **安装扩展**：按需勾选。

各平台安装时可能遇到的系统拦截，属正常现象：

- **Windows**：SmartScreen 可能弹警告，先确认发布者是 **Google LLC**，再点「仍要运行」；安装会请求管理员权限，默认路径 `C:\Program Files\Google\Antigravity`，通常 3–5 分钟装完。
- **macOS**：把图标拖进「应用程序」；若提示「**无法验证开发者**」，到「**系统设置 → 隐私与安全性**」找到被拦的应用点「**仍要打开**」。首次启动 macOS 会索要文件、网络、辅助功能等权限，**尤其是终端访问要放行**，否则代理没法执行命令。

---

## 五、第三步：登录 Google 账号

![用谷歌账号一键登录，解锁 Gemini 3 额度](https://guide.rtxk.us/wp-content/uploads/2026/07/54a6cbeb21d9b05.png)

点击 **「Sign in with Google」** 完成登录，即可解锁 Gemini 3 的使用额度。

这一步是国内用户最容易卡住的地方，常见情况与处理：

- **点了没反应 / 跳转空白页**：多为网络问题，需要**美国等主流区、稳定干净的节点**；WSL2 环境下浏览器拉起也可能失败，尽量避免在鉴权过程中频繁切换 VPN 造成区域错乱。
- **没有账号**：先注册一个**个人 Gmail**（企业 Workspace 号常被组织禁用实验功能，容易失败）。
- **提示地区不支持 / not eligible**：这不是你物理位置的问题，而是**你 Google 账号的「归属地区」**不在支持名单里。可通过官方 `policies.google.com/country-association-form` 申请更换归属地（填写合理理由、**不要提及 VPN**，一般等约 24 小时生效，且一年只能改一次）。详细解法见兄弟文档 [`not-eligible-region.md`](not-eligible-region.md)。
- **卡在「扫码 / 设备二次验证」**：这是 Google 风控对「可疑登录」的加强验证，成因与几种解法在 [`../README.md`](../README.md) 里有专门梳理。

---

## 六、第四步：一键把界面切成中文（汉化）

![四步把界面切成中文](https://guide.rtxk.us/wp-content/uploads/2026/07/b5aaf678907b4de.png)

> **Antigravity 汉化「无需下载第三方汉化包」——它沿用 VS Code 的语言包机制，内置切换即可。**

操作步骤（和 VS Code 完全一致）：

1. 按 **`Ctrl+Shift+P`**（macOS 为 **`Cmd+Shift+P`**）呼出**命令面板**。
2. 输入 **`Configure Display Language`**，回车。
3. 在列表里选 **简体中文（`中文(简体)` / `zh-cn`）**；若语言包尚未安装，Antigravity 会**自动下载**。
4. 按提示**重启编辑器**，界面即变中文。

如果列表里**没有**简体中文：可去扩展面板（`Ctrl+Shift+X`）搜索并安装微软官方的 **MS-CEINTL 中文语言包**，装完再执行上面的 `Configure Display Language`；若下完语言包界面仍是英文，**彻底退出（含后台进程）再重开**一次即可生效。

> **一个容易误解的点：显示语言分「三层」，改界面 ≠ 改 AI 回答。** `Configure Display Language` 只切**菜单/界面**；想让 **AI 也用中文回复**，另去 `Settings → AI Assistant → Default Response Language` 设为中文；代码与注释语言则是第三层，互不影响。

---

## 七、国内使用：先把网络代理配好

把前面几步串起来看，会发现**真正的拦路虎往往不是软件本身，而是网络**。下载慢、登录空白页、地区不支持、汉化卡住——根子多半都在这里。

> **关键三条：开 TUN / 全局模式、节点地区要对、线路要稳。**

- **务必开启 TUN / 全局模式**：只设浏览器代理往往不够，Antigravity 的桌面端、CLI、后台鉴权请求都要走代理，TUN 全局才能兜住。
- **节点地区要对**：优先**美国**或**台湾**等支持地区的干净节点，**避免频繁跳区**（一会香港一会美国）触发 Google 风控。
- **线路要稳**：选一条 IP 纯净、晚高峰不掉、落地固定的线路，弹验证、断连的概率会明显下降。

具体的节点选择标准、测速对比与 TUN 全局配置，整理在兄弟文档 [`network-config.md`](network-config.md)（主站完整版见 <https://guide.rtxk.us/?p=539>）。

> 补充：即便装好、登录成功，正常使用 Antigravity 仍需同时满足 **IP 在支持地区 + 开 TUN 全局 + 账号归属地非中国**。线路是地基，地基不稳，后面每一步都晃。

---

{% include leonis-promo.html title="装好了、登录了、网络也通了——模型额度从哪来？" desc="工具配到这一步就算跑起来了，接下来缺的是模型。如果你也在用 Claude Code、Codex CLI 这类官方命令行，Leonis AI 中转站把各家大模型的订阅额度统一成同一个 API 端点：原生工具直连、不需要额外插件，只替换一行 Base URL；Claude、GPT、Gemini、Grok、Antigravity 等 6+ 模型共用一把 sk- 密钥，注册即送体验额度。" %}

## 八、常见报错速查

| 现象 / 报错 | 大概率原因 | 处理思路 |
| :-- | :-- | :-- |
| 官网下载极慢 / 打不开 | 直连被限速 | 先配好节点、开 TUN 全局再下载 |
| 点「Sign in」无反应、跳空白页 | 网络 / 节点问题 | 换美区等干净节点；避免鉴权时切换 VPN |
| `not eligible` / 地区不支持 | **账号归属地**不在支持名单 | 提交 Country Association 表单改归属地，见 [`not-eligible-region.md`](not-eligible-region.md) |
| 「setting up your account」失败 | 刚改归属地未生效 / 旧鉴权令牌残留 | 彻底退出重开，无痕窗口先访问 antigravity.google 确认账号可用 |
| 卡在扫码 / 设备二次验证 | 风控判定「可疑登录」 | 换干净线路，思路见 [`../README.md`](../README.md) |
| Windows 沙箱/终端功能异常 | 未启用 **WSL2** | 启用 WSL2，鉴权时不要挂 VPN 造成区域错乱 |
| macOS「无法验证开发者」 | 新应用签名拦截 | 系统设置 → 隐私与安全性 → 仍要打开 |
| 汉化选了却没变 | 语言包没被加载 | 彻底退出（含后台）再重开一次 |
| 频繁「quota exceeded / model overloaded」 | 触发速率/额度限制 | 降低 agent 步数、缩小文件范围、关自动测试；机制见 [`quota-free-limits.md`](quota-free-limits.md) |

> 更全的排障速查见本仓库 [`troubleshooting.md`](troubleshooting.md)。

---

## 九、FAQ 常见问题

**Q1：Antigravity 和 Cursor / VS Code 到底啥区别？**
同源同根（都是 VS Code 分支），但 Antigravity 以**智能体为中心**，主打 **Agent Manager 多代理并行**；Cursor 更像「编辑器 + 强 AI 助手」，VS Code + Copilot 则是「编辑器 + AI 补全」。

**Q2：现在要花钱吗？**
公开预览阶段**免费**，且对 Gemini 3 Pro 给了较宽松额度。额度用完/被限速怎么办，见 [`quota-free-limits.md`](quota-free-limits.md)。

**Q3：汉化必须下第三方汉化包吗？**
不必。走命令面板 `Configure Display Language` 选简体中文即可，语言包自动下载。只有列表里没有中文时，才需要装一次微软官方 MS-CEINTL 语言包。

**Q4：为什么我一直登录失败 / 提示地区不支持？**
先分清是「网络」还是「账号归属地」：空白页多为网络/节点问题；`not eligible` 是账号归属地问题，要走 Country Association 表单。两者都处理了还卡，多半是线路不干净，换节点再试。

**Q5：Windows 上装完跑不起来 / 终端功能异常？**
优先检查 **WSL2** 是否启用——这是 Windows 端最常见的隐形前置条件。

---

## 相关笔记

- [Antigravity 国内使用：代理 / TUN 模式 / 节点配置全攻略](network-config.md) · 主站 <https://guide.rtxk.us/?p=539>
- [Antigravity 登录扫码验证 · 中文排障笔记](../README.md)
- [Antigravity 免费额度用完怎么办？配额机制与解法](quota-free-limits.md) · 主站 <https://guide.rtxk.us/?p=541>
- [Antigravity 账号资格「not eligible」与地区限制怎么解决](not-eligible-region.md)
- [本仓库排障速查表](troubleshooting.md)

---

## 参考与免责声明

本仓库是社区整理的 **Google Antigravity 中文使用与排障笔记**，与 Google / Antigravity 官方**无隶属关系**；「Antigravity」「Google」「Gemini」等商标归各自权利人所有。

文中的产品定位、系统要求、报错解法等信息，综合自 Antigravity 官方站点（<https://antigravity.google>）与公开技术报道/社区实践；软件更新较快，**以官网与实际界面为准**。内容仅供学习与参考，账号与网络相关操作存在风险，请在遵守相关平台服务条款的前提下**自行判断、注意账号安全与信息备份，风险自负**。

图文出处与持续更新（含高清截图完整版）：<https://guide.rtxk.us/?p=538> · 站点 <https://guide.rtxk.us>

<sub>MIT License · 文档内容可自由转载，保留出处即可 · 最后更新 2026-07</sub>
