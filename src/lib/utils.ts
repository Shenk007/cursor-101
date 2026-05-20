export function classNames(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

export function formatRelativeTime(ts: number, now: number = Date.now()): string {
  const diff = Math.max(0, now - ts);
  const sec = Math.floor(diff / 1000);
  if (sec < 30) return "刚刚";
  if (sec < 60) return `${sec} 秒前`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} 分钟前`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr} 小时前`;
  const day = Math.floor(hr / 24);
  if (day < 7) return `${day} 天前`;
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function formatDateTime(ts: number) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function isMac(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Mac|iPhone|iPod|iPad/i.test(navigator.platform);
}

export function modKeyLabel(): string {
  return isMac() ? "⌘" : "Ctrl";
}

/** 把 "mod+k" 这种 combo 字符串解析为可以与 KeyboardEvent 比对的形式 */
export function parseCombo(combo: string) {
  const parts = combo.toLowerCase().split("+").map((p) => p.trim());
  const result = {
    mod: parts.includes("mod") || parts.includes("cmd") || parts.includes("ctrl"),
    shift: parts.includes("shift"),
    alt: parts.includes("alt") || parts.includes("option"),
    key: parts.find(
      (p) =>
        !["mod", "cmd", "ctrl", "shift", "alt", "option"].includes(p),
    ) ?? "",
  };
  return result;
}

export function matchesCombo(e: KeyboardEvent, combo: string): boolean {
  const c = parseCombo(combo);
  const modPressed = isMac() ? e.metaKey : e.ctrlKey;
  if (c.mod && !modPressed) return false;
  if (!c.mod && modPressed) return false;
  if (c.shift !== e.shiftKey) return false;
  if (c.alt !== e.altKey) return false;
  const key = e.key.toLowerCase();
  if (c.key === "tab") return key === "tab";
  if (c.key === "enter") return key === "enter";
  if (c.key === "esc" || c.key === "escape") return key === "escape";
  return key === c.key;
}

export function comboToLabel(combo: string): string[] {
  const c = parseCombo(combo);
  const out: string[] = [];
  if (c.mod) out.push(modKeyLabel());
  if (c.shift) out.push("Shift");
  if (c.alt) out.push(isMac() ? "Option" : "Alt");
  if (c.key) out.push(c.key.length === 1 ? c.key.toUpperCase() : capitalize(c.key));
  return out;
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
