/* Validador de beneficios · capa de datos compartida por el KAM HUB (index.html) y la página del validador (/canje/).
   Plan gratuito de Firebase, sin funciones de servidor: las reglas de Firestore (firestore.rules) validan cada escritura.
   · clients/{c}/codigos/{CÓDIGO}   {seg, est:'libre'|'asignado'|'usado', lote, ts, camp, com, kam, tsA, uso:{canje,ts,pdv,pdvN,vend}}
   · clients/{c}/canjes/{id}        {code, com, marca, pdv, pdvN, dir, camp, ben, seg, tipo, vend, monto, prod, ts, mes, kam, uid, anulado…}
   · clients/{c}/vmarcas/{idComercio} {nombre, kam, uid, email, clave, activo, pdvs:[{id,l,c}], camps:{id:{t,seg,tipo,ini,fin,pos,off}}}
   · clients/{c}/vmeta/pool         {lotes:[{n,dist,ts,by}], gen:{B,P,O,D}, porCamp}
   Un código se usa una sola vez: lo garantiza el servidor (el canje y el código tachado se escriben juntos en una transacción).
   Nada aquí borra datos: los canjes solo se anulan y los códigos nunca vuelven a «libre».
   Demo (sin servidor): todo en localStorage «vdemo:{c}», con la misma forma. */
(function(){
const SEG={S:"Standard",O:"Oro",P:"Platino",D:"Diamante"};
const SEG_ORD=["S","O","P","D"];
const ALPH="ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin 0, 1, I, L ni O (se confunden al dictar o escribir)
const rand=n=>{const a=new Uint32Array(n);crypto.getRandomValues(a);return Array.from(a,x=>ALPH[x%ALPH.length]).join("");};
/* código del cliente: mayúsculas, sin espacios ni guiones; un 0 inicial es la O de Oro */
const normCode=s=>{s=(s||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(s[0]==="0")s="O"+s.slice(1);return s;};
const codeOk=s=>/^[SOPD][A-Z2-9]{6}$/.test(s);
/* de un QR: el código solo o un link que lo contiene */
const codeFromText=t=>{t=(t||"").toUpperCase();const m=t.match(/\b[SOPD][A-HJKMNP-Z2-9]{6}\b/);return m?m[0]:normCode(t);};
const newCode=seg=>seg+rand(6);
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
  const key="vdemo2:"+c; // v2: segmentos Standard, Oro, Platino y Diamante
  const L=()=>{let s={};try{s=JSON.parse(localStorage.getItem(key))||{};}catch(e){}
    s.codigos=s.codigos||{};s.canjes=s.canjes||{};s.vmarcas=s.vmarcas||{};s.meta=s.meta||{};s.cuentas=s.cuentas||{};return s;};
  const S=s=>localStorage.setItem(key,JSON.stringify(s));
  const sessKey="vdemo2:sess:"+c;
  const P=p=>`clients/${c}/${p}`;
  const now=()=>fb.firestore.FieldValue.serverTimestamp();

  const api={SEG,SEG_ORD,normCode,codeOk,codeFromText,normClave,mesLima,hoyLima,tsMs,client:c,demo:!!demo,

    /* ===== Base de códigos ===== */
    async pool(){if(demo)return L().meta.pool||{lotes:[],gen:{}};
      const s=await db.doc(P("vmeta/pool")).get();return s.exists?s.data():{lotes:[],gen:{}};},
    async savePoolCfg(cfg){if(demo){const s=L();s.meta.pool={...(s.meta.pool||{lotes:[],gen:{}}),...cfg};S(s);return;}
      await db.doc(P("vmeta/pool")).set(cfg,{merge:true});},
    /* Genera un lote nuevo. Nunca pisa un código existente: en la demo se revisa; en el servidor las reglas solo dejan
       reescribir códigos libres, así que una coincidencia con uno asignado o usado hace fallar ese grupo y se reintenta con otros. */
    async generar(dist,by,onProg){const total=SEG_ORD.reduce((a,s)=>a+(+dist[s]||0),0);if(!total)return 0;
      const pool=await api.pool(),lote=(pool.lotes||[]).length+1,ts=Date.now();
      const codes=[];const seen=new Set();
      SEG_ORD.forEach(s=>{for(let i=0;i<(+dist[s]||0);i++){let k;do{k=newCode(s);}while(seen.has(k));seen.add(k);codes.push([k,s]);}});
      if(demo){const st=L();codes.forEach(([k,s])=>{let kk=k;while(st.codigos[kk])kk=newCode(s);st.codigos[kk]={seg:s,est:"libre",lote,ts};});
        const p=st.meta.pool||{lotes:[],gen:{}};p.lotes=[...(p.lotes||[]),{n:lote,dist,ts,by}];p.gen=p.gen||{};SEG_ORD.forEach(s=>p.gen[s]=(p.gen[s]||0)+(+dist[s]||0));
        st.meta.pool=p;S(st);if(onProg)onProg(total,total);return total;}
      let done=0;
      for(let i=0;i<codes.length;i+=400){let part=codes.slice(i,i+400);
        for(let intento=0;;intento++){const b=db.batch();part.forEach(([k,s])=>b.set(db.doc(P("codigos/"+k)),{seg:s,est:"libre",lote,ts:now()}));
          try{await b.commit();break;}catch(e){if(intento>=2)throw e;part=part.map(([k,s])=>[newCode(s),s]);}}
        done+=part.length;if(onProg)onProg(done,total);}
      const gen={...(pool.gen||{})};SEG_ORD.forEach(s=>gen[s]=(gen[s]||0)+(+dist[s]||0));
      await db.doc(P("vmeta/pool")).set({lotes:[...(pool.lotes||[]),{n:lote,dist,ts,by}],gen},{merge:true});
      return total;},
    /* Asigna códigos libres a una campaña: need={B:20,…}. Devuelve {B:[códigos],…} con los que se pudo (si la base no alcanza, menos). */
    async asignar({camp,com,kam,need}){const out={};
      if(demo){const st=L();Object.entries(need).forEach(([s,n])=>{const got=[];
          for(const [k,d] of Object.entries(st.codigos)){if(got.length>=n)break;if(d.est==="libre"&&d.seg===s){Object.assign(d,{est:"asignado",camp,com,kam,tsA:Date.now()});got.push(k);}}
          if(got.length)out[s]=got;});S(st);return out;}
      for(const [s,n] of Object.entries(need)){if(!(n>0))continue;const got=[];
        for(let vuelta=0;vuelta<4&&got.length<n;vuelta++){
          const q=await db.collection(P("codigos")).where("est","==","libre").where("seg","==",s).limit(Math.min(n-got.length+5,200)).get();
          if(q.empty)break;
          const refs=q.docs.map(d=>d.ref);
          const ok=await db.runTransaction(async tx=>{const snaps=await Promise.all(refs.map(r=>tx.get(r)));const mine=[];
            snaps.forEach(sn=>{if(mine.length+got.length>=n)return;const d=sn.data();if(sn.exists&&d.est==="libre"){tx.update(sn.ref,{est:"asignado",camp,com,kam,tsA:now()});mine.push(sn.id);}});
            return mine;});
          got.push(...ok);}
        if(got.length)out[s]=got;}
      return out;},
    /* Lote para una marca: códigos NUEVOS que nacen ya asignados a una campaña (no salen de la base libre).
       need={B:10,…}. Cuenta en el total generado, así «libres = generados − asignados» sigue cuadrando. */
    async generarAsignados({camp,com,kam,need,by,marca}){const out={},ts=Date.now();const pool=await api.pool(),lote=(pool.lotes||[]).length+1;
      const segs=Object.entries(need).filter(([s,n])=>n>0);if(!segs.length)return out;
      if(demo){const st=L();segs.forEach(([s,n])=>{out[s]=[];for(let i=0;i<n;i++){let k;do{k=newCode(s);}while(st.codigos[k]);st.codigos[k]={seg:s,est:"asignado",lote,ts,camp,com,kam,tsA:ts};out[s].push(k);}});
        const p=st.meta.pool||{lotes:[],gen:{}};p.lotes=[...(p.lotes||[]),{n:lote,dist:need,ts,by,marca,camp}];p.gen=p.gen||{};segs.forEach(([s,n])=>p.gen[s]=(p.gen[s]||0)+n);st.meta.pool=p;S(st);return out;}
      for(const [s,n] of segs){let codes=Array.from({length:n},()=>newCode(s));out[s]=[];
        for(let i=0;i<codes.length;i+=400){let part=codes.slice(i,i+400);
          for(let intento=0;;intento++){const b=db.batch();part.forEach(k=>b.set(db.doc(P("codigos/"+k)),{seg:s,est:"asignado",lote,ts:now(),camp,com,kam,tsA:now()}));
            try{await b.commit();break;}catch(e){if(intento>=2)throw e;part=part.map(()=>newCode(s));}}
          out[s].push(...part);}}
      const gen={...(pool.gen||{})};segs.forEach(([s,n])=>gen[s]=(gen[s]||0)+n);
      await db.doc(P("vmeta/pool")).set({lotes:[...(pool.lotes||[]),{n:lote,dist:need,ts,by,marca,camp}],gen},{merge:true});
      return out;},
    /* Carga semanal para el proveedor: códigos asignados a una campaña después de «desde» (y hasta «hasta» inclusive,
       para volver a bajar una carga ya hecha). Los libres no tienen tsA y nunca entran. */
    async codigosNuevos(desde,hasta){
      if(demo)return Object.entries(L().codigos).filter(([k,d])=>d.tsA&&(!desde||tsMs(d.tsA)>tsMs(desde))&&(!hasta||tsMs(d.tsA)<=tsMs(hasta))).map(([k,d])=>({code:k,...d}));
      let q=db.collection(P("codigos")).where("tsA",">",desde||fb.firestore.Timestamp.fromMillis(0));if(hasta)q=q.where("tsA","<=",hasta);
      const s=await q.get();return s.docs.map(d=>({code:d.id,...d.data()}));},
    /* Códigos de una marca (para enviarle al proveedor solo esa marca) */
    async codigosDeMarca(com){if(demo)return Object.entries(L().codigos).filter(([k,d])=>d.com===com).map(([k,d])=>({code:k,...d}));
      const q=await db.collection(P("codigos")).where("com","==",com).get();return q.docs.map(d=>({code:d.id,...d.data()}));},
    /* Códigos asignados o usados (para la base que va al proveedor del app) */
    async codigosAsignados(){if(demo)return Object.entries(L().codigos).filter(([k,d])=>d.est!=="libre").map(([k,d])=>({code:k,...d}));
      const out=[];for(const est of ["asignado","usado"]){const q=await db.collection(P("codigos")).where("est","==",est).get();q.forEach(d=>out.push({code:d.id,...d.data()}));}
      return out;},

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
    /* Lee un código. Si no existe o es de otra marca, el servidor no deja leerlo: ambos casos dan «no-valido». */
    async codigo(code,com){if(demo){const d=L().codigos[code];if(!d||d.est==="libre"||d.com!==com)throw err("no-valido");return {...d};}
      try{const s=await db.doc(P("codigos/"+code)).get();if(!s.exists)throw err("no-valido");return s.data();}
      catch(e){if(e.code==="permission-denied"||e.code==="no-valido")throw err("no-valido");throw e;}},
    /* Registra el canje y tacha el código en una sola transacción: si otro equipo lo usó un instante antes, falla con «usado». */
    async canjear(code,p,uid){
      if(demo){const st=L(),d=st.codigos[code];if(!d||d.com!==p.com)throw err("no-valido");if(d.est==="usado")throw err("usado",{uso:d.uso});
        const id="K"+rand(9),ts=Date.now();d.est="usado";d.uso={canje:id,ts,pdv:p.pdv,pdvN:p.pdvN,vend:p.vend};
        st.canjes[id]={...p,code,ts,mes:mesLima(),uid};S(st);return {id,ts};}
      const cref=db.doc(P("codigos/"+code)),kref=db.collection(P("canjes")).doc();
      await db.runTransaction(async tx=>{const s=await tx.get(cref);const d=s.data();
        if(d.est==="usado")throw err("usado",{uso:d.uso});if(d.est!=="asignado"||d.com!==p.com)throw err("no-valido");
        tx.update(cref,{est:"usado",uso:{canje:kref.id,ts:now(),pdv:p.pdv,pdvN:p.pdvN,vend:p.vend}});
        tx.set(kref,{...p,code,ts:now(),mes:mesLima(),uid});});
      return {id:kref.id,ts:Date.now()};}
  };
  return api;
}
window.VDB={make,SEG,SEG_ORD,normCode,codeOk,codeFromText,normClave,mesLima,hoyLima,tsMs};
})();
