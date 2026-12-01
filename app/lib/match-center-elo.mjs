const integer=v=>v!==null&&v!==undefined&&v!==''&&Number.isInteger(Number(v))?Number(v):null;
export function mergeMatchElo(stats,...sources){
 const values=new Map();
 for(const rows of sources) for(const row of rows){if(!row.player_id)continue;const old=values.get(row.player_id)||{};values.set(row.player_id,{elo:old.elo??integer(row.elo),delta:old.delta||integer(row.delta)||null});}
 for(const round of stats.rounds||[]) for(const team of round.teams||[]) for(const p of team.players||[]){const x=values.get(p.player_id)||{};p.match_elo=integer(p.match_elo)??x.elo??null;p.match_elo_delta=integer(p.match_elo_delta)||x.delta||null;}
 return stats;
}
