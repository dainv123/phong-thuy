# Phong Thủy

Ứng dụng tĩnh (tiếng Việt): **Bát Trạch** (quái mệnh + 8 hướng) và **Huyền Không phi tinh** (vận + hướng → 9 cung).

- Engine: [`@nhatnguyet/fengshui@0.4.0`](https://www.npmjs.com/package/@nhatnguyet/fengshui) (pin; ESM trên jsDelivr)
- Quái mệnh: năm quay tại **Tết VN** (UTC+7)
- Vận / lưu niên: năm tính từ **Lập Xuân**
- Deploy: Cloudflare Workers Assets (`wrangler.toml` → `[assets] directory = "."`)

## Local

```bash
npm install
npm run preview    # http://localhost:4173
npm run smoke      # golden fixtures
npx wrangler deploy --dry-run
```

## Cấu trúc

```
index.html
css/tokens.css
css/app.css
js/app.js
assets/
docs/school.md
tests/fixtures/
scripts/smoke.mjs
wrangler.toml
_headers
.assetsignore
```

Chi tiết trường phái: [docs/school.md](./docs/school.md).
