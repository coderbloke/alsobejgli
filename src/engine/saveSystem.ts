import type { SaveFileV1 } from '../types/game';
import { createDefaultSettings } from './difficulty';

export const SAVE_STORAGE_KEY = 'alsobejgli_save_v1';
const CODE_PREFIX = 'BEIGLI1-';

export interface SaveStorageAdapter {
  load(): Promise<SaveFileV1 | null>;
  save(data: SaveFileV1): Promise<void>;
  clear(): Promise<void>;
}

/**
 * Deterministic 32-bit FNV-1a checksum encoded as 8 hex characters.
 */
export function computeChecksum(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (encoded.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function createInitialSave(defaultUnlockedHeroIds: string[]): SaveFileV1 {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    settings: createDefaultSettings(),
    meta: {
      unlockedHeroIds: [...defaultUnlockedHeroIds],
      completedEndings: {},
      discoveredClues: [],
      unlockedAchievements: [],
      trueEndingUnlocked: false,
      seenAdIds: [],
    },
    activeRun: null,
  };
}

export function validateSaveFile(raw: unknown): raw is SaveFileV1 {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Partial<SaveFileV1>;
  if (obj.version !== 1) return false;
  if (!obj.settings || typeof obj.settings !== 'object') return false;
  if (!obj.meta || typeof obj.meta !== 'object') return false;
  if (!Array.isArray(obj.meta.unlockedHeroIds)) return false;
  if (!Array.isArray(obj.meta.discoveredClues)) return false;
  if (!Array.isArray(obj.meta.unlockedAchievements)) return false;
  return true;
}

/**
 * Encodes a save file into a portable, checksummed export string.
 */
export function exportSaveCode(save: SaveFileV1): string {
  const json = JSON.stringify(save);
  const payload = toBase64Url(json);
  const checksum = computeChecksum(payload);
  return `${CODE_PREFIX}${checksum}-${payload}`;
}

/**
 * Decodes and verifies a save export code. Returns null if malformed or tampered.
 */
export function importSaveCode(code: string): { ok: true; save: SaveFileV1 } | { ok: false; error: string } {
  const trimmed = code.trim();
  if (!trimmed.startsWith(CODE_PREFIX)) {
    return { ok: false, error: 'INVALID_PREFIX' };
  }
  const rest = trimmed.slice(CODE_PREFIX.length);
  const dashIndex = rest.indexOf('-');
  if (dashIndex !== 8) {
    return { ok: false, error: 'INVALID_FORMAT' };
  }
  const checksum = rest.slice(0, 8);
  const payload = rest.slice(9);
  if (!payload) {
    return { ok: false, error: 'EMPTY_PAYLOAD' };
  }
  if (computeChecksum(payload) !== checksum) {
    return { ok: false, error: 'CHECKSUM_MISMATCH' };
  }
  try {
    const json = fromBase64Url(payload);
    const parsed: unknown = JSON.parse(json);
    if (!validateSaveFile(parsed)) {
      return { ok: false, error: 'INVALID_SCHEMA' };
    }
    return { ok: true, save: parsed };
  } catch {
    return { ok: false, error: 'DECODE_FAILED' };
  }
}

export class LocalStorageSaveAdapter implements SaveStorageAdapter {
  private readonly key: string;

  constructor(key = SAVE_STORAGE_KEY) {
    this.key = key;
  }

  async load(): Promise<SaveFileV1 | null> {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    try {
      const raw = window.localStorage.getItem(this.key);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      return validateSaveFile(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  async save(data: SaveFileV1): Promise<void> {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const stamped: SaveFileV1 = { ...data, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(this.key, JSON.stringify(stamped));
  }

  async clear(): Promise<void> {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(this.key);
  }
}
