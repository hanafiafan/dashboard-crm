const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || '';

export async function fetchAllSheets() {
  if (!APPS_SCRIPT_URL) return null;
  const res = await fetch(`${APPS_SCRIPT_URL}?sheet=all`, { next: { revalidate: 60 } });
  const json = await res.json();
  if (json.status !== 'ok') throw new Error(json.message);
  return json.data;
}

export async function fetchSheet(name: string) {
  if (!APPS_SCRIPT_URL) return null;
  const res = await fetch(`${APPS_SCRIPT_URL}?sheet=${encodeURIComponent(name)}`);
  const json = await res.json();
  if (json.status !== 'ok') throw new Error(json.message);
  return json.data;
}

export async function writeSheet(sheet: string, action: 'append' | 'update' | 'delete', data: Record<string, unknown>, row?: number) {
  if (!APPS_SCRIPT_URL) return null;
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    body: JSON.stringify({ action, sheet, data, row }),
  });
  const json = await res.json();
  if (json.status !== 'ok') throw new Error(json.message);
  return json.result;
}
