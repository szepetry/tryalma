import { Prospect, ProspectStatus } from "@/types";

const _prospects: Prospect[] = [];

export const db = {
  list(): Prospect[] {
    return [..._prospects].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  },
  get(id: string) {
    return _prospects.find((l) => l.id === id) ?? null;
  },
  add(l: Prospect) {
    _prospects.push(l);
    return l;
  },
  updateStatus(id: string, status: ProspectStatus) {
    const i = _prospects.findIndex((l) => l.id === id);
    if (i === -1) return null;
    _prospects[i].status = status;
    return _prospects[i];
  },
};
