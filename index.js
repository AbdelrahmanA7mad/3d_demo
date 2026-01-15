const BACKGROUND = "#101010"
const FORGROUND = "#50FF50"
const WIDTH = game.width = 800
const HEIGHT = game.height = 800

console.log(game)


const ctx = game.getContext("2d")
console.log(ctx)


function clear(){
    ctx.fillStyle = BACKGROUND  
    ctx.fillRect(0,0,WIDTH,HEIGHT)
}

function point({x,y}){
    const s = 20
    ctx.fillStyle = FORGROUND  
    ctx.fillRect(x - s/2,y - s/2,s,s)
}

function screen(p){

    return {
        x: (p.x + 1) / 2 * WIDTH ,
        y: (1-(p.y + 1) / 2) * HEIGHT 
    }
    
}


function project({x ,y ,z}){
    return {
        x: x/z,
        y: y/z
    }
}


const FPS = 60;
let dz = 1;

const vs = [
    {x: .5,  y: .5,z:.5},
    {x: -.5, y: .5,z:.5},
    {x: .5,  y:-.5,z:.5},
    {x: -.5, y:-.5,z:.5},


    {x: .5,  y: .5,z:-.5},
    {x: -.5, y: .5,z:-.5},
    {x: .5,  y:-.5,z:-.5},
    {x: -.5, y:-.5,z:-.5}
    
]

const fs = [
    [0, 1, 3, 2], [4, 5, 7, 6], // Front & Back
    [0, 4], [1, 5], [2, 6], [3, 7] // Connecting sides
];

function rotate_xz({x , y , z} , angle){
    const c =Math.cos(angle)
    const s = Math.sin(angle)

    return{
        x : x*c-z*s,
        y ,
        z : x*s+z*c
    }
}

function line(p1, p2) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = FORGROUND; // Fixed typo
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}


function translate_z({x , y , z} , dz){
    return {
        x,
        y,
        z:z+dz
    }
}

let angle = 0
function frame(){
    
    const dt  = 1 / FPS;
    dz += .1*dt
    angle += Math.PI*dt  
    
    clear()

    // for (const v of vs){
    //     point(screen(project(translate_z(rotate_xz(v , angle) , dz))))
    // }

     for (const f of fs) {
        for (let i = 0; i < f.length; ++i) {
            const a = vs[f[i]];
            const b = vs[f[(i+1)%f.length]];
            line(screen(project(translate_z(rotate_xz(a, angle), dz))),
                 screen(project(translate_z(rotate_xz(b, angle), dz))))
        }
    }


    setTimeout(frame , 1000/FPS)

}

setTimeout(frame , 1000/FPS)

