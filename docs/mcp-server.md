# Use 1PDF inside ChatGPT, Codex, Claude, Cursor, and other AI tools

[`onepdf-mcp-server`](https://github.com/WendongAI/onepdf-mcp-server) gives MCP-compatible AI
clients 97 PDF operations through natural-language instructions. The MCP process reads and writes
files on your computer, while the AI client decides which 1PDF tool to call.

The MCP package is a separate open-source project. This handbook documents how to install and use
it; the package source is maintained in its own repository.

## How it works

```text
Your instruction
      ↓
AI client chooses a 1PDF MCP tool
      ↓
onepdf-mcp-server processes the local file
      ↓
The result is written to disk
      ↓
The AI client reports the output path
```

For most editing and conversion tasks, the MCP process performs the document operation locally.
When you ask the AI to read, search, summarize, or reason about extracted text, that text can be
returned to the AI client and enter the model context. See [Privacy and AI context](#privacy-and-ai-context).

## Requirements

- Node.js 18 or later;
- an MCP-compatible client;
- local filesystem access to the PDF files you want to process.

## Install in Codex

```bash
codex mcp add 1pdf -- npx -y onepdf-mcp-server
```

Verify the registration:

```bash
codex mcp list
```

Restart Codex after installation.

## Install in ChatGPT desktop

ChatGPT desktop and local Codex clients can share the same MCP configuration:

1. Open **Settings → MCP servers**.
2. Select **Add server**.
3. Name it `1pdf` and choose **STDIO**.
4. Set the command to `npx -y onepdf-mcp-server`.
5. Save and restart the app.

You can then type `/mcp` in the composer to confirm that 1PDF is connected. ChatGPT on the web
does not read MCP configuration from your computer; use the desktop app for this local server.

## Install in Claude Code

```bash
claude mcp add 1pdf -- npx -y onepdf-mcp-server
```

Restart Claude Code after installation.

## Install in Claude Desktop

Add this server to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "1pdf": {
      "command": "npx",
      "args": ["-y", "onepdf-mcp-server"]
    }
  }
}
```

Restart Claude Desktop after saving the configuration.

## Install in Cursor

Create `.cursor/mcp.json` inside a project, or `~/.cursor/mcp.json` to make 1PDF available in
every project:

```json
{
  "mcpServers": {
    "1pdf": {
      "command": "npx",
      "args": ["-y", "onepdf-mcp-server"]
    }
  }
}
```

Restart Cursor, open **Available Tools**, and confirm that the 1PDF tools are enabled. Cursor Agent
will choose relevant MCP tools from chat instructions and normally asks you to approve the call.

## Install in another MCP client

Open the client’s MCP settings and add:

```text
Command: npx
Arguments: -y, onepdf-mcp-server
```

If the client accepts JSON, use the generic configuration shown above.

## Verify the connection first

Ask the AI client:

```text
Use the 1PDF system_status tool. Report the installed version, available core PDF tools,
optional dependencies, and any capabilities that are currently unavailable.
```

`system_status` is especially useful before Office, MOBI, DjVu, XPS, Ghostscript, or PDF/A
workflows that can require optional local programs.

## Your first real workflow

Use absolute paths so the MCP process can find the files reliably:

```text
Use 1PDF to merge these files in order:
1. /Users/me/Documents/cover.pdf
2. /Users/me/Documents/report.pdf

Save the result to /Users/me/Documents/final-report.pdf.
Do not overwrite either original. Report the exact output path when finished.
```

The AI client should call the `merge` tool, pass the two paths in order, and return the new file
path. Open the output and verify the page count and order.

## Copyable prompt examples

### Organize and edit

```text
Use 1PDF to extract pages 2-5 from /Users/me/Documents/contract.pdf.
Save a new file next to the original and tell me its path.
```

```text
Use 1PDF to remove metadata, annotations, and embedded attachments from
/Users/me/Documents/public-copy.pdf. Keep the original unchanged.
```

```text
Use 1PDF to add a CONFIDENTIAL watermark to every page of
/Users/me/Documents/draft.pdf.
```

### Convert files

```text
Use 1PDF to convert every page of /Users/me/Documents/slides.pdf to PNG.
Save the images in /Users/me/Documents/slides-images/.
```

```text
Use 1PDF to combine all JPG and PNG files in /Users/me/Documents/receipts/
into one PDF ordered by filename.
```

### Read and search a PDF

```text
Use 1PDF to search /Users/me/Documents/handbook.pdf for "cancellation policy".
Return the matching page numbers and short surrounding snippets.
```

```text
Use 1PDF to read pages 10-15 of /Users/me/Documents/report.pdf.
Summarize only those pages and separate facts from your interpretation.
```

Text returned by reading and search tools becomes available to the AI client. Do not use these
prompts with document text that your AI provider is not permitted to receive.

### Compare and prepare for sharing

```text
Use 1PDF to compare /Users/me/Documents/proposal-v1.pdf with
/Users/me/Documents/proposal-v2.pdf. Summarize the page-count, text, and page-size differences.
```

```text
Use 1PDF to sanitize /Users/me/Documents/release.pdf, remove its metadata,
and save the result as /Users/me/Documents/release-clean.pdf.
```

## File and output paths

- Prefer absolute paths such as `/Users/me/Documents/report.pdf`.
- Quote or clearly delimit paths containing spaces.
- Ask the AI not to overwrite the original.
- Set an explicit output path when the result location matters.
- Without an output path, most tools save beside the input with a descriptive suffix.
- For image exports, specify an output directory.
- Ask the AI to report the exact output path and open the file yourself before distribution.

## Privacy and AI context

MCP runs locally, but the surrounding AI client may use a remote model:

| Information | Where it goes |
| --- | --- |
| Local file contents during merge, split, conversion, or editing | Processed by the local MCP tool |
| Your prompt and file paths | Visible to the AI client and potentially its model provider |
| Text returned by PDF read, search, table, or analysis tools | Enters the AI client context and may be sent to its model provider |
| Generated output file | Written to the requested local path |

Use local transformation tools for sensitive files only when the AI client’s own privacy policy,
workspace permissions, and model configuration are acceptable. Do not assume “local MCP” means
the AI conversation is also fully local.

## Troubleshooting

### The AI cannot see 1PDF tools

1. Restart the AI client.
2. Confirm Node.js 18 or later is installed.
3. Run `codex mcp list` or check the client’s MCP server list.
4. Re-run the installation command.

### File not found

Use an absolute path and confirm that the AI client has permission to access that directory.
Avoid shell aliases such as `~` when the client does not expand them.

### A capability reports `MISSING_DEPENDENCY`

Ask 1PDF to call `system_status`. Install the optional local program described by the status
result, restart the client, and check again.

### The result path is unclear

Ask:

```text
Do not run the operation again. Report the exact output path from the last 1PDF tool result.
```

Always verify the output path and open the result before replacing the original.

## Security checklist

- Use trusted local paths and review any filesystem permission prompt.
- Do not paste API keys or credentials into prompts.
- Keep an untouched original when running destructive workflows.
- Review text before allowing it to enter a remote model context.
- Review the separate MCP repository’s README and release notes before installation.

## More information

- [MCP package on npm](https://www.npmjs.com/package/onepdf-mcp-server)
- [MCP source repository](https://github.com/WendongAI/onepdf-mcp-server)
- [1PDF MCP guide](https://1pdf.best/mcp)
- [OpenAI MCP documentation](https://developers.openai.com/codex/mcp/)
- [Claude Code MCP documentation](https://docs.anthropic.com/en/docs/claude-code/mcp)
- [Cursor MCP documentation](https://docs.cursor.com/context/model-context-protocol)
