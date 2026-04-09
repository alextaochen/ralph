# PRD: Flowchart Node Color Coding

## Introduction

Add color coding to flowchart nodes based on their type (start/end, process, decision) to improve visual clarity and usability.

## Goals

- Color-code nodes by type for quick visual identification
- Use consistent, accessible colors
- Maintain existing node functionality

## User Stories

### US-001: Add color styling to node types
**Description:** As a user, I want nodes to have distinct colors so I can quickly identify their type.

**Acceptance Criteria:**
- [ ] Start/End nodes: green background (#22c55e)
- [ ] Process nodes: blue background (#3b82f6)
- [ ] Decision nodes: yellow background (#eab308)
- [ ] Typecheck passes

### US-002: Update node component to support type colors
**Description:** As a developer, I need to update the node component to apply color based on type.

**Acceptance Criteria:**
- [ ] Node component accepts `nodeType` prop
- [ ] Applies correct color class based on type
- [ ] Typecheck passes

## Functional Requirements

- FR-1: Map node type to color values
- FR-2: Apply color via CSS class or inline style
- FR-3: Colors must meet WCAG contrast requirements

## Non-Goals

- No custom color picker for users
- No drag-and-drop color changes

## Technical Considerations

- Uses @xyflow/react for node rendering
- Existing node data structure has `data.label` and `type` fields
