"use client";
import { Prospect, ProspectStatus } from "@/types";
import ProspectStatusPill from "./ProspectStatusPill";
import { useState, useCallback } from "react";
import { TableRow, TableCell } from "@/components/layout/Table";
import { formatDateNoSeconds } from "@/lib/date";
import Button from "./button/Button";

type Props = {
  prospect: Prospect;
  onStatusChange: (id: string, status: ProspectStatus) => void;
};

export default function ProspectRow({ prospect, onStatusChange }: Props) {
  const [busy, setBusy] = useState(false);

  const flip = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    const next =
      prospect.status === ProspectStatus.PENDING
        ? ProspectStatus.REACHED_OUT
        : ProspectStatus.PENDING;
    const res = await fetch(`/api/prospects/${prospect.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    setBusy(false);
    if (res.ok) onStatusChange(prospect.id, next);
  }, [busy, prospect.id, prospect.status, onStatusChange]);

  return (
    <TableRow>
      <TableCell>
        {prospect.firstName} {prospect.lastName}
      </TableCell>
      <TableCell>{formatDateNoSeconds(prospect.createdAt)}</TableCell>
      <TableCell>
        <ProspectStatusPill status={prospect.status} />
      </TableCell>
      <TableCell>{prospect.country}</TableCell>
      <TableCell>
        <a href={prospect.linkedin} target="_blank">
          Profile
        </a>
      </TableCell>
      <TableCell>{prospect.email}</TableCell>
      <TableCell>{prospect.visas.join(", ")}</TableCell>
      <TableCell>
        <Button variant="primary" onClick={flip} disabled={busy}>
          {prospect.status === ProspectStatus.PENDING
            ? "Mark Reached"
            : "Mark Pending"}
        </Button>
      </TableCell>
    </TableRow>
  );
}
