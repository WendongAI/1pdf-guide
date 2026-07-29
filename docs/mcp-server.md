# Use 1PDF workflows through MCP

[`onepdf-mcp-server`](https://github.com/WendongAI/onepdf-mcp-server) is a separate public project
that exposes PDF workflows to Model Context Protocol clients. This guide documents the public
installation path; the MCP package source is maintained in its own repository.

## Requirements

- Node.js 18 or later;
- an MCP-compatible client;
- local filesystem access to the PDF files you want to process.

## Codex

```bash
codex mcp add 1pdf -- npx -y onepdf-mcp-server
```

## Claude Code

```bash
claude mcp add 1pdf -- npx -y onepdf-mcp-server
```

## Generic MCP configuration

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

Restart the client after changing its MCP configuration.

## Example requests

- “Merge `cover.pdf` and `report.pdf` in that order.”
- “Extract pages 2 through 5 from `contract.pdf`.”
- “Remove metadata from `public-copy.pdf`.”
- “Convert every page of `slides.pdf` to PNG.”

Always verify the output path and open the result before replacing the original.

## Security notes

- Use trusted local paths and review any filesystem permission prompt.
- Do not paste API keys or credentials into prompts.
- Keep an untouched original when running destructive workflows.
- Review the separate MCP repository’s README and release notes before installation.

## More information

- [MCP package on npm](https://www.npmjs.com/package/onepdf-mcp-server)
- [MCP source repository](https://github.com/WendongAI/onepdf-mcp-server)
- [1PDF MCP guide](https://1pdf.best/mcp)

