/* Pure rules, shared by browser and test runner. */
(function(root){
'use strict';
const SIZE=8,TYPES=6,CELLS=SIZE*SIZE;
const randomType=(rng=Math.random)=>Math.floor(rng()*TYPES);
function adjacent(a,b){return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&a<CELLS&&b<CELLS&&Math.abs(Math.floor(a/SIZE)-Math.floor(b/SIZE))+Math.abs(a%SIZE-b%SIZE)===1}
function swap(board,a,b){[board[a],board[b]]=[board[b],board[a]];return board}
function matches(board){
 const found=new Set();
 for(let axis=0;axis<2;axis++)for(let line=0;line<SIZE;line++){
  const index=p=>axis? p*SIZE+line:line*SIZE+p;
  for(let start=0;start<SIZE;){let end=start+1,t=board[index(start)];
   while(end<SIZE&&board[index(end)]===t)end++;
   if(t>=0&&end-start>=3)for(let p=start;p<end;p++)found.add(index(p));start=end;
  }
 }return [...found];
}
function possible(board){for(let a=0;a<CELLS;a++)for(const b of [a+1,a+SIZE])if(adjacent(a,b)&&board[a]!==board[b]){swap(board,a,b);const valid=matches(board).some(i=>i===a||i===b);swap(board,a,b);if(valid)return [a,b]}return null}
function generate(rng=Math.random){for(let attempt=0;attempt<1000;attempt++){let board=[];for(let i=0;i<CELLS;i++){let c=i%SIZE,r=Math.floor(i/SIZE),allowed=[];for(let t=0;t<TYPES;t++)if(!(c>=2&&board[i-1]===t&&board[i-2]===t)&&!(r>=2&&board[i-SIZE]===t&&board[i-2*SIZE]===t))allowed.push(t);board.push(allowed[Math.floor(rng()*allowed.length)])}if(possible(board))return board}throw Error('Unable to generate playable board')}
function collapse(board,cleared,rng=Math.random){let gone=new Set(cleared),next=board.slice(),changed=[];for(let c=0;c<SIZE;c++){let write=SIZE-1;for(let r=SIZE-1;r>=0;r--){let i=r*SIZE+c;if(gone.has(i))continue;let dest=write*SIZE+c;next[dest]=board[i];if(dest!==i)changed.push(dest);write--}while(write>=0){let dest=write*SIZE+c;next[dest]=randomType(rng);changed.push(dest);write--}}return {board:next,changed}}
const names=['Morning Dew','Lemon Lane','Berry Arbor','Mint Meadow','Peach Orchard','Violet Vale','Moonlit Grove','Honey Hollow'];
function levelInfo(level){return {name:names[(level-1)%names.length],goal:Math.min(2100,900+(level-1)*100),moves:Math.max(20,24-Math.floor((level-1)/4))}}
function points(count,chain){return count*30*chain}
function fresh(level=1,best=0){return {version:1,level,best,moves:levelInfo(level).moves,score:0,board:generate()}}
function validSave(s){return !!s&&s.version===1&&Number.isSafeInteger(s.level)&&s.level>=1&&Number.isSafeInteger(s.best)&&s.best>=0&&Number.isSafeInteger(s.score)&&s.score>=0&&Number.isInteger(s.moves)&&s.moves>=0&&s.moves<=levelInfo(s.level).moves&&Array.isArray(s.board)&&s.board.length===CELLS&&s.board.every(t=>Number.isInteger(t)&&t>=0&&t<TYPES)&&matches(s.board).length===0&&!!possible(s.board)}
const api={SIZE,TYPES,CELLS,adjacent,swap,matches,possible,generate,collapse,levelInfo,points,fresh,validSave};
if(typeof module!=='undefined')module.exports=api;else root.Grove=api;
})(typeof globalThis!=='undefined'?globalThis:this);
