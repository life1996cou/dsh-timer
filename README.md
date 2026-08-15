# dsh-timer

DeepSeek Harness 定时计划任务插件：给消息设个执行时间，到点自动在**当前对话**里继续执行该任务（默认 full access 权限）。

## 安装

GitHub 安装（推荐）：

```bash
dsh plugin --profile web add github:life1996cou/dsh-timer
```

本地目录安装：

```bash
dsh plugin --profile web add file:/绝对路径/dsh-timer
```

> 注意：不要用裸相对路径（如 `add ../dsh-timer`），那是 pnpm 软链安装，会导致运行时解析失败。

## 使用

1. 打开左侧栏底部的「计划任务」开关（开启后开关变绿色）。
<img width="283" height="164" alt="截屏2026-08-15 15 29 53" src="https://github.com/user-attachments/assets/ebffd9ad-0646-40d1-a63e-406932e9aa36" />

2. 在输入框写好要执行的内容。
3. 点发送按钮旁的「计划」，设置执行时间：
   - 默认是当前时间（取整到下一分钟）。
   - 点「错高峰」一键跳到最近的空闲时段；再点一次取消并恢复原时间。
   - 高峰时段：北京时间 9:00–12:00、14:00–18:00，其余为空闲时段。

<img width="570" height="232" alt="截屏2026-08-15 15 30 39" src="https://github.com/user-attachments/assets/0a889dc7-43b4-4df5-851c-21a17562cd8d" />

4. 点「计划发送」→ 确认 → 任务进入左侧「计划任务」列表。
5. 到点后，插件会在当前对话里自动继续执行该内容（不新开会话）。

## 任务状态

| 状态 | 含义 |
| --- | --- |
| 待执行 | 还没到执行时间 |
| 运行中… | 已到点，正在执行 |
| HH:MM（绿色） | 执行完成，显示完成时间 |
| 失败 | 执行报错 |

## 其他

- 「清空」一键删除所有任务。
- 任务数量不设上限，可同时多个并发或按不同时间先后触发。
