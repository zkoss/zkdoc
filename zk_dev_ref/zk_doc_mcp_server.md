# ZK Documentation MCP Server

An [MCP (Model Context Protocol) server](https://modelcontextprotocol.io/docs/learn/server-concepts) for the [ZK Framework documentation](https://github.com/zkoss/zkdoc) that provides semantic search, intelligent Q&A, and documentation indexing capabilities.

## Overview

This server integrates [Chroma](https://docs.trychroma.com/docs/overview/introduction) for vector-based semantic search and implements MCP tools for searching [ZK documentation](https://github.com/zkoss/zkdoc).

You can use this MCP server with any AI tool that supports MCP servers to:
- Retrieving specific documentation content
- Answering questions based on ZK documentation
- Managing documentation indices
- Submit your feedback aboutZK documentation

## Quick Start

### Prerequisites
Your environment should have the following installed:
- Python 3.10 or higher.
- `uv` package manager (https://docs.astral.sh/uv/) - optional but recommended
- **Git** (2.7 or higher) - Required for cloning ZK documentation from the Github repository

### Installation zk doc MCP server from PyPI

create a virtual environment of Python 3.10

```bash
uv venv --python 3.10
```

```bash
# Using uv (recommended)
uv pip install zk-doc-mcp-server
# This command installs the package into the currently active virtual environment.
```

List installed package to check

```bash
uv pip list
```

Upgrade it if you installed an older version

```bash
uv pip install --upgrade zk-doc-mcp-server
```

The package is available at [PyPI](https://pypi.org/project/zk-doc-mcp-server/)

### Initialize Documentation (Optional Setup)

After installation, you can optionally pre-index the ZK documentation for faster server startup:

```bash
uvx zk-doc-mcp-server init
```

This command:
1. **Clones/syncs** the documentation repository to `ZK_MCP_SRC_DIR`
2. **Pre-indexes** the documentation for semantic search

After running `init`, subsequent server startups can be immediately ready for doc search. Otherwise, you might need to wait for several minutes for background indexing.

**Check status or re-index after documentation updates:**

```bash
# Re-sync and re-index if documentation has changed
uvx zk-doc-mcp-server init

# Force complete re-clone and re-index
uvx zk-doc-mcp-server init --force
```
The server uses **incremental indexing** that automatically detects documentation changes and only re-indexes modified files, making updates fast and efficient.

**When to use init:**
- First-time setup
- After significant documentation updates
- When you want immediate search availability without waiting for background indexing

### Setup for AI Tool
Most AI tools support using an MCP server, please check their document to know how to configure it. Here we just give some examples.

**Using with Claude Code**

```bash
claude mcp add zk-doc -- uvx zk-doc-mcp-server@latest
```

**Using with Gemini CLI**

Add the MCP server to your Gemini configuration file (typically `~/.gemini/settings.json` or similar):

```json
{
  "mcpServers": {
    "zk-doc": {
      "command": "uvx",
      "args": ["zk-doc-mcp-server@latest"]
    }
  }
}
```

The `@latest` suffix makes `uvx` check PyPI for the newest release every time the server starts, even if you also installed the package with `uv tool install`.
If you already added the server without `@latest`, update its configuration; in Claude Code, run `claude mcp remove zk-doc` and then the `claude mcp add` command above. The first start after an upgrade may rebuild the search index, which takes a few minutes.

### Start using it
Ask your AI tool to search zk doc like:

```
Search the ZK doc for "what is desktop"
```

## MCP Tools

### search_zk_docs
Search ZK documentation for relevant content using semantic search.

**Parameters:**
- `query` (string, required): Search query
- `limit` (integer, optional, default: 5): Maximum results to return (1-20)
- `min_relevance` (number, optional, default: 0): Drop results whose `relevance_score` is below this value (0-1)
- `category` (string, optional): Keep only pages whose parent folder has this name, such as `zk_component_ref`; for a page in a subfolder, such as `zk_dev_ref/upgrade_tips/`, it is the subfolder name (`upgrade_tips`)

**Response:**

```json
{
  "indexing_status": "complete",
  "results": [
    {
      "content": "\n# Paging\n\n- Component Reference:\n  [Paging]...",
      "file_path": "/Users/you/.zk-doc-mcp/repo/zk_component_ref/tablet_devices/paging.md",
      "title": "Paging",
      "category": "",
      "relevance_score": 0.5692
    }
  ],
  "total_found": 1,
  "query_time_ms": 209
}
```

- `indexing_status`: Whether the documentation index is ready. While the index is still being built, the server returns `"in_progress"` (see below).
- `results`: Matching excerpts, most relevant first. Each item has `content`, `file_path` (the absolute path of the page in the local documentation copy, `ZK_MCP_SRC_DIR`), `title`, `category` (the `category` you passed in, or empty) and `relevance_score` (0 to 1, higher is more relevant).
- `total_found`: Number of results returned.
- `query_time_ms`: Time the search took, in milliseconds.
- `update_notice` (optional): Present only when a newer `zk-doc-mcp-server` release is on PyPI. It tells the user the new version and how to upgrade (see [Update Notice](#update-notice)). The field is absent when the server is up to date, and also when PyPI cannot be reached.

**Response while indexing is in progress:**

When the server has just started and the documentation is still being indexed, the search returns no results and asks you to try again:

```json
{
  "indexing_status": "in_progress",
  "message": "The documentation is currently being indexed. This may take up to 10 minutes. Please try your search again in a few moments. Do not restart the server as this will reset the indexing process.",
  "results": [],
  "total_found": 0,
  "query_time_ms": 0
}
```

Wait a few minutes and search again. Running `uvx zk-doc-mcp-server init` beforehand avoids this wait (see [Initialize Documentation](#initialize-documentation-optional-setup)). Do not restart the server while indexing is running, because that resets the indexing process.

### submit_feedback
Submit feedback about search results to improve documentation.

When search results don't meet user expectations, this tool captures feedback that helps the documentation team understand gaps and improve content.

**Parameters:**
- `query` (string, required): The search query that produced unsatisfactory results
- `results` (list, required): List of search results returned (each with title, file_path, content)
- `expected` (string, required): What the user expected to find
- `comments` (string, optional): Additional context about why results don't match

**Features:**
- Feedback is **always saved locally** to `~/.zk-doc-mcp/feedback/`
- Automatically **submitted as GitHub issue** to https://github.com/zkoss/zkdoc/issues
- **Non-blocking operation** - returns immediately while GitHub submission happens in background
- **Graceful fallback** - feedback is preserved locally if network fails

**Response:**

```json
{
  "success": true,
  "feedback_id": "feedback_20250114_a7k9m2x8",
  "local_path": "/home/user/.zk-doc-mcp/feedback/feedback_20250114_a7k9m2x8.json",
  "github_issue_url": "https://github.com/zkoss/zkdoc/issues/456",
  "message": "Feedback saved and submitted to https://github.com/zkoss/zkdoc/issues/456"
}
```

### show_settings
Display all configuration settings for the ZK Doc MCP Server.

This tool enables you to inspect the current server configuration, including all environment variables and their effective values. It's useful for debugging, configuration verification, and discovering available settings.

**Parameters:**
None - this tool takes no parameters.

**Response:**

```json
{
  "settings": [
    {
      "key": "ZK_MCP_SRC_DIR",
      "description": "Documentation source directory (Git repo or local docs)",
      "default_value": "/Users/you/.zk-doc-mcp/repo",
      "current_value": "/Users/you/.zk-doc-mcp/repo",
      "type": "string"
    },
    {
      "key": "ZK_MCP_LOG_LEVEL",
      "description": "Logging level (DEBUG, INFO, WARNING, ERROR, CRITICAL)",
      "default_value": "INFO",
      "current_value": "DEBUG",
      "type": "enum",
      "enum_values": ["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"]
    }
  ],
  "summary": {
    "total_settings": 11,
    "configured_settings": 1,
    "default_settings": 10
  }
}
```

The example shows two of the 11 settings. Each entry in `settings` has:
- `key`: The environment variable name
- `description`: What the setting controls
- `default_value` and `current_value`: The built-in default and the value in effect; they differ when you set the environment variable
- `type`: `string`, `boolean`, `integer` or `enum`; `enum` settings also list their `enum_values`

`summary.configured_settings` counts the settings whose current value differs from the default.

The response also has a `version` block:

```json
"version": {
  "current": "0.11.0",
  "latest": "0.11.0",
  "update_notice": null
}
```

- `current`: The version of the running server.
- `latest`: The newest version on PyPI that the server found when it started, or `null` if the check has not finished or PyPI could not be reached.
- `update_notice`: The same message that search responses carry (see [Update Notice](#update-notice)), or `null` when the server is up to date.

**Usage in Claude Code:**

```
Show me the current ZK doc MCP server settings
```

**Usage in Gemini CLI:**

```
Use the show_settings tool from zk-doc server
```

**Common use cases:**
- Verify that Git synchronization is enabled/disabled
- Check which documentation branch is being used
- Confirm the vector database location
- Debug configuration issues
- Discover available configuration options

### Update Notice

MCP has no way to push a message to the user, so the server checks PyPI once when it starts, in the background, with a 2-second timeout. If a newer release exists, the server adds an `update_notice` field to `search_zk_docs` responses and a `version.update_notice` value to `show_settings` responses. The AI assistant reads the field and can pass the upgrade message on. The check runs only at startup, so restart the server after you upgrade to clear the notice.

## Configuration

The MCP server behavior can be customized using environment variables. These settings control documentation sources, indexing, and Git integration.

### Available Settings

The server provides the following configurable settings:

| Setting                          | Default                              | Description                                                         |
|----------------------------------|--------------------------------------|---------------------------------------------------------------------|
| `ZK_MCP_SRC_DIR`                 | `~/.zk-doc-mcp/repo`                 | Documentation source directory (Git repo or local docs)             |
| `ZK_MCP_VECTOR_DB_DIR`           | `~/.zk-doc-mcp/chroma_db`            | Vector database directory for storing embeddings and search indices |
| `ZK_MCP_FORCE_REINDEX`           | `false`                              | Force re-indexing of documentation on startup                       |
| `ZK_MCP_LOG_LEVEL`               | `INFO`                               | Logging level (DEBUG, INFO, WARNING, ERROR, CRITICAL)               |
| `ZK_MCP_USE_GIT`                 | `true`                               | Enable Git synchronization for documentation                        |
| `ZK_MCP_CLONE_METHOD`            | `https`                              | Git clone method (`https` or `ssh`)                                 |
| `ZK_MCP_REPO_URL`                | `https://github.com/zkoss/zkdoc.git` | Repository URL to clone documentation from                          |
| `ZK_MCP_GIT_BRANCH`              | `master`                             | Git branch to pull documentation from                               |
| `ZK_MCP_FEEDBACK_ENABLED`        | `true`                               | Enable feedback collection for search improvements                  |
| `ZK_MCP_FEEDBACK_RETENTION_DAYS` | `90`                                 | Days to retain local feedback files                                 |
| `ZK_MCP_FEEDBACK_GITHUB_REPO`    | `zkoss/zkdoc`                        | GitHub repository for feedback issues (built-in)                    |

### Example Usages

#### Example: Using SSH for Git Clone

To clone the documentation repository using SSH instead of HTTPS:

```bash
export ZK_MCP_CLONE_METHOD=ssh
export ZK_MCP_USE_GIT=true
uv run python3 -m ZK_MCP_mcp
```

**Prerequisites for SSH:**
- SSH key configured and added to ssh-agent
- SSH key authorized on GitHub (or your Git hosting service)

#### Example: Using a Custom Documentation Directory

If you have clone zk doc repository beofre, you can configure the MCP server to use your local docs instead of cloning from Git:

```bash
# Disable Git sync and point to local directory
export ZK_MCP_USE_GIT=false
export ZK_MCP_SRC_DIR=/path/to/local/docs
uv run python3 -m ZK_MCP_mcp
```

#### Example: Force Re-indexing Documentation

To rebuild the vector search index from scratch:

```bash
export ZK_MCP_FORCE_REINDEX=true
uv run python3 -m ZK_MCP_mcp
```

After re-indexing completes, the server will run normally with the updated index.

### Configuration Verification

Use the `show_settings` tool to verify your configuration is what you expect.

## License

MIT License

# AI Usage Clarification
ZK framework does not include any built-in AI features, nor does it send your data to any AI service. Our MCP server simply provides structured access to ZK documentation, so that your own AI model chosen and hosted by you can retrieve relevant information. Using the MCP server does not constitute the use of AI within ZK itself, and ZK does not process, store, or transmit any prompts or model outputs.