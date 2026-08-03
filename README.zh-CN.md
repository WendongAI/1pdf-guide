<p align="center">
  <img src="assets/1pdf-guide-banner.png" alt="1PDF Guide — 隐私优先的 PDF 实用工作流" width="100%">
</p>

<p align="center">
  <strong>一份开放的 1PDF 使用手册，帮助你完成常见 PDF 任务。</strong><br>
  无需安装软件，即可合并、拆分、转换、编辑、OCR、签名、对比和理解 PDF。
</p>

<p align="center">
  <a href="https://1pdf.best">打开 1PDF</a>
  ·
  <a href="docs/tool-catalog.md">浏览全部工具</a>
  ·
  <a href="docs/mcp-server.md">在 AI 工具中使用</a>
  ·
  <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/WendongAI/1pdf-guide/stargazers"><strong>⭐ 如果这份指南节省了你的时间，欢迎点个 Star，让更多人发现隐私优先的 PDF 工作流。</strong></a>
</p>

## 选择你的使用方式

| 我想要…… | 从这里开始 | 文件如何处理？ |
| --- | --- | --- |
| 在浏览器里处理 PDF | [打开 1PDF](https://1pdf.best/zh-cn) | 本地工具的原始文件保留在浏览器中 |
| 让 AI 助手获得 PDF 能力 | [安装 1PDF MCP Server](#30-秒接入-ai) | MCP Server 只处理你明确提供路径的文件 |

### 30 秒接入 AI

<p align="center">
  <img src="assets/mcp-quickstart.png" alt="在 Codex 中安装 1PDF MCP 并通过自然语言合并 PDF" width="100%">
</p>

```bash
codex mcp add 1pdf -- npx -y onepdf-mcp-server
```

重启 Codex，然后输入：`请用 1PDF 将 cover.pdf 和 report.pdf 合并为 final-report.pdf。`

如果使用 Claude Code，运行 `claude mcp add 1pdf -- npx -y onepdf-mcp-server`。

> [!IMPORTANT]
> 本仓库只包含 [1PDF](https://1pdf.best) 的开放文档、工作流教程和公开工具元数据，
> **不包含 1PDF 网站应用的源代码**。本仓库内容采用开放许可，线上应用是独立产品。

## 为什么建立这个仓库

真实的 PDF 需求通常不是简单的“编辑文件”，而是把文档压缩到邮件大小、提取部分页面、
让扫描件可搜索、删除隐私元数据，或者把不同格式整理成可靠的 PDF。本仓库把这些需求
整理成可以重复操作的具体流程。

- 从任务出发，而不是只罗列功能名称。
- 每个工具提供直达链接，不让用户重新寻找入口。
- 明确说明处理发生在哪里，以及哪些数据可能离开设备。
- 接受教程修正、翻译、无障碍改进和新工作流建议。

## 浏览器工具快速开始

1. 从下方教程中选择任务，或者打开[完整工具目录](docs/tool-catalog.md)。
2. 进入对应的 1PDF 工具，选择本地文件并设置参数。
3. 执行任务并下载结果。

本地浏览器工具无需注册账号。

## 在 ChatGPT、Codex、Claude 和 Cursor 中使用

独立开源项目
[`onepdf-mcp-server`](https://github.com/WendongAI/onepdf-mcp-server)
通过 MCP 向 ChatGPT 桌面版、Codex、Claude、Cursor 等 AI 客户端提供
**97 个 PDF 操作**。

Codex 安装：

```bash
codex mcp add 1pdf -- npx -y onepdf-mcp-server
```

Claude Code 安装：

```bash
claude mcp add 1pdf -- npx -y onepdf-mcp-server
```

重启 AI 客户端后，先确认连接：

```text
请调用 1PDF 的 system_status 工具，告诉我当前有哪些 PDF 能力可用。
```

然后可以直接使用自然语言：

```text
请用 1PDF 按顺序合并 /Users/me/Documents/cover.pdf 和
/Users/me/Documents/report.pdf，把结果保存为
/Users/me/Documents/final-report.pdf，并告诉我准确的输出路径。
```

还可以要求 AI 提取指定页面、搜索 PDF、删除元数据、转换格式或对比两个版本。完整的
客户端配置、Prompt 示例、输出位置、故障排查和隐私边界请查看
[MCP 使用指南](docs/mcp-server.md)。

## 当前覆盖范围

目前公开目录包括 **82 个本地浏览器工具**和 **4 个需要用户主动触发的 AI 工具**：

| 分类 | 数量 | 示例 |
| --- | ---: | --- |
| Organize PDF | 19 | 合并、拆分、重排、小册子、对比 |
| Edit PDF | 33 | 水印、压缩、签名、OCR、脱敏 |
| Convert to PDF | 16 | 图片、Markdown、HTML、邮件、RTF |
| Convert from PDF | 14 | JPG、PNG、文本、表格、Markdown |
| AI PDF Tools | 4 | 摘要、问答、信息提取、翻译 |

请查看[完整工具目录](docs/tool-catalog.md)和机器可读的
[`data/tools.json`](data/tools.json)。

## 隐私边界

| 工作流 | 原始 PDF | 会发送到设备外的数据 |
| --- | --- | --- |
| 本地浏览器工具 | 保留在浏览器中 | 文档处理不发送文件 |
| AI PDF 工具 | 保留在浏览器中 | 用户主动运行后发送提取文本、指令和有限对话上下文 |

处理机密、受监管、医疗、法律或财务文件之前，请阅读
[文件处理与隐私说明](docs/privacy-model.md)。

## 参与贡献

欢迎修正错误步骤或失效链接、增加实用工作流、改善可访问性、翻译教程，以及提出新的
文档需求。提交 Pull Request 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

如果这份手册对你有帮助，可以 Star 本仓库，方便以后找到并关注新教程。

## 许可与产品边界

本仓库中的文档和公开元数据采用
[Creative Commons Attribution 4.0 International](LICENSE) 许可。

该许可只覆盖本仓库内容，不包含未在此公开的 1PDF 网站应用源码，也不授予对 1PDF
名称和视觉标识的使用权。
