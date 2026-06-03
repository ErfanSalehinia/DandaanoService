import { sql } from "@/lib/sql";

export async function insertStatusHistory({ pool, repairFormId, fromStatus, toStatus, changedByUserId, note = null }) {
  await pool
    .request()
    .input("repairFormId", sql.Int, Number(repairFormId))
    .input("fromStatus", sql.NVarChar(100), fromStatus || null)
    .input("toStatus", sql.NVarChar(100), toStatus || null)
    .input("changedByUserId", sql.Int, Number(changedByUserId))
    .input("note", sql.NVarChar(sql.MAX), note)
    .query(`
      INSERT INTO dbo.RepairFormStatusHistory (repairFormId, fromStatus, toStatus, changedByUserId, note)
      VALUES (@repairFormId, @fromStatus, @toStatus, @changedByUserId, @note)
    `);
}
