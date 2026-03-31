import { useState, useEffect, useCallback, useRef } from "react";
import { Trophy, RefreshCw, Heart } from "lucide-react";
import "./L2alphabet.css";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const BALLOON_COLORS = ["#FF595E","#FF924C","#FFCA3A","#8AC926","#1982C4","#6A4C93","#FF6B9D","#00C9B1"];

const TRAIN_BOTTOM_PCT = 14;

// ── tiny synth ──────────────────────────────────────────────────
function useAudio() {
  const ctx = useRef(null);
  const ac = () => { if (!ctx.current) ctx.current = new (window.AudioContext||window.webkitAudioContext)(); return ctx.current; };
  const tone = (freq, type, dur, vol=0.18) => {
    try {
      const c=ac(), o=c.createOscillator(), g=c.createGain();
      o.connect(g); g.connect(c.destination);
      o.frequency.value=freq; o.type=type;
      g.gain.setValueAtTime(vol, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime+dur);
      o.start(); o.stop(c.currentTime+dur);
    } catch{}
  };
  return {
    pop:   ()=>{ tone(600,'sine',0.08,0.28); setTimeout(()=>tone(300,'sine',0.12,0.14),40); },
    star:  ()=>{ [523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,'sine',0.22),i*80)); },
    cross: ()=>{ tone(160,'sawtooth',0.35,0.15); },
  };
}

// ── sub-components (Balloon, FallingLetter, PopBurst, Train parts) ──

function Balloon({ b, onClick }) {
  return (
    <button
      onClick={() => onClick(b)}
      style={{
        position: "absolute", 
        left: `${b.x}%`, 
        top: `${b.y}%`,
        background: "none", 
        border: "none", 
        cursor: "pointer", 
        zIndex: 40,
        transition: "top 2s linear, left 2s linear", 
        filter: "drop-shadow(3px 8px 12px rgba(0,0,0,0.2))",
      }}
      className="balloon-btn"
    >
      <div style={{ position: "relative", width: 90, height: 120 }}>
        <svg width="90" height="115" viewBox="0 0 64 82">
          <defs>
            <radialGradient id={`rg${b.id}`} cx="35%" cy="28%" r="65%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.1)" />
            </radialGradient>
          </defs>
          <ellipse cx="32" cy="32" rx="30" ry="32" fill={b.color} />
          <ellipse cx="32" cy="32" rx="30" ry="32" fill={`url(#rg${b.id})`} />
          <ellipse cx="24" cy="19" rx="9" ry="7" fill="white" opacity="0.4" transform="rotate(-18,24,19)" />
          <ellipse cx="32" cy="64" rx="4" ry="3" fill={b.color} />
          <path d="M30,67 Q26,74 32,82" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />
        </svg>
        <span style={{
          position: "absolute", 
          top: 15, left: 0, right: 0, textAlign: "center",
          fontSize: 38, fontWeight: 900, color: "white", lineHeight: 1,
          textShadow: "0 3px 8px rgba(0,0,0,0.4)",
          fontFamily: "'Fredoka One', cursive",
          userSelect: "none",
        }}>
          {b.letter}
        </span>
      </div>
    </button>
  );
}

function FallingLetter({ item, onLand }) {
  const ref = useRef(null);
  
  useEffect(() => {
    const el = ref.current; 
    if (!el) return;

    el.style.left = item.fromX + "px";
    el.style.top  = item.fromY + "px";
    el.style.transform = "scale(1.5) rotate(0deg)";
    el.style.opacity = "1";

    const raf = requestAnimationFrame(() => {
      el.style.transition = "top 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), left 0.6s ease-out, transform 0.6s ease-out";
      el.style.top = item.toY + "px";
      el.style.left = item.toX + "px";
      el.style.transform = "scale(1) rotate(360deg)";
    });

    const t = setTimeout(() => onLand(item), 600);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [item, onLand]);

  return (
    <div ref={ref} style={{
      position: "fixed", zIndex: 100, pointerEvents: "none",
      width: 50, height: 50,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: `radial-gradient(circle at 30% 30%, ${item.color}, #00000022)`,
      borderRadius: "12px", boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
      fontSize: 26, fontWeight: 900, color: "white",
      fontFamily: "'Fredoka One', cursive",
      border: "2px solid rgba(255,255,255,0.3)"
    }}>
      {item.letter}
    </div>
  );
}

function PopBurst({ x, y, color, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <>
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * 360 + (Math.random() * 20 - 10);
        const distance = 40 + Math.random() * 40;
        const size = 6 + Math.random() * 8;
        const dx = Math.cos((angle * Math.PI) / 180) * distance;
        const dy = Math.sin((angle * Math.PI) / 180) * distance;

        return (
          <div
            key={i}
            style={{
              position: "fixed",
              left: x, top: y,
              width: size, height: size,
              background: i % 3 === 0 ? "#FFF" : color,
              borderRadius: i % 4 === 0 ? "2px" : "50%",
              zIndex: 70, pointerEvents: "none",
              boxShadow: `0 0 10px ${color}88`,
              animation: "pop-physic 0.55s cubic-bezier(0.1, 0.7, 0.3, 1) forwards",
              "--dx": `${dx}px`,
              "--dy": `${dy}px`,
            }}
          />
        );
      })}
    </>
  );
}

// Train sub-components (Wheel, Boogie, Locomotive, Train)
function Wheel({ size=52 }) {
  return (
    <div style={{
      width:size, height:size, background:"#1a1a2e", borderRadius:"50%",
      border:`${Math.round(size/8)}px solid #555`, flexShrink:0,
      animation:"spin 0.3s linear infinite",
      display:"flex", alignItems:"center", justifyContent:"center", position:"relative",
    }}>
      <div style={{position:"absolute",width:"55%",height:3,background:"#888",borderRadius:2}}/>
      <div style={{position:"absolute",width:3,height:"55%",background:"#888",borderRadius:2}}/>
      <div style={{width:8,height:8,background:"#aaa",borderRadius:"50%"}}/>
    </div>
  );
}

function Boogie({ color, windows=3 }) {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <div style={{
        width:128, height:70,
        background:`linear-gradient(180deg,${color} 0%,${color}cc 100%)`,
        borderRadius:"10px 10px 3px 3px", position:"relative",
        border:"3px solid rgba(0,0,0,0.25)",
        boxShadow:"inset 0 5px 10px rgba(255,255,255,0.18),0 4px 10px rgba(0,0,0,0.2)",
      }}>
        <div style={{position:"absolute",top:-5,left:-3,right:-3,height:8,background:"rgba(0,0,0,0.2)",borderRadius:"6px 6px 0 0"}}/>
        <div style={{position:"absolute",top:14,left:10,right:10,display:"flex",justifyContent:"space-around"}}>
          {[...Array(windows)].map((_,i)=>(
            <div key={i} style={{width:22,height:26,background:"#c8f0ff",border:"2px solid rgba(0,0,0,0.2)",borderRadius:3,overflow:"hidden",position:"relative"}}>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,transparent 45%,rgba(255,255,255,0.55) 45%)"}}/>
            </div>
          ))}
        </div>
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:8,background:"rgba(0,0,0,0.18)",borderRadius:"0 0 3px 3px"}}/>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",width:106,marginTop:4}}>
        <Wheel size={38}/><Wheel size={38}/>
      </div>
    </div>
  );
}

function Locomotive() {
  return (
    <div style={{display:"flex",alignItems:"flex-end",position:"relative"}}>
      <div style={{position:"absolute",top:-72,left:36,display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{width:13,height:28,background:"#222",borderRadius:"2px 2px 0 0",border:"2px solid #444"}}/>
        {[0,1,2].map(i=>(
          <div key={i} style={{
            position:"absolute",
            width:14+i*14,height:14+i*14,
            background:`rgba(210,210,230,${0.55-i*0.15})`,borderRadius:"50%",
            bottom:28+i*18,
            animation:`puff 1.4s ease-out ${i*0.35}s infinite`,
          }}/>
        ))}
      </div>
      <div style={{
        width:86,height:100,
        background:"linear-gradient(180deg,#e8380d,#a52808)",
        borderRadius:"10px 10px 0 0",position:"relative",
        border:"3px solid #7a1e04",
        boxShadow:"inset 0 5px 10px rgba(255,255,255,0.2)",
        zIndex:2,flexShrink:0,
      }}>
        <div style={{position:"absolute",top:-7,left:-3,right:-3,height:10,background:"#7a1e04",borderRadius:"6px 6px 0 0"}}/>
        <div style={{position:"absolute",top:14,left:10,width:34,height:42,background:"#b8e8ff",border:"3px solid #7a1e04",borderRadius:4,overflow:"hidden"}}>
          <div style={{width:"100%",height:"100%",background:"linear-gradient(135deg,transparent 40%,rgba(255,255,255,0.6) 40%)"}}/>
        </div>
        <div style={{position:"absolute",top:-16,right:14,width:15,height:13,background:"#FFD700",borderRadius:"50% 50% 35% 35%",border:"2px solid #B8860B"}}/>
        <div style={{position:"absolute",top:8,right:10,width:12,height:12,background:"#FFE066",borderRadius:"50%",boxShadow:"0 0 6px #FFD700"}}/>
      </div>
      <div style={{
        width:154,height:72,
        background:"linear-gradient(180deg,#e8380d,#a52808)",
        borderRadius:"36px 0 0 6px",position:"relative",
        border:"3px solid #7a1e04",marginTop:28,
        boxShadow:"inset 0 3px 8px rgba(255,255,255,0.15)",
        flexShrink:0,
      }}>
        <div style={{position:"absolute",top:-18,left:62,width:34,height:22,background:"#FFD700",borderRadius:"50% 50% 20% 20%",border:"2px solid #B8860B"}}/>
        {[38,72,108].map(x=>(
          <div key={x} style={{position:"absolute",left:x,top:0,width:4,height:"100%",background:"rgba(0,0,0,0.18)"}}/>
        ))}
        <div style={{position:"absolute",right:-10,top:"50%",transform:"translateY(-50%)",width:20,height:20,background:"#FFFDE7",borderRadius:"50%",border:"3px solid #FFD700",boxShadow:"0 0 18px 7px rgba(255,220,0,0.7)"}}/>
        <div style={{position:"absolute",right:-20,bottom:0,width:22,height:48,background:"#7a1e04",clipPath:"polygon(0 0,100% 100%,0 100%)",borderRadius:2}}/>
      </div>
      <div style={{position:"absolute",bottom:-10,left:94,display:"flex",gap:10}}>
        <Wheel size={50}/><Wheel size={50}/><Wheel size={50}/>
      </div>
    </div>
  );
}

function Train() {
  return (
    <div style={{
      position:"absolute", bottom:`${TRAIN_BOTTOM_PCT}%`, left:"50%",
      transform:"translateX(-50%)",
      display:"flex", alignItems:"flex-end", gap:0,
      animation:"chug 0.35s ease-in-out infinite",
      zIndex:20,
    }}>
      <Boogie color="#3b6fd4" windows={3}/>
      <div style={{width:10,height:8,background:"#555",marginBottom:16,flexShrink:0,borderRadius:2}}/>
      <Boogie color="#e07b20" windows={3}/>
      <div style={{width:10,height:8,background:"#555",marginBottom:16,flexShrink:0,borderRadius:2}}/>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
        <div style={{width:76,height:56,background:"linear-gradient(180deg,#2c2c3e,#111)",borderRadius:"5px 5px 2px 2px",border:"3px solid #111",position:"relative"}}>
          <div style={{position:"absolute",top:6,left:8,right:8,bottom:8,background:"repeating-linear-gradient(45deg,#333 0,#333 4px,#222 4px,#222 9px)",borderRadius:3}}/>
        </div>
        <div style={{display:"flex",gap:14,marginTop:4}}><Wheel size={36}/><Wheel size={36}/></div>
      </div>
      <div style={{width:10,height:8,background:"#555",marginBottom:16,flexShrink:0,borderRadius:2}}/>
      <Locomotive/>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────
export default function App() {
  const [score, setScore]       = useState(0);
  const [lives, setLives]       = useState(3);
  const [target, setTarget]     = useState("");
  const [balloons, setBalloons] = useState([]);
  const [falling, setFalling]   = useState([]);
  const [results, setResults]   = useState([]);
  const [bursts, setBursts]     = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(()=>{ try{return+localStorage.getItem("bths")||0}catch{return 0} });

  const audio   = useAudio();
  const idRef   = useRef(1);
  const spawnRef = useRef(null);
  const moveRef  = useRef(null);

  const newTarget = useCallback((avoid) => {
    let l; do { l=LETTERS[Math.floor(Math.random()*26)]; } while(l===avoid);
    setTarget(l); return l;
  },[]);

  useEffect(()=>{ newTarget(); }, [newTarget]);

  // spawn balloons
  useEffect(()=>{
    if(gameOver) return;
    clearInterval(spawnRef.current);
    spawnRef.current = setInterval(()=>{
      setBalloons(prev=>{
        if(prev.length>=10) return prev;
        return [...prev,{
          id:++idRef.current,
          letter:LETTERS[Math.floor(Math.random()*26)],
          x:110+Math.random()*4,
          y:3+Math.random()*42,
          color:BALLOON_COLORS[Math.floor(Math.random()*BALLOON_COLORS.length)],
          speed:0.14+Math.random()*0.22,
        }];
      });
    },1400);
    return ()=>clearInterval(spawnRef.current);
  },[gameOver]);

  // move balloons + lose life if target escapes
  useEffect(()=>{
    if(gameOver) return;
    clearInterval(moveRef.current);
    moveRef.current = setInterval(()=>{
      setBalloons(prev=>{
        const next = prev.map(b=>({...b, x:b.x-b.speed}));
        const lost = next.filter(b=>b.x < -10 && b.letter===target);
        if(lost.length){
          setLives(l=>{ const nl=l-1; if(nl<=0) setGameOver(true); return Math.max(0,nl); });
          audio.cross();
        }
        return next.filter(b=>b.x>=-10);
      });
    },16);
    return ()=>clearInterval(moveRef.current);
  },[gameOver, target, audio]);

  const clickBalloon = useCallback((b) => {
    audio.pop();
    setBalloons(prev=>prev.filter(x=>x.id!==b.id));

    const vw = window.innerWidth, vh = window.innerHeight;
    const fromX = (b.x/100)*vw + 9;
    const fromY = (b.y/100)*vh + 9;

    const trainBaseY = vh - (TRAIN_BOTTOM_PCT/100)*vh;
    const boogieRoofY = trainBaseY - 82;
    const trainCenterX = vw/2;
    const zones = [-195, -45, 100];
    const zone  = zones[Math.floor(Math.random()*zones.length)];
    const toX   = trainCenterX + zone - 23;
    const toY   = boogieRoofY - 4;

    setBursts(prev=>[...prev,{id:Date.now()+Math.random(), x:fromX+23, y:fromY+23, color:b.color}]);

    const fid = ++idRef.current;
    setFalling(prev=>[...prev,{id:fid, letter:b.letter, color:b.color, fromX, fromY, toX, toY}]);
  },[audio]);

  const onLand = useCallback((item) => {
    setFalling(prev=>prev.filter(f=>f.id!==item.id));
    const correct = item.letter === target;

    if(correct){
      audio.star();
      setScore(s=>{
        const ns=s+1;
        if(ns>highScore){ setHighScore(ns); try{localStorage.setItem("bths",ns)}catch{} }
        return ns;
      });
      newTarget(target);
    } else {
      audio.cross();
      setLives(l=>{ const nl=l-1; if(nl<=0) setGameOver(true); return Math.max(0,nl); });
    }

    const rid = ++idRef.current;
    setResults(prev=>[...prev,{id:rid, toX:item.toX, toY:item.toY, correct}]);
    setTimeout(()=>setResults(prev=>prev.filter(r=>r.id!==rid)), 1100);
  },[target, highScore, newTarget, audio]);

  const reset = () => {
    setBalloons([]); setFalling([]); setResults([]); setBursts([]);
    setScore(0); setLives(3); setGameOver(false);
    newTarget();
  };

  return (
    <div className="game-container">

      {/* Background elements */}
      <div className="sun" />
      <div className="sun-rays">
        {[...Array(8)].map((_,i) => <div key={i} className="ray" style={{transform:`rotate(${i*45}deg)`}} />)}
      </div>

      {[{t:"7%",l:"-8%",s:1.2,d:32},{t:"14%",l:"22%",s:0.85,d:52},{t:"5%",l:"54%",s:1.0,d:40},{t:"17%",l:"80%",s:0.9,d:46}].map((c,i)=>(
        <div key={i} className="cloud" style={{top:c.t, left:c.l, transform:`scale(${c.s})`, animationDuration:`${c.d}s`}}>
          <div className="cloud-part big" />
          <div className="cloud-part medium" />
          <div className="cloud-part small" />
        </div>
      ))}

      <div className="hills" />
      <div className="trees" />

      <div className="ground">
        <div className="track" />
        <div className="sleepers" />
      </div>

      <Train />

      {balloons.map(b => <Balloon key={b.id} b={b} onClick={clickBalloon} />)}
      {falling.map(f => <FallingLetter key={f.id} item={f} onLand={onLand} />)}
      {bursts.map(b => (
        <PopBurst
          key={b.id}
          x={b.x}
          y={b.y}
          color={b.color}
          onDone={() => setBursts(prev => prev.filter(x => x.id !== b.id))}
        />
      ))}

      {/* UI */}
      <div className="target-panel">
        <span className="label">Pop This Letter</span>
        <span className="target-letter">{target}</span>
      </div>

      <div className="score-panel">
        <div className="score-box">
          <Trophy className="icon" />
          <span className="score">{score}</span>
          <span className="highscore">Best {highScore}</span>
        </div>
        <div className="lives-box">
          {[...Array(3)].map((_, i) => (
            <Heart
              key={i}
              className={i < lives ? "heart alive" : "heart dead"}
            />
          ))}
        </div>
      </div>

      <div className="reset-button">
        <button onClick={reset}>
          <RefreshCw />
        </button>
      </div>

      {gameOver && (
        <div className="game-over-overlay">
          <div className="game-over-modal">
            <div className="emoji">🚂</div>
            <h1>Game Over!</h1>
            <p>The train ran out of steam…</p>
            <div className="stats">
              <div>
                <div className="stat-label">Score</div>
                <div className="stat-value score">{score}</div>
              </div>
              <div className="divider" />
              <div>
                <div className="stat-label">Best</div>
                <div className="stat-value high">{highScore}</div>
              </div>
            </div>
            {score >= highScore && score > 0 && (
              <div className="new-high-score">🏆 New High Score!</div>
            )}
            <button onClick={reset} className="play-again">
              Play Again! 🎈
            </button>
          </div>
        </div>
      )}

    </div>
  );
}