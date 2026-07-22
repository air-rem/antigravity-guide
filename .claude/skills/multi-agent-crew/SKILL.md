---
name: multi-agent-crew
description: 本项目的多智能体分工协作约定。当用户要求「多 agent / 多智能体协作、并发干活、分工、开不同 agent、团队协作」，或提到「claude 做设计、codex 干活、antigravity 美化」时使用。规定三个角色的职责边界、由哪个可调度执行者承载、以及「设计 → 实现 → 美化」的编排顺序与并发策略。全程中文。
---

# 多智能体分工协作（Multi-Agent Crew）

> 本 skill 是**项目级工作流约定**：当一个任务值得拆给多个智能体并发推进时，按下面的角色分工组织，而不是一个 agent 从头干到尾。

## 一、三个角色 → 实际可调度的执行者

用户口径里的三个角色，映射到当前环境**真实可用**的执行者如下（务必按此落地，别虚构不存在的 agent）：

| 角色（用户口径） | 职责 | 实际承载者（Agent 工具的 `subagent_type` / Skill） | 备注 |
| :-- | :-- | :-- | :-- |
| **Claude · 设计** | 需求澄清、方案设计、架构与目录规划、任务拆解、评审把关、最终汇总 | 主循环 Claude 本体；或 `Plan` / `general-purpose` agent；可挂 `architect` / `api-designer` / `brainstorming` 技能 | 由 Claude 主导编排，是"总设计师 + 总集成" |
| **Codex · 干活** | 具体实现、写代码、重构、跑测试、批量改动、疑难根因排查 | `subagent_type: "codex:codex-rescue"`；或 Skill `/codex:rescue` | 交给 Codex 做重体力实现与验证 |
| **Antigravity（别名 agy）· UI 设计/审计** | UI/UX 设计、页面样式与品牌视觉、设计规范 DESIGN.md、以及实现后的 UI / 可访问性审计 | `subagent_type: "antigravity"`（全局自定义 agent，定义在 `~/.claude/agents/antigravity.md`，内部挂 `frontend-design` / `awesome-design-md` 技能） | ✅ 已定义为**真实子 agent**。注意：**新建的自定义 agent 需新开 session 才会被 Agent 工具识别**；同一 session 内可临时用 `general-purpose` 挂前端技能等价承担 |

> **一句话本质：Claude 出图纸并验收、Antigravity(agy) 做 UI 设计与审计、Codex 实现落地。** Claude 始终是编排者与集成者，另两路是被它派发和验收的执行者。

## 二、标准编排流程

1. **设计先行（Claude）**：先澄清需求、产出方案与任务清单（复杂需求先走 `brainstorming` / `architect`）。**没有设计不开工。**
2. **拆分派发**：把任务拆成"实现类"与"样式类"两条线：
   - 实现类 → 派 `codex:codex-rescue`；
   - UI 设计 / 样式 / 审计类 → 派 `antigravity` agent（新 session 生效前用 `general-purpose` 挂前端技能等价承担）。
3. **并发执行**：两条线**互不依赖时同一条消息内并发派发**（多个 Agent 工具调用一次发出），最大化并行。有依赖（美化依赖实现产物）时用流水线：先实现，产物出来再美化。
4. **验收集成（Claude）**：Claude 收集各 agent 产出，做一致性/质量校对（可挂 `code-reviewer`），冲突处修正，最后统一汇总给用户。

> 编排要 deterministic、可复现时，优先用 **Workflow 工具**（`pipeline` 默认，`parallel` 仅在需要 barrier 时）；轻量任务直接用 **Agent 工具**并发即可。

## 三、并发与协作纪律

- **同一消息批量派发**：无依赖的 agent 一次性发出，别串行等待。
- **各写各的文件**：给每个 agent 指定**互不重叠的目标文件/路径**，避免并行写冲突；确需并行改同一批文件时用 `isolation: "worktree"`。
- **结构化交付**：要求每个子 agent 只回**简短汇报**（文件路径、规模、要点、引用来源），不要把长正文回贴，省上下文。
- **忠于来源**：涉及"照原文/按事实"的任务，要求子 agent **先抓取/读取来源再动笔**，不得断章取义、不得虚构（图片 URL、数字、步骤都要可核验）。
- **Windows 兼容**：子 agent 执行 shell 命令遵循 `windows-shell` 约定（禁 `&&`、用 `;`、无 BOM 写文件）。

## 四、调用范式（示例）

```
# 设计（Claude 主循环先做）→ 产出方案与任务清单

# 并发派发：实现 + 美化（同一条消息里两个 Agent 调用）
Agent(subagent_type="codex:codex-rescue",
      description="实现后端逻辑",
      prompt="……先读现有代码，再实现 X，跑通测试，回简短汇报……")

Agent(subagent_type="general-purpose",
      description="美化页面样式",
      prompt="先按 awesome-design-md 技能读 DESIGN.md/品牌系统，再美化 Y 页面……只写指定文件，回简短汇报……")

# 验收：Claude 收敛两路产出 → 校对 → 集成 → 汇总
```

## 五、与本项目（Antigravity 文档仓库）的结合

本仓库是**中文文档站**，多 agent 场景通常是"批量写/改多篇文档"：

- **Claude**：定义文档清单、每篇的目标路径与风格基线（对齐 `README.md` 语气：中文、诚实不吹、表格 + 引用块、交叉链接、结尾免责）。
- **Codex / general-purpose**：每 agent 认领一篇，抓取来源（如主站 `guide.rtxk.us` WP 文章）→ 联网检索补强 → 写入指定 `docs/*.md`。
- **前端美化 agent**：仅当需要做 GitHub Pages / HTML 页面或视觉排版时才上场；纯 Markdown 文档一般不需要这一路。
- **Claude 集成**：统一校对配图不错配、内部链接可达、无 BOM，再更新 `README.md` 与 `docs/README.md` 索引。

---

<sub>项目级 skill · 约定 Claude(设计) / Codex(实现) / 前端 agent(美化) 三方分工 · 最后更新 2026-07</sub>
