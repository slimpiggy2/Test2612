import { STUDIO_CONFIG } from '../data/counselingData';

export interface CounselingApplicationRecord {
  id: string;
  name: string;
  phone: string;
  content: string;
  createdAt: string;
}

const STORAGE_KEY = 'haeon_counseling_applications_v1';

export function getApplicationRecords(): CounselingApplicationRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CounselingApplicationRecord =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.phone === 'string' &&
        typeof item.content === 'string',
    );
  } catch {
    return [];
  }
}

export async function saveApplicationRecord(input: {
  name: string;
  phone: string;
  content: string;
}): Promise<CounselingApplicationRecord> {
  const newRecord: CounselingApplicationRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    phone: input.phone.trim(),
    content: input.content.trim(),
    createdAt: new Date().toISOString(),
  };

  const existing = getApplicationRecords();
  const updated = [newRecord, ...existing];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }

  const webhookUrl = STUDIO_CONFIG.googleSheetWebhookUrl.trim();
  if (webhookUrl.startsWith('https://')) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: newRecord.name,
          phone: newRecord.phone,
          content: newRecord.content,
        }),
      });
    } catch {
      // Local sheet record still succeeds even if optional webhook fails
    }
  }

  return newRecord;
}

export function clearApplicationRecords(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function buildApplicationCsv(
  records: CounselingApplicationRecord[],
): string {
  const header = ['이름', '전화번호', '내용'].join(',');
  const rows = [...records]
    .reverse()
    .map((record) =>
      [
        escapeCsvCell(record.name),
        escapeCsvCell(record.phone),
        escapeCsvCell(record.content),
      ].join(','),
    );
  return `\uFEFF${[header, ...rows].join('\r\n')}`;
}
