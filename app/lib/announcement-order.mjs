export function compareAnnouncements(a,b,oldest=false){
  return Number(Boolean(b.pinned))-Number(Boolean(a.pinned)) || (oldest?-1:1)*(Date.parse(b.starts_at)-Date.parse(a.starts_at)) || String(a.id).localeCompare(String(b.id));
}
