# Portal Akademik HIMATIKA

Monorepo portal akademik HIMATIKA FMIPA Universitas Hasanuddin.

## Persyaratan

| Kebutuhan | Versi                                                       |
| --------- | ----------------------------------------------------------- |
| Node.js   | sesuai `.nvmrc`                                             |
| pnpm      | sesuai field `packageManager` pada `package.json`           |
| Docker    | Docker Desktop dengan Compose V2 (`docker compose version`) |

```bash
nvm use
corepack enable
```

## Konvensi commit

Repositori ini memakai [Conventional Commits](https://www.conventionalcommits.org/).

```
<type>(<scope>): <deskripsi>
```

Type yang digunakan: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `ci`. Scope bersifat opsional.

```
feat(auth): tambah login SSO
fix(api): tolak RoleAssignment yang sudah kedaluwarsa
chore: kunci versi node dan pnpm
```

Pesan commit divalidasi commitlint pada git hook.

## Alur branch

Trunk-based development.

- `main` selalu dalam kondisi siap deploy dan dilindungi branch protection.
- Perubahan dikerjakan di feature branch berumur pendek dengan format nama `<type>/<deskripsi-singkat>`.
- Integrasi ke `main` hanya melalui pull request dengan CI berstatus sukses.

## Architecture Decision Record

Keputusan teknis yang sulit dibalik didokumentasikan sebagai ADR di `docs/adr/`.
