# OpenVLA 公众号推文图片人工替换清单

将 `inject_article.js` 在微信公众号图文编辑器控制台运行并粘贴富文本后，请按编号依次点击正文中的灰色圆角占位图，替换为论文 PDF 对应高清截图：

| 占位编号 | 所在章节 | 对应论文原图位置 | 图注与裁剪建议 |
| --- | --- | --- | --- |
| `FIG_01` | `03 研究方法` 末尾 | 论文 **Figure 2**（第 4 页顶部） | OpenVLA 三段式模型架构图（Input Image + Language Instruction → DinoV2 & SigLIP + MLP Projector → Llama 2 7B → 7D Robot Action）。 |
| `FIG_02` | `04 研究应用与实践` → `4.1` 下方 | 论文 **Figure 3**（第 7 页）与 **Figure 4**（第 8 页） | WidowX（BridgeData V2）与 Google Robot 开箱即用多任务对比图（可截取汇总柱状图或拼合核心对比）。 |
| `FIG_03` | `04 研究应用与实践` → `4.2` 下方 | 论文 **Figure 5**（第 9 页） | Franka-Tabletop 与 Franka-DROID 新机器人构型及多目标语言接地微调对比图。 |

## 横版公众号封面

- 封面文件路径：`articles/M-02-openvla/assets/cover-wechat-landscape.png`
- 比例：`2.35:1`（`1344 × 572`，无文字横版封面，标题由微信公众号后台独立填写）
