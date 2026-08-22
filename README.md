# @deepseek-ai/dsh-timer

DSH（DeepSeek Harness）的「计划任务」插件。在消息输入框下方工具行（模型选择按钮的左方）提供计划任务模块，开启后即可对当前消息设置一个将来的执行时间，到点自动在原对话里以 **full access** 权限继续任务，并实时展示每个任务的状态。

> 使用说明（无代码/API 说明）。仓库仅包含 `dsh-timer` 插件，不含其他插件。

---

## 功能

- **输入框下方、模型按钮左方的开关**：在消息输入框下方的工具行、紧挨模型按钮左侧的原生模块，开关开启时显示绿色。开关只控制开/关，不自动弹窗。
- **计划发送**：开关开启后，在消息输入框输入内容，点击「发送消息」按钮，弹出执行时间 + 执行模式（`full access`）确认框（弹窗位于发送按钮上方），确认后加入计划，而不是立即发送。
- **错高峰**：一键就近选择北京时间的空闲时段（跳过 9:00–12:00、14:00–18:00 高峰段），再次点击恢复原时间与状态。
- **任务列表**：模块内「任务」按钮展示所有任务及其状态。
  - 待执行：灰色「待执行」
  - 运行中：文字「运行中…」
  - 已完成：显示完成时刻（`HH:MM`，绿色）
  - 失败：「失败」（红色）
  - 支持对未完成任务「取消」，以及「清空」全部任务。
- **并发不设上限**：可同时排多个任务，或按不同时间顺序依次触发。到点后默认以 `full access` 权限、在生成该任务的原始会话里继续执行。

---

## 安装

```bash
dsh plugin --profile web add github:life1996cou/dsh-timer
```

本地安装（复制式安装，推荐用于开发验证）：

```bash
dsh plugin --profile web add file:/绝对/路径/dsh-timer
```

> 不要用裸相对路径（会被当作 `link:` 软链，导致 bare import 解析失败）。务必用 `file:`（复制）或 `github:`。

安装后重启 `dsh web` 以加载：

```bash
cd /path/to/deepseek-harness && pnpm dsh web
```

查看已安装的 profile 层：

```bash
dsh plugin --profile web list
```

---

## 使用

1. 在消息输入框下方的工具行找到「计划任务」开关，点击开启（变绿）。
2. 在消息输入框输入需要稍后执行的文本。
3. 点击「发送消息」按钮。
4. 在弹出的计划确认框中设置执行时间（默认下一分钟），可选「错高峰」就近填充空闲时段。
5. 确认模式为 `full access` 后，点「确定计划」。
6. 任务进入「任务」列表，按状态实时更新；到点自动在原会话继续执行。

---

## 更新 / 重新打包

> 仅当你从源码重新构建时使用下面的步骤；普通使用者直接 `dsh plugin add` 即可。

源码位于 monorepo（例如 `packages/extensions/dsh-timer/`）。修改后重新构建并安装：

```bash
cd /path/to/deepseek-harness/packages/extensions/dsh-timer

# 1. 产出类型声明（tsdown 入口依赖 lib/types）
pnpm exec tsc -b tsconfig.json

# 2. 构建宿主 + 客户端 bundle
pnpm exec tsdown --env.DSH_BUILD_FACE client
# 输出：lib/index.js（宿主）、lib/client.js（客户端）

# 3. 复制到独立仓库（如 /path/to/dsh-timer）
cp lib/index.js /path/to/dsh-timer/lib/index.js
cp lib/client.js /path/to/dsh-timer/lib/client.js

# 4. 提交并发布（推送到 GitHub 仓库）
cd /path/to/dsh-timer
git add -A
git commit -m "build: update dsh-timer bundle"
git push
```

**安装 / 更新你构建出的版本（本地）：**

```bash
# 重新复制安装（覆盖 profile 里的拷贝）
dsh plugin --profile web add file:/path/to/dsh-timer
# 重启 dsh web 生效
```

> 说明：`tsdown` 的入口依赖 `lib/types/*.js`，所以**必须先跑 `tsc -b` 产出类型，再跑 tsdown**。直接跑 `tsdown`（或 `pnpm --filter ... bundle` 缺类型入口）会报 `Cannot resolve entry module lib/types/index.js`。

---

## License

[MIT](./LICENSE)
