import {db} from './elo';
export const defaults={elo:true,kills:true,winning:5,losing:5};
export async function rulesDb(){const sql=db();await sql`CREATE TABLE IF NOT EXISTS frag_achievement_rules (id integer PRIMARY KEY, rules jsonb NOT NULL)`;return sql}
export async function getRules(){const sql=await rulesDb();const rows=await sql`SELECT rules FROM frag_achievement_rules WHERE id=1`;return {...defaults,...rows[0]?.rules}}
