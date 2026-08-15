window.__ModuleLoader__.load({
	id: "@deepseek-ai/dsh-timer",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		//#region \0dsh-css:/Users/hong/Desktop/deepseek-harness/packages/extensions/dsh-timer/src/client/index.module.css.mjs
		const css = ".zRIAnq_dock{z-index:2600;flex-direction:column;align-items:stretch;width:256px;display:flex;position:fixed;bottom:120px;left:12px}.zRIAnq_dockBtn{width:100%;height:49px;color:var(--dsw-alias-label-primary);cursor:pointer;box-sizing:border-box;background:0 0;border:none;border-radius:12px;align-items:center;gap:8px;padding:0 8px 0 6px;font-family:inherit;font-size:14px;display:flex}.zRIAnq_dockBtn:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}.zRIAnq_dockBtnOn{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_dockLabel{text-overflow:ellipsis;white-space:nowrap;text-align:left;flex:1;min-width:0;overflow:hidden}.zRIAnq_switch{background:var(--dsw-alias-border-subtle);border-radius:10px;flex:none;width:36px;height:20px;transition:background .15s;position:relative}.zRIAnq_switchOn{background:var(--dsw-alias-state-success-primary)}.zRIAnq_switchThumb{background:#fff;border-radius:50%;width:16px;height:16px;transition:left .15s;position:absolute;top:2px;left:2px;box-shadow:0 1px 2px #00000040}.zRIAnq_switchOn .zRIAnq_switchThumb{left:18px}.zRIAnq_dockPanel{background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-subtle);box-sizing:border-box;border-radius:8px;width:100%;max-height:320px;padding:8px;position:absolute;bottom:calc(100% + 8px);left:0;overflow:auto;box-shadow:0 8px 24px #0000002e}.zRIAnq_popHead{justify-content:space-between;align-items:center;padding:2px 6px 8px;display:flex}.zRIAnq_popTitle{color:var(--dsw-alias-text-primary);font-size:12px;font-weight:600}.zRIAnq_popHeadRight{align-items:center;gap:8px;display:flex}.zRIAnq_popCount{color:var(--dsw-alias-text-tertiary);font-size:11px}.zRIAnq_clear{color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;padding:0;font-size:11px}.zRIAnq_clear:hover{color:var(--dsw-alias-label-error)}.zRIAnq_empty{text-align:center;color:var(--dsw-alias-text-tertiary);padding:18px;font-size:12px}.zRIAnq_row{border-top:1px solid var(--dsw-alias-border-subtle);justify-content:space-between;gap:8px;padding:7px 6px;display:flex}.zRIAnq_rowMain{flex:1;min-width:0}.zRIAnq_rowTime{color:var(--dsw-alias-text-tertiary);margin-bottom:2px;font-size:11px}.zRIAnq_rowText{color:var(--dsw-alias-text-primary);text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.zRIAnq_rowSide{flex-direction:column;flex-shrink:0;align-items:flex-end;gap:4px;display:flex}.zRIAnq_badge{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-text-tertiary);border-radius:999px;padding:1px 6px;font-size:10px}.zRIAnq_badgeScheduled{color:var(--dsw-alias-text-tertiary)}.zRIAnq_badgeRunning{color:var(--dsw-alias-label-primary)}.zRIAnq_badgeDone{color:var(--dsw-alias-state-success-primary)}.zRIAnq_badgeFailed{color:var(--dsw-alias-label-error)}.zRIAnq_cancel{color:var(--dsw-alias-label-error);cursor:pointer;background:0 0;border:none;padding:0;font-size:11px}.zRIAnq_cancel:hover{text-decoration:underline}.zRIAnq_ctl{display:inline-flex;position:relative}.zRIAnq_ctlBtn{border:1px solid var(--dsw-alias-border-subtle);height:28px;color:var(--dsw-alias-text-primary);cursor:pointer;background:0 0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;display:inline-flex}.zRIAnq_ctlBtn:hover{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_ctlPop{background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-subtle);z-index:3000;border-radius:8px;width:248px;padding:12px;position:absolute;bottom:calc(100% + 8px);right:0;box-shadow:0 8px 24px #0000002e}.zRIAnq_pickerLabel{color:var(--dsw-alias-text-tertiary);margin-bottom:6px;font-size:11px;display:block}.zRIAnq_input{box-sizing:border-box;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-subtle);width:100%;color:var(--dsw-alias-text-primary);font:inherit;border-radius:6px;padding:6px 8px;font-size:12px}.zRIAnq_offpeak{width:100%;height:40px;color:var(--dsw-alias-label-primary);cursor:pointer;background:0 0;border:none;border-radius:10px;align-items:center;gap:8px;margin-top:8px;padding:0 8px 0 6px;font-family:inherit;font-size:13px;display:flex}.zRIAnq_offpeak:hover{background:var(--dsw-alias-interactive-bg-hover-solid)}.zRIAnq_offpeakOn{background:var(--dsw-alias-state-success-primary);color:#fff}.zRIAnq_offpeakOn:hover{background:var(--dsw-alias-state-success-primary)}.zRIAnq_pickerActions,.zRIAnq_confirmActions{justify-content:flex-end;gap:6px;margin-top:10px;display:flex}.zRIAnq_btn{border:1px solid var(--dsw-alias-border-subtle);color:var(--dsw-alias-text-primary);cursor:pointer;background:0 0;border-radius:6px;padding:4px 10px;font-size:12px}.zRIAnq_btn:hover{background:var(--dsw-alias-interactive-bg-hover)}.zRIAnq_btn:disabled{opacity:.5;cursor:not-allowed}.zRIAnq_btnPrimary{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);border-color:#0000}.zRIAnq_btnPrimary:hover{background:var(--dsw-alias-button-primary-hover)}.zRIAnq_confirmText{color:var(--dsw-alias-text-primary);font-size:12px;line-height:1.5}.zRIAnq_error{color:var(--dsw-alias-label-error);margin-top:8px;font-size:11px}@media (width<=1023px){.zRIAnq_dock{width:36px;left:10px}.zRIAnq_dockBtn{border-radius:50%;justify-content:center;width:36px;height:36px;padding:0}.zRIAnq_dockLabel,.zRIAnq_switch{display:none}}";
		const tagId = "@deepseek-ai/dsh-timer/index.module.css";
		if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
			const tag = document.createElement("style");
			tag.dataset.plugin = "@deepseek-ai/dsh-timer";
			tag.dataset.pluginCss = tagId;
			tag.textContent = css;
			document.head.appendChild(tag);
		}
		var index_module_css_default = {
			"switch": "zRIAnq_switch",
			"popHeadRight": "zRIAnq_popHeadRight",
			"badgeDone": "zRIAnq_badgeDone",
			"ctl": "zRIAnq_ctl",
			"clear": "zRIAnq_clear",
			"switchThumb": "zRIAnq_switchThumb",
			"pickerLabel": "zRIAnq_pickerLabel",
			"dock": "zRIAnq_dock",
			"rowMain": "zRIAnq_rowMain",
			"switchOn": "zRIAnq_switchOn",
			"dockLabel": "zRIAnq_dockLabel",
			"offpeakOn": "zRIAnq_offpeakOn",
			"dockBtn": "zRIAnq_dockBtn",
			"offpeak": "zRIAnq_offpeak",
			"row": "zRIAnq_row",
			"input": "zRIAnq_input",
			"error": "zRIAnq_error",
			"badgeScheduled": "zRIAnq_badgeScheduled",
			"pickerActions": "zRIAnq_pickerActions",
			"dockBtnOn": "zRIAnq_dockBtnOn",
			"badgeRunning": "zRIAnq_badgeRunning",
			"popTitle": "zRIAnq_popTitle",
			"rowText": "zRIAnq_rowText",
			"ctlPop": "zRIAnq_ctlPop",
			"cancel": "zRIAnq_cancel",
			"ctlBtn": "zRIAnq_ctlBtn",
			"rowSide": "zRIAnq_rowSide",
			"badge": "zRIAnq_badge",
			"confirmActions": "zRIAnq_confirmActions",
			"popHead": "zRIAnq_popHead",
			"btn": "zRIAnq_btn",
			"dockPanel": "zRIAnq_dockPanel",
			"popCount": "zRIAnq_popCount",
			"rowTime": "zRIAnq_rowTime",
			"confirmText": "zRIAnq_confirmText",
			"empty": "zRIAnq_empty",
			"btnPrimary": "zRIAnq_btnPrimary",
			"badgeFailed": "zRIAnq_badgeFailed"
		};
		//#endregion
		//#region lib/types/client/index.js
		/**
		* dsh-timer：定时计划任务。
		* 浏览器半：左侧栏「计划任务」开关 + 任务列，发送按钮旁「计划」时间框 + 错高峰。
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
			function ScheduledTasksDock() {
				const state = useStore();
				const [open, setOpen] = (0, react.useState)(false);
				(0, react.useEffect)(() => {
					if (!open) return;
					refresh();
					const id = setInterval(() => {
						refresh();
					}, 5e3);
					return () => clearInterval(id);
				}, [open]);
				const on = state.enabled;
				return (0, react_jsx_runtime.jsxs)("div", {
					className: index_module_css_default.dock,
					children: [open && on && (0, react_jsx_runtime.jsxs)("div", {
						className: index_module_css_default.dockPanel,
						children: [(0, react_jsx_runtime.jsxs)("div", {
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
						}), state.tasks.length === 0 ? (0, react_jsx_runtime.jsx)("div", {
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
						}, t.id))]
					}), (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: on ? `${index_module_css_default.dockBtn} ${index_module_css_default.dockBtnOn}` : index_module_css_default.dockBtn,
						title: "计划任务开关",
						onClick: () => {
							const next = !on;
							setEnabled(next);
							setOpen(next);
							if (next) refresh();
						},
						children: [
							(0, react_jsx_runtime.jsx)(ClockIcon, {}),
							(0, react_jsx_runtime.jsx)("span", {
								className: index_module_css_default.dockLabel,
								children: "计划任务"
							}),
							(0, react_jsx_runtime.jsx)("span", {
								className: on ? `${index_module_css_default.switch} ${index_module_css_default.switchOn}` : index_module_css_default.switch,
								children: (0, react_jsx_runtime.jsx)("span", { className: index_module_css_default.switchThumb })
							})
						]
					})]
				});
			}
			function ScheduleControl(props) {
				const state = useStore();
				const [open, setOpen] = (0, react.useState)(false);
				const [at, setAt] = (0, react.useState)(defaultLocalInput);
				const [confirming, setConfirming] = (0, react.useState)(false);
				const [error, setError] = (0, react.useState)("");
				const [offpeak, setOffpeak] = (0, react.useState)(false);
				const [savedAt, setSavedAt] = (0, react.useState)("");
				const input = typeof props.useInput === "function" ? props.useInput((s) => s) : null;
				const draft = input && typeof input.draft === "string" ? input.draft : "";
				const canSend = draft.trim() !== "" && at !== "";
				if (!state.enabled) return null;
				const atMs = at ? new Date(at).getTime() : 0;
				return (0, react_jsx_runtime.jsxs)("div", {
					className: index_module_css_default.ctl,
					children: [(0, react_jsx_runtime.jsx)("button", {
						className: index_module_css_default.ctlBtn,
						title: "计划发送",
						onClick: () => {
							const next = !open;
							if (next) {
								setAt(defaultLocalInput());
								setOffpeak(false);
								setSavedAt("");
							}
							setOpen(next);
							setConfirming(false);
							setError("");
						},
						children: "计划"
					}), open && (0, react_jsx_runtime.jsx)("div", {
						className: index_module_css_default.ctlPop,
						children: confirming ? (0, react_jsx_runtime.jsxs)("div", { children: [
							(0, react_jsx_runtime.jsxs)("div", {
								className: index_module_css_default.confirmText,
								children: [
									"该任务将以 full access 权限在 ",
									fmtTime(atMs),
									" 自动执行，确定？"
								]
							}),
							(0, react_jsx_runtime.jsxs)("div", {
								className: index_module_css_default.confirmActions,
								children: [(0, react_jsx_runtime.jsx)("button", {
									className: index_module_css_default.btn,
									onClick: () => setConfirming(false),
									children: "取消"
								}), (0, react_jsx_runtime.jsx)("button", {
									className: `${index_module_css_default.btn} ${index_module_css_default.btnPrimary}`,
									onClick: async () => {
										setError("");
										try {
											const r = await callRemote("schedule", draft, atMs, props.sessionId || "");
											if (r && r.ok) {
												if (props.inputActions && typeof props.inputActions.setDraft === "function") props.inputActions.setDraft("");
												setOpen(false);
												setConfirming(false);
												refresh();
											} else setError(r && r.error ? r.error : "计划失败");
										} catch (e) {
											setError("计划失败：" + (e instanceof Error ? e.message : String(e)));
										}
									},
									children: "确定计划"
								})]
							}),
							error !== "" && (0, react_jsx_runtime.jsx)("div", {
								className: index_module_css_default.error,
								children: error
							})
						] }) : (0, react_jsx_runtime.jsxs)("div", { children: [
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
								className: index_module_css_default.pickerActions,
								children: [(0, react_jsx_runtime.jsx)("button", {
									className: index_module_css_default.btn,
									onClick: () => setOpen(false),
									children: "取消"
								}), (0, react_jsx_runtime.jsx)("button", {
									className: `${index_module_css_default.btn} ${index_module_css_default.btnPrimary}`,
									disabled: !canSend,
									onClick: () => setConfirming(true),
									children: "计划发送"
								})]
							}),
							error !== "" && (0, react_jsx_runtime.jsx)("div", {
								className: index_module_css_default.error,
								children: error
							})
						] })
					})]
				});
			}
			slots.inject("shell.overlay", () => slots.register({
				name: "shell.overlay",
				id: "scheduled-tasks-dock",
				order: 100,
				label: "计划任务"
			}, () => (0, react_jsx_runtime.jsx)(ScheduledTasksDock, {})));
			slots.inject("conversation.input.right", () => slots.register({
				name: "conversation.input.right",
				id: "schedule-control",
				order: 100,
				label: "计划发送"
			}, (props) => (0, react_jsx_runtime.jsx)(ScheduleControl, { ...props })));
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map