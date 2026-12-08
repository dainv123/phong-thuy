# Cloudflare deploy

`wrangler.toml`:

```toml
name = "phong-thuy"
compatibility_date = "2025-12-01"

[assets]
directory = "."
```

Workers Builds:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Deploy command | `npx wrangler deploy` hoặc `npm run deploy` |

Không dùng `pages_build_output_dir` nếu lệnh deploy là `wrangler deploy`.

Local:

```bash
npm run preview
npx wrangler deploy --dry-run
```
