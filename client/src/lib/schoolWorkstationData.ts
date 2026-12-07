import { SCHOOL_MANUAL_CURRICULUM } from "./schoolManualCurriculum";

export type WorkstationRecipe = {
  id: string;
  category: "Frontend" | "Backend" | "Database" | "Data Analysis" | "UI & UX";
  lang: "html" | "javascript" | "css" | "python" | "sql";
  langLabel: string;
  title: string;
  description: string;
  code: string;
  simulatedOutput?: string;
  officialSource: { name: string; url: string };
  xray: { line: string; explanation: string }[];
  lessonSteps: { title: string; explanation: string; code?: string; check?: string }[];
};

export type SchoolManualLesson = {
  id: string;
  section: string;
  title: string;
  material: string;
  exercise: string;
};

export type SchoolManual = {
  id: string;
  title: string;
  language: string;
  fileName: string;
  summary: string;
  lessons: SchoolManualLesson[];
};

type ExpandedRecipeInput = {
  id: string;
  category: WorkstationRecipe["category"];
  lang: WorkstationRecipe["lang"];
  langLabel: string;
  title: string;
  description: string;
  code: string;
  sourceName: string;
  sourceUrl: string;
};

const EXPANDED_RECIPE_INPUTS: ExpandedRecipeInput[] = [
  // Frontend
  { id:"fe-form", category:"Frontend", lang:"html", langLabel:"HTML / JS", title:"Form con Validazione", description:"Gestisce campi obbligatori, email e feedback dell'invio.", code:`<form id="contatto">\n  <input name="email" type="email" required placeholder="Email">\n  <textarea name="messaggio" required placeholder="Messaggio"></textarea>\n  <button>Invia</button>\n</form>\n<script>\n  document.querySelector("#contatto").addEventListener("submit", e => {\n    e.preventDefault();\n    alert("Modulo valido e pronto per l'invio");\n  });\n</script>`, sourceName:"MDN - Constraint Validation", sourceUrl:"https://developer.mozilla.org/docs/Learn_web_development/Extensions/Forms/Form_validation" },
  { id:"fe-dark-mode", category:"Frontend", lang:"javascript", langLabel:"JavaScript / CSS", title:"Tema Chiaro e Scuro", description:"Memorizza la preferenza nel browser e cambia tema.", code:`const tema = localStorage.getItem("tema") || "chiaro";\ndocument.documentElement.dataset.theme = tema;\nfunction cambiaTema() {\n  const nuovo = document.documentElement.dataset.theme === "chiaro" ? "scuro" : "chiaro";\n  document.documentElement.dataset.theme = nuovo;\n  localStorage.setItem("tema", nuovo);\n}`, sourceName:"MDN - Web Storage", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Web_Storage_API" },
  { id:"fe-modal", category:"Frontend", lang:"html", langLabel:"HTML / JS", title:"Finestra Modale Accessibile", description:"Apre un dialogo, blocca l'azione sottostante e gestisce Escape.", code:`<dialog id="d"><h2>Dettagli</h2><p>Contenuto della finestra.</p><button onclick="d.close()">Chiudi</button></dialog>\n<button onclick="d.showModal()">Apri</button>`, sourceName:"MDN - dialog", sourceUrl:"https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog" },
  { id:"fe-tabs", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Schede (Tabs)", description:"Gestisce pannelli alternativi con stato visibile e tastiera.", code:`const tabs = document.querySelectorAll("[role=tab]");\ntabs.forEach(tab => tab.addEventListener("click", () => {\n  tabs.forEach(t => t.setAttribute("aria-selected", "false"));\n  tab.setAttribute("aria-selected", "true");\n  document.querySelectorAll("[role=tabpanel]").forEach(p => p.hidden = true);\n  document.querySelector(tab.getAttribute("aria-controls")).hidden = false;\n}));`, sourceName:"WAI-ARIA Tabs Pattern", sourceUrl:"https://www.w3.org/WAI/ARIA/apg/patterns/tabs/" },
  { id:"fe-grid", category:"Frontend", lang:"html", langLabel:"CSS Grid", title:"Griglia Responsive", description:"Organizza card in colonne che si adattano alla larghezza.", code:`<style>\n  .griglia { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:16px; }\n  .card { border:1px solid #ddd; border-radius:12px; padding:16px; }\n</style>\n<div class="griglia"><article class="card">Uno</article><article class="card">Due</article></div>`, sourceName:"MDN - CSS Grid", sourceUrl:"https://developer.mozilla.org/docs/Web/CSS/CSS_grid_layout" },
  { id:"fe-flex", category:"Frontend", lang:"html", langLabel:"CSS Flexbox", title:"Layout con Flexbox", description:"Allinea elementi lungo righe e colonne con minore codice.", code:`<div style="display:flex;justify-content:space-between;align-items:center;gap:16px;">\n  <strong>Logo</strong><nav>Menu</nav><button>Azioni</button>\n</div>`, sourceName:"MDN - Flexbox", sourceUrl:"https://developer.mozilla.org/docs/Learn_web_development/Core/CSS_layout/Flexbox" },
  { id:"fe-toast", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Notifiche Toast", description:"Mostra messaggi temporanei senza spostare il layout.", code:`function toast(testo) {\n  const el = document.createElement("div");\n  el.textContent = testo;\n  el.style.cssText = "position:fixed;right:16px;bottom:16px;padding:12px;background:#111;color:white;border-radius:8px";\n  document.body.append(el);\n  setTimeout(() => el.remove(), 3000);\n}`, sourceName:"MDN - setTimeout", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Window/setTimeout" },
  { id:"fe-tooltip", category:"Frontend", lang:"html", langLabel:"HTML / CSS", title:"Tooltip Accessibile", description:"Mostra informazioni aggiuntive senza affidarsi solo al colore.", code:`<style>.tip { position:relative } .tip span { display:none;position:absolute } .tip:hover span,.tip:focus span{display:block}</style>\n<button class="tip" aria-describedby="descrizione">Info<span id="descrizione" role="tooltip">Testo utile</span></button>`, sourceName:"WAI Tooltip Pattern", sourceUrl:"https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/" },
  { id:"fe-progress", category:"Frontend", lang:"html", langLabel:"HTML", title:"Indicatori di Progresso", description:"Comunica completamento, caricamento o avanzamento.", code:`<label>Avanzamento 68%</label>\n<progress value="68" max="100">68%</progress>\n<div role="status" aria-live="polite">Caricamento completato al 68%</div>`, sourceName:"MDN - progress", sourceUrl:"https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/progress" },
  { id:"fe-accordion", category:"Frontend", lang:"html", langLabel:"HTML nativo", title:"Accordo FAQ", description:"Crea contenuto espandibile accessibile senza JavaScript.", code:`<details>\n  <summary>Come si usa Tatik Editor?</summary>\n  <p>Accedi, crea un progetto e modifica i file nell'editor.</p>\n</details>`, sourceName:"MDN - details", sourceUrl:"https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/details" },
  { id:"fe-table", category:"Frontend", lang:"html", langLabel:"HTML semantico", title:"Tabella Accessibile", description:"Presenta dati con intestazioni, didascalia e viewport responsivo.", code:`<table>\n  <caption>Voti degli studenti</caption>\n  <thead><tr><th scope="col">Nome</th><th scope="col">Voto</th></tr></thead>\n  <tbody><tr><td>Sara</td><td>95</td></tr></tbody>\n</table>`, sourceName:"MDN - table", sourceUrl:"https://developer.mozilla.org/docs/Learn_web_development/Core/Structuring_content/Table_basics" },
  { id:"fe-table-sort", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Ordinamento Tabella", description:"Ordina righe numeriche o testuali nel browser.", code:`const righe = [...document.querySelectorAll("tbody tr")];\nrighe.sort((a,b) => Number(a.cells[1].text) - Number(b.cells[1].text));\ndocument.querySelector("tbody").replaceChildren(...righe);`, sourceName:"MDN - Array sort", sourceUrl:"https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/sort" },
  { id:"fe-filter", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Filtro Lista in Tempo Reale", description:"Filtra elementi usando testo digitato dall'utente.", code:`const input = document.querySelector("#ricerca");\ninput.addEventListener("input", () => {\n  const testo = input.value.toLowerCase();\n  document.querySelectorAll("[data-nome]").forEach(el => {\n    el.hidden = !el.dataset.nome.toLowerCase().includes(testo);\n  });\n});`, sourceName:"MDN - input event", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Element/input_event" },
  { id:"fe-pagination", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Paginazione Client-side", description:"Divide una lista in pagine e aggiorna i controlli.", code:`const righePerPagina = 10;\nlet pagina = 1;\nconst mostra = () => {\n  const elementi = document.querySelectorAll(".elemento\");\n  elementi.forEach((el,i) => el.hidden = i < (pagina-1)*righePerPagina || i >= pagina*righePerPagina);\n};`, sourceName:"MDN - Array slice", sourceUrl:"https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/slice" },
  { id:"fe-upload-preview", category:"Frontend", lang:"javascript", langLabel:"JavaScript / File API", title:"Anteprima Upload Immagine", description:"Legge un'immagine locale e la mostra prima dell'invio.", code:`const input = document.querySelector("input[type=file]");\ninput.addEventListener("change", () => {\n  const file = input.files[0];\n  if (!file) return;\n  document.querySelector("img").src = URL.createObjectURL(file);\n});`, sourceName:"MDN - File API", sourceUrl:"https://developer.mozilla.org/docs/Web/API/File_API" },
  { id:"fe-search-debounce", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Ricerca con Debounce", description:"Attende la fine della digitazione prima di eseguire una richiesta.", code:`let timer;\ndocument.querySelector("#ricerca").addEventListener("input", e => {\n  clearTimeout(timer);\n  timer = setTimeout(() => fetch("/api/cerca?q=" + encodeURIComponent(e.target.value)), 300);\n});`, sourceName:"MDN - debounce concept", sourceUrl:"https://developer.mozilla.org/docs/Glossary/Debounce" },
  { id:"fe-lazy-load", category:"Frontend", lang:"html", langLabel:"HTML / Browser", title:"Caricamento Immagini Lazy", description:"Riduce dati iniziali caricando immagini vicino allo schermo.", code:`<img src="foto.jpg" loading="lazy" decoding="async" alt="Descrizione utile" width="800" height="600">`, sourceName:"MDN - loading", sourceUrl:"https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/img" },
  { id:"fe-copy", category:"Frontend", lang:"javascript", langLabel:"Clipboard API", title:"Copia negli Appunti", description:"Copia testo con conferma visiva e gestione degli errori.", code:`async function copia(testo) {\n  try { await navigator.clipboard.writeText(testo); alert("Copiato"); }\n  catch (error) { console.error(error); alert("Usa copia manuale"); }\n}`, sourceName:"MDN - Clipboard", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Clipboard_API" },
  { id:"fe-scroll-top", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Torna in Cima", description:"Mostra un pulsante solo dopo lo scorrimento della pagina.", code:`const btn = document.querySelector("#top");\naddEventListener("scroll", () => btn.hidden = scrollY < 500);\nbtn.addEventListener("click", () => scrollTo({ top:0, behavior:"smooth" }));`, sourceName:"MDN - scrollTo", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Window/scrollTo" },
  { id:"fe-local-storage", category:"Frontend", lang:"javascript", langLabel:"JavaScript", title:"Salvare Preferenze Locali", description:"Conserva impostazioni semplici in modo persistente nel browser.", code:`const salva = valore => localStorage.setItem("preferenza", JSON.stringify(valore));\nconst leggi = () => JSON.parse(localStorage.getItem("preferenza") || "null");`, sourceName:"MDN - localStorage", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Window/localStorage" },

  // Backend
  { id:"be-fetch-get", category:"Backend", lang:"javascript", langLabel:"Node.js / Express", title:"API GET con Parametri", description:"Legge una risorsa usando parametri di query o route.", code:`app.get("/api/studenti/:id", (req,res) => {\n  const studente = studenti.find(s => s.id === req.params.id);\n  if (!studente) return res.status(404).json({errore:"Studente non trovato"});\n  res.json(studente);\n});`, sourceName:"Express - Routing", sourceUrl:"https://expressjs.com/en/guide/routing.html" },
  { id:"be-validation", category:"Backend", lang:"javascript", langLabel:"Node.js / Express", title:"Validazione Input Server", description:"Verifica i dati ricevuti prima di modificarli o salvarli.", code:`app.post("/api/studenti", (req,res) => {\n  const { nome, email } = req.body;\n  if (!nome || !email?.includes("@")) return res.status(400).json({errore:"Dati non validi"});\n  res.status(201).json({ nome, email });\n});`, sourceName:"Express - Request", sourceUrl:"https://expressjs.com/en/api.html#req" },
  { id:"be-crud", category:"Backend", lang:"javascript", langLabel:"Node.js / REST", title:"CRUD Base in Memoria", description:"Crea, legge, aggiorna ed elimina una risorsa.", code:`let prodotti=[];\napp.post("/prodotti",(req,res)=>{const p={id:crypto.randomUUID(),...req.body};prodotti.push(p);res.status(201).json(p)});\napp.get("/prodotti",(req,res)=>res.json(prodotti));\napp.delete("/prodotti/:id",(req,res)=>{prodotti=prodotti.filter(p=>p.id!==req.params.id);res.sendStatus(204)});`, sourceName:"REST API Tutorial", sourceUrl:"https://restfulapi.net/" },
  { id:"be-pagination", category:"Backend", lang:"javascript", langLabel:"Node.js", title:"Paginazione API", description:"Restituisce porzioni di dati con pagina e limite.", code:`app.get("/api/studenti",(req,res)=>{\n  const page=Math.max(1,Number(req.query.page||1));\n  const limit=Math.min(100,Number(req.query.limit||10));\n  const start=(page-1)*limit;\n  res.json({data:studenti.slice(start,start+limit),page,limit,total:studenti.length});\n});`, sourceName:"REST API Pagination", sourceUrl:"https://www.rfc-editor.org/rfc/rfc9457" },
  { id:"be-cors", category:"Backend", lang:"javascript", langLabel:"Express / CORS", title:"Configurare CORS", description:"Autorizza frontend specifici a chiamare il backend.", code:`const cors=require("cors");\napp.use(cors({origin:["http://localhost:5173","https://www.tatik.space"],credentials:true}));`, sourceName:"Express CORS", sourceUrl:"https://expressjs.com/en/resources/middleware/cors.html" },
  { id:"be-error", category:"Backend", lang:"javascript", langLabel:"Express", title:"Gestione Errori Centralizzata", description:"Unifica risposte e log degli errori del server.", code:`app.use((err,req,res,next)=>{\n  console.error(err);\n  res.status(err.status||500).json({errore:err.message||"Errore interno"});\n});`, sourceName:"Express - Error Handling", sourceUrl:"https://expressjs.com/en/guide/error-handling.html" },
  { id:"be-auth-jwt", category:"Backend", lang:"javascript", langLabel:"Node.js / JWT", title:"Login con JWT", description:"Genera e verifica token per proteggere endpoint.", code:`const jwt=require("jsonwebtoken");\napp.post("/login",(req,res)=>{\n  if(req.body.password!==process.env.DEMO_PASSWORD)return res.sendStatus(401);\n  res.json({token:jwt.sign({sub:"studente-1"},process.env.JWT_SECRET,{expiresIn:"1h"})});\n});`, sourceName:"JWT Introduction", sourceUrl:"https://jwt.io/introduction" },
  { id:"be-protect-route", category:"Backend", lang:"javascript", langLabel:"Express Middleware", title:"Proteggere una Rotta", description:"Verifica il token prima di consentire l'accesso.", code:`function auth(req,res,next){\n  const token=req.headers.authorization?.replace("Bearer ","");\n  if(!token)return res.status(401).json({errore:"Accesso richiesto"});\n  next();\n}\napp.get("/api/profilo",auth,(req,res)=>res.json({utente:"studente"}));`, sourceName:"Express Middleware", sourceUrl:"https://expressjs.com/en/guide/using-middleware.html" },
  { id:"be-upload", category:"Backend", lang:"javascript", langLabel:"Express / Multipart", title:"Caricare File", description:"Riceve file con limiti di tipo e dimensione.", code:`const multer=require("multer");\nconst upload=multer({limits:{fileSize:5*1024*1024}});\napp.post("/upload",upload.single("file"),(req,res)=>{\n  if(!req.file)return res.status(400).json({errore:"File mancante"});\n  res.json({nome:req.file.originalname});\n});`, sourceName:"Express multer", sourceUrl:"https://expressjs.com/en/resources/middleware/multer.html" },
  { id:"be-email", category:"Backend", lang:"javascript", langLabel:"Node.js / Email", title:"Inviare Email Transazionale", description:"Invia una email usando un provider e non dati sensibili nel codice.", code:`await transporter.sendMail({\n  from:process.env.EMAIL_FROM,\n  to:"studente@example.com\",\n  subject:"Conferma modulo\",\n  text:"La tua richiesta è stata ricevuta.\"\n});`, sourceName:"Nodemailer", sourceUrl:"https://nodemailer.com/" },
  { id:"be-cache", category:"Backend", lang:"javascript", langLabel:"Node.js", title:"Cache Risultati API", description:"Evita richieste ripetute mantenendo dati brevemente in memoria.", code:`const cache=new Map();\napp.get("/api/metadata",(req,res)=>{\n  if(cache.has("metadata"))return res.json(cache.get("metadata"));\n  const dati={aggiornato:new Date().toISOString()};\n  cache.set("metadata",dati);\n  res.json(dati);\n});`, sourceName:"HTTP Caching", sourceUrl:"https://developer.mozilla.org/docs/Web/HTTP/Caching" },
  { id:"be-ratelimit", category:"Backend", lang:"javascript", langLabel:"Express", title:"Limitare Richieste", description:"Riduce abuso ed uso eccessivo degli endpoint.", code:`const tentativi=new Map();\napp.use((req,res,next)=>{\n  const n=(tentativi.get(req.ip)||0)+1;\n  tentativi.set(req.ip,n);\n  if(n>100)return res.status(429).json({errore:"Troppe richieste"});\n  next();\n});`, sourceName:"HTTP 429", sourceUrl:"https://developer.mozilla.org/docs/Web/HTTP/Reference/Status/429" },
  { id:"be-webhook", category:"Backend", lang:"javascript", langLabel:"Node.js / Webhook", title:"Ricevere Webhook", description:"Valida eventi inviati da servizi esterni con firma segreta.", code:`app.post("/webhook",express.raw({type:"application/json"}),(req,res)=>{\n  const firma=req.headers["x-webhook-signature"]; \n  if(!firma)return res.sendStatus(401);\n  res.json({ricevuto:true});\n});`, sourceName:"Webhook MDN", sourceUrl:"https://developer.mozilla.org/docs/Web/API/Server-sent_events" },

  // Database
  { id:"db-create", category:"Database", lang:"sql", langLabel:"SQL", title:"Creare Tabelle", description:"Definisce colonne, tipi e vincoli fondamentali.", code:`CREATE TABLE studenti (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, email TEXT UNIQUE);`, sourceName:"SQL CREATE TABLE", sourceUrl:"https://www.postgresql.org/docs/current/sql-createtable.html" },
  { id:"db-crud", category:"Database", lang:"sql", langLabel:"SQL", title:"CRUD con SQL", description:"Inserisce, legge, modifica ed elimina righe.", code:`INSERT INTO studenti(nome,email) VALUES ('Sara','sara@example.com');\nSELECT * FROM studenti;\nUPDATE studenti SET nome='Sara Rossi' WHERE id=1;\nDELETE FROM studenti WHERE id=1;`, sourceName:"W3Schools SQL", sourceUrl:"https://www.w3schools.com/sql/" },
  { id:"db-join", category:"Database", lang:"sql", langLabel:"SQL", title:"Unire Tabelle con JOIN", description:"Collega dati relativi usando chiavi comuni.", code:`SELECT s.nome,p.titolo\nFROM studenti s\nINNER JOIN progetti p ON p.studente_id=s.id;`, sourceName:"SQL JOIN", sourceUrl:"https://www.postgresql.org/docs/current/tutorial-join.html" },
  { id:"db-leftjoin", category:"Database", lang:"sql", langLabel:"SQL", title:"LEFT JOIN e Record Mancanti", description:"Mantiene tutti i record della tabella principale.", code:`SELECT s.nome,p.titolo\nFROM studenti s\nLEFT JOIN progetti p ON p.studente_id=s.id;`, sourceName:"SQL JOIN", sourceUrl:"https://www.sqlite.org/syntax/join-clause.html" },
  { id:"db-index", category:"Database", lang:"sql", langLabel:"SQL", title:"Indice per Prestazioni", description:"Accelera ricerche frequenti su una colonna.", code:`CREATE INDEX idx_studenti_email ON studenti(email);\nSELECT * FROM studenti WHERE email='sara@example.com';`, sourceName:"PostgreSQL Index", sourceUrl:"https://www.postgresql.org/docs/current/indexes.html" },
  { id:"db-transazione", category:"Database", lang:"sql", langLabel:"SQL", title:"Transazioni", description:"Esegue più modifiche come una singola operazione atomica.", code:`BEGIN;\nUPDATE conti SET saldo=saldo-100 WHERE id=1;\nUPDATE conti SET saldo=saldo+100 WHERE id=2;\nCOMMIT;`, sourceName:"SQL Transactions", sourceUrl:"https://www.postgresql.org/docs/current/tutorial-transactions.html" },
  { id:"db-relazioni", category:"Database", lang:"sql", langLabel:"SQL / Modellazione", title:"Chiavi Esterne", description:"Collega righe di tabelle diverse mantenendo integrità.", code:`CREATE TABLE progetti (\n id INTEGER PRIMARY KEY,\n titolo TEXT,\n studente_id INTEGER,\n FOREIGN KEY(studente_id) REFERENCES studenti(id)\n);`, sourceName:"SQLite Foreign Keys", sourceUrl:"https://www.sqlite.org/foreignkeys.html" },
  { id:"db-filter", category:"Database", lang:"sql", langLabel:"SQL", title:"Filtri e Ordinamenti", description:"Combina WHERE, IN, LIKE e ORDER BY.", code:`SELECT nome,punteggio FROM studenti\nWHERE categoria IN ('Full Stack','Data')\nAND nome LIKE 'S%'\nORDER BY punteggio DESC;`, sourceName:"SQL WHERE", sourceUrl:"https://www.w3schools.com/sql/sql_where.asp" },
  { id:"db-window", category:"Database", lang:"sql", langLabel:"SQL", title:"Funzioni Window", description:"Calcola classifica mantenendo tutte le righe.", code:`SELECT nome,punteggio,\n RANK() OVER (ORDER BY punteggio DESC) AS posizione\nFROM studenti;`, sourceName:"SQL Window Functions", sourceUrl:"https://www.postgresql.org/docs/current/tutorial-window.html" },
  { id:"db-insertmany", category:"Database", lang:"sql", langLabel:"SQL", title:"Inserimenti Multipli", description:"Inserisce più righe in un'unica istruzione.", code:`INSERT INTO studenti(nome,email) VALUES\n('Sara','sara@example.com'),\n('Luca','luca@example.com'),\n('Elena','elena@example.com');`, sourceName:"SQL INSERT", sourceUrl:"https://www.sqlite.org/lang_insert.html" },

  // Data analysis
  { id:"da-read-write", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Leggere ed Esportare CSV", description:"Importa dati, controlla schema ed esporta il risultato.", code:`import pandas as pd\ndf=pd.read_csv("input.csv\")\nprint(df.dtypes)\ndf.to_csv("output.csv\",index=False)`, sourceName:"Pandas read_csv", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html" },
  { id:"da-describe", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Statistiche Descrittive", description:"Ottiene media, mediana, deviazione e quartili.", code:`print(df.describe())\nprint(df["voto"].mean())\nprint(df["voto"].median())\nprint(df["voto"].std())`, sourceName:"Pandas describe", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.describe.html" },
  { id:"da-filter", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Filtrare Righe", description:"Seleziona righe usando condizioni booleane.", code:`alti=df[df["voto\"]>=80]\nstudenti_sara=df[df["nome"].str.contains("Sara",na=False)]`, sourceName:"Pandas Filtering", sourceUrl:"https://pandas.pydata.org/docs/user_guide/indexing.html" },
  { id:"da-groupby", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Aggregazioni con groupby", description:"Raggruppa record e calcola statistiche.", code:`report=df.groupby("categoria").agg(\n totale=("id","count"),\n media=("voto","mean"),\n massimo=("voto","max\")\n).reset_index()`, sourceName:"Pandas groupby", sourceUrl:"https://pandas.pydata.org/docs/user_guide/groupby.html" },
  { id:"da-merge", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Unire DataFrame", description:"Esegue merge simili a JOIN SQL usando una chiave.", code:`risultato=pd.merge(studenti,progetti,on="studente_id\",how="left\")\nprint(risultato.head())`, sourceName:"Pandas merge", sourceUrl:"https://pandas.pydata.org/docs/user_guide/merging.html" },
  { id:"da-concat", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Concatenare Dataset", description:"Unisce file verticalmente o affiancati.", code:`unito=pd.concat([parte_a,parte_b],ignore_index=True)\nprint("Righe:",len(unito))`, sourceName:"Pandas concat", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.concat.html" },
  { id:"da-outliers", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Individuare Outlier", description:"Usa IQR per trovare valori anomali.", code:`q1=df["voto"].quantile(.25)\nq3=df["voto"].quantile(.75)\niqr=q3-q1\noutlier=df[(df["voto"]<q1-1.5*iqr)|(df["voto"]>q3+1.5*iqr)]`, sourceName:"Pandas quantile", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.quantile.html" },
  { id:"da-datetime", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Date e Periodi", description:"Converte testo in date ed estrare anno, mese e giorno.", code:`df["data"]=pd.to_datetime(df["data"],errors="coerce\")\ndf["anno"]=df["data"].dt.year\ndf["mese"]=df["data"].dt.month`, sourceName:"Pandas datetime", sourceUrl:"https://pandas.pydata.org/docs/user_guide/timeseries.html" },
  { id:"da-pivot", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Tabelle Pivot", description:"Trasforma righe in colonne per report leggibili.", code:`pivot=pd.pivot_table(df,index="categoria",columns="anno",values="voto",aggfunc="mean\")\nprint(pivot)`, sourceName:"Pandas pivot_table", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html" },
  { id:"da-correlation", category:"Data Analysis", lang:"python", langLabel:"Python / Pandas", title:"Matrice di Correlazione", description:"Misura relazioni lineari tra colonne numeriche.", code:`correlazione=df.select_dtypes("number").corr()\nprint(correlazione)`, sourceName:"Pandas correlation", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.corr.html" },
  { id:"da-bar", category:"Data Analysis", lang:"python", langLabel:"Python / Matplotlib", title:"Grafico a Barre", description:"Confronta categorie con barre leggibili.", code:`import matplotlib.pyplot as plt\ncategorie=["Python","SQL","HTML"]\nvalori=[45,38,50]\nplt.bar(categorie,valori)\nplt.title("Linguaggi usati")\nplt.tight_layout()\nplt.savefig("barre.png")`, sourceName:"Matplotlib bar", sourceUrl:"https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.bar.html" },
  { id:"da-line", category:"Data Analysis", lang:"python", langLabel:"Python / Matplotlib", title:"Grafico a Linee", description:"Visualizza l'andamento nel tempo.", code:`import matplotlib.pyplot as plt\nmesi=["Gen","Feb","Mar"]\nvalori=[10,15,13]\nplt.plot(mesi,valori,marker="o\")\nplt.grid(True)\nplt.savefig("linea.png")`, sourceName:"Matplotlib plot", sourceUrl:"https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.plot.html" },
  { id:"da-boxplot", category:"Data Analysis", lang:"python", langLabel:"Python / Seaborn", title:"Distribuzione con Boxplot", description:"Mostra mediana, quartili e valori anomali.", code:`import seaborn as sns\nsns.boxplot(data=df,x="categoria",y="voto\")\nplt.savefig("boxplot.png")`, sourceName:"Seaborn boxplot", sourceUrl:"https://seaborn.pydata.org/generated/seaborn.boxplot.html" },
  { id:"da-heatmap", category:"Data Analysis", lang:"python", langLabel:"Python / Seaborn", title:"Heatmap Correlazioni", description:"Rende leggibile una matrice numerica a colori.", code:`import seaborn as sns\nsns.heatmap(df.select_dtypes("number").corr(),annot=True,cmap="coolwarm\")`, sourceName:"Seaborn heatmap", sourceUrl:"https://seaborn.pydata.org/generated/seaborn.heatmap.html" },
  { id:"da-excel", category:"Data Analysis", lang:"python", langLabel:"Python / OpenPyXL", title:"Esportare Excel", description:"Salva più fogli in un unico file Excel.", code:`with pd.ExcelWriter("report.xlsx\",engine="openpyxl\") as writer:\n df.to_excel(writer,sheet_name="Dati\",index=False)\n report.to_excel(writer,sheet_name="Analisi\",index=False)`, sourceName:"Pandas Excel", sourceUrl:"https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html" },

  // UI/UX
  { id:"ux-color", category:"UI & UX", lang:"html", langLabel:"Design / Accessibilità", title:"Palette Accessibile", description:"Usa colori con contrasto sufficiente e stati non solo cromatici.", code:`/* Contrasto WCAG AA: almeno 4.5:1 nel testo normale */\n:root { --testo:#172033; --sfondo:#ffffff; --primario:#2454d6; }\n.button { background:var(--primario); color:white; }`, sourceName:"WCAG Contrasto", sourceUrl:"https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" },
  { id:"ux-focus", category:"UI & UX", lang:"css", langLabel:"CSS / Accessibilità", title:"Focus Visibile", description:"Mantiene evidente il contorno dei controlli da tastiera.", code:`:focus-visible {\n  outline:3px solid #2563eb;\n  outline-offset:3px;\n}` , sourceName:"MDN :focus-visible", sourceUrl:"https://developer.mozilla.org/docs/Web/CSS/:focus-visible" },
  { id:"ux-target", category:"UI & UX", lang:"css", langLabel:"CSS / Touch", title:"Target Toccabili", description:"Mantiene pulsanti abbastanza grandi per dita e assistive tech.", code:`.button { min-height:44px; min-width:44px; padding:10px 16px; }`, sourceName:"WCAG Target Size", sourceUrl:"https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" },
  { id:"ux-error", category:"UI & UX", lang:"html", langLabel:"HTML / UX", title:"Messaggi di Errore Utili", description:"Spiega cosa è successo e come risolverlo accanto al campo.", code:`<label for="email">Email</label>\n<input id="email" aria-describedby="email-error" aria-invalid="true">\n<p id="email-error">Inserisci un indirizzo email valido, es. nome@example.com.</p>`, sourceName:"WAI Form Errors", sourceUrl:"https://www.w3.org/WAI/tutorials/forms/notifications/" },
  { id:"ux-loading", category:"UI & UX", lang:"html", langLabel:"HTML / UX", title:"Stati di Caricamento", description:"Informa l'utente quando un'operazione richiede tempo.", code:`<button aria-busy="true" disabled>Caricamento…</button>\n<div role="status" aria-live="polite">Sto elaborando i dati.</div>`, sourceName:"MDN aria-busy", sourceUrl:"https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Attributes/aria-busy" },
  { id:"ux-empty", category:"UI & UX", lang:"html", langLabel:"HTML / UX", title:"Stato Vuoto", description:"Non lascia l'utente davanti a una schermata senza spiegazioni.", code:`<section role="status">\n  <h2>Nessun progetto trovato</h2>\n  <p>Prova un altro filtro o crea il primo progetto.</p>\n  <button>Crea progetto</button>\n</section>`, sourceName:"UX Empty States", sourceUrl:"https://www.nngroup.com/articles/empty-state-interface-design/" },
  { id:"ux-confirm", category:"UI & UX", lang:"html", langLabel:"HTML / UX", title:"Conferma Azioni Distruttive", description:"Previene cancellazioni accidentali chiedendo conferma.", code:`<button onclick="if(confirm('Eliminare definitivamente?')) elimina()">Elimina</button>`, sourceName:"HTML dialog", sourceUrl:"https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog" },
  { id:"ux-skeleton", category:"UI & UX", lang:"html", langLabel:"CSS / UX", title:"Skeleton Loader", description:"Mantiene la percezione dello spazio durante il caricamento.", code:`<style>.skeleton{height:16px;background:#e2e8f0;border-radius:6px;animation:pulse 1.5s infinite}@keyframes pulse{50%{opacity:.5}}</style>\n<div class="skeleton"></div>`, sourceName:"MDN Animations", sourceUrl:"https://developer.mozilla.org/docs/Web/CSS/CSS_animations" },
  { id:"ux-spacing", category:"UI & UX", lang:"css", langLabel:"CSS / Design System", title:"Scala di Spaziatura", description:"Usa pochi valori ricorrenti per creare ritmo visivo.", code:`:root { --s1:4px; --s2:8px; --s3:12px; --s4:16px; --s6:24px; --s8:32px; }\n.card { padding:var(--s6); margin-bottom:var(--s4); }`, sourceName:"MDN CSS Custom Properties", sourceUrl:"https://developer.mozilla.org/docs/Web/CSS/Using_CSS_custom_properties" },
  { id:"ux-responsive", category:"UI & UX", lang:"css", langLabel:"CSS / Responsive", title:"Tipografia Fluida", description:"Adatta la dimensione del testo alla larghezza dello schermo.", code:`h1 { font-size:clamp(1.75rem,5vw,3.5rem); line-height:1.1; }\nbody { line-height:1.6; }`, sourceName:"MDN clamp", sourceUrl:"https://developer.mozilla.org/docs/Web/CSS/clamp" },
];

const EXPANDED_RECIPES: WorkstationRecipe[] = EXPANDED_RECIPE_INPUTS.map((input) => ({
  id: input.id,
  category: input.category,
  lang: input.lang,
  langLabel: input.langLabel,
  title: input.title,
  description: input.description,
  code: input.code,
  simulatedOutput: input.lang === "python" || input.lang === "sql"
    ? `Output previsto:\nModulo "${input.title}" pronto da modificare.\nVerifica i passaggi nell'editor e consulta la fonte ufficiale.`
    : undefined,
  officialSource: { name: input.sourceName, url: input.sourceUrl },
  xray: [
    { line: "Struttura principale", explanation: `Questo modulo mostra i blocchi essenziali per "${input.title}".` },
    { line: "Flusso dati", explanation: "Leggi dall'input o dalla sorgente, trasforma i valori e produci un risultato prevedibile." },
    { line: "Verifica", explanation: "Controlla casi normali, input vuoti, errori e comportamento su schermi piccoli." },
  ],
  lessonSteps: [
    { title: "Leggi il problema", explanation: `Prima dell'implementazione, identifica lo scopo di "${input.title}".`, code: input.code.split("\n").slice(0,2).join("\n"), check:"Elenca input, output e regole principali." },
    { title: "Analizza la struttura", explanation: "Individua dati, funzioni, elementi UI o istruzioni che compongono la soluzione.", code: input.code.split("\n").slice(0,5).join("\n"), check:"Segna quali parti possono essere riutilizzate." },
    { title: "Testa i casi limite", explanation: "Verifica dati vuoti, valori invalidi, schermi piccoli ed errori di rete.", check:"Confronta il risultato atteso con quello effettivo." },
  ],
}));

export const WORKSTATION_RECIPES: WorkstationRecipe[] = [
  {
    id: "fe-whatsapp",
    category: "Frontend",
    lang: "html",
    langLabel: "HTML / CSS",
    title: "Bottone Contatto WhatsApp",
    description: "Collega un sito a una chat WhatsApp con numero e testo precompilati.",
    officialSource: {
      name: "WhatsApp Help — Click to Chat",
      url: "https://faq.whatsapp.com/5913398998672934",
    },
    code: `<a
  href="https://wa.me/393331234567?text=Ciao%21%20Ho%20creato%20questo%20sito%20su%20Tatik.space"
  target="_blank"
  rel="noopener noreferrer"
  style="display:inline-block;background:#25D366;color:white;padding:12px 24px;border-radius:8px;text-decoration:none;font-family:sans-serif;font-weight:bold;"
>
  Scrivici su WhatsApp
</a>`,
    xray: [
      { line: "href=\"https://wa.me/...\"", explanation: "Usa il dominio ufficiale wa.me seguito dal prefisso internazionale, senza + o zeri iniziali." },
      { line: "?text=Ciao%21...", explanation: "Il parametro text precompila il messaggio. Gli spazi e i simboli vengono codificati nell'URL." },
      { line: "target=\"_blank\"", explanation: "Apre WhatsApp in una nuova scheda mantenendo aperta la pagina dello studente." },
    ],
    lessonSteps: [
      { title: "Crea il link", explanation: "L'elemento <a> identifica una pagina o una risorsa raggiungibile quando viene cliccato.", code: '<a href="...">Scrivici</a>', check: "Collega il contenuto cliccabile all'URL corretto." },
      { title: "Imposta il numero", explanation: "wa.me usa il prefisso internazionale senza + o spazi. Qui 39 indica l'Italia.", code: "https://wa.me/393331234567", check: "Il numero deve contenere prefisso, cifre e nessun +." },
      { title: "Precompila il testo", explanation: "Il parametro ?text= aggiunge un messaggio già scritto. Gli spazi vengono rappresentati con %20.", code: "?text=Ciao%21%20Sono%20uno%20studente", check: "Verifica che il messaggio sia leggibile anche con accenti e simboli." },
      { title: "Proteggi la navigazione", explanation: "target=\"_blank\" apre WhatsApp in una scheda nuova; rel evita rischi nella nuova pagina.", code: 'target="_blank" rel="noopener noreferrer"', check: "Usa entrambe le proprietà quando apri link esterni." },
    ],
  },
  {
    id: "fe-carousel",
    category: "Frontend",
    lang: "html",
    langLabel: "HTML / JavaScript",
    title: "Carosello Immagini Interattivo",
    description: "Crea uno slider ciclico senza librerie esterne.",
    officialSource: {
      name: "MDN — Manipolazione del DOM",
      url: "https://developer.mozilla.org/docs/Web/API/Document_Object_Model",
    },
    code: `<div style="text-align:center;font-family:sans-serif;">
  <img id="slide" src="https://picsum.photos/seed/tatik-1/400/220"
       style="width:100%;max-width:400px;border-radius:12px;" alt="Slide" />
  <div style="margin-top:10px;">
    <button onclick="cambiaSlide(-1)">Indietro</button>
    <span id="counter" style="margin:0 12px;">1 / 3</span>
    <button onclick="cambiaSlide(1)">Avanti</button>
  </div>
</div>
<script>
  const immagini = [
    "https://picsum.photos/seed/tatik-1/400/220",
    "https://picsum.photos/seed/tatik-2/400/220",
    "https://picsum.photos/seed/tatik-3/400/220"
  ];
  let indice = 0;

  function cambiaSlide(direzione) {
    indice = (indice + direzione + immagini.length) % immagini.length;
    document.getElementById("slide").src = immagini[indice];
    document.getElementById("counter").textContent =
      (indice + 1) + " / " + immagini.length;
  }
</script>`,
    xray: [
      { line: "const immagini = [...]", explanation: "Memorizza gli URL delle immagini in un array." },
      { line: "(indice + direzione + immagini.length) % immagini.length", explanation: "Modulo per tornare alla prima immagine dopo l'ultima e viceversa." },
      { line: "document.getElementById(\"slide\").src", explanation: "Aggiorna l'immagine nel DOM senza ricaricare la pagina." },
    ],
    lessonSteps: [
      { title: "Disegna il contenitore", explanation: "Il div organizza immagine e pulsanti e il CSS centra e limita la larghezza.", code: '<div> <img id="slide"> ... </div>', check: "Ogni elemento interattivo deve avere dimensioni prevedibili." },
      { title: "Memorizza le immagini", explanation: "L'array immagini contiene tutti gli indirizzi nello stesso ordine.", code: 'const immagini = ["foto-1", "foto-2", "foto-3"];', check: "Ordine e indice iniziale devono essere coerenti." },
      { title: "Aggiorna l'indice", explanation: "Ogni clic modifica indice; il modulo % fa tornare al primo elemento dopo l'ultimo.", code: "indice = (indice + direzione + immagini.length) % immagini.length;", check: "Prova sia avanti che indietro sull'ultima e sulla prima immagine." },
      { title: "Aggiorna il DOM", explanation: "getElementById trova l'immagine e il contatore, quindi JavaScript aggiorna src e testo.", code: 'document.getElementById("slide").src = immagini[indice];', check: "Gli ID HTML devono coincidere esattamente con quelli JavaScript." },
    ],
  },
  {
    id: "fe-dropdown",
    category: "Frontend",
    lang: "html",
    langLabel: "HTML / CSS / JS",
    title: "Menu a Tendina Accessibile",
    description: "Crea un menu scorrevole con apertura da tastiera e chiusura fuori-area.",
    officialSource: {
      name: "MDN — Menu e controlli interattivi",
      url: "https://developer.mozilla.org/docs/Web/Accessibility/ARIA/Roles/menu_role",
    },
    code: `<nav>
  <button id="menuButton" aria-expanded="false" aria-controls="menuList">
    Prodotti
  </button>
  <ul id="menuList" hidden>
    <li><a href="#sviluppo">Sviluppo</a></li>
    <li><a href="#analisi">Analisi dati</a></li>
    <li><a href="#scuole">Scuole</a></li>
  </ul>
</nav>
<script>
  const button = document.getElementById("menuButton");
  const list = document.getElementById("menuList");

  button.addEventListener("click", () => {
    const aperto = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!aperto));
    list.hidden = aperto;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      list.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.focus();
    }
  });
</script>`,
    xray: [
      { line: "aria-expanded", explanation: "Comunica agli assistenti vocali se il contenuto controllato è aperto o chiuso." },
      { line: "aria-controls", explanation: "Collega il pulsante all'ID del contenuto che può aprire o chiudere." },
      { line: "hidden", explanation: "Nasconde semanticamente il contenuto finché non viene mostrato." },
      { line: "keydown + Escape", explanation: "Permette di chiudere il menu dalla tastiera e ripristinare il focus." },
    ],
    lessonSteps: [
      { title: "Struttura semantica", explanation: "Usa nav per i link principali e button per il controllo che apre il menu.", code: '<nav> <button>Prodotti</button> <ul>...</ul> </nav>', check: "Ogni voce di menu deve essere un link reale." },
      { title: "Esplicita lo stato", explanation: "aria-expanded informa sullo stato attuale e cambia ad ogni clic.", code: 'button.setAttribute("aria-expanded", String(!aperto));', check: "Il valore deve essere 'true' o 'false', mai un testo diverso." },
      { title: "Gestisci il contenuto", explanation: "La proprietà hidden evita che le voci siano considerate nel normale flusso visivo.", code: "list.hidden = aperto;", check: "Quando aperto, hidden deve essere false." },
      { title: "Supporta la tastiera", explanation: "Escape chiude il menu e ritorna il focus al pulsante.", code: 'if (event.key === "Escape") button.focus();', check: "Prova la navigazione con Tab e Escape." },
    ],
  },
  {
    id: "fe-hamburger",
    category: "Frontend",
    lang: "html",
    langLabel: "HTML / CSS responsivo",
    title: "Menu Hamburger Mobile",
    description: "Trasforma la navigazione desktop in un pannello compatto su schermi piccoli.",
    officialSource: {
      name: "MDN — Responsive Design",
      url: "https://developer.mozilla.org/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    },
    code: `<style>
  .nav-list { display: flex; gap: 1rem; }
  .menu-toggle { display: none; }

  @media (max-width: 700px) {
    .menu-toggle { display: inline-flex; }
    .nav-list {
      display: none;
      flex-direction: column;
      position: absolute;
      top: 64px;
      right: 16px;
      background: white;
      padding: 1rem;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
    }
    .nav-list.open { display: flex; }
  }
</style>
<button class="menu-toggle" onclick="toggleMenu()">Menu</button>
<nav class="nav-list" id="navList">
  <a href="/">Home</a>
  <a href="/editor">Editor</a>
  <a href="/schools">Scuole</a>
</nav>
<script>
  function toggleMenu() {
    document.getElementById("navList").classList.toggle("open");
  }
</script>`,
    xray: [
      { line: "@media (max-width: 700px)", explanation: "Attiva regole diverse quando la larghezza dello schermo diventa mobile." },
      { line: ".nav-list.open", explanation: "La classe open mostra il menu perché supera la regola display:none." },
      { line: "position: absolute", explanation: "Stacca il pannello dal normale flusso e permette di posizionarlo sotto la barra." },
      { line: "toggle()", explanation: "Aggiunge o rimuove la classe open ad ogni pressione del pulsante." },
    ],
    lessonSteps: [
      { title: "Definisci il layout desktop", explanation: "La lista è orizzontale e il pulsante hamburger è nascosto.", code: ".nav-list { display: flex; }", check: "Controlla il risultato sopra i 700 px." },
      { title: "Aggiungi il breakpoint", explanation: "Il media query cambia layout quando lo spazio disponibile diminuisce.", code: "@media (max-width: 700px) { ... }", check: "Ridimensiona il browser oltre la soglia." },
      { title: "Mostra il controllo mobile", explanation: "Il pulsante appare solo nello spazio compatto.", code: ".menu-toggle { display: inline-flex; }", check: "Il nome Menu deve restare comprensibile." },
      { title: "Apri e chiudi il pannello", explanation: "toggle modifica una classe CSS che determina se il menu è visibile.", code: 'classList.toggle("open")', check: "La lista deve tornare invisibile alla seconda pressione." },
    ],
  },
  {
    id: "da-clean",
    category: "Data Analysis",
    lang: "python",
    langLabel: "Python (Pandas)",
    title: "Pipeline Pulizia Dati",
    description: "Rimuovi duplicati, gestisci valori mancanti e normalizza i testi.",
    simulatedOutput: `Valori nulli trovati:
  eta      2
  citta    1

Righe prima: 120
Righe dopo drop_duplicates(): 114
Dataset esportato: dati_puliti.csv`,
    officialSource: {
      name: "Pandas — Working with missing data",
      url: "https://pandas.pydata.org/docs/user_guide/missing_data.html",
    },
    code: `import pandas as pd

df = pd.read_csv("dati_grezzi.csv")
print("Valori nulli trovati:\\n", df.isna().sum())

df = df.drop_duplicates()
df["eta"] = df["eta"].fillna(df["eta"].median())
df["citta"] = df["citta"].fillna("Non Specificata").str.strip().str.title()

df.to_csv("dati_puliti.csv", index=False)
print("Pulizia completata:", len(df), "righe")`,
    xray: [
      { line: "df.isna().sum()", explanation: "Conta i valori mancanti in ogni colonna." },
      { line: "df.drop_duplicates()", explanation: "Rimuove righe completamente identiche." },
      { line: "df['eta'].fillna(df['eta'].median())", explanation: "Sostituisce i valori mancanti con la mediana." },
      { line: ".str.strip().str.title()", explanation: "Elimina spazi accidentali e uniforma la maiuscola nei testi." },
    ],
    lessonSteps: [
      { title: "Carica il CSV", explanation: "read_csv crea un DataFrame, cioè una tabella di righe e colonne.", code: 'df = pd.read_csv("dati_grezzi.csv")', check: "Controlla nome file, separatore e percorso." },
      { title: "Conta i valori nulli", explanation: "isna individua i vuoti e sum conta quanti ce ne sono per ciascuna colonna.", code: "df.isna().sum()", check: "Le quantità emerse guidano la strategia di pulizia." },
      { title: "Rimuovi duplicati", explanation: "drop_duplicates elimina righe ripetute che potrebbero falsare i risultati.", code: "df = df.drop_duplicates()", check: "Deve essere riassegnato a df per conservare il risultato." },
      { title: "Imputa i valori mancanti", explanation: "fillna sostituisce i vuoti: la mediana è meno sensibile ai valori estremi.", code: 'df["eta"] = df["eta"].fillna(df["eta"].median())', check: "Verifica che fillna venga assegnato alla colonna." },
      { title: "Esporta il risultato", explanation: "to_csv salva il DataFrame pulito senza aggiungere l'indice Pandas al file.", code: 'df.to_csv("dati_puliti.csv", index=False)', check: "Apri il file esportato e controlla le prime righe." },
    ],
  },
  {
    id: "db-sql",
    category: "Database",
    lang: "sql",
    langLabel: "SQL",
    title: "Aggregazione e Classifica",
    description: "Filtra, raggruppa e ordina i progetti degli studenti.",
    simulatedOutput: `| categoria     | totale_progetti | media_voti |
|---------------|-----------------|------------|
| Data Analysis | 14              | 93.5       |
| Full Stack    | 19              | 89.2       |`,
    officialSource: {
      name: "W3Schools — SQL GROUP BY",
      url: "https://www.w3schools.com/sql/sql_groupby.asp",
    },
    code: `SELECT
  categoria,
  COUNT(*) AS totale_progetti,
  ROUND(AVG(punteggio), 1) AS media_voti
FROM progetti
WHERE punteggio >= 60
GROUP BY categoria
ORDER BY media_voti DESC;`,
    xray: [
      { line: "WHERE punteggio >= 60", explanation: "Filtra le righe prima del raggruppamento." },
      { line: "GROUP BY categoria", explanation: "Raccoglie insieme le righe della stessa categoria." },
      { line: "COUNT(*)", explanation: "Conta i progetti presenti in ogni gruppo." },
      { line: "ORDER BY media_voti DESC", explanation: "Ordina i risultati dal voto medio più alto al più basso." },
    ],
    lessonSteps: [
      { title: "Scegli le colonne", explanation: "SELECT indica quali dati mostrare nel risultato.", code: "SELECT categoria, AVG(punteggio)", check: "Usa solo colonne disponibili nel database." },
      { title: "Filtra prima di aggregare", explanation: "WHERE limita le righe considerate prima di COUNT e AVG.", code: "WHERE punteggio >= 60", check: "Decidi esplicitamente quali righe devono entrare nel report." },
      { title: "Raggruppa per categoria", explanation: "GROUP BY crea un gruppo per ogni valore della colonna categoria.", code: "GROUP BY categoria", check: "Ogni colonna selezionata non aggregata deve essere nel gruppo." },
      { title: "Crea una media leggibile", explanation: "AVG calcola la media e ROUND limita il numero di cifre decimali.", code: "ROUND(AVG(punteggio), 1)", check: "Controlla il valore medio e confrontalo con i dati grezzi." },
      { title: "Ordina il report", explanation: "ORDER BY DESC porta per primi i gruppi con media più alta.", code: "ORDER BY media_voti DESC", check: "Puoi ordinare sia per alias sia per colonna originale." },
    ],
  },
  ...EXPANDED_RECIPES,
];

export const DEBUG_SOLUTIONS = [
  {
    patterns: ["keyerror", "not in index"],
    title: "KeyError / Colonna non trovata",
    fix: "Controlla maiuscole, minuscole e spazi nel nome della colonna. In Pandas usa print(df.columns.tolist()) per vedere i nomi esatti.",
  },
  {
    patterns: ["cannot read properties", "cannot read property", "null"],
    title: "Elemento DOM non trovato",
    fix: "getElementById ha restituito null: verifica che l'ID corrisponda al tag HTML e che lo script venga eseguito dopo il markup.",
  },
  {
    patterns: ["syntaxerror", "unexpected token", "invalid syntax"],
    title: "Errore di sintassi",
    fix: "Controlla parentesi, parentesi quadre, virgolette e i due punti finali dopo if, for e def.",
  },
  {
    patterns: ["cors", "access-control-allow-origin"],
    title: "Blocco CORS",
    fix: "Il browser impedisce una richiesta tra domini. Nel backend Express puoi configurare il middleware cors, dopo aver verificato i domini autorizzati.",
  },
  { patterns:["401","unauthorized","token","jwt"], title:"Errore 401 / Accesso non autorizzato", fix:"Verifica che il token sia presente nell'header Authorization come 'Bearer TOKEN', non scaduto e firmato con la stessa chiave." },
  { patterns:["404","not found","risorsa"], title:"Errore 404 / Risorsa assente", fix:"Controlla URL, metodo HTTP e identificatore. In Express verifica params e res.status(404)." },
  { patterns:["500","internal server","errore interno"], title:"Errore 500 / Eccezione server", fix:"Leggi i log del server, riproduci la richiesta e inserisci gestione eccezioni centralizzata." },
  { patterns:["429","troppi","rate limit"], title:"Errore 429 / Troppe richieste", fix:"Attendi prima di riprovare, riduci chiamate concorrenti o implementa backoff esponenziale." },
  { patterns:["eaddrinuse","porta","address already in use"], title:"Porta già in uso", fix:"Ferma il processo sulla porta o usa una porta libera nel comando app.listen." },
  { patterns:["json","body parser","unexpected end","unexpected token"], title:"JSON non valido", fix:"Verifica virgole, parentesi e virgolette. Usa express.json() prima delle rotte POST." },
  { patterns:["eacces","permission denied","permesso"], title:"Permessi del file negati", fix:"Controlla cartelle, proprietà del file e permessi del processo senza usare utenti amministratori sempre." },
  { patterns:["module not found","cannot find module","package"], title:"Modulo dipendenza mancante", fix:"Installa il pacchetto nel progetto corretto e verifica import/require; riavvia il server." },
  { patterns:["typeerror","undefined","cannot read"], title:"TypeError / Tipo indefinito", fix:"Stampa il valore precedente, verifica proprietà opzionali e controlla che dati o DOM esistano." },
  { patterns:["timeout","timed out","gateway"], title:"Timeout / Richiesta lenta", fix:"Controlla rete, endpoint, DB e promesse pendenti. Usa timeout e messaggi utente comprensibili." },
  { patterns:["sqlite","database is locked"], title:"Database bloccato", fix:"Chiudi connessioni aperte, usa una sola transazione alla volta e commit/rollback in modo esplicito." },
  { patterns:["duplicate","unique constraint"], title:"Vincolo UNIQUE violato", fix:"La coppia o il valore esiste già. Controlla prima l'esistenza o gestisci l'errore specifico." },
  { patterns:["foreign key","constraint violated"], title:"Vincolo di chiave esterna", fix:"Verifica che la riga collegata esista prima di inserire o elimina prima i record dipendenti." },
];

type ManualConfig = {
  id: keyof typeof SCHOOL_MANUAL_CURRICULUM;
  language: string;
  title: string;
  summary: string;
  fileName: string;
};

const MANUAL_CONFIGS: readonly ManualConfig[] = [
  { id: "assembly", language: "Assembly x86-64", title: "Assembly x86-64", summary: "Comprendi registri, memoria, istruzioni e chiamate a livello macchina.", fileName: "Manuale_Completo_Assembly_x86_64.pdf" },
  { id: "bash", language: "Bash", title: "Bash & Shell", summary: "Automatizza file, processi, input e attività Linux.", fileName: "Manuale_Completo_Bash.pdf" },
  { id: "c", language: "C", title: "C", summary: "Impara tipi, puntatori, memoria e programmi efficaci.", fileName: "Manuale_Completo_C.pdf" },
  { id: "cpp", language: "C++", title: "C++20/23", summary: "Usa tipi moderni, STL, RAII, classi e astrazione.", fileName: "Manuale_Completo_CPP.pdf" },
  { id: "csharp", language: "C#", title: "C# 12 & .NET", summary: "Costruisci applicazioni tipizzate con classi, LINQ e async.", fileName: "Manuale_Completo_CSharp.pdf" },
  { id: "css", language: "CSS", title: "CSS3", summary: "Padrona layout, colori, responsive design e componenti.", fileName: "Manuale_Completo_CSS3.pdf" },
  { id: "dart", language: "Dart", title: "Dart & Flutter", summary: "Crea applicazioni moderne con null safety e widget.", fileName: "Manuale_Completo_Dart.pdf" },
  { id: "elixir", language: "Elixir", title: "Elixir", summary: "Programmazione funzionale e concorrente sulla BEAM.", fileName: "Manuale_Completo_Elixir.pdf" },
  { id: "go", language: "Go", title: "Go", summary: "Sviluppa servizi chiari, concorrenti e veloci.", fileName: "Manuale_Completo_Go.pdf" },
  { id: "haskell", language: "Haskell", title: "Haskell", summary: "Capisci funzioni pure, tipi, lazy evaluation e monadi.", fileName: "Manuale_Completo_Haskell.pdf" },
  { id: "html", language: "HTML", title: "HTML5", summary: "Struttura documenti accessibili con elementi semantici e form.", fileName: "Manuale_Completo_HTML5.pdf" },
  { id: "java", language: "Java", title: "Java 21 LTS", summary: "OOP solida, collezioni, stream, eccezioni e API moderne.", fileName: "Manuale_Completo_Java.pdf" },
  { id: "javascript", language: "JavaScript", title: "JavaScript ES2025+", summary: "Domina sintassi moderna, async, DOM, array e classi.", fileName: "Manuale_Completo_JavaScript.pdf" },
  { id: "julia", language: "Julia", title: "Julia", summary: "Calcolo scientifico, tipi dinamici, array e prestazioni.", fileName: "Manuale_Completo_Julia.pdf" },
  { id: "kotlin", language: "Kotlin", title: "Kotlin 2.x", summary: "Scrivi codice conciso con null safety, classi e coroutine.", fileName: "Manuale_Completo_Kotlin.pdf" },
  { id: "lua", language: "Lua", title: "Lua 5.4", summary: "Scripting, table, funzioni e integrazione in applicazioni.", fileName: "Manuale_Completo_Lua.pdf" },
  { id: "perl", language: "Perl", title: "Perl 5.38", summary: "Testo, pattern, array, hash e automazione moderna.", fileName: "Manuale_Completo_Perl.pdf" },
  { id: "php", language: "PHP", title: "PHP 8.3", summary: "Backend web moderno con tipi, funzioni e dati strutturati.", fileName: "Manuale_Completo_PHP.pdf" },
  { id: "powershell", language: "PowerShell", title: "PowerShell 7.4", summary: "Gestione Windows, pipeline .NET, file e automazione.", fileName: "Manuale_Completo_PowerShell.pdf" },
  { id: "python", language: "Python", title: "Python", summary: "Sintassi leggibile, dati, funzioni, OOP e automazione.", fileName: "Manuale_Completo_Python.pdf" },
  { id: "r", language: "R", title: "R 4.4", summary: "Analisi statistica, vettori, dataframe e visualizzazione.", fileName: "Manuale_Completo_R.pdf" },
  { id: "ruby", language: "Ruby", title: "Ruby 3.3", summary: "Sintassi orientata agli oggetti, blocchi ed enumerazioni.", fileName: "Manuale_Completo_Ruby.pdf" },
  { id: "rust", language: "Rust", title: "Rust", summary: "Ownership, borrowing, tipi sicuri e astrazione zero-cost.", fileName: "Manuale_Completo_Rust.pdf" },
  { id: "scala", language: "Scala", title: "Scala 3", summary: "FP e OOP, collezioni, type system e applicazioni concorrenti.", fileName: "Manuale_Completo_Scala.pdf" },
  { id: "solidity", language: "Solidity", title: "Solidity", summary: "Smart contract, token, memoria e sicurezza EVM.", fileName: "Manuale_Completo_Solidity.pdf" },
  { id: "sql", language: "SQL", title: "SQL", summary: "Progetta tabelle, interroga dati e usa vincoli e JOIN.", fileName: "Manuale_Completo_SQL.pdf" },
  { id: "swift", language: "Swift", title: "Swift 6", summary: "Opzionali, tipi sicuri, protocollo, collezioni e async.", fileName: "Manuale_Completo_Swift.pdf" },
  { id: "typescript", language: "TypeScript", title: "TypeScript 5.x", summary: "Tipi, interfacce, narrowing, generics e classi sicure.", fileName: "Manuale_Completo_TypeScript.pdf" },
];

export const SCHOOL_MANUALS: SchoolManual[] = MANUAL_CONFIGS.map((config) => ({
  ...config,
  lessons: SCHOOL_MANUAL_CURRICULUM[config.id].map((lesson) => ({
    ...lesson,
    id: `${config.id}-${lesson.section}`,
  })),
}));

export const GUIDED_PATHS = [
  { id: "webapp", title: "Prima Web App interattiva", steps: ["fe-whatsapp", "fe-carousel"] },
  { id: "data", title: "Dal CSV pulito al report SQL", steps: ["da-clean", "db-sql"] },
  { id: "navigation", title: "Navigazione responsive completa", steps: ["fe-dropdown", "fe-hamburger"] },
  { id: "forms", title: "Form, validazione e feedback", steps: ["fe-form", "ux-error", "ux-loading"] },
  { id: "dashboard", title: "Dashboard da dati a grafici", steps: ["da-describe", "da-groupby", "da-bar"] },
  { id: "database-api", title: "Database collegato alle API", steps: ["db-create", "db-join", "be-crud"] },
  { id: "accessible-ui", title: "Interfaccia accessibile completa", steps: ["ux-color", "ux-focus", "ux-target", "ux-error"] },
  { id: "frontend-foundations", title: "Fondamenti Frontend", steps: ["fe-flex", "fe-grid", "fe-tabs", "fe-modal"] },
  { id: "data-cleaning", title: "Pulizia dati professionale", steps: ["da-read-write", "da-filter", "da-outliers", "da-excel"] },
  { id: "api-security", title: "API sicure", steps: ["be-validation", "be-auth-jwt", "be-protect-route", "be-ratelimit"] },
];

export const UI_UX_RULES = [
  {
    title: "Gerarchia",
    text: "Titoli, etichette e azioni principali devono avere dimensioni e pesi visivi coerenti.",
  },
  {
    title: "Spaziatura",
    text: "Usa una scala regolare (4, 8, 12, 16, 24 px) per distanze tra elementi.",
  },
  {
    title: "Feedback",
    text: "Ogni azione deve mostrare esito visivo: apertura, errore, caricamento o conferma.",
  },
  {
    title: "Accessibilità",
    text: "Contrasto sufficiente, focus visibile, target toccabili almeno 44 px e navigazione da tastiera.",
  },
  {
    title: "Mobile first",
    text: "Progetta prima il contenuto compatto, poi amplia il layout con breakpoint chiari.",
  },
  {
    title: "Coerenza",
    text: "Stessi colori, bordi, radii e comportamenti per controlli dello stesso tipo.",
  },
  { title:"Visibilità dello stato", text:"Mostra sempre loading, successo, errore, vuoto e disabilitato." },
  { title:"Prevenzione degli errori", text:"Valida valori e usa vincoli prima di consentire azioni irreversibili." },
  { title:"Recupero facile", text:"Permetti annullamento, ripristino e messaggi con una soluzione immediata." },
  { title:"Riduzione del carico", text:"Dividi processi lunghi in pochi passaggi comprensibili." },
  { title:"Legibilità", text:"Usa lunghezze di riga adeguate, font leggibili e gerarchie coerenti." },
  { title:"Affordance", text:"Gli elementi cliccabili devono sembrare cliccabili." },
  { title:"Priorità delle azioni", text:"Una sola azione primaria evidente per ogni schermata." },
  { title:"Navigazione prevedibile", text:"Posizioni, nomi e comportamenti devono restare coerenti." },
  { title:"Less is more", text:"Rimuovi contenuti e controlli che non aiutano il compito principale." },
  { title:"Progressive disclosure", text:"Mostra prima il necessario e scopri approfondimenti solo quando servono." },
  { title:"Feedback immediato", text:"Conferma ogni modifica entro pochi istanti dall'interazione." },
  { title:"Dimensioni toccabili", text:"Mantieni target ampi almeno 44 px e spazio fra controlli vicini." },
];
