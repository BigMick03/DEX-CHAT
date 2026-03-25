export type AuditEntry = {
  id: string;
  action: string;
  adminAddress: string;
  txHash: string;
  timestamp: number;
  metadata: Record<string, any>;
};

// For this Wave, we'll use a persistent in-memory/simulated store 
// (Replace with DB call in final production)
let auditStore: AuditEntry[] = [];

export async function logAdminAction(entry: Omit<AuditEntry, 'id' | 'timestamp'>) {
  const newEntry: AuditEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  
  // Append-only: We never delete or edit.
  auditStore.push(newEntry);
  console.log(`[AUDIT LOG]: ${newEntry.action} by ${newEntry.adminAddress}`);
  return newEntry;
}

export async function getAuditLogs() {
  return [...auditStore].sort((a, b) => b.timestamp - a.timestamp);
}