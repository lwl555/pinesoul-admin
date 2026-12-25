# 青松分身 · 公网管理后台

- 新 GitHub 仓库：`lwl555/pinesoul-admin`（不复用老线 `lwl555/yimeng-admin`）
- 环境变量：在仓库 Settings → Secrets and variables → Actions → Variables 配置
  `VITE_SUPABASE_URL` 与 `VITE_SUPABASE_ANON_KEY`（仍指向共享 Supabase 项目）
- 云端只访问 `ps_*` 表/RPC 与 `ps-user-admin` / `ps-model-admin` / `ps-report`
- 邮箱域：`author@pinesoul.com` / `@phone.pinesoul.local` / `@id.pinesoul.local`
- 老线 `ym_*`、`ym_runtime_config` 门禁、`on_auth_user_created_ym` 触发器零改动
- 本地管理后台 `server/admin.py` 与 `server/static/admin.html` 零改动
