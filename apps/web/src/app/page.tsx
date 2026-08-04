import { healthSchema, Prodi } from '@himatika/contracts';

const apiUrl = process.env.API_URL ?? 'http://localhost:3001';

async function checkApi(): Promise<{ ok: true; uptime: number } | { ok: false; reason: string }> {
  try {
    const response = await fetch(`${apiUrl}/health`, { cache: 'no-store' });

    if (!response.ok) {
      return { ok: false, reason: `HTTP ${response.status}` };
    }

    const health = healthSchema.parse(await response.json());

    return { ok: true, uptime: health.uptime };
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : 'tidak diketahui' };
  }
}

export default async function HealthPage() {
  const api = await checkApi();

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-8">
      <h1 className="text-2xl font-semibold">Portal Akademik HIMATIKA</h1>

      <dl className="grid grid-cols-[8rem_1fr] gap-y-2 text-sm">
        <dt className="opacity-60">Web</dt>
        <dd>siap</dd>

        <dt className="opacity-60">API</dt>
        <dd>{api.ok ? `siap, uptime ${Math.round(api.uptime)} detik` : `gagal: ${api.reason}`}</dd>

        <dt className="opacity-60">Prodi</dt>
        <dd>{Prodi.options.join(', ')}</dd>
      </dl>
    </main>
  );
}
