# Flagwatch Action

> **CI-first visibility into feature flags and conditional code paths**  
> Detect unused, missing, and misleading flags before they turn into dead code or risky releases.

[![GitHub Marketplace](https://img.shields.io/badge/GitHub-Marketplace-blue.svg)](https://github.com/marketplace/actions/flagwatch)

## Usage

```yaml
- name: Flagwatch
  uses: dxmari/flagwatch-action@v1
```

### With Configuration

```yaml
- name: Flagwatch
  uses: dxmari/flagwatch-action@v1
  with:
    config: './flagwatch.config.json'
    ignore: 'tests dist'
```

## What It Does

Flagwatch statically analyzes your codebase to detect:
- Unused flags (never enabled anywhere)
- Missing flags (referenced but undefined)
- Dead conditionals (always true or always false)

## When Should You Use This?

Use this tool if:
- Your repo runs CI on every PR
- You want automated guardrails, not manual checks
- You prefer visibility before enforcement

## Requirements

- Node.js 18+ (automatically provided by the action)
- TypeScript/JavaScript source files

## Examples

### Basic Usage

```yaml
name: CI

on: [push, pull_request]

jobs:
  flagwatch:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Flagwatch
        uses: dxmari/flagwatch-action@v1
```

## Learn More

- [Flagwatch Documentation](https://github.com/dxmari/flagwatch)
- [npm Package](https://www.npmjs.com/package/flagwatch)

## License

MIT

