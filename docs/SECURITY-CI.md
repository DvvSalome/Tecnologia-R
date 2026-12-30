# AppSec CI (Tecnologia-R)

Pipeline en `.github/workflows/security.yml` — **solo vulnerabilidades serias**.

| Capa | Tool | Gate |
|------|------|------|
| Secrets | gitleaks | Falla si hay secretos |
| SCA | npm/pnpm/yarn audit | **high/critical** |
| SCA | Trivy FS | **CRITICAL/HIGH** |
| SCA | OSV | Reporte SARIF (no gate duro) |
| SAST | Semgrep | Solo severidad **ERROR** |
| SAST | CodeQL | `security-extended` |

No falla por warnings bajos / estilo. Resultados → **Security → Code scanning**.
