# MCP server for AI agents

The MCP SDK (`@modelcontextprotocol/sdk@1.32.1`) is an optional peer dependency; development installs include it. Zod remains in the core for annotation contracts.

The optional `eu-einvoice-canonical/mcp` entry point and `einvoice mcp` run a [Model Context Protocol](https://modelcontextprotocol.io) server on stdio, so an AI agent can read and check e-invoices with the same code as the CLI.

| Tool | What it does |
|---|---|
| `detect_invoice_format` | Unwraps the file and names the format of each document |
| `convert_invoice` | Canonical JSON, optionally with validation, line relations and provenance |
| `validate_invoice` | Parse, schema, EN 16931, profile and signature results with every finding |
| `explain_finding` | Plain-language explanation of a totals rule (BR-CO-10 to BR-CO-16) |
| `list_formats` | The format registry |

Resources: `einvoice://formats` and the JSON Schemas (`einvoice://schemas/canonical-invoice.v1`, `einvoice://schemas/convert-result.v1`).

Safety: tools read files only inside the directories given with `--allow-dir` (symlinks resolved); without it they accept inline XML or base64 only. The server makes no network calls. Long base64 attachments and oversized results are shortened in what the model sees, and every tool that reads an invoice tells the model that invoice text is untrusted data.

Claude Desktop (`claude_desktop_config.json`) or Claude Code (`.mcp.json`):

```json
{
  "mcpServers": {
    "einvoice": {
      "command": "/path/to/einvoice",
      "args": ["mcp", "--allow-dir", "/Users/me/Invoices"]
    }
  }
}
```
