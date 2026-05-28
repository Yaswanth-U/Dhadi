const firebase_config=null;

const nodes =[[40,40],[250,40],[460,40],
              [460,250],[460,460],[250,460],
              [40,460],[40,250],[145,145],[250,145],
              [355,145],[355,250],[355,355],
              [250,355],[145,355],[145,250],
              [210,210],[250,210],[290,250],
              [290,290],[250,290],[210,290],[210,250]];
const adj=[
    [1,7],      [0,2,9],      [1,3],    [2,4,11],
    [3,5],      [4,6,13],     [5,7],    [6,0,15],
    [9,15],     [8,10,1,17],  [9,11],   [10,12,3,19],
    [11,13],    [12,14,5,21], [13,15],  [14,8,7,23],
    [17,23],    [16,18,9],    [17,19],  [18,20,11],
    [19,21],    [20,22,13],   [21,23],  [22,16,15]
];

const mills=[
    [0,1,2],[2,3,4],[4,5,6],[6,7,0],                //outer square
    [8,9,10],[10,11,12],[12,13,14],[14,15,8],       //middle
    [16,17,18],[18,19,20],[20,21,22],[22,23,16],    //inner
    [1,9,17],[3,11,19],[5,13,21],[7,15,23]          //cross
];

let g=null;
let mycolor=null;
let isonline=false;
let roomref=null;
let db=null;
let justformed=[];

function initgame(){
    return {
        board: Array(24).fill(null),
        turn: 'red',
        phase: 1,
        toplace:{red: 9,blue: 9},
        onboard:{red: 0, blue: 0},
        selected: null,
        winner: null,
        players: {red: null,blue: null}
    };
}

function opp(c){
    return c==='red'?'blue':'red';
}
function isinmill(board,idx)
{
    const c=board[idx];
    if(!c) return false;
    return mills.some(m=>m.includes(idx)&&m.every(n=>board[n]===c));
}

function formsnewmill(board,idx,color)
{
    return mills.some(m=>m.includes(idx)&&m.every(n=>board[n]===color));
}

function getmillnodes(board,idx,color)
{
    return mills.filter(m=>m.includes(idx)&& m.every(n=>board[n]===color)).flat();
}

function canremove(g,idx)
{
    const enemy=opp(g.turn);
    if(g.board[idx]!==enemy) return false;
    if(!isinmill(g.board,idx))return true;
    return g.board.every((v,i)=>v!==enemy || !isinmill(g.board,i));
}

function isflying(g,color)
{
    return g.phase ===2&& g.onboard[color]===3;
}

function validmoves(g,idx)
{
    if (isflying(g,g.turn))
    {
        return g.board.map((v,i)=> v ===null ? i: -1).filter(i=> i>-0);
    }
    return adj[idx].filter(n=> g.board[n]=== null);
}

function hasanymove(g,color)
{
    if (isflying(g,color))return g.board.some(v=> v === null);
    for (let i=0; i<24; i++)
    {
        if(g.board[i]===color && adj[i].some(n=>g.board[n]===null)) return true;
    }
    return false;
}

function checkwinner(g)
{
    if (g.phase !== 2) return null;
    const cur = g.turn;
    if(g.board[cur]<3) return opp(cur);
    if (!isflying(g,cur)&& !hasanymove(g,cur)) return opp(cur);
    return null;
}

function handleclick(idx)
{
    if(!G || G.winner) return;
    if(isonline && G.turn !== mycolor) return;

    const g = JSON.parse(JSON.stringify(G));
    justformed=[];

    if(g.mustremove)
    {
        if(!canremove(g,idx)) return;
        g.board[idx]=null;
        g.onboard[opp(g.turn)]--;
        g.mustremove=false;
        if(g.toplace.red === 0 && g.toplace.blue === 0)g.phase=2;

        g.turn=opp(g.turn);
        g.winner=checkwinner(g);
        applyState(g);
        return;
    }
}

if (g.phase === 1)
{
    if()

}