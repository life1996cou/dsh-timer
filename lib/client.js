window.__ModuleLoader__.load({
	id: "@deepseek-ai/dsh-timer",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		//#region \0dsh-css:/Users/hong/Desktop/deepseek-harness/packages/extensions/dsh-timer/src/client/index.module.css.mjs
		const css = ".zRIAnq_ctl{flex:none;align-items:center;gap:4px;display:inline-flex;position:relative}.zRIAnq_toggle{border:1px solid var(--dsw-alias-border-subtle);height:28px;color:var(--dsw-alias-text-primary);cursor:pointer;white-space:nowrap;background:0 0;border-radius:8px;align-items:center;gap:6px;padding:0 8px 0 6px;font-family:inherit;font-size:12px;display:inline-flex}.zRIAnq_toggle:hover{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_toggleOn{border-color:var(--dsw-alias-state-success-primary)}.zRIAnq_toggleLabel{color:var(--dsw-alias-text-primary)}.zRIAnq_switch{background:var(--dsw-alias-border-subtle);border-radius:9px;flex:none;width:30px;height:17px;transition:background .15s;position:relative}.zRIAnq_switchOn{background:var(--dsw-alias-state-success-primary)}.zRIAnq_switchThumb{background:#fff;border-radius:50%;width:13px;height:13px;transition:left .15s;position:absolute;top:2px;left:2px;box-shadow:0 1px 2px #00000040}.zRIAnq_switchOn .zRIAnq_switchThumb{left:15px}.zRIAnq_listBtn{border:1px solid var(--dsw-alias-border-subtle);height:28px;color:var(--dsw-alias-text-primary);cursor:pointer;white-space:nowrap;background:0 0;border-radius:8px;flex:none;justify-content:center;align-items:center;gap:4px;padding:0 8px;font-family:inherit;font-size:12px;display:inline-flex}.zRIAnq_listBtn:hover{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_listCount{color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}.zRIAnq_listLabel{color:var(--dsw-alias-text-tertiary)}.zRIAnq_pop,.zRIAnq_popList{z-index:3000;border:1px solid var(--dsw-alias-border-inverted);background:var(--dsw-specific-menu);width:252px;max-width:calc(100vw - 24px);max-height:60vh;box-shadow:var(--dsw-shadow-lv3);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);border-radius:12px;flex-direction:column;display:flex;position:fixed;overflow:hidden}.zRIAnq_popHead{box-sizing:border-box;flex:none;justify-content:space-between;align-items:center;min-height:44px;padding:8px 12px;display:flex}.zRIAnq_popTitle{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:500;line-height:20px}.zRIAnq_popHeadRight{align-items:center;gap:8px;display:flex}.zRIAnq_popCount{color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums;font-size:12px}.zRIAnq_clear{color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;padding:0;font-size:11px}.zRIAnq_clear:hover{color:var(--dsw-alias-label-error)}.zRIAnq_popBody{flex:1;min-height:0;padding:0 12px 12px;overflow-y:auto}.zRIAnq_empty{text-align:center;color:var(--dsw-alias-text-tertiary);padding:14px;font-size:12px}.zRIAnq_row{border-top:1px solid var(--dsw-alias-border-subtle);justify-content:space-between;gap:8px;padding:7px 0;display:flex}.zRIAnq_rowMain{flex:1;min-width:0}.zRIAnq_rowTime{color:var(--dsw-alias-text-tertiary);margin-bottom:2px;font-size:11px}.zRIAnq_rowText{color:var(--dsw-alias-text-primary);text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.zRIAnq_rowSide{flex-direction:column;flex-shrink:0;align-items:flex-end;gap:4px;display:flex}.zRIAnq_badge{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-text-tertiary);border-radius:999px;padding:1px 6px;font-size:10px}.zRIAnq_badgeScheduled{color:var(--dsw-alias-text-tertiary)}.zRIAnq_badgeRunning{color:var(--dsw-alias-label-primary)}.zRIAnq_badgeDone{color:var(--dsw-alias-state-success-primary)}.zRIAnq_badgeFailed{color:var(--dsw-alias-label-error)}.zRIAnq_cancel{color:var(--dsw-alias-label-error);cursor:pointer;background:0 0;border:none;padding:0;font-size:11px}.zRIAnq_cancel:hover{text-decoration:underline}.zRIAnq_pickerLabel{color:var(--dsw-alias-text-tertiary);margin:8px 0 6px;font-size:11px;display:block}.zRIAnq_input{box-sizing:border-box;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-subtle);width:100%;color:var(--dsw-alias-text-primary);font:inherit;border-radius:6px;padding:6px 8px;font-size:12px}.zRIAnq_offpeak{border:1px solid var(--dsw-alias-border-subtle);width:100%;height:36px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border-radius:10px;justify-content:center;align-items:center;gap:8px;margin-top:8px;padding:0 8px;font-family:inherit;font-size:13px;display:flex}.zRIAnq_offpeak:hover{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_offpeakOn{background:var(--dsw-alias-state-success-primary);color:#fff;border-color:#0000}.zRIAnq_offpeakOn:hover{background:var(--dsw-alias-state-success-primary)}.zRIAnq_modeRow{justify-content:space-between;align-items:center;margin-top:10px;display:flex}.zRIAnq_modeLabel{color:var(--dsw-alias-text-tertiary);font-size:11px}.zRIAnq_modeChip{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);border-radius:999px;padding:2px 8px;font-size:11px}.zRIAnq_popActions{justify-content:flex-end;gap:6px;margin-top:12px;display:flex}.zRIAnq_btn{border:1px solid var(--dsw-alias-border-subtle);color:var(--dsw-alias-text-primary);cursor:pointer;background:0 0;border-radius:6px;padding:4px 10px;font-size:12px}.zRIAnq_btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_btn:disabled{opacity:.5;cursor:not-allowed}.zRIAnq_btnPrimary{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);border-color:#0000}.zRIAnq_btnPrimary:hover{background:var(--dsw-alias-button-primary-hover)}.zRIAnq_error{color:var(--dsw-alias-label-error);margin-top:8px;font-size:11px}";
		const tagId = "@deepseek-ai/dsh-timer/index.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-timer";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var index_module_css_default = {
			"badge": "zRIAnq_badge",
			"badgeDone": "zRIAnq_badgeDone",
			"badgeFailed": "zRIAnq_badgeFailed",
			"badgeRunning": "zRIAnq_badgeRunning",
			"badgeScheduled": "zRIAnq_badgeScheduled",
			"btn": "zRIAnq_btn",
			"btnPrimary": "zRIAnq_btnPrimary",
			"cancel": "zRIAnq_cancel",
			"clear": "zRIAnq_clear",
			"ctl": "zRIAnq_ctl",
			"empty": "zRIAnq_empty",
			"error": "zRIAnq_error",
			"input": "zRIAnq_input",
			"listBtn": "zRIAnq_listBtn",
			"listCount": "zRIAnq_listCount",
			"listLabel": "zRIAnq_listLabel",
			"modeChip": "zRIAnq_modeChip",
			"modeLabel": "zRIAnq_modeLabel",
			"modeRow": "zRIAnq_modeRow",
			"offpeak": "zRIAnq_offpeak",
			"offpeakOn": "zRIAnq_offpeakOn",
			"pickerLabel": "zRIAnq_pickerLabel",
			"pop": "zRIAnq_pop",
			"popActions": "zRIAnq_popActions",
			"popBody": "zRIAnq_popBody",
			"popCount": "zRIAnq_popCount",
			"popHead": "zRIAnq_popHead",
			"popHeadRight": "zRIAnq_popHeadRight",
			"popList": "zRIAnq_popList",
			"popTitle": "zRIAnq_popTitle",
			"row": "zRIAnq_row",
			"rowMain": "zRIAnq_rowMain",
			"rowSide": "zRIAnq_rowSide",
			"rowText": "zRIAnq_rowText",
			"rowTime": "zRIAnq_rowTime",
			"switch": "zRIAnq_switch",
			"switchOn": "zRIAnq_switchOn",
			"switchThumb": "zRIAnq_switchThumb",
			"toggle": "zRIAnq_toggle",
			"toggleLabel": "zRIAnq_toggleLabel",
			"toggleOn": "zRIAnq_toggleOn"
		};
		//#endregion
		//#region lib/types/client/index.js
		/**
		* dsh-timer：定时计划任务。
		* 浏览器半：输入框下方工具行、模型按钮左方（conversation.input.right）的「计划任务」模块。
		* 交互：开关只控制开/关；开关开启时，把标题消息的「发送消息」按钮接管——点它弹出 时间+模式 确认框
		* （弹窗在发送按钮上方），确认后加入计划任务，而非立即发送。任务文本取自当前输入草稿。
		*/
		const inject = ["slots", "remote"];
		const identity = (value) => value;
		const codec = (symbol) => ({
			mode: "strict",
			typeSymbol: symbol,
			schema: { parse: identity }
		});
		const p = (name, symbol) => ({
			name,
			wire: name,
			source: "json",
			codec: codec(symbol)
		});
		const CONTRIBUTION = {
			package: "dsh-timer",
			descriptors: [
				{
					id: "dsh-timer#dshTimer/schedule",
					service: "dshTimer",
					namespace: "dshTimer",
					method: "schedule",
					invocation: { kind: "direct" },
					parameters: [
						p("prompt", "dsh-timer#Prompt"),
						p("at", "dsh-timer#At"),
						p("sessionId", "dsh-timer#SessionId")
					],
					result: codec("dsh-timer#ScheduleResult")
				},
				{
					id: "dsh-timer#dshTimer/list",
					service: "dshTimer",
					namespace: "dshTimer",
					method: "list",
					invocation: { kind: "direct" },
					parameters: [],
					result: codec("dsh-timer#ListResult")
				},
				{
					id: "dsh-timer#dshTimer/cancel",
					service: "dshTimer",
					namespace: "dshTimer",
					method: "cancel",
					invocation: { kind: "direct" },
					parameters: [p("taskId", "dsh-timer#TaskId")],
					result: codec("dsh-timer#OkResult")
				},
				{
					id: "dsh-timer#dshTimer/clear",
					service: "dshTimer",
					namespace: "dshTimer",
					method: "clear",
					invocation: { kind: "direct" },
					parameters: [],
					result: codec("dsh-timer#OkResult")
				}
			]
		};
		const pad = (n) => String(n).padStart(2, "0");
		function toLocalInputValue(d) {
			return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
		}
		function nextMinute() {
			const now = /* @__PURE__ */ new Date();
			return new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes() + 1, 0, 0);
		}
		function defaultLocalInput() {
			return toLocalInputValue(nextMinute());
		}
		function nearestOffPeak() {
			const now = /* @__PURE__ */ new Date();
			const h = now.getHours();
			if (h >= 9 && h < 12) return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
			if (h >= 14 && h < 18) return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 18, 0, 0);
			return nextMinute();
		}
		function fmtClock(ms) {
			const d = new Date(ms);
			return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
		}
		function fmtTime(ms) {
			const d = new Date(ms);
			return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
		}
		function ClockIcon() {
			return (0, react_jsx_runtime.jsxs)("svg", {
				width: 16,
				height: 16,
				viewBox: "0 0 16 16",
				fill: "none",
				children: [(0, react_jsx_runtime.jsx)("circle", {
					cx: 8,
					cy: 8,
					r: 6.5,
					stroke: "currentColor",
					strokeWidth: 1.5
				}), (0, react_jsx_runtime.jsx)("path", {
					d: "M8 4.5V8l2.5 1.5",
					stroke: "currentColor",
					strokeWidth: 1.5,
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})]
			});
		}
		function SkipIcon() {
			return (0, react_jsx_runtime.jsxs)("svg", {
				width: 16,
				height: 16,
				viewBox: "0 0 16 16",
				fill: "none",
				children: [(0, react_jsx_runtime.jsx)("path", {
					d: "M2.5 4.5L7.5 8l-5 3.5v-7z",
					stroke: "currentColor",
					strokeWidth: 1.5,
					strokeLinejoin: "round"
				}), (0, react_jsx_runtime.jsx)("path", {
					d: "M9.5 4.5L14.5 8l-5 3.5v-7z",
					stroke: "currentColor",
					strokeWidth: 1.5,
					strokeLinejoin: "round"
				})]
			});
		}
		function statusText(t) {
			if (t.status === "done") return fmtClock(t.doneAt || Date.now());
			if (t.status === "running") return "运行中…";
			if (t.status === "failed") return "失败";
			return "待执行";
		}
		function statusClass(t) {
			const base = index_module_css_default.badge;
			if (t.status === "running") return `${base} ${index_module_css_default.badgeRunning}`;
			if (t.status === "done") return `${base} ${index_module_css_default.badgeDone}`;
			if (t.status === "failed") return `${base} ${index_module_css_default.badgeFailed}`;
			return `${base} ${index_module_css_default.badgeScheduled}`;
		}
		function apply(ctx) {
			const remote = ctx.get("remote");
			const slots = ctx.get("slots");
			const mount = remote.$mount(CONTRIBUTION);
			const callRemote = async (method, ...args) => {
				await mount;
				const r = await ctx.get("remote.dshTimer")[method](...args);
				if (!r.ok) throw new Error(r.error ? r.error.message : `${method} 失败`);
				return r.value;
			};
			const store = {
				enabled: false,
				tasks: []
			};
			const listeners = /* @__PURE__ */ new Set();
			const notify = () => {
				for (const fn of listeners) fn();
			};
			const subscribe = (fn) => {
				listeners.add(fn);
				return () => {
					listeners.delete(fn);
				};
			};
			const setEnabled = (v) => {
				store.enabled = v;
				notify();
			};
			const setTasks = (v) => {
				store.tasks = v;
				notify();
			};
			function useStore() {
				const [, force] = (0, react.useState)(0);
				(0, react.useEffect)(() => subscribe(() => force((n) => n + 1)), []);
				return store;
			}
			async function refresh() {
				try {
					const r = await callRemote("list");
					if (r && Array.isArray(r.tasks)) setTasks(r.tasks);
				} catch {}
			}
			/** 输入框下方工具行、模型按钮左方的「计划任务」模块：开关 + 任务列；开关开启时接管发送按钮。 */
			function ScheduledTasks(props) {
				const state = useStore();
				const [taskOpen, setTaskOpen] = (0, react.useState)(false);
				const [confirming, setConfirming] = (0, react.useState)(false);
				const [at, setAt] = (0, react.useState)(defaultLocalInput);
				const [offpeak, setOffpeak] = (0, react.useState)(false);
				const [savedAt, setSavedAt] = (0, react.useState)("");
				const [error, setError] = (0, react.useState)("");
				const rootRef = (0, react.useRef)(null);
				const [listAnchor, setListAnchor] = (0, react.useState)();
				const [confirmAnchor, setConfirmAnchor] = (0, react.useState)();
				const input = typeof props.useInput === "function" ? props.useInput((s) => s) : null;
				const draft = input && typeof input.draft === "string" ? input.draft : "";
				const on = state.enabled;
				(0, react.useLayoutEffect)(() => {
					if (!taskOpen) return;
					const place = () => {
						const rect = rootRef.current?.getBoundingClientRect();
						if (rect !== void 0) setListAnchor({
							left: rect.left,
							bottom: window.innerHeight - rect.top + 8
						});
					};
					place();
					window.addEventListener("resize", place);
					return () => {
						window.removeEventListener("resize", place);
					};
				}, [taskOpen]);
				(0, react.useEffect)(() => {
					if (!taskOpen) return;
					refresh();
					const id = setInterval(() => {
						refresh();
					}, 5e3);
					return () => clearInterval(id);
				}, [taskOpen]);
				(0, react.useEffect)(() => {
					if (!on) return;
					const handler = (e) => {
						const target = e.target;
						if (!target || typeof target.closest !== "function") return;
						const btn = target.closest("button");
						if (!btn) return;
						const card = document.querySelector("[data-composer-card]");
						if (!card || !card.contains(btn)) return;
						const primaries = Array.from(card.querySelectorAll("button[class*=\"primary\"]"));
						if (btn !== primaries[primaries.length - 1]) return;
						if (btn.disabled) return;
						const ta = card.querySelector("textarea");
						if ((ta instanceof HTMLTextAreaElement ? ta.value : draft).trim() === "") return;
						e.preventDefault();
						e.stopImmediatePropagation();
						const rect = btn.getBoundingClientRect();
						setConfirmAnchor({
							right: window.innerWidth - rect.right,
							bottom: window.innerHeight - rect.top + 8
						});
						setAt(defaultLocalInput());
						setOffpeak(false);
						setSavedAt("");
						setError("");
						setConfirming(true);
						setTaskOpen(false);
					};
					document.addEventListener("click", handler, true);
					return () => document.removeEventListener("click", handler, true);
				}, [on, draft]);
				const onConfirm = async () => {
					const ta = document.querySelector("[data-composer-card]")?.querySelector("textarea");
					const body = ta instanceof HTMLTextAreaElement ? ta.value : draft;
					if (body.trim() === "") {
						setError("请先在消息栏输入内容");
						return;
					}
					setError("");
					const atMs = at ? new Date(at).getTime() : 0;
					try {
						const r = await callRemote("schedule", body, atMs, props.sessionId || "");
						if (r && r.ok) {
							if (props.inputActions && typeof props.inputActions.setDraft === "function") props.inputActions.setDraft("");
							setConfirming(false);
							refresh();
						} else setError(r && r.error ? r.error : "计划失败");
					} catch (e) {
						setError("计划失败：" + (e instanceof Error ? e.message : String(e)));
					}
				};
				return (0, react_jsx_runtime.jsxs)("div", {
					ref: rootRef,
					className: index_module_css_default.ctl,
					children: [
						confirming && confirmAnchor !== void 0 && (0, react_jsx_runtime.jsxs)("section", {
							className: index_module_css_default.pop,
							style: confirmAnchor,
							"aria-label": "计划发送确认",
							children: [(0, react_jsx_runtime.jsx)("header", {
								className: index_module_css_default.popHead,
								children: (0, react_jsx_runtime.jsx)("span", {
									className: index_module_css_default.popTitle,
									children: "计划发送"
								})
							}), (0, react_jsx_runtime.jsxs)("div", {
								className: index_module_css_default.popBody,
								children: [
									(0, react_jsx_runtime.jsx)("label", {
										className: index_module_css_default.pickerLabel,
										children: "执行时间"
									}),
									(0, react_jsx_runtime.jsx)("input", {
										className: index_module_css_default.input,
										type: "datetime-local",
										value: at,
										onChange: (e) => setAt(e.target.value)
									}),
									(0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: offpeak ? `${index_module_css_default.offpeak} ${index_module_css_default.offpeakOn}` : index_module_css_default.offpeak,
										title: "就近选择空闲时段",
										onClick: () => {
											if (offpeak) {
												setAt(savedAt);
												setOffpeak(false);
											} else {
												setSavedAt(at);
												setAt(toLocalInputValue(nearestOffPeak()));
												setOffpeak(true);
											}
										},
										children: [(0, react_jsx_runtime.jsx)(SkipIcon, {}), (0, react_jsx_runtime.jsx)("span", { children: "错高峰" })]
									}),
									(0, react_jsx_runtime.jsxs)("div", {
										className: index_module_css_default.modeRow,
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: index_module_css_default.modeLabel,
											children: "执行模式"
										}), (0, react_jsx_runtime.jsx)("span", {
											className: index_module_css_default.modeChip,
											children: "full access"
										})]
									}),
									(0, react_jsx_runtime.jsxs)("div", {
										className: index_module_css_default.popActions,
										children: [(0, react_jsx_runtime.jsx)("button", {
											className: index_module_css_default.btn,
											onClick: () => {
												setConfirming(false);
												setError("");
											},
											children: "取消"
										}), (0, react_jsx_runtime.jsx)("button", {
											className: `${index_module_css_default.btn} ${index_module_css_default.btnPrimary}`,
											onClick: () => {
												onConfirm();
											},
											children: "确定计划"
										})]
									}),
									error !== "" && (0, react_jsx_runtime.jsx)("div", {
										className: index_module_css_default.error,
										children: error
									})
								]
							})]
						}),
						taskOpen && listAnchor !== void 0 && (0, react_jsx_runtime.jsxs)("section", {
							className: index_module_css_default.popList,
							style: listAnchor,
							"aria-label": "计划任务列表",
							children: [(0, react_jsx_runtime.jsxs)("header", {
								className: index_module_css_default.popHead,
								children: [(0, react_jsx_runtime.jsx)("span", {
									className: index_module_css_default.popTitle,
									children: "计划任务"
								}), (0, react_jsx_runtime.jsxs)("div", {
									className: index_module_css_default.popHeadRight,
									children: [(0, react_jsx_runtime.jsx)("span", {
										className: index_module_css_default.popCount,
										children: state.tasks.length
									}), (0, react_jsx_runtime.jsx)("button", {
										className: index_module_css_default.clear,
										onClick: () => {
											callRemote("clear").then(() => refresh());
										},
										children: "清空"
									})]
								})]
							}), (0, react_jsx_runtime.jsx)("div", {
								className: index_module_css_default.popBody,
								children: state.tasks.length === 0 ? (0, react_jsx_runtime.jsx)("div", {
									className: index_module_css_default.empty,
									children: "暂无计划任务"
								}) : state.tasks.map((t) => (0, react_jsx_runtime.jsxs)("div", {
									className: index_module_css_default.row,
									children: [(0, react_jsx_runtime.jsxs)("div", {
										className: index_module_css_default.rowMain,
										children: [(0, react_jsx_runtime.jsx)("div", {
											className: index_module_css_default.rowTime,
											children: fmtTime(t.at)
										}), (0, react_jsx_runtime.jsx)("div", {
											className: index_module_css_default.rowText,
											children: t.prompt
										})]
									}), (0, react_jsx_runtime.jsxs)("div", {
										className: index_module_css_default.rowSide,
										children: [(0, react_jsx_runtime.jsx)("span", {
											className: statusClass(t),
											children: statusText(t)
										}), (t.status === "scheduled" || t.status === "running") && (0, react_jsx_runtime.jsx)("button", {
											className: index_module_css_default.cancel,
											onClick: () => {
												callRemote("cancel", t.id).then(() => refresh());
											},
											children: "取消"
										})]
									})]
								}, t.id))
							})]
						}),
						(0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: on ? `${index_module_css_default.toggle} ${index_module_css_default.toggleOn}` : index_module_css_default.toggle,
							title: "计划任务开关",
							"aria-pressed": on,
							onClick: () => {
								const next = !on;
								setEnabled(next);
								setConfirming(false);
								setTaskOpen(false);
								setError("");
								if (next) refresh();
							},
							children: [
								(0, react_jsx_runtime.jsx)(ClockIcon, {}),
								(0, react_jsx_runtime.jsx)("span", {
									className: index_module_css_default.toggleLabel,
									children: "计划任务"
								}),
								(0, react_jsx_runtime.jsx)("span", {
									className: on ? `${index_module_css_default.switch} ${index_module_css_default.switchOn}` : index_module_css_default.switch,
									children: (0, react_jsx_runtime.jsx)("span", { className: index_module_css_default.switchThumb })
								})
							]
						}),
						(0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: index_module_css_default.listBtn,
							title: "查看计划任务",
							"aria-expanded": taskOpen,
							onClick: () => {
								const next = !taskOpen;
								setTaskOpen(next);
								setConfirming(false);
								if (next) refresh();
							},
							children: [(0, react_jsx_runtime.jsx)("span", {
								className: index_module_css_default.listCount,
								children: state.tasks.length
							}), (0, react_jsx_runtime.jsx)("span", {
								className: index_module_css_default.listLabel,
								children: "任务"
							})]
						})
					]
				});
			}
			slots.inject("conversation.input.right", () => slots.register({
				name: "conversation.input.right",
				id: "dsh-timer",
				order: 80,
				label: "计划任务"
			}, (props) => (0, react_jsx_runtime.jsx)(ScheduledTasks, { ...props })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map