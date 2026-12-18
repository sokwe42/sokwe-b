import { readRows } from "@/lib/googleSheets";
import fallbackGroups from "@/lib/data/aiTools.json";

export interface AiTool {
  name: string;
  company: string;
  line: string;
  url: string;
  site: string;
  logo: string;
}

export interface AiToolGroup {
  id: string;
  title: string;
  intro: string;
  tools: AiTool[];
}

export interface AiToolList {
  groups: AiToolGroup[];
  reviewed: Date;
}

export const SHEET_TAB = "AI Tools";
// The day the list in lib/data/aiTools.json was last checked by hand.
const FALLBACK_REVIEWED = new Date("2026-12-16");

// Sheet columns, in order. Row 1 is the header and is skipped.
// Group | Name | Company | One line | Link | Link text | Logo | Updated (YYYY-MM-DD)
export function rowsToList(rows: string[][]): AiToolList {
  const groups: AiToolGroup[] = fallbackGroups.map((g) => ({ ...g, tools: [] }));
  let reviewed = new Date(0);

  for (const row of rows.slice(1)) {
    const [group = "", name = "", company = "", line = "", url = "", site = "", logo = "", updated = ""] =
      row.map((cell) => cell.trim());
    if (!group || !name || !url) continue;

    // A group typed into the sheet that isn't in the design gets added at the end.
    let target = groups.find((g) => g.title.toLowerCase() === group.toLowerCase());
    if (!target) {
      target = { id: `cat-${groups.length + 1}`, title: group, intro: "", tools: [] };
      groups.push(target);
    }
    target.tools.push({ name, company, line, url, site: site || hostOf(url), logo });

    const date = new Date(updated);
    if (!Number.isNaN(date.getTime()) && date > reviewed) reviewed = date;
  }

  return {
    groups: groups.filter((g) => g.tools.length > 0),
    reviewed: reviewed.getTime() > 0 ? reviewed : FALLBACK_REVIEWED,
  };
}

// Reads the tools from the Google Sheet. If the sheet can't be reached or is
// empty, the page shows the list saved in the repo instead of breaking.
export async function getAiTools(): Promise<AiToolList> {
  try {
    const list = rowsToList(await readRows(SHEET_TAB));
    if (list.groups.length > 0) return list;
  } catch (err) {
    console.error("AI tools sheet read failed, using saved list:", err);
  }
  return { groups: fallbackGroups, reviewed: FALLBACK_REVIEWED };
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
