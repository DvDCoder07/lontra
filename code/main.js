import kaboom from "kaboom"
let cv = document.getElementById("cv");
kaboom({
  width: 1200,
  height: 900,
  stretch: true,
  letterbox: true,
  background: [50, 50, 50],
  canvas: cv,
})
cv.focus();
// debug.inspect = true;
let loadAllSprites = () => {
  loadSprite("otter", "sprites/otter.png", {
    sliceX: 6,
    sliceY: 6,
    anims: {
      stand1: { from: 0, to: 3 },
      stand2: { from: 4, to: 15 },
      jump: { from: 16, to: 19 },
      land: { from: 20, to: 22 },
      idle: { from: 23, to: 23 },
      run: { from: 23, to: 26 },
      sleep: { from: 27, to: 32 },
      spin: { from: 33, to: 35 }
    }
  });
  
  loadSprite("fox", "sprites/fox.png", {
    sliceX: 14,
    sliceY: 7,
    anims: {
      stand1: { from: 0, to: 4 },
      stand2: { from: 14, to: 27 },
      walk: { from: 28, to: 35 },
      attack: { from: 42, to: 52 },
      hurt: { from: 56, to: 60 },
    }
  });
  
  loadSprite("eagle", "sprites/eagle.png", {
    sliceX: 5,
    sliceY: 5,
    anims: {
      fly: { from: 0, to: 7 },
      idle: { from: 3, to: 3 },
      attack1: { from: 0, to: 0 },
      attack2: { from: 8, to: 14 },
      attack2flip: { from: 15, to: 21 },
    }
  });
  
  loadSprite("owl", "sprites/owl.png", {
    sliceX: 2,
    sliceY: 2,
    anims: {
      fly: { from: 0, to: 3 },
    }
  });
  //blocks
  ["top", "bot", "left", "right", "topbot", "rightleft", "topbotrightleft", "topleft", "topright", "botleft", "botright", "toprightleft", "topbotright", "topbotleft", "botrightleft", ""].forEach((el) => {
    loadSprite("grass"+el, `sprites/blocks/grass${el}.png`);
  });
  ["topleft", "topright", "botleft", "botright"].forEach((el) => {
    loadSprite("hill"+el, `sprites/blocks/hill${el}.png`);
  });
  ["Placa", "Fox", "Eagle", "BlockedExit", "Dvd", "Owl", "Otter"].forEach((el) => {
    loadSprite("icon"+el, `sprites/sayIcon/icon${el}.png`);
  })
  loadFont("oswald", "sprites/Oswald-SemiBold.ttf");
  loadFont("open sans", "sprites/OpenSans_Condensed-Bold.ttf");
  ["OOOGGames", "spickey", "waterfall", "placa", "exit", "forest", "mountain", "owlStanding", "blockedExit", "flower", "cave", "fim"].forEach((el) => loadSprite(el, `sprites/${el}.png`));
}
loadAllSprites();
let mapas = [
  [// 0
    "                                       ",
    "                                       ",
    "                                       ",
    "                                       ",
    "                                       ",
    "          bbbbbb                       ",
    "         bbbbbbb                       ",
    "  p     bbbbbbbbb            p      e  ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                                       ",
  ],
  [// 1
    "                                       ",
    "                                       ",
    "                         bb            ",
    "                         bb            ",
    "                         bb            ",
    "                         bb            ",
    "                                       ",
    "                                    e  ",
    " bbbbbbbbb   bbb   bbbbbb     bbbbbbbb ",
    "                                       ",
  ],
  [// 2
    "                                                                                                  ",
    "                                                                                                  ",
    " bbb                      bbbb                                                                    ",
    "              bbb                     bbb                                                         ",
    "                                                 bbb                                              ",
    "                                                              bbbbbbbbbb                          ",
    "      bbb                                                                           p   E   e     ",
    "                                                                                   bbbbbbbbbbb    ",
    "                                                                                   bbbbbbbbbbb    ",
    "                                                                                                  "
  ],
  [],// 3
  [// 4
    "                                ",
    "                                ",
    "                                ",
    "                       a    e   ", //águia
    "                 bbbbbbbbbbbbb  ",
    "               bbbbbbbbbbbbbbb  ",
    "             bbbbbbbbbbbbbbbbb  ",
    "  a        bbbbbbbbbbbbbbbbbbbb ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                             ",
  ],
  [// 5
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "  p   ff   ff  a  ff     e   ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                             ",
  ],
  [// 6
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                       f     ",
    "                a    bbb     ",
    "      ffffbfffffbfffbbbb e   ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                             ",
  ],
  [// 7
    "                                                    ",
    "    fffffff                                         ",
    "     f                                              ",
    " b   f                                              ",
    " f   f                                              ",
    " f   f                                              ",
    " f   f                                              ",
    "     f                                              ",
    "     f                                              ",
    "     f                                              ",
    "     f                                              ",
    "     f                                              ",
    "     f                                              ",
    "     f                                              ",
    "     f                     a   e                    ",
    "     f                  bbbbbbbbbbb                 ",
    "     f                                              ",
    "     f                                 f            ",
    "     f                       bbbb    bbb            ",
    "     f                                              ",
    "     f                   f                          ",
    "     f                   bbb                        ",
    "                                                    ",
    "                               bbb                  ",
    "                                                    ",
    "                                     bbb            ",
    "                              f     bbbb            ",
    "                             bbb                    ",
    "                bbb      b                          ",
    "             f       b                           p  ",
    "           bbb                           bbbbbbbbbb ",
    " bbbbb                                              ",
    "                                                    "
  ],
  [], //8 águia bossfight
  [// 9
    "                             ",
    "                    f        ",
    "                    b        ",
    "                    f        ",
    "                    b        ",
    "               o    f        ",
    "             bbbb   b        ",
    "         bffffbbb            ",
    "  o   ffffbbbbffb    p   e   ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                             ",
  ],
  [// 10
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "  o                      e   ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                             ",
  ],
  [],//lab
  
  [//12
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "                             ",
    "           bffffbffffb       ",
    "  o   ffffbbbbbbbbbbbb   e   ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                             ",
  ],
  
  [// 13
    "                                                 ",
    "                                                 ",
    "                                                 ",
    "                                                 ",
    "                                                 ",
    "                                                 ",
    "                                                 ",
    "  o                                          e   ",
    " bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb ",
    "                                                 ",
  ],
  [],//FIM!
];

let lab = { //num da sala, sala q pd ir
  '0': [0, 2, 4],
  '1': [1, 4, 5],
  '2': [2, 0, 3],
  '3': [3, 2, 12, 7],
  '4': [4, 1, 5, 0],
  '5': [5, 4, 1, 6],
  '6': [6, 5],
  '7': [7, 11, 14, 3],
  '8': [8, 12],
  '9': [9, 12],
  ')': [10, 11, 15],
  '!': [11, 7, 10],
  '@': [12, 8, 3, 9],
  '#': [13, 14],
  '$': [14, 13, 7],
  '%': [15, 16, 10],
  '¨': [16],
}

async function fadeIn(obj, time, stopOnPress = true){
  obj.use(opacity(0));
  let op = 0;
  let stop = false;
  let stopEvent = onKeyPress(() => stop = stopOnPress);
  for(let i = 0; i<100; i++){
    if(stop) break;
    obj.use(opacity(op+=0.01));
    await wait(time/100);
  }
  obj.use(opacity(1));
  stopEvent();
  return;
}
async function fadeOut(obj, time, stopOnPress = true){
  obj.use(opacity(1));
  let op = 1;
  let stop = false;
  let stopEvent = onKeyPress(() => stop = stopOnPress);
  for(let i = 0; i<100; i++){
    if(stop) break;
    obj.use(opacity(op-=0.01));
    await wait(time/100);
  }
  obj.use(opacity(0));
  stopEvent();
  return;
}
scene("lab", async(room) => { //room é int
  let gamePaused = false;
  if(room == 16) go("bossfight", "fox");
  
  add([
    sprite("cave"),
    pos(0, 0),
    fixed(),
    scale(1.2),
    z(-999),
  ])
  async function say(txt, icone){
  gamePaused = true;
  await wait(0.1);
  add([
    rect(width()-100, 300),
    pos(width()/2, height()-50),
    color(BLACK),
    anchor("bot"),
    fixed(),
    outline(10, WHITE),
    "saying",
  ]);
  add([
    sprite(icone),
    pos(100+100, height()-100),
    anchor("bot"),
    fixed(),
    "saying",
  ])
  add([
    text(txt, {width: width()-300, size: 24, font: "oswald", align: "center"}),
    pos(width()/2+100, height()-300),
    color(WHITE),
    anchor("top"),
    fixed(),
    "saying",
  ])
  

  let stop = false;
  let stopEvent = onKeyPress("z", () => stop = true);
  while(1){
    if(stop) break;
    await wait(3/100);
  }
  stopEvent();
  destroyAll("saying");
  gamePaused = false;
  return;
}
  function loadMap (mapa, posX, posY, size = 64){
  maxHeight = (mapa.length+8)*size+posY;
  for(let y = 0; y<mapa.length; y++){
    for(let x = 0; x<mapa[y].length; x++){
      let spriteName = "";
      let escala = 0.5;
      if(mapa[y][x] == 'p'){
        spriteName = "placa";
        escala = 5;
      }
      else if(mapa[y][x] == 'b'){
        spriteName += "grass";
        if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
        if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
        if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
        if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
      }
      else if(mapa[y][x] == ' ') continue;
      else {
        spriteName = "exit";
        escala = 8;
      }
      let obj = add([
        sprite(spriteName),
        pos(posX+size*x, posY+size*y),
        anchor("bot"),
        scale(escala, escala),
      ]);
      if(spriteName.startsWith("grass") && spriteName != "grass"){
        obj.use(area());
        obj.use(body({isStatic: true}));
      }
      
      if(spriteName == "placa"){
        console.log(obj.pos);
        obj.use(area());
        obj.use("interactiblePressZ");
        obj.actionPressZ = say;
        obj.argsPressZ = ["Sala " + room, "iconPlaca"];
      }
      
      if(spriteName == "exit"){
        obj.use(area());
        obj.use("interactiblePressZ");
        obj.actionPressZ = go;
        // console.log(lab[mapa[y][x]]);
        obj.argsPressZ = ["lab", lab[mapa[y][x]][0]];
      }
    }
  }
}
let m = [   
    "                          ",
    "                          ",
    "                          ",
    "                          ",
    "                          ",
    "                          ",
    "                          ",
  ];
let char = Object.keys(lab)[room];
// console.log(char, lab[char]);
/*

    ee     e    ",,
    ,
*/
let aux = "   p     ";
if(lab[char].length > 1) aux += Object.keys(lab)[lab[char][1]];
else aux += " ";
aux+="     ";
if(lab[char].length > 2) aux += Object.keys(lab)[lab[char][2]];
else aux += " ";
aux+="     ";
if(lab[char].length > 3) aux += Object.keys(lab)[lab[char][3]];
else aux += " ";
aux+="     ";
m.push(aux);
m.push(" bbbbbbbbbbbbbbbbbbbbbbbb ");
m.push("                          ");
console.log(aux);
loadMap(m, 0, 0);

gravity(2000);
camPos({x: 0, y: 0});
let player = add([
  sprite("otter"),
  pos(64, 0),
  scale(0.2),
  area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180),]) }),
  body(),
  anchor("center"),
  {
    canDoubleJump: false,
    wasGroundedLastFrame: true,
    anim: "idle",
    atking: false,
  }
])
onUpdate(() => {
  if(player.pos.y>maxHeight) go("game", 11);
})
//-----interactibles-----
let collidingInteractible;
player.onCollide("interactibleOnCollide", (i) => {
  i.action(...i.args);
})

player.onCollide("interactiblePressZ", (i) => {
  collidingInteractible = i;
  add([
    text("Aperte Z", {size: 20, font: "oswald"}),
    pos(i.pos.x, i.pos.y+32),
    anchor("center"),
    "temporario"
  ])
})
onUpdate(() => {if(collidingInteractible) if(!player.isColliding(collidingInteractible)) destroyAll("temporario")});
onKeyPress("z", async() => {
if(!gamePaused){
  if(collidingInteractible){
    if(player.isColliding(collidingInteractible)) collidingInteractible.actionPressZ(...collidingInteractible.argsPressZ);
  }
}
})

onUpdate(() => {
  camPos(player.pos.x+300, player.pos.y-200);  
});
player.play("idle");
player.anim="idle";
  // add([
  //   rect(500, 200),
  //   pos(250, 500),
  //   anchor("center"),
  //   area(),
  //   body({ isStatic: true })
  // ])
let spd = 10;
player.onAnimEnd(() => {
  player.play("idle")
  player.anim="idle";
});
let playerLastAnim = "jump";
onUpdate(async() => {
  playerLastAnim = player.anim;
  // animations
  if(player.frame == 22||player.frame==26||player.frame==35){
    if(player.frame==35) player.atking = false;
    player.play("idle");
    player.anim="idle";
  }
  if(!player.isGrounded()){
    player.wasGroundedLastFrame = false;
    if(player.anim == "jump" && player.frame==19){
      player.play("jump");
      player.anim = "jump";
    }
  } else if(!player.wasGroundedLastFrame){
    player.play("land", {speed: 24});
    player.anim="land";
    player.wasGroundedLastFrame = true;
  } else if(isKeyPressed("space")){
    console.log(!gamePaused)
    if(!player.atkCd && !gamePaused){
      player.atkCd = 1;
      player.atking = true;
      await player.play("spin")
      player.atking = false;
      wait(0.5).then(() => player.atkCd = 0)
    }
  }
  if(!gamePaused && (player.anim=="idle") && (isKeyDown('a')||isKeyDown('d')||isKeyDown('left')||isKeyDown('right'))){
    player.play("run", {speed: 12});
    player.anim="run";
  }
  // if(player.frame==26) player.play("idle");
  
  // if(player.isGrounded()) player.canDoubleJump = true;
  if((isKeyPressed("w")||isKeyPressed("up")) && !player.atking && !gamePaused){
    if(player.isGrounded()){
      player.jump(1000);
      player.play("jump", {speed: 24});
      player.anim="jump";
      // if(!player.isGrounded()) player.play("jump");
      // player.canDoubleJump = true;
    }
  }
  if((isKeyDown("a")||isKeyDown("left")) && !player.atking && !gamePaused){
    player.pos.x-=spd;
    player.flipX(1);
  }
  if((isKeyDown("d")||isKeyDown("right")) && !player.atking && !gamePaused){
    player.pos.x+=spd;
    player.flipX(0);
  }
});

  
})

scene("cutscene", async(mapaId) => {
async function say(txt, icone){
  await wait(0.1);
  add([
    rect(width()-100, 300),
    pos(width()/2, height()-50),
    color(BLACK),
    anchor("bot"),
    fixed(),
    outline(10, WHITE),
    "saying",
  ]);
  add([
    sprite(icone),
    pos(100+100, height()-100),
    anchor("bot"),
    fixed(),
    "saying",
  ])
  add([
    text(txt, {width: width()-300, size: 24, font: "oswald", align: "center"}),
    pos(width()/2+100, height()-300),
    color(WHITE),
    anchor("top"),
    fixed(),
    "saying",
  ])
  

  let stop = false;
  let stopEvent = onKeyPress("z", () => stop = true);
  while(1){
    if(stop) break;
    await wait(3/100);
  }
  stopEvent();
  destroyAll("saying");
  return;
}
function loadMap (mapa, posX, posY, size = 64){
  maxHeight = (mapa.length+8)*size+posY;
  for(let y = 0; y<mapa.length; y++){
    for(let x = 0; x<mapa[y].length; x++){
      let spriteName = "";
      let escala = 0.5;
      if(mapa[y][x] == 'p'){
        spriteName = "placa";
        escala = 5;
      }
      if(mapa[y][x] == 'e'){
        spriteName = "exit";
        escala = 8;
      }
      if(mapa[y][x] == 'b'){
        spriteName += "grass";
        if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
        if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
        if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
        if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
      }
      if(mapa[y][x] == 'h'){
        spriteName += "hill";
        if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
        if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
        if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
        if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
      }
      
      if(spriteName == "") continue;
      let obj = add([
        sprite(spriteName),
        pos(posX+size*x, posY+size*y),
        anchor("center"),
        scale(escala, escala),
      ]);
      if(spriteName.startsWith("grass") && spriteName != "grass"){
        obj.use(area());
        obj.use(body({isStatic: true}));
      }
    }
  }
}
  if(mapaId == 3){
    gravity(2000);
    add([
      sprite("forest"),
      pos(0, 0),
      fixed(),
      scale(1.2),
      z(-999),
    ])
    await say("Hm.. parece que um certo alguém está perdido...", "iconFox");
    loadMap(["                     ", " bbbbbbbbbbbbbbbbbbb ", "                     "], 0, 450);
    await wait(0.1);
    
    let player = add([
      sprite("otter"),
      pos(64, 320),
      scale(0.2),
      anchor("center"),
      area({
        shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180),]),
      }),
      body(),
      "player"
    ])
    player.play("idle");
    let fox = add([
      sprite("fox"),
      pos(400, 320),
      anchor("center"),
      scale(4),
      // area({ shape: new Polygon([vec2(-7, 15), vec2(7, 15), vec2(7, 0), vec2(-7, 0),]) }),
      area({ shape: new Polygon([vec2(-7, 15), vec2(0, 15), vec2(0, 7), vec2(-7, 7),]) }),
      body(),
      "fox"
    ])
    fox.flipX(1);
    await wait(1);
    player.onGround(async() => {await player.play("land"); player.play("idle")})
    fox.play("attack", {speed: 11});
    for(let i = 0; i<40; i++){
      fox.pos.x-=8;
      await wait(0.025);
      if(i == 7){ player.jump(700); player.play("jump") };
      if(i>7) player.pos.x+=10;
      
      if(player.frame==19){
        player.play("jump");
      }
    }
    await wait(1);
    await say("Tsk, você desviou do ataque...", "iconFox");
    let eagle = add([
      sprite("eagle"),
      pos(200, -20),
    ]);
    eagle.play("fly", {loop: true});
    for(let i = 0; i<20; i++){
      eagle.pos.y += 10;
      await wait(0.05);
    }
    await wait(1);
    await say("Ei! O que está acontecendo aqui?", "iconEagle");
    await say("Cai fora, essa lontra é minha presa", "iconFox");
    await say("Não é como se você conseguisse atacar um animal aéreo direito..", "iconEagle");
    await say("Veremos isso outra hora...", "iconFox");
    fox.play("attack", {speed: 11});
    for(let i = 0; i<40; i++){
      fox.pos.x-=8;
      await wait(0.025);
    }
    await say("Vamos lá lontrinha, eu sei um caminho para chegar em cima da cachoeira,\né só subir a montanha, eu tô indo pra lá também.", "iconEagle"); //hmm.... como será q a águia sabe q a lontra qr subir a cachoeira...
    player.play("run", {loop: true});
    for(let i = 0; i<100; i++){
      player.pos.x+=8;
      await wait(0.025);
    }
    go("game", mapaId+1);
  }
})
scene("bossfight", async(boss) => {
  let gamePaused = true;
  function loadMap (mapa, posX, posY, size = 64){
    maxHeight = (mapa.length+8)*size+posY;
    for(let y = 0; y<mapa.length; y++){
      for(let x = 0; x<mapa[y].length; x++){
        let spriteName = "";
        let escala = 0.5;
        if(mapa[y][x] == 'p'){
          spriteName = "placa";
          escala = 5;
        }
        if(mapa[y][x] == 'e'){
          spriteName = "exit";
          escala = 8;
        }
        if(mapa[y][x] == 'b'){
          spriteName += "grass";
          if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
          if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
          if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
          if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
        }
        if(mapa[y][x] == 'h'){
          spriteName += "hill";
          if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
          if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
          if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
          if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
        }
        
        if(spriteName == "") continue;
        let obj = add([
          sprite(spriteName),
          pos(posX+size*x, posY+size*y),
          anchor("center"),
          scale(escala, escala),
        ]);
        if(spriteName.startsWith("grass") && spriteName != "grass"){
          obj.use(area());
          obj.use(body({isStatic: true}));
        }
      }
    }
  }
  let a = add([
    rect(width(), height()),
    pos(0, 0),
    color(BLACK),
    opacity(1),
    z(2),
  ])
  async function say(txt, icone){
  gamePaused = true;
  await wait(0.1);
  add([
    rect(width()-100, 300),
    pos(width()/2, height()-50),
    color(BLACK),
    anchor("bot"),
    fixed(),
    outline(10, WHITE),
    "saying",
  ])
  add([
    sprite(icone),
    pos(100+100, height()-100),
    color(WHITE),
    anchor("bot"),
    fixed(),
    "saying",
  ])
  add([
    text(txt, {width: width()-300, size: 24, font: "oswald", align: "center"}),
    pos(width()/2+100, height()-300),
    color(WHITE),
    anchor("top"),
    fixed(),
    "saying",
  ])
  

  let stop = false;
  let stopEvent = onKeyPress("z", () => stop = true);
  while(1){
    if(stop) break;
    await wait(3/100);
  }
  stopEvent();
  destroyAll("saying");
  gamePaused = false;
  return;
}
  
  loadMap(["                    ",
           "                    ",
           "                    ",
           " bbbbbbbbbbbbbbbbbb ",
           "                    ",], 0, 650);
  
  if(boss == "fox"){
    add([
      sprite("forest"),
      pos(0, 0),
      fixed(),
      scale(1.2),
      z(-999),
    ])
    await fadeOut(a, 3, false);
    await say("Eu bem que queria te atacar, mas o desenvolvedor desse jogo\nnão quis programar mais uma luta...", "iconFox");
    
    let fox = add([
      sprite("fox"),
      pos(600, 320),
      anchor("center"),
      scale(4),
      // area({ shape: new Polygon([vec2(-7, 15), vec2(7, 15), vec2(7, 0), vec2(-7, 0),]) }),
      area({ shape: new Polygon([vec2(-7, 15), vec2(0, 15), vec2(0, 7), vec2(-7, 7),]) }),
      body(),
      "fox"
    ])
    fox.flipX(1);
    
    gravity(2000);
    
    let player = add([
      sprite("otter"),
      pos(200, 320),
      scale(0.2),
      area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180),]) }),
      body(),
      anchor("center"),
    ])
    await wait(1);
    await say("Não é culpa minha, não tenho tempo suficiente :(", "iconDvd");
    await say("A culpa é de certo alguém que faz aniversário logo no início das férias :(", "iconDvd");
    await say("Discordo, você que é preguiçoso e quer ficar assistindo Kimetsu no Yaiba", "iconFox");
    await say("Po, se eu não for assistir anime nas férias, quando que vou assistir?", "iconDvd");
    await say("Não ligo, problema seu de programar tão lento", "iconFox");
    await say("Seu insolente, não contrarie o seu Criador", "iconDvd");
    let targetPos = fox.pos;
    await wait(1);
    fox.destroy();
    await addKaboom(targetPos);
    await wait(1);
    await say("Pronto, destruí a raposa pra você, você pode seguir em frente com a Coruja", "iconDvd");
    
    player.play("run", {loop: true});
    // wait(0.5).then(() => player.play("run"));
    for(let i = 0; i<120; i++){
      player.pos.x+=8;
      await wait(0.01);
    }
    go("game", 12);
  }
  if(boss == "eagle"){
    add([
      sprite("mountain"),
      pos(0, 0),
      fixed(),
      scale(1.2),
      z(-999),
    ])
    await fadeOut(a, 3, false);
    await say("Acho que você deveria saber que subir uma montanha com uma águia não é uma boa ideia, né?", "iconEagle");
    await say("Além do mais é difícil você ter que subir a montanha pra chegar na parte de cima da cachoeira cujo rio não nasce nessa montanha", "iconEagle");
    await say("Bom, de qualquer jeito...", "iconEagle");
    gravity(2000);
    
    let player = add([
      sprite("otter"),
      pos(width()/2, height()*3/4),
      scale(0.2),
      area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180),]) }),
      body(),
      anchor("center"),
      {
        canDoubleJump: false,
        wasGroundedLastFrame: true,
        anim: "idle",
        atking: false,
      }
    ])
    onKeyPress("a", () => console.log(player.atking));
    player.play("idle");
    player.anim="idle";
    let spd = 10;
    player.onAnimEnd(() => {
      player.play("idle")
      player.anim="idle";
    });
    let playerLastAnim = "jump";
    let eagle = add([
      sprite("eagle"),
      pos(width()/2, -20),
      anchor("bot"),
      area({ shape: new Polygon([vec2(-25, -25), vec2(25, -25), vec2(25, -75), vec2(-25, -75),]) }),
      {
        health: 5,
        atk3: false,
        atking: false,
      },
      "eagle",
    ]);
    onUpdate(async() => {
      playerLastAnim = player.anim;
      // animations
      if(player.frame == 22||player.frame==26||player.frame==35){
        if(player.frame==35) player.atking = false;
        player.play("idle");
        player.anim="idle";
      }
      if(!player.isGrounded()){
        player.wasGroundedLastFrame = false;
        if(player.anim == "jump" && player.frame==19){
          player.play("jump");
          player.anim = "jump";
        }
      } else if(!player.wasGroundedLastFrame){
        player.play("land", {speed: 24});
        player.anim="land";
        player.wasGroundedLastFrame = true;
      } else if(isKeyPressed("space")){
        if(!player.atkCd && !gamePaused){
          player.atkCd = 1;
          player.atking = true;
          if(player.isColliding(eagle)){
            eagle.health--;
          }
          await player.play("spin");
          player.atking = false;
          wait(1).then(() => player.atkCd = 0);
        }
      }
      if(!gamePaused && (player.anim=="idle") && (isKeyDown('a')||isKeyDown('d')||isKeyDown('left')||isKeyDown('right'))){
        player.play("run", {speed: 12});
        player.anim="run";
      }
      if((isKeyPressed("w")||isKeyPressed("up")) && !player.atking && !gamePaused){
        if(player.isGrounded()){
          player.jump(750);
          player.play("jump", {speed: 24});
          player.anim="jump";
        }
      }
      if((isKeyDown("a")||isKeyDown("left")) && !player.atking && !gamePaused){
        player.pos.x-=spd;
        player.flipX(1);
      }
      if((isKeyDown("d")||isKeyDown("right")) && !player.atking && !gamePaused){
        player.pos.x+=spd;
        player.flipX(0);
      }
    });
    await say("Olá! Eu sou o DvD", "iconDvd");
    await say("Só passando para lembrar que você pode usar espaço para atacar,\nembora não funcione no ar. Mas cuidado para não tocar na garra da águia", "iconDvd");
    
    eagle.play("fly", {loop: true});
    for(let i = 0; i<20; i++){
      eagle.pos.y += 10;
      await wait(0.05);
    }
    let atk1 = async() => {
      eagle.atking = true;
      eagle.play("attack1");
      eagle.pos.x = player.pos.x;
      eagle.use(body());
      await wait(1);
      eagle.unuse("body");
      eagle.atking = false;
      await wait(1);
      eagle.play("fly", { loop: true });
      for(let i = 0; i<60; i++){
        eagle.pos.y -= 10;
        await wait(0.025);
      }
    }
    
    let atk2 = async() => {
      eagle.atking = true;
      let flip = (Math.random() > 0.5);
      // let flip = true;
      eagle.play("attack2");
      let playerX = player.pos.x;
      eagle.flipX(flip);
      eagle.pos.x = -100;
      if(flip) eagle.pos.x = width()+100;
      eagle.pos.y = 110; //desce 700
      
      for(let i = 0; i<50; i++){
        if(!flip){
          eagle.pos.y += 14;
          eagle.pos.x += playerX/50+2;
        } else {
          eagle.pos.y += 14;
          eagle.pos.x -= (width()-playerX)/50+2;
        }
        await wait(0.01);
      }
      eagle.atking = false;
      eagle.play("fly", { loop: true });
      
      await wait(2);
      for(let i = 0; i<60; i++){
        eagle.pos.y -= 10;
        await wait(0.025);
      }
    }
    let atk3 = async() => {
      eagle.atk3 = true;
      // let flip = (Math.random() > 0.5);
      let flip = false;
      eagle.play("attack2");
      let playerX = player.pos.x;
      eagle.flipX(flip);
      eagle.pos.x = -100;
      if(flip) eagle.pos.x = width()+100;
      eagle.pos.y = 850;
      
      for(let i = 0; i<100; i++){
        if(!flip){
          eagle.pos.x += width()/80;
        } else {
          eagle.pos.x -= width()/80;
        }
        await wait(0.01);
      }
      eagle.atk3 = false;
      eagle.pos.y = 0; eagle.pos.x = width()/2;
      eagle.play("fly", { loop: true });
      
      for(let i = 0; i<20; i++){
        eagle.pos.y += 10;
        await wait(0.05);
      }
    }
    player.onCollide("eagle", async() => {
      let dist = Math.abs(player.pos.x - eagle.pos.x);
      if((dist<80 && eagle.atking) || eagle.atk3){
        await fadeIn(a, 3, false);
        go("bossfight", "eagle");
      }
    })
    while(eagle.health > 0){
      await wait(2);
      for(let i = 0; i<20; i++){
        eagle.pos.y -= 10;
        await wait(0.05);
      }
      if(Math.random() < 0.333){ await atk1(); }
      else if(Math.random() < 0.5){ await atk2(); }
      else { await atk3(); }
    }
    // let gamePaused = true;
    await say("Argh, tem alguém vindo, melhor eu dar o fora", "iconEagle");
    for(let i = 0; i<40; i++){
      eagle.pos.y -= 10;
      await wait(0.05);
    }
    gamePaused = true;
    let owl = add([
      sprite("owl"),
      pos(0, height()/4),
      scale(0.25),
      move(RIGHT, 600),
      fixed(),
    ])
    owl.play("fly", {loop: true, pingpong: true});
    await wait(1);
    owl.unuse("move");
    await wait(1.5);
    owl.flipX(1);
    await wait(1.5);
    owl.flipX(0);
    for(let i = 0; i<40; i++){
      owl.pos.x += 10;
      await wait(0.01);
    }
    owl.flipX(1);
    await say("Ué, jurei que tinha outra pessoa por aqui", "iconOwl");
    await say("Pessoa ou animal?", "iconDvd");
    await say("Animal duuh... muda muita coisa\nAlém do mais, foi você que decidiu minha fala seu idiota", "iconOwl");
    await say("OUU!! NÃO ME CHAME IDIOTA", "iconDvd");
    await say("ok ok, mas você tá atrapalhando a história, ent gentilmente, por favor sai daqui", "iconOwl");
    await say("Seu ajskdgaghdsgag\ntaboooooom", "iconDvd");
    await say("Bom, de qualquer jeito você lembra quem sou eu, né?", "iconOwl");
    await say("...\n\nNão", "iconOtter");
    await say("Sua cara de peixe, sou a coruja que te ajudou no começo do jogooo", "iconOwl");
    await say("Ata, ok.", "iconOtter");
    await say('Como assim "Ata, ok."? Você nem se sente um pouco culpada?\nVou falar isso pro Droppo :(', "iconOwl");
    await say("Tabom, não ligo.", "iconOtter");
    await say("Ha! Bem dito!", "iconDvd");
    await say("Asgdhsggjag :(((", "iconOwl");
    
    player.play("run", {loop: true});
    for(let i = 0; i<100; i++){
      player.pos.x+=8;
      await wait(0.01);
    }
    go("game", 9);
  }
})
scene("game", async(mapaId = 0) => {
  if(mapaId == 14) go("story3");
  onKeyPress("n", () => go("game", mapaId+1))
if(mapaId == 3) go("cutscene", 3);
if(mapaId == 8) go("bossfight", "eagle");
let gamePaused = false, maxHeight = 999999;
onKeyPress("p", async() => gamePaused = !gamePaused);
async function say(txt, icone){
  gamePaused = true;
  await wait(0.1);
  add([
    rect(width()-100, 300),
    pos(width()/2, height()-50),
    color(BLACK),
    anchor("bot"),
    fixed(),
    outline(10, WHITE),
    "saying",
  ])
  add([
    sprite(icone),
    pos(100+100, height()-100),
    color(WHITE),
    anchor("bot"),
    fixed(),
    "saying",
  ])
  add([
    text(txt, {width: width()-400, size: 24, font: "oswald", align: "center"}),
    pos(width()/2+150, height()-300),
    color(WHITE),
    anchor("top"),
    fixed(),
    "saying",
  ])
  

  let stop = false;
  let stopEvent = onKeyPress("z", () => stop = true);
  while(1){
    if(stop) break;
    await wait(3/100);
  }
  stopEvent();
  destroyAll("saying");
  gamePaused = false;
  return;
}
function loadMap (mapa, posX, posY, size = 64){ //1231
  maxHeight = (mapa.length+8)*size+posY;
  for(let y = 0; y<mapa.length; y++){
    for(let x = 0; x<mapa[y].length; x++){
      let spriteName = "";
      let escala = 0.5;
      if(mapa[y][x] == 'p'){
        spriteName = "placa";
        escala = 5;
      }
      if(mapa[y][x] == 'o'){
        spriteName = "owlStanding";
        escala = 0.2;
      }
      if(mapa[y][x] == 'E'){
        spriteName = "blockedExit";
        escala = 8;
      }
      if(mapa[y][x] == 'e'){
        spriteName = "exit";
        escala = 8;
      }
      if(mapa[y][x] == 'a'){
        spriteName = "eagle";
        escala = 1;
      }
      if(mapa[y][x] == 'f'){
        spriteName = "flower";
        escala = 1;
      }
      if(mapa[y][x] == 'b'){
        spriteName += "grass";
        if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
        if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
        if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
        if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
      }
      if(mapa[y][x] == 'h'){
        spriteName += "hill";
        if(mapa[y-1][x] != 'b' && mapa[y-1][x] != 'h') spriteName += "top";
        if(mapa[y+1][x] != 'b' && mapa[y+1][x] != 'h') spriteName += "bot";
        if(mapa[y][x+1] != 'b' && mapa[y][x+1] != 'h') spriteName += "right";
        if(mapa[y][x-1] != 'b' && mapa[y][x-1] != 'h') spriteName += "left";
      }
      
      if(spriteName == "") continue;
      let obj = add([
        sprite(spriteName),
        pos(posX+size*x, posY+size*y),
        anchor("bot"),
        scale(escala, escala),
      ]);
      if(spriteName == "eagle"){
        obj.play("fly", { loop: true });
        obj.use(area());
        console.log(obj.pos.x);
        obj.use("interactiblePressZ");
        if(mapaId == 4){
          if(obj.pos.x == 28){
            obj.actionPressZ = say;
            obj.argsPressZ = ["Só segue em frente", "iconEagle"];
          } else {
            obj.actionPressZ = say;
            obj.argsPressZ = ["Vai logo", "iconEagle"];
          }
        }
        if(mapaId == 5){
          obj.actionPressZ = say;
          obj.argsPressZ = ["Para quem não consegue voar, essas flores são bem chatas...", "iconEagle"];
        }
        if(mapaId == 6){
          obj.actionPressZ = say;
          obj.argsPressZ = ["Falta pouco pra chegar no topo da montanha\n\n\nquer dizer, subir a cachoeira, que fica no caminho", "iconEagle"];
        }
        if(mapaId == 7){
          obj.actionPressZ = say;
          obj.argsPressZ = ["Só entrar nessa passagem do lado e pronto, você chegará ao seu destino", "iconEagle"];
        }
      }//aquiii
      if(spriteName == "owlStanding"){
        obj.use(area());
        obj.use("interactiblePressZ")
        if(mapaId == 9){
          if(obj.pos.x == 28){
            obj.actionPressZ = say;
            obj.argsPressZ = ["Só avisando que ainda te odeio, mas recomendo você descer a montanha caso a águia(acho que era uma águia antes, né?) voltar", "iconOwl"];
          } else {
            obj.actionPressZ = say;
            obj.argsPressZ = ["Eu disse para descer, não subir, cara de peixe", "iconOwl"];
          }
        }
        if(mapaId == 10){
          obj.actionPressZ = say;
          obj.argsPressZ = ["O Labirinto da Caverna... Dentre todas as pessoas que já entraram, todas saíram\nAté porque só o DvD entrou e escreveu nessa placa.\nSe você não passar, sem ofensas, mas você é noob.", "iconOwl"];
        }
        if(mapaId == 12){
          obj.actionPressZ = say;
          obj.argsPressZ = ["Quase lá...", "iconOwl"];
        }
        
        if(mapaId == 13){
          obj.actionPressZ = say;
          obj.argsPressZ = ["A cachoeira está logo a frente...", "iconOwl"];
        }
      }
      if(spriteName.startsWith("grass")){
        if(spriteName!="grass"){
          obj.use(area());
          obj.use(body({isStatic: true,}));
        }
      }
      if(spriteName == "flower"){
        obj.use(area());
        obj.use("interactibleOnCollide");
        obj.action = go;
        obj.args = ["game", mapaId];
      }
      if(spriteName == "placa"){
        console.log(obj.pos);
        obj.use(area());
        obj.use("interactiblePressZ");
        if(mapaId == 0){
          if(obj.pos.x == 28){
            obj.actionPressZ = say;
            obj.argsPressZ = ["Setas para se mover e pular, z para interagir com objetos.\n\n\n\n\n\nZ para continuar...", "iconPlaca"];
          }
          if(obj.pos.x == 1756){
            obj.actionPressZ = say;
            obj.argsPressZ = ["Para subir a cachoeira, passe pelo caminho logo ao lado.", "iconPlaca"];
          }
        }
        if(mapaId == 2){
          obj.actionPressZ = say;
          obj.argsPressZ = ["Para subir a cachoeira, passe pelo caminho logo ao lado.", "iconPlaca"];
        }
        if(mapaId == 5){
          if(obj.pos.x == 28){
            obj.actionPressZ = say;
            obj.argsPressZ = ["Cuidado com o veneno nos espinhos das flores", "iconPlaca"];
          }
        }
        if(mapaId == 7){
          obj.actionPressZ = say;
          obj.argsPressZ = ["Olá!", "iconPlaca"];
        }
        if(mapaId == 9){
          obj.actionPressZ = say;
          obj.argsPressZ = ["O Labirinto da Caverna encontra-se 2 fases a frente.\nPara subir a cachoeira, passe por essa caverna.", "iconPlaca"];
        }
      }
      if(spriteName == "exit"){
        obj.use(area());
        obj.use("interactiblePressZ");
        obj.actionPressZ = go;
        obj.argsPressZ = ["game", mapaId+1];
      }
      if(spriteName == "blockedExit"){
        obj.use(area());
        obj.use("interactiblePressZ");
        obj.actionPressZ = say;
        obj.argsPressZ = ["Esse caminho está bloqueado", "iconBlockedExit"];
      }
    }
  }
}

loadMap(mapas[mapaId], -100, 200);
gravity(2000);
camPos({x: 0, y: 0});
if(mapaId == 0 || mapaId == 1){
  add([
    sprite("waterfall"),
    pos(0, 0),
    fixed(),
    scale(1.2),
    z(-999),
  ])
} else if(mapaId == 2 || mapaId == 3 || mapaId == 4 || mapaId == 5 || mapaId > 9) {
  add([
    sprite("forest"),
    pos(0, 0),
    fixed(),
    scale(1.2),
    z(-999),
  ])
} else if(mapaId >= 6 && mapaId <= 9) {
  add([
    sprite("mountain"),
    pos(0, 0),
    fixed(),
    scale(1.2),
    z(-999),
  ])
}
if(mapaId == 0){
  let owl = add([
    sprite("owl"),
    pos(0, height()/4),
    scale(0.25),
    move(RIGHT, 600),
    fixed(),
  ])
  owl.play("fly", {loop: true, pingpong: true});
  await wait(2);
} else if(mapaId == 11) go("lab", 0)
await wait(0.1);
let player = add([
  sprite("otter"),
  pos(0, 0),
  scale(0.2),
  area({ shape: new Polygon([vec2(-300, 25), vec2(300, 25), vec2(300, 180), vec2(-300, 180),]) }),
  body(),
  anchor("center"),
  {
    canDoubleJump: false,
    wasGroundedLastFrame: true,
    anim: "idle",
    atking: false,
  }
])
onUpdate(() => {
  if(player.pos.y>maxHeight) go("game", mapaId);
})
//-----interactibles-----
let collidingInteractible;
player.onCollide("interactibleOnCollide", (i) => {
  i.action(...i.args);
})

player.onCollide("interactiblePressZ", (i) => {
  collidingInteractible = i;
  add([
    text("Aperte Z", {size: 20, font: "oswald"}),
    pos(i.pos.x, i.pos.y+32),
    anchor("center"),
    "temporario"
  ])
})
onUpdate(() => {if(collidingInteractible) if(!player.isColliding(collidingInteractible)) destroyAll("temporario")});
onKeyPress("z", async() => {
if(!gamePaused){
  if(collidingInteractible){
    if(player.isColliding(collidingInteractible)) collidingInteractible.actionPressZ(...collidingInteractible.argsPressZ);
  }
}
})

onUpdate(() => {
  camPos(player.pos.x+300, player.pos.y-200);  
});
player.play("idle");
player.anim="idle";
  // add([
  //   rect(500, 200),
  //   pos(250, 500),
  //   anchor("center"),
  //   area(),
  //   body({ isStatic: true })
  // ])
let spd = 10;
player.onAnimEnd(() => {
  player.play("idle")
  player.anim="idle";
});
let playerLastAnim = "jump";
onUpdate(async() => {
  playerLastAnim = player.anim;
  // animations
  if(player.frame == 22||player.frame==26||player.frame==35){
    if(player.frame==35) player.atking = false;
    player.play("idle");
    player.anim="idle";
  }
  if(!player.isGrounded()){
    player.wasGroundedLastFrame = false;
    if(player.anim == "jump" && player.frame==19){
      player.play("jump");
      player.anim = "jump";
    }
  } else if(!player.wasGroundedLastFrame){
    player.play("land", {speed: 24});
    player.anim="land";
    player.wasGroundedLastFrame = true;
  } else if(isKeyPressed("space")){
    console.log(!gamePaused)
    if(!player.atkCd && !gamePaused){
      player.atkCd = 1;
      player.atking = true;
      await player.play("spin")
      player.atking = false;
      wait(0.5).then(() => player.atkCd = 0)
    }
  }
  if(!gamePaused && (player.anim=="idle") && (isKeyDown('a')||isKeyDown('d')||isKeyDown('left')||isKeyDown('right'))){
    player.play("run", {speed: 12});
    player.anim="run";
  }
  // if(player.frame==26) player.play("idle");
  
  // if(player.isGrounded()) player.canDoubleJump = true;
  if((isKeyPressed("w")||isKeyPressed("up")) && !player.atking && !gamePaused){
    if(player.isGrounded()){
      player.jump(1000);
      player.play("jump", {speed: 24});
      player.anim="jump";
      // if(!player.isGrounded()) player.play("jump");
      // player.canDoubleJump = true;
    }
  }
  if((isKeyDown("a")||isKeyDown("left")) && !player.atking && !gamePaused){
    player.pos.x-=spd;
    player.flipX(1);
  }
  if((isKeyDown("d")||isKeyDown("right")) && !player.atking && !gamePaused){
    player.pos.x+=spd;
    player.flipX(0);
  }
});
});
scene("menu", async() => {
  let ooog = add([
    sprite("OOOGGames"),
    pos(width()/4, height()/4+200),
    anchor("center"),
    scale(0.5),
  ])
  let ooogtxt = add([
    text("OOOG Games", {font: "oswald", size: 60}),
    pos(width()/4, height()/2+200),
    anchor("center"),
  ])
  let spickey = add([
    sprite("spickey"),
    pos(width()*3/4, height()/4+200),
    anchor("center"),
    scale(0.5),
  ])
  let spickeytxt = add([
    text("Spickey Developments", {font: "oswald", size: 60}),
    pos(width()*3/4, height()/2+200),
    anchor("center"),
  ])
  fadeIn(ooog, 3);
  fadeIn(ooogtxt, 3);
  fadeIn(spickey, 3);
  await fadeIn(spickeytxt, 3);
  let stop = false;
  let stopEvent = onKeyPress(() => stop = true);
  for(let i = 0; i<100; i++){
    if(stop) break;
    await wait(3/100);
  }
  stopEvent();
  fadeOut(ooog, 3);
  fadeOut(ooogtxt, 3);
  fadeOut(spickey, 3);
  await fadeOut(spickeytxt, 3);
  go("story1");
});
scene("story1", async() => {
  let storyTxt = [];
  storyTxt[0] = add([
    text("Uma lontra adormece em um rio e é levado pela correnteza", {font: "open sans", size: 24}),
    pos(width()/2, height()/2-48*1),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[0], 3);
  storyTxt[1] = add([
    text("Após várias horas, ela acorda e se depara abaixo de uma cachoeira", {font: "open sans", size: 24}),
    pos(width()/2, height()/2),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[1], 3);
  storyTxt[2] = add([
    text("Ela logo percebe que está perdida", {font: "open sans", size: 24}),
    pos(width()/2, height()/2+48*1),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[2], 3);
  storyTxt[3] = add([
    text("Aperte qualquer tecla para continuar...", {font: "open sans", size: 24}),
    pos(width()/2, height()-48),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[3], 3);
  let pressedAlrd = false;
  onKeyPress(async() => {
    if(!await pressedAlrd){
      pressedAlrd = true;
      fadeOut(storyTxt[0], 3);
      fadeOut(storyTxt[1], 3);
      fadeOut(storyTxt[2], 3);
      await fadeOut(storyTxt[3], 3);
      go("story2");
    }
  })
});
scene("story2", async() => {
  let storyTxt = [];
  storyTxt[0] = add([
    text('"Quem é essa lontra que tá no rio, Drop?"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2-48*1),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[0], 3);
  storyTxt[1] = add([
    text('"Não sei... olha! Ela acordou"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[1], 3);
  storyTxt[2] = add([
    text("...", {font: "open sans", size: 24}),
    pos(width()/2, height()/2+48*1),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[2], 3);
  storyTxt[4] = add([
    text('"Ah, para subir a cachoeira? Segue para frente e aí vai ter uma placa com as orientações"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2+48*2),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[4], 3);
  storyTxt[3] = add([
    text("Aperte qualquer tecla para continuar...", {font: "open sans", size: 24}),
    pos(width()/2, height()-48),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[3], 3);
  let pressedAlrd = false;
  onKeyPress(async() => {
    if(!await pressedAlrd){
      pressedAlrd = true;
      fadeOut(storyTxt[0], 3, false);
      fadeOut(storyTxt[1], 3, false);
      fadeOut(storyTxt[2], 3, false);
      fadeOut(storyTxt[4], 3, false);
      await fadeOut(storyTxt[3], 3, false);
      go("game");
    }
  })
});
scene("story3", async() => {
  
  add([
    sprite("waterfall"),
    pos(0, 0),
    fixed(),
    scale(1.2),
    z(-999),
  ])
  let storyTxt = [];
  storyTxt[0] = add([
    text('"Parece que é isso, chegamos em cima da cachoeira"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2-48*1),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[0], 3);
  storyTxt[1] = add([
    text('"Acho que isso aí é um adeus então"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[1], 3);
  storyTxt[2] = add([
    text('"Acho que voltaremos a nos ver algum dia, mas deve demorar até o aniversário do droppo"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2+48*1),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[2], 3);
  storyTxt[4] = add([
    text('"Então até a próxima, Cara de Peixe, e feliz aniversário"', {font: "open sans", size: 24}),
    pos(width()/2, height()/2+48*2),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[4], 3);
  storyTxt[3] = add([
    text("Fim. Espero que tenha gostado :D - DvD, o programador do jogo", {font: "open sans", size: 24}),
    pos(width()/2, height()-48),
    anchor("center"),
    opacity(0),
  ])
  await fadeIn(storyTxt[3], 3);
  let pressedAlrd = false;
  onKeyPress(async() => {
    if(!await pressedAlrd){
      pressedAlrd = true;
      fadeOut(storyTxt[0], 3, false);
      fadeOut(storyTxt[1], 3, false);
      fadeOut(storyTxt[2], 3, false);
      fadeOut(storyTxt[4], 3, false);
      await fadeOut(storyTxt[3], 2, false);
      
    let fim = add([
      sprite("fim"),
      pos(0, 0),
      fixed(),
      scale(1.2),
      z(-999),
    ])
      await fadeIn(fim, 2, false);
    }
  })
});
go("menu");
// go("story3");