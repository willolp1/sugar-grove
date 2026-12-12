const assert=require('node:assert/strict'),E=require('./engine.js');
const patterned=()=>Array.from({length:64},(_,i)=>(Math.floor(i/8)*2+i%8)%6);
let b=patterned();assert.deepEqual(E.matches(b),[]);
b[0]=b[1]=b[2]=b[3]=5;assert.deepEqual(E.matches(b).sort((a,b)=>a-b),[0,1,2,3]);
b=patterned();b[19]=b[27]=b[35]=b[26]=b[28]=5;const cross=E.matches(b);for(const i of [19,26,27,28,35])assert(cross.includes(i));
assert(!E.adjacent(7,8));assert(E.adjacent(7,15));assert(!E.adjacent(-1,0));assert(E.adjacent(3,4));
b=patterned();let c=E.collapse(b,[48,56],()=>.99);assert.equal(c.board[56],b[40]);assert.equal(c.board[48],b[32]);assert.equal(c.board[0],5);assert.equal(c.board[8],5);assert.equal(c.board[57],b[57]);
assert.equal(E.points(3,1),90);assert.equal(E.points(4,2),240);
let moves=0,cascades=0,levelsWon=0;
for(let game=0;game<100;game++){
 let s=E.fresh(game%12+1);assert(E.validSave(s));assert.equal(E.matches(s.board).length,0);
 for(let turn=0;turn<20;turn++){
  let hint=E.possible(s.board);assert(hint);let before=s.board.slice();E.swap(s.board,...hint);let m=E.matches(s.board);assert(m.length>=3);
  let chain=0;while(m.length){chain++;assert(chain<200);s.score+=E.points(m.length,chain);s.board=E.collapse(s.board,m).board;assert(s.board.every(t=>t>=0&&t<6));m=E.matches(s.board)}
  cascades+=chain-1;moves++;if(!E.possible(s.board))s.board=E.generate();
  s.moves--;s.best=Math.max(s.best,s.score);assert(E.validSave(JSON.parse(JSON.stringify(s))));
  if(s.score>=E.levelInfo(s.level).goal){levelsWon++;break}
 }
}
assert(!E.validSave({}));assert(!E.validSave({...E.fresh(),board:[1,2,3]}));
console.log('PASS: line/cross matching, edge adjacency, gravity/refill, scoring, save validation, 100 generated boards; '+moves+' valid moves, '+cascades+' extra cascade rounds, '+levelsWon+' target completions.');
