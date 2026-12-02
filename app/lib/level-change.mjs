export function validLevel(value){const n=Number(value);return Number.isInteger(n)&&n>=1&&n<=10?n:null}
export function levelChange(previous,current){const from=validLevel(previous),to=validLevel(current);return from!==null&&to!==null&&from!==to?{from,to,up:to>from}:null}
