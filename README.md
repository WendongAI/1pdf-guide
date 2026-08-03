<p align="center">
  <img src="assets/1pdf-guide-banner.png" alt="1PDF Guide — practical PDF workflows with privacy-first tools" width="100%">
</p>

<p align="center">
  <a href="https://1pdf.best"><img alt="Website" src="https://img.shields.io/badge/use_1PDF-1pdf.best-6d28d9"></a>
  <img alt="PDF tools documented" src="https://img.shields.io/badge/PDF_tools-86-4f46e5">
  <a href="https://www.npmjs.com/package/onepdf-mcp-server"><img alt="1PDF MCP Server on npm" src="https://img.shields.io/npm/v/onepdf-mcp-server?label=MCP%20server&color=7c3aed"></a>
  <img alt="Original files stay local for browser tools" src="https://img.shields.io/badge/browser_tools-local_processing-059669">
  <a href="LICENSE"><img alt="Documentation license" src="https://img.shields.io/badge/docs_license-CC_BY_4.0-2563eb"></a>
</p>

<p align="center">
  <strong>A practical, open handbook for solving everyday PDF tasks with 1PDF.</strong><br>
  Merge, split, convert, edit, OCR, sign, compare, and understand PDFs without installing software.
</p>

<p align="center">
  <a href="https://1pdf.best">Open 1PDF</a>
  ·
  <a href="docs/tool-catalog.md">Browse all tools</a>
  ·
  <a href="docs/getting-started.md">Get started</a>
  ·
  <a href="docs/mcp-server.md">Use with AI tools</a>
  ·
  <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://github.com/WendongAI/1pdf-guide/stargazers"><strong>⭐ Star this guide if it saves you time — it helps more people discover privacy-first PDF workflows.</strong></a>
</p>

## Choose your path

| I want to… | Best starting point | What happens to my files? |
| --- | --- | --- |
| Use a PDF tool in my browser | [Open 1PDF](https://1pdf.best) | Original files stay in the browser for local tools |
| Give my AI assistant PDF capabilities | [Install the 1PDF MCP server](#30-second-ai-setup) | The MCP server works with files at paths you explicitly provide |

### 30-second AI setup

<p align="center">
  <img src="assets/mcp-quickstart.png" alt="Install 1PDF MCP in Codex and merge PDFs with natural language" width="100%">
</p>

```bash
codex mcp add 1pdf -- npx -y onepdf-mcp-server
```

Restart Codex and ask: `Use 1PDF to merge cover.pdf and report.pdf into final-report.pdf.`

Using Claude Code instead? Run `claude mcp add 1pdf -- npx -y onepdf-mcp-server`.

> [!IMPORTANT]
> This repository contains open documentation, workflow recipes, and public tool metadata for
> [1PDF](https://1pdf.best). It does **not** contain the source code of the 1PDF web application.
> The documentation is openly licensed; the hosted application is a separate product.

## Why this handbook exists

PDF work is rarely just “edit a file.” People need to prepare a document for email, extract a
few pages for a client, make a scan searchable, remove private metadata, or turn several formats
into one reliable PDF. This repository organizes those jobs into reproducible, human-readable
workflows.

- **Start from the task, not the feature name.** Each recipe explains the goal, inputs, steps,
  output, and privacy boundary.
- **Use direct links.** Every catalog entry opens the relevant tool instead of a generic homepage.
- **Know where processing happens.** Browser tools process original files locally. AI tools keep
  the original PDF local but send extracted text and the instruction after an explicit action.
- **Improve the guide together.** Corrections, clearer recipes, translations, and accessibility
  improvements are welcome.

## Browser quick start

1. Pick a workflow below or search the [complete tool catalog](docs/tool-catalog.md).
2. Open the linked 1PDF tool and choose the required local file or files.
3. Review the options, run the task, and download the result.

No account is required for the local browser tools.

## Use 1PDF inside AI tools

The separate open-source
[`onepdf-mcp-server`](https://github.com/WendongAI/onepdf-mcp-server) gives ChatGPT desktop,
Codex, Claude, Cursor, and other MCP clients **97 PDF operations** through natural language.

Install it in Codex:

```bash
codex mcp add 1pdf -- npx -y onepdf-mcp-server
```

Or in Claude Code:

```bash
claude mcp add 1pdf -- npx -y onepdf-mcp-server
```

Restart the AI client, then ask it to verify the connection:

```text
Use the 1PDF system_status tool and tell me which PDF capabilities are available.
```

Now use normal instructions with explicit local paths:

```text
Use 1PDF to merge /Users/me/Documents/cover.pdf and
/Users/me/Documents/report.pdf in that order. Save the result as
/Users/me/Documents/final-report.pdf and report the exact output path.
```

Other examples:

```text
Use 1PDF to extract pages 2-5 from contract.pdf.
Use 1PDF to search handbook.pdf for "cancellation policy" and include page numbers.
Use 1PDF to remove metadata and annotations from public-copy.pdf.
Use 1PDF to compare proposal-v1.pdf with proposal-v2.pdf.
```

Read the [complete AI client guide](docs/mcp-server.md) for ChatGPT desktop, Claude Desktop,
Cursor, output paths, troubleshooting, and the difference between local PDF processing and
information returned to an AI model.

## Popular workflows

| Goal | Start here | Processing |
| --- | --- | --- |
| Combine several PDFs | [Merge PDF](https://1pdf.best/merge-pdf) | Local browser |
| Make a PDF smaller | [Compress PDF](https://1pdf.best/compress-pdf) | Local browser |
| Save selected pages | [Extract Pages](https://1pdf.best/extract-pages) | Local browser |
| Make a scan searchable | [OCR PDF](https://1pdf.best/ocr-pdf) | Local browser |
| Add a handwritten signature | [Sign PDF](https://1pdf.best/sign-pdf) | Local browser |
| Permanently hide sensitive text | [Redact PDF](https://1pdf.best/redact-pdf) | Local browser |
| Find visual changes between files | [Compare PDFs](https://1pdf.best/compare-pdfs) | Local browser |
| Summarize a long document | [AI Summarize](https://1pdf.best/ai-summarize) | Local extraction + opt-in AI |

## Tool coverage

The current public catalog contains **82 local browser tools** and **4 opt-in AI tools**.

| Category | Tools | Examples |
| --- | ---: | --- |
| Organize PDF | 19 | Merge, split, reorder, booklet, compare |
| Edit PDF | 33 | Watermark, compress, sign, OCR, redact |
| Convert to PDF | 16 | Images, Markdown, HTML, email, RTF |
| Convert from PDF | 14 | JPG, PNG, text, tables, Markdown |
| AI PDF tools | 4 | Summarize, chat, extract, translate |

See the [complete catalog with direct links](docs/tool-catalog.md) or use the machine-readable
[`data/tools.json`](data/tools.json).

## Practical recipes

- [Merge PDFs in a chosen order](docs/recipes/merge-pdfs.md)
- [Compress a PDF for email](docs/recipes/compress-for-email.md)
- [Split or extract selected pages](docs/recipes/split-and-extract-pages.md)
- [Make a scanned PDF searchable with OCR](docs/recipes/ocr-scanned-pdf.md)
- [Sign a PDF with a handwritten signature](docs/recipes/sign-a-pdf.md)
- [Redact and sanitize a PDF before sharing](docs/recipes/redact-and-sanitize.md)
- [Convert images to PDF and PDF pages to images](docs/recipes/convert-images-and-pdf.md)
- [Compare two versions of a PDF](docs/recipes/compare-pdf-versions.md)
- [Summarize a long PDF with AI](docs/recipes/summarize-a-pdf.md)
- [Prepare a clean PDF for external sharing](docs/recipes/prepare-for-sharing.md)

## Privacy model

“Privacy-first” should describe a verifiable data flow, not a vague promise.

| Workflow | Original PDF | Data sent off the device |
| --- | --- | --- |
| Local browser tools | Remains in the browser | None for document processing |
| AI PDF tools | Remains in the browser | Extracted text, the instruction, and limited chat context after the user starts the task |

Read [How 1PDF handles files](docs/privacy-model.md) before using AI with confidential,
regulated, medical, legal, or financial documents.

## Contributing

The fastest ways to help are:

- correct an inaccurate step or broken link;
- add a useful PDF workflow with a reproducible example;
- improve accessibility or plain-language explanations;
- translate an existing guide;
- request documentation for a missing use case.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the
[community code of conduct](CODE_OF_CONDUCT.md) before opening a pull request. Product bugs and
feature requests can be reported through GitHub Issues; do not post confidential documents or
security details publicly. Planned handbook improvements are listed in [ROADMAP.md](ROADMAP.md).

If this handbook saves you time, star the repository to find it again and follow new recipes.

## License and product boundary

Documentation and public metadata in this repository are licensed under
[Creative Commons Attribution 4.0 International](LICENSE).

The license covers the contents of this repository only. It does not grant rights to the source
code of the hosted 1PDF application, which is not included here, or to the 1PDF name and visual
identity.
