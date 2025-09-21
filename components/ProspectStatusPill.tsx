import { ProspectStatus } from "@/types";

export default function ProspectStatusPill({
  status,
}: {
  status: ProspectStatus;
}) {
  const styles = {
    background: status === ProspectStatus.PENDING ? "#eef0f3" : "#d6f5d6",
    color: status === ProspectStatus.PENDING ? "#333" : "#0a7b0a",
    minWidth: "120px",
    padding: "6px 12px",
    borderRadius: "10px",
    fontSize: "12px",
    fontWeight: 500,
    textAlign: "center" as const,
  };

  return <span style={styles}>{status.replace("_", " ")}</span>;
}
