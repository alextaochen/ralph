# Ralph Cross-agent Tool Plan

## 定位

Ralph 是一个 **bash-first、轻量可复制** 的 autonomous AI agent loop 工具，支持 `amp` / `claude` / `opencode` 作为 runner。核心场景：用 AI agent 驱动复杂任务的自主迭代完成。

## 核心差异化

- **runner abstraction**：同一套逻辑可在 amp / claude / opencode 间切换
- **状态外置**：`.ralph/` 目录存放运行态，持久化、可观测、可审计
- **prompt 分层**：`prompt_plan.md` + `prompt_build.md` 分离规划与执行阶段
- **verifier 分离**：completion 判断逻辑独立，可插拔

---

## PR 1: Runner 抽象 + OpenCode MVP

### 目标

Ralph 能在 OpenCode 中跑通基本的 loop。

### 改动

| 文件 | 操作 | 说明 |
|------|------|------|
| `ralph.sh` | 重构 | runner 逻辑提取到 `runners.sh` |
| `runners.sh` | 新增 | `run_amp()` / `run_claude()` / `run_opencode()` 三种 runner |
| `verifier.sh` | 新增 | completion 判断逻辑（从 `ralph.sh` 剥离）|
| `opencode-prompt.md` | 新增 | OpenCode mode 的 prompt 模板 |
| `opencode.json.example` | 新增 | OpenCode 模式的状态文件格式 |
| `README.md` | 更新 | 添加 OpenCode 使用说明 |

### 验收标准

- [ ] `ralph.sh --tool opencode` 能启动 OpenCode runner
- [ ] OpenCode 能读取 `opencode-prompt.md` 作为 system prompt
- [ ] completion 判断通过 `verifier.sh` 独立完成
- [ ] 三种 runner 可通过 `--tool` 参数切换

---

## PR 2: 状态目录 + 可观测性

### 目标

引入 `.ralph/` 运行态目录，实现 mid-loop hint、stuck detection、status 报告。

### 目录结构

```
.ralph/
├── status.json          # 当前状态：running / waiting / complete / stuck
├── context/             # mid-loop 添加的上下文
│   └── *.md
├── history/             # 历史 iteration 记录
│   └── iter-001.md
└── hints/               # 给下一轮 LLM 的 hint
    └── hint.md
```

### 改动

| 文件 | 操作 | 说明 |
|------|------|------|
| `.ralph/` | 新增 | 运行态根目录 |
| `ralph.sh` | 更新 | 增加 `--status` / `--add-context` / `--hint` |
| `verifier.sh` | 更新 | 增加 stuck detection |
| `PROGRESS.md` | 新增 | 进度追踪模板 |

### 验收标准

- [ ] 每次 iteration 后 `.ralph/status.json` 更新
- [ ] `--add-context` 能向 `.ralph/context/` 追加文件
- [ ] verifier 能检测连续重复输出并标记 stuck
- [ ] `--hint` 能向 `.ralph/hints/` 写入 mid-loop hint

---

## PR 3: Prompt 分层 + Workflow 升级

### 目标

分离 plan 和 build prompt，实现更稳定的双阶段 workflow。

### 改动

| 文件 | 操作 | 说明 |
|------|------|------|
| `prompt_plan.md` | 新增 | 规划阶段 prompt（做什么 + 如何做）|
| `prompt_build.md` | 重命名自 `prompt.md` | 执行阶段 prompt（做出来）|
| `ralph.sh` | 更新 | 增加 `--plan` / `--build` 分阶段模式 |
| `workflows/plan_then_build.sh` | 新增 | 双阶段 workflow 示例 |

### 验收标准

- [ ] `--plan` 模式生成 plan 后暂停，等待 user confirm
- [ ] plan 输出保存到 `.ralph/context/plan.md`
- [ ] 双阶段模式比单阶段在复杂任务上更稳定

---

## 实施顺序

```
PR 1 (Runner 抽象)
    ↓
PR 2 (状态目录)
    ↓
PR 3 (Prompt 分层)
    ↓
Self-iteration：用 Ralph loop 驱动后续增强
```
