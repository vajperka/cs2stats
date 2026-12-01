import {db} from './elo';
export async function maintenance(){const sql=db();await sql`CREATE TABLE IF NOT EXISTS frag_maintenance (id integer PRIMARY KEY CHECK(id=1),enabled boolean NOT NULL DEFAULT false,message text NOT NULL DEFAULT '')`;return (await sql`SELECT enabled,message FROM frag_maintenance WHERE id=1`)[0]||{enabled:false,message:''}}
