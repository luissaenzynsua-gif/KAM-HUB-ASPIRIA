/* Validador de beneficios · capa de datos compartida por el KAM HUB (index.html) y la página del validador (/canje/).
   Plan gratuito de Firebase, sin funciones de servidor: las reglas de Firestore (firestore.rules) validan cada escritura.
   La base de códigos está hecha de BLOQUES numerados: el proveedor del app carga toda la base una vez (código, segmento y
   bloque) y, al publicar un beneficio, solo indica qué bloques usa. La vinculación bloque ↔ beneficio la hace el KAM HUB
   al crear la campaña, y la validación siempre es nuestra.
   · clients/{c}/bloques/{BLOQUE}   {seg, num, size, codes:[…], est:'libre'|'asignado', lote, ts, camp, com, kam, tsA}
                                    BLOQUE = letra del segmento + 3 números (ej. O017). Un registro por bloque, no por código.
   · clients/{c}/canjes/{CÓDIGO}    {code, blq, com, marca, pdv, pdvN, ciudad, camp, ben, seg, tipo, vend, monto, prod, ts, mes, kam, uid, anulado…}
                                    El canje se guarda con el código como identificador: un código no puede canjearse dos veces.
   · clients/{c}/vmarcas/{idComercio} {nombre, kam, uid, email, clave, activo, pdvs:[{id,l,c}], camps:{id:{t,seg,tipo,ini,fin,pos,off}}}
   · clients/{c}/vmeta/pool         {lotes:[{n,dist,ts,by}], gen:{S,O,P,D}, next:{S,O,P,D}, size:{S,O,P,D}, ultCanj}
   Código: letra del segmento + 3 números del bloque + 4 caracteres al azar (ej. O017K9QZ).
   Nada aquí borra datos: los canjes solo se anulan y los bloques nunca vuelven a «libre».
   Demo (sin servidor): todo en localStorage «vdemo3:{c}», con la misma forma. */
(function(){
const SEG={S:"Standard",O:"Oro",P:"Platino",D:"Diamante"};
const SEG_ORD=["S","O","P","D"];
const BLK={S:100,O:50,P:50,D:50}; // códigos por bloque, por segmento
const ALPH="ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin 0, 1, I, L ni O (se confunden al dictar o escribir)
const rand=n=>{const a=new Uint32Array(n);crypto.getRandomValues(a);return Array.from(a,x=>ALPH[x%ALPH.length]).join("");};
const blqId=(s,n)=>s+String(n).padStart(3,"0");
/* código del cliente: mayúsculas, sin espacios ni guiones. 1.º = segmento (un 0 es la O de Oro); 2.º a 4.º = números del bloque (O→0, I/L→1) */
const normCode=s=>{s=(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(!s)return s;
  const a=s[0]==="0"?"O":s[0],b=s.slice(1,4).replace(/O/g,"0").replace(/[IL]/g,"1");return a+b+s.slice(4);};
const codeOk=s=>/^[SOPD]\d{3}[A-HJKMNP-Z2-9]{4}$/.test(s);
const blqOf=code=>code.slice(0,4);
/* de un QR: el código solo o un link que lo contiene */
const codeFromText=t=>{t=(t||"").toUpperCase();const m=t.match(/\b[SOPD]\d{3}[A-HJKMNP-Z2-9]{4}\b/);return m?m[0]:normCode(t);};
/* códigos de un bloque, sin repetirse dentro del bloque (el prefijo del bloque los hace únicos en toda la base) */
const newBlockCodes=(id,n)=>{const set=new Set();while(set.size<n)set.add(id+rand(4));return [...set];};
/* clave de marca: 3 letras de la marca + 5 al azar (ej. POL-7K4M9) */
const clavePref=n=>((n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]/g,"")+"XXX").slice(0,3);
const newClave=n=>clavePref(n)+"-"+rand(5);
const normClave=s=>{s=(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");return s.length>3?s.slice(0,3)+"-"+s.slice(3):s;};
const emailOf=(clave,c)=>`${normClave(clave).toLowerCase()}.${c}@validador.aspiriateam.com`;
const mesLima=d=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Lima",year:"numeric",month:"2-digit"}).format(d||new Date()).slice(0,7);
const hoyLima=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Lima"}).format(new Date());
const tsMs=t=>!t?0:typeof t==="number"?t:t.toMillis?t.toMillis():+new Date(t);
const err=(code,extra)=>Object.assign(new Error(code),{code},extra||{});

function make({client,demo,db,auth,fb}){
  const c=client;
  /* ---------- demo: localStorage ---------- */
  const key="vdemo3:"+c; // v3: base por bloques
  const L=()=>{let s={};try{s=JSON.parse(localStorage.getItem(key))||{};}catch(e){}
    s.bloques=s.bloques||{};s.canjes=s.canjes||{};s.vmarcas=s.vmarcas||{};s.meta=s.meta||{};s.cuentas=s.cuentas||{};return s;};
  const S=s=>localStorage.setItem(key,JSON.stringify(s));
  const sessKey="vdemo3:sess:"+c;
  const P=p=>`clients/${c}/${p}`;
  const now=()=>fb.firestore.FieldValue.serverTimestamp();
  const emptyPool=()=>({lotes:[],gen:{},next:{},size:{...BLK}});

  const api={SEG,SEG_ORD,BLK,normCode,codeOk,codeFromText,blqOf,normClave,mesLima,hoyLima,tsMs,client:c,demo:!!demo,

    /* ===== Base de códigos (bloques) ===== */
    async pool(){if(demo)return {...emptyPool(),...(L().meta.pool||{})};
      const s=await db.doc(P("vmeta/pool")).get();return s.exists?{...emptyPool(),...s.data()}:emptyPool();},
    async savePoolCfg(cfg){if(demo){const s=L();s.meta.pool={...emptyPool(),...(s.meta.pool||{}),...cfg};S(s);return;}
      await db.doc(P("vmeta/pool")).set(cfg,{merge:true});},
    /* Genera bloques nuevos: dist={S:80,…} en BLOQUES. La numeración sigue la del último lote; nunca pisa un bloque existente
       (las reglas solo permiten crear bloques nuevos). Devuelve el total de códigos. */
    async generar(dist,by,onProg){const pool=await api.pool(),size={...BLK,...(pool.size||{})},lote=(pool.lotes||[]).length+1,ts=Date.now();
      const next={...(pool.next||{})},gen={...(pool.gen||{})},blocks=[];
      SEG_ORD.forEach(s=>{const k=Math.max(0,Math.floor(+dist[s]||0));let n=+next[s]||1;
        for(let i=0;i<k;i++,n++){const id=blqId(s,n);blocks.push({id,d:{seg:s,num:n,size:size[s],codes:newBlockCodes(id,size[s]),est:"libre",lote}});}
        next[s]=n;gen[s]=(gen[s]||0)+k;});
      if(!blocks.length)return 0;
      if(blocks.some(b=>b.d.num>999))throw err("limite",{msg:"Cada segmento admite hasta 999 bloques"});
      const total=blocks.reduce((a,b)=>a+b.d.size,0),lotes=[...(pool.lotes||[]),{n:lote,dist,ts,by,size}];
      if(demo){const st=L();blocks.forEach(b=>{if(st.bloques[b.id])throw err("existe");st.bloques[b.id]={...b.d,ts};});
        st.meta.pool={...emptyPool(),...(st.meta.pool||{}),lotes,gen,next,size};S(st);if(onProg)onProg(total,total);return total;}
      let done=0;
      for(let i=0;i<blocks.length;i+=200){const part=blocks.slice(i,i+200),b=db.batch();
        part.forEach(x=>b.set(db.doc(P("bloques/"+x.id)),{...x.d,ts:now()}));await b.commit();
        done+=part.reduce((a,x)=>a+x.d.size,0);if(onProg)onProg(done,total);}
      await db.doc(P("vmeta/pool")).set({lotes,gen,next,size},{merge:true});
      return total;},
    /* Asigna bloques libres a una campaña: need={S:2,…} en BLOQUES. Toma los de número más bajo.
       Devuelve {S:["S001","S002"],…} con los que se pudo (si la base no alcanza, menos). */
    async asignar({camp,com,kam,need}){const out={};
      if(demo){const st=L();Object.entries(need).forEach(([s,n])=>{const got=[];
          Object.entries(st.bloques).filter(([k,d])=>d.seg===s&&d.est==="libre").sort((a,b)=>a[1].num-b[1].num).slice(0,n)
            .forEach(([k,d])=>{Object.assign(d,{est:"asignado",camp,com,kam,tsA:Date.now()});got.push(k);});
          if(got.length)out[s]=got;});S(st);return out;}
      for(const [s,n] of Object.entries(need)){if(!(n>0))continue;const got=[];
        for(let vuelta=0;vuelta<4&&got.length<n;vuelta++){
          const q=await db.collection(P("bloques")).where("est","==","libre").where("seg","==",s).limit(Math.min(n-got.length+10,60)).get();
          if(q.empty)break;
          const refs=q.docs.sort((a,b)=>a.data().num-b.data().num).slice(0,n-got.length).map(d=>d.ref);
          const ok=await db.runTransaction(async tx=>{const snaps=await Promise.all(refs.map(r=>tx.get(r)));const mine=[];
            snaps.forEach(sn=>{if(sn.exists&&sn.data().est==="libre"){tx.update(sn.ref,{est:"asignado",camp,com,kam,tsA:now()});mine.push(sn.id);}});
            return mine;});
          got.push(...ok);}
        if(got.length)out[s]=got;}
      return out;},
    /* Lectura de bloques: todos (base completa para el proveedor), los de una marca o unos en particular */
    async bloques(){if(demo)return Object.entries(L().bloques).map(([id,d])=>({id,...d}));
      const q=await db.collection(P("bloques")).get();return q.docs.map(d=>({id:d.id,...d.data()}));},
    async bloquesDeMarca(com){if(demo)return Object.entries(L().bloques).filter(([k,d])=>d.com===com).map(([id,d])=>({id,...d}));
      const q=await db.collection(P("bloques")).where("com","==",com).get();return q.docs.map(d=>({id:d.id,...d.data()}));},
    async bloquesPorId(ids){if(demo){const st=L();return ids.filter(i=>st.bloques[i]).map(i=>({id:i,...st.bloques[i]}));}
      const out=[];for(const i of ids){const s=await db.doc(P("bloques/"+i)).get();if(s.exists)out.push({id:s.id,...s.data()});}return out;},

    /* ===== Accesos de marca (validador) ===== */
    async marcas(kam){if(demo)return Object.entries(L().vmarcas).map(([id,d])=>({id,...d})).filter(m=>!kam||m.kam===kam);
      let q=db.collection(P("vmarcas"));if(kam)q=q.where("kam","==",kam);const s=await q.get();return s.docs.map(d=>({id:d.id,...d.data()}));},
    /* Datos que lee el validador (nombre, puntos de venta y beneficios). No toca la clave ni la cuenta. */
    async syncMarca(com,data){const {uid,email,clave,activo,...rest}=data;
      if(demo){const st=L();st.vmarcas[com]={...(st.vmarcas[com]||{}),...rest};S(st);return;}
      await db.doc(P("vmarcas/"+com)).set(rest,{mergeFields:Object.keys(rest)});}, // reemplaza solo estos campos (una campaña o un PDV que ya no está, sale de la ficha)
    /* Crea (o renueva) la clave de una marca: cuenta nueva con la clave nueva; la cuenta anterior deja de servir al instante */
    async crearAcceso(com,data){const clave=newClave(data.nombre),email=emailOf(clave,c);
      if(demo){const st=L();const uid="demo-"+rand(8);st.cuentas[email]={clave,uid};
        st.vmarcas[com]={...(st.vmarcas[com]||{}),...data,uid,email,clave,activo:true,tsAcc:Date.now()};S(st);return {clave};}
      const name="vacc"+Date.now(),app2=fb.initializeApp(fb.app().options,name);
      try{const cr=await app2.auth().createUserWithEmailAndPassword(email,clave);
        await db.doc(P("vmarcas/"+com)).set({...data,uid:cr.user.uid,email,clave,activo:true,tsAcc:now()},{merge:true});
        await app2.auth().signOut();}
      finally{try{await app2.delete();}catch(e){}}
      return {clave};},
    async activar(com,on){if(demo){const st=L();if(st.vmarcas[com])st.vmarcas[com].activo=!!on;S(st);return;}
      await db.doc(P("vmarcas/"+com)).set({activo:!!on},{merge:true});},

    /* ===== Canjes (reporte) ===== */
    async canjes({meses,kam}){if(demo)return Object.entries(L().canjes).map(([id,d])=>({id,...d})).filter(x=>meses.includes(x.mes)&&(!kam||x.kam===kam));
      const out=[];for(const m of meses){let q=db.collection(P("canjes")).where("mes","==",m);if(kam)q=q.where("kam","==",kam);
        const s=await q.get();s.forEach(d=>out.push({id:d.id,...d.data()}));}
      return out;},
    async anular(id,motivo,by){const patch={anulado:true,anMotivo:motivo,anBy:by};
      if(demo){const st=L();if(st.canjes[id])Object.assign(st.canjes[id],patch,{anTs:Date.now()});S(st);return;}
      await db.doc(P("canjes/"+id)).update({...patch,anTs:now()});},

    /* ===== Validador (cuenta de la marca) ===== */
    async login(clave){const email=emailOf(clave,c),k=normClave(clave);
      if(demo){const a=L().cuentas[email];if(!a||a.clave!==k)throw err("auth/invalid-credential");localStorage.setItem(sessKey,a.uid);return a.uid;}
      const r=await auth.signInWithEmailAndPassword(email,k);return r.user.uid;},
    async logout(){if(demo){localStorage.removeItem(sessKey);return;}await auth.signOut();},
    onUser(cb){if(demo){setTimeout(()=>cb(localStorage.getItem(sessKey)),0);return;}auth.onAuthStateChanged(u=>cb(u?u.uid:null));},
    async miMarca(uid){if(demo){const e=Object.entries(L().vmarcas).find(([id,d])=>d.uid===uid);return e?{id:e[0],...e[1]}:null;}
      const s=await db.collection(P("vmarcas")).where("uid","==",uid).limit(1).get();return s.empty?null:{id:s.docs[0].id,...s.docs[0].data()};},
    /* Lee un código: su bloque tiene que estar asignado a esta marca y contener el código. Un bloque de otra marca, el
       servidor no deja leerlo: todos esos casos dan «no-valido». Si ya tiene canje, vuelve con est:"usado" y quién lo usó. */
    async codigo(code,com){const id=blqOf(code);
      if(demo){const st=L(),b=st.bloques[id];if(!b||b.est!=="asignado"||b.com!==com||!b.codes.includes(code))throw err("no-valido");
        const k=st.canjes[code];return {seg:b.seg,camp:b.camp,com:b.com,kam:b.kam,blq:id,est:k?"usado":"asignado",uso:k?{ts:k.ts,pdvN:k.pdvN,vend:k.vend}:null};}
      let b;try{const s=await db.doc(P("bloques/"+id)).get();if(!s.exists)throw err("no-valido");b=s.data();}
      catch(e){if(e.code==="permission-denied"||e.code==="no-valido")throw err("no-valido");throw e;}
      if(b.est!=="asignado"||b.com!==com||!(b.codes||[]).includes(code))throw err("no-valido");
      const k=await db.doc(P("canjes/"+code)).get();
      return {seg:b.seg,camp:b.camp,com:b.com,kam:b.kam,blq:id,est:k.exists?"usado":"asignado",uso:k.exists?{ts:k.data().ts,pdvN:k.data().pdvN,vend:k.data().vend}:null};},
    /* Registra el canje con el código como identificador, en una transacción: si otro equipo lo usó un instante antes, falla con «usado». */
    async canjear(code,p,uid){const id=blqOf(code);
      if(demo){const st=L(),b=st.bloques[id];if(!b||b.com!==p.com||!b.codes.includes(code))throw err("no-valido");
        if(st.canjes[code]){const k=st.canjes[code];throw err("usado",{uso:{ts:k.ts,pdvN:k.pdvN,vend:k.vend}});}
        const ts=Date.now();st.canjes[code]={...p,code,blq:id,ts,mes:mesLima(),uid};S(st);return {id:code,ts};}
      const kref=db.doc(P("canjes/"+code)),bref=db.doc(P("bloques/"+id));
      await db.runTransaction(async tx=>{const k=await tx.get(kref);if(k.exists){const d=k.data();throw err("usado",{uso:{ts:d.ts,pdvN:d.pdvN,vend:d.vend}});}
        let b;try{b=await tx.get(bref);}catch(e){if(e.code==="permission-denied")throw err("no-valido");throw e;}
        const d=b.exists?b.data():null;if(!d||d.est!=="asignado"||d.com!==p.com||!(d.codes||[]).includes(code))throw err("no-valido");
        tx.set(kref,{...p,code,blq:id,ts:now(),mes:mesLima(),uid});});
      return {id:code,ts:Date.now()};}
  };
  return api;
}
window.VDB={make,SEG,SEG_ORD,BLK,normCode,codeOk,codeFromText,blqOf,normClave,mesLima,hoyLima,tsMs};
})();
