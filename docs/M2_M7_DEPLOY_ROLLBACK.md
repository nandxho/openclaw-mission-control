# Deploy / Rollback (M2-M7)
- Deploy: npm ci && npm run build && npm run start
- Health: /api/health, /api/health/liveness, /api/health/readiness
- Rollback: revert previous commit and redeploy
- Zeabur: keep service private in VPC, expose only required ingress.
