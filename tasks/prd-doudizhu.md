# PRD: 斗地主游戏

## Introduction

实现一个简化版斗地主网页游戏，支持人机对战。玩家执红方作为地主，AI 执蓝方作为农民。

## Goals

- 三人（1玩家 vs 2 AI）对战
- 完整发牌流程
- 正确实现斗地主出牌规则
- AI 智能出牌

## User Stories

### US-001: 创建项目结构和扑克牌组件
**Description:** As a developer, I need to set up the game structure and create card components.

**Acceptance Criteria:**
- [ ] 创建 React + Vite + TypeScript 项目 (doudizhu/)
- [ ] 扑克牌 Card 组件，支持显示花色和点数
- [ ] Card 数据结构定义
- [ ] 54 张牌（含大小王）的定义
- [ ] Typecheck passes

### US-002: 实现发牌逻辑
**Description:** As a player, I want to receive my cards automatically at game start.

**Acceptance Criteria:**
- [ ] 洗牌函数（随机打乱54张牌）
- [ ] 发牌函数：玩家17张，AI各17张，3张底牌
- [ ] 牌面按花色和点数排序
- [ ] 显示玩家手牌
- [ ] Typecheck passes
- [ ] Verify in browser

### US-003: 实现出牌规则验证
**Description:** As a player, I want the game to validate if my played cards are legal.

**Acceptance Criteria:**
- [ ] 单张出牌
- [ ] 对子出牌
- [ ] 三张出牌
- [ ] 顺子（5张以上连续单张）
- [ ] 炸弹（四张相同点数）
- [ ] 出牌规则验证函数
- [ ] Typecheck passes

### US-004: 实现玩家出牌交互
**Description:** As a player, I want to select and play my cards.

**Acceptance Criteria:**
- [ ] 点击选牌/取消选牌
- [ ] 显示当前可出的牌型提示
- [ ] 出牌按钮
- [ ] 不满足规则时提示错误
- [ ] 出牌后刷新手牌显示
- [ ] Typecheck passes
- [ ] Verify in browser

### US-005: 实现 AI 出牌逻辑
**Description:** As a player, I want AI opponents to play automatically.

**Acceptance Criteria:**
- [ ] AI 自动出牌（随机合法出牌）
- [ ] AI 跟牌（必须大过上家的牌）
- [ ] AI 不出（过牌）逻辑
- [ ] 出牌动画/提示
- [ ] Typecheck passes
- [ ] Verify in browser

### US-006: 实现游戏流程控制
**Description:** As a player, I want a complete game flow from start to end.

**Acceptance Criteria:**
- [ ] 地主确认（翻三张底牌给地主）
- [ ] 轮流出牌循环
- [ ] 胜负判定
- [ ] 游戏结束界面
- [ ] 重新开始按钮
- [ ] Typecheck passes
- [ ] Verify in browser

## Functional Requirements

- FR-1: 扑克牌数据：花色(♠♥♦♣) + 点数(3-10,J,Q,K,A,2,小王,大王)
- FR-2: 出牌规则按标准斗地主规则
- FR-3: 地主先出牌
- FR-4: 每轮出过的不出时自动跳过

## Non-Goals

- 不实现癞子/万能牌
- 不实现叫地主环节（随机确定地主）
- 不实现联网对战

## Technical Considerations

- React + TypeScript
- 纯前端实现，无后端
- 状态管理用 React useState/useReducer
- 样式用 CSS Modules 或 Tailwind

## Success Metrics

- 游戏可运行，规则正确
- 界面美观，操作流畅
