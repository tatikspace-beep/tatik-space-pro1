export type AgeGroupId = "5-7" | "8-10" | "11-13" | "14-17";
export type TrackId = "coding" | "data";

export type Exercise = {
  id: string;
  title: string;
  goal: string;
  task: string;
  hint: string;
  durationMinutes: 50;
};

type TrackDraft = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

type CurriculumTrack = {
  label: string;
  tools: string[];
  coding: Exercise[];
  data: Exercise[];
};

const makeExercises = (
  ageGroup: AgeGroupId,
  track: TrackId,
  rows: TrackDraft[]
): Exercise[] =>
  rows.map((exercise, index) => ({
    ...exercise,
    id: `${ageGroup}:${track}-${String(index + 1).padStart(2, "0")}`,
    durationMinutes: 50,
  }));

export const FULL_CURRICULUM: Record<AgeGroupId, CurriculumTrack> = {
  "5-7": {
    label: "Piccoli esploratori · 5–7 anni",
    tools: [
      "Attività unplugged",
      "ScratchJr con un adulto",
      "Carta e matite",
      "Oggetti di casa",
    ],
    coding: makeExercises("5-7", "coding", [
      {
        title: "Il robot a frecce",
        goal: "Sequenze e istruzioni",
        task: "Disegna una griglia di 4 × 4 caselle. Scegli un pupazzo come robot e un giocattolo come meta. Prepara frecce avanti, gira a destra e gira a sinistra; costruisci e prova un percorso.",
        hint: "Dai un comando alla volta. Se il robot sbaglia, cambia una sola freccia.",
      },
      {
        title: "Il pavimento è lava",
        goal: "Pianificazione e correzione",
        task: "Osserva la griglia con le caselle di lava. Programma un percorso sicuro fino alla stella, poi prova un'altra sequenza e correggila senza toccare la lava.",
        hint: "Segui il bordo sinistro verso l'alto, poi attraversa il bordo superiore.",
      },
      {
        title: "Una storia in tre comandi",
        goal: "Ordine delle azioni",
        task: "Scegli un personaggio e racconta cosa fa all'inizio, in mezzo e alla fine. Rappresenta le tre azioni con disegni o blocchi ScratchJr.",
        hint: "Sposta un'azione e verifica come cambia la storia.",
      },
      {
        title: "Il personaggio si muove",
        goal: "Evento di avvio e movimento",
        task: "In ScratchJr scegli uno sfondo e un personaggio. Aggiungi un blocco di avvio e blocchi di movimento per portarlo vicino a un oggetto.",
        hint: "Parti con pochi passi e osserva la posizione finale.",
      },
      {
        title: "Ripeti la danza",
        goal: "Ripetizione",
        task: "Crea una danza con due movimenti diversi. Fai ripetere la sequenza tre volte usando il blocco Ripeti, poi confrontala con la versione senza ciclo.",
        hint: "Metti dentro Ripeti solo i movimenti che vuoi rivedere.",
      },
      {
        title: "La gara delle tartarughe",
        goal: "Confrontare parametri",
        task: "Scegli due personaggi e prepara una gara breve. Cambia la distanza percorsa da ciascuno e osserva quale arriva prima.",
        hint: "Modifica un numero per volta per capire il suo effetto.",
      },
      {
        title: "Grande, piccolo, invisibile",
        goal: "Aspetto e sequenza",
        task: "Fai cambiare dimensione a un personaggio: piccolo, grande, poi di nuovo piccolo. Aggiungi una pausa tra le azioni.",
        hint: "Controlla che la sequenza parta dall'inizio ogni volta.",
      },
      {
        title: "Stelle sonore",
        goal: "Eventi al tocco",
        task: "Aggiungi tre stelle alla scena. Programma ciascuna per reagire al tocco con un suono o un movimento diverso.",
        hint: "Prova ogni stella separatamente prima di provarle tutte.",
      },
      {
        title: "Incontro nello spazio",
        goal: "Eventi e interazione",
        task: "Fai muovere un razzo verso un pianeta. Quando i due personaggi si incontrano, fai ruotare il pianeta o mostra un messaggio.",
        hint: "Prima fai funzionare l'incontro, poi aggiungi l'effetto.",
      },
      {
        title: "Il messaggio colorato",
        goal: "Comunicazione tra personaggi",
        task: "Fai inviare a un personaggio un messaggio colorato e programma un secondo personaggio perché reagisca quando lo riceve.",
        hint: "Invio e ricezione devono usare lo stesso colore.",
      },
      {
        title: "Una porta, due scene",
        goal: "Sequenza narrativa",
        task: "Crea due pagine: nella prima il personaggio raggiunge una porta, nella seconda entra in una nuova stanza e saluta.",
        hint: "Decidi prima cosa deve succedere per passare alla seconda pagina.",
      },
      {
        title: "La voce del personaggio",
        goal: "Audio e narrazione",
        task: "Registra una breve frase per un personaggio e inseriscila nel momento giusto della storia. Chiedi a un adulto di aiutarti con le autorizzazioni del microfono.",
        hint: "Registra solo una frase semplice; non dire nome completo o informazioni personali.",
      },
      {
        title: "Pesci in movimento",
        goal: "Ciclo continuo",
        task: "Crea un acquario con due pesci che si muovono ripetendo una sequenza. Aggiungi un modo semplice per fermare o riavviare la scena.",
        hint: "Un ciclo senza fine va usato solo per l'azione che deve continuare.",
      },
      {
        title: "Il labirinto gentile",
        goal: "Precisione e debug",
        task: "Disegna un labirinto con pochi corridoi. Programma il personaggio per raggiungere l'uscita e prova il percorso; correggi i passi che lo fanno urtare un muro.",
        hint: "Se si blocca, torna all'ultimo punto corretto e cambia il comando successivo.",
      },
      {
        title: "Acchiappa la stella",
        goal: "Progettare una regola di gioco",
        task: "Crea un gioco semplice: il personaggio si muove verso una stella e festeggia quando la tocca. Prova la regola più volte.",
        hint: "Fai una sola regola per volta: movimento, poi incontro, poi festa.",
      },
      {
        title: "Progetto: il mio gioco",
        goal: "Progettazione e prova",
        task: "Disegna una schermata di gioco con un protagonista, una meta e due oggetti. Costruisci la scena, prova a giocare e spiega a un adulto come si vince.",
        hint: "Per i bambini piccoli, svolgere l'attività insieme a un adulto.",
      },
    ]),
    data: makeExercises("5-7", "data", [
      {
        title: "Caccia ai colori",
        goal: "Raggruppare per categoria",
        task: "Raccogli 12 oggetti sicuri e già disponibili, senza comprare nulla. Dividili per colore e conta quanti oggetti ci sono in ogni gruppo.",
        hint: "Chiedi prima il permesso per usare gli oggetti; restituiscili al termine.",
      },
      {
        title: "Forma e dimensione",
        goal: "Classificare con due criteri",
        task: "Ordina oggetti grandi e piccoli e poi separali in forme diverse. Disegna le categorie su un foglio e metti un segno per ogni oggetto.",
        hint: "Usa categorie chiare: per esempio grande/ piccolo e tondo/quadrato.",
      },
      {
        title: "La categoria meno numerosa",
        goal: "Confrontare quantità",
        task: "Osserva i conteggi di mele, pere e uva nella tabella. Individua la categoria con meno elementi e spiega come lo sai.",
        hint: "Confronta i numeri della stessa tabella, non l'aspetto delle parole.",
      },
      {
        title: "Sondaggio degli animali",
        goal: "Raccogliere risposte",
        task: "Chiedi a cinque familiari quale animale preferiscono. Segna una tacca per ogni risposta e conta il totale.",
        hint: "Non scrivere nomi o altre informazioni personali: annota solo le risposte.",
      },
      {
        title: "Torri di mattoncini",
        goal: "Rappresentare quantità",
        task: "Usa i risultati del sondaggio per costruire una torre per ogni animale, con un mattoncino per voto. Confronta le altezze.",
        hint: "Ogni torre deve iniziare dalla stessa base.",
      },
      {
        title: "Più, meno o uguale",
        goal: "Confrontare quantità",
        task: "Osserva le torri e individua quale categoria ha più voti, quale ne ha meno e se due categorie hanno lo stesso numero.",
        hint: "Conta i mattoncini, non andare a occhio.",
      },
      {
        title: "Il meteo della settimana",
        goal: "Osservare nel tempo",
        task: "Per cinque giorni osserva il cielo alla stessa ora. Disegna un simbolo per sole, nuvole o pioggia e poi conta i simboli.",
        hint: "Registra ciò che osservi, senza provare a prevedere il tempo.",
      },
      {
        title: "La merenda in pittogrammi",
        goal: "Creare una rappresentazione",
        task: "Per cinque giorni annota con un disegno quale tipo di merenda hai scelto. Alla fine crea una colonna per ogni tipo.",
        hint: "Un simbolo deve rappresentare sempre una sola merenda.",
      },
      {
        title: "Un simbolo vale due",
        goal: "Capire una legenda",
        task: "La tabella riporta il numero di oggetti in tre gruppi: libri, mattoncini e puzzle. Individua il gruppo più numeroso, poi disegna un pittogramma usando una stella per ogni due oggetti e aggiungi la legenda.",
        hint: "La legenda cambia il significato di ogni simbolo: controllala prima di contare.",
      },
      {
        title: "Numeri intorno a noi",
        goal: "Riconoscere dati quotidiani",
        task: "Con un adulto, osserva quanti numeri trovi su un orologio, un calendario e un termometro. Confronta i conteggi per tipo di oggetto e indica quale ne mostra di più.",
        hint: "Confronta il numero di esempi osservati, non i valori o le unità che quei numeri rappresentano.",
      },
      {
        title: "Il barattolo delle emozioni",
        goal: "Rappresentare una scelta personale",
        task: "Scegli tra tre colori che rappresentano come ti senti oggi. Disegna un gettone per ogni scelta e guarda quale colore compare di più.",
        hint: "Puoi saltare l'attività o scegliere colori senza spiegare motivi personali.",
      },
      {
        title: "Domanda ai dati",
        goal: "Rispondere con evidenze",
        task: "Usa il tuo calendario del meteo e rispondi a una domanda: ci sono stati più giorni di sole o di nuvole? Mostra i simboli che hai contato.",
        hint: "Conta ogni categoria una volta sola.",
      },
      {
        title: "La mappa del tesoro",
        goal: "Coordinate semplici",
        task: "Disegna una griglia con lettere sulle colonne e numeri sulle righe. Nascondi un simbolo in B2 e dai a un familiare le coordinate per trovarlo.",
        hint: "Indica prima la lettera della colonna e poi il numero della riga.",
      },
      {
        title: "Il sondaggio dei personaggi",
        goal: "Preparare una raccolta",
        task: "Scegli tre personaggi inventati e chiedi a otto persone quale preferiscono. Conta le risposte usando tacche anonime.",
        hint: "Condividi il risultato aggregato, non chi ha dato ciascuna risposta.",
      },
      {
        title: "Il cartellone dei risultati",
        goal: "Disegnare un grafico",
        task: "Trasforma il sondaggio dei personaggi in un cartellone con titolo, legenda e una colonna per ogni personaggio.",
        hint: "Tutte le colonne devono usare la stessa scala.",
      },
      {
        title: "Racconta cosa hai scoperto",
        goal: "Spiegare un risultato",
        task: "Usa il riepilogo del sondaggio dei personaggi: indica quale ha più voti e quanti voti ha ricevuto. Presenta il risultato a un adulto.",
        hint: "Descrivi solo i conteggi mostrati; non indovinare le preferenze di chi non ha risposto.",
      },
    ]),
  },
  "8-10": {
    label: "Giovani creator · 8–10 anni",
    tools: [
      "Scratch",
      "Fogli di calcolo con un adulto",
      "Carta e matite",
      "Dati inventati o aggregati",
    ],
    coding: makeExercises("8-10", "coding", [
      {
        title: "Esplora le coordinate",
        goal: "Coordinate X e Y",
        task: "In Scratch crea uno sprite e fallo apparire al centro e poi nei quattro angoli usando le coordinate. Etichetta ogni posizione.",
        hint: "Cambia una coordinata alla volta e osserva in quale direzione si sposta lo sprite.",
      },
      {
        title: "Un'animazione fluida",
        goal: "Cicli e costumi",
        task: "Alterna due costumi di uno sprite dentro un ciclo e aggiungi una breve attesa. Regola il tempo finché il movimento sembra naturale.",
        hint: "Senza attesa il ciclo può essere troppo veloce per essere visto.",
      },
      {
        title: "Comandi da tastiera",
        goal: "Eventi e input",
        task: "Crea un personaggio controllabile con le frecce. Aggiungi limiti così che non esca dallo schermo.",
        hint: "Prova prima una direzione; poi riusa la stessa idea per le altre.",
      },
      {
        title: "Il muro invisibile",
        goal: "Condizioni",
        task: "Disegna un labirinto colorato. Se il personaggio tocca il muro, fallo tornare al punto precedente o al punto di partenza.",
        hint: "Prova il controllo di collisione prima di completare tutto il labirinto.",
      },
      {
        title: "Pulsante di effetti",
        goal: "Eventi e aspetto",
        task: "Aggiungi un pulsante che, quando viene cliccato, cambia colore e dimensione di uno sprite. Inserisci un secondo clic per ripristinarlo.",
        hint: "Azzera gli effetti quando inizia il progetto.",
      },
      {
        title: "Il personaggio intervista",
        goal: "Input e risposte",
        task: "Fai chiedere al personaggio il nome di un animale preferito e usa la risposta per costruire una frase. Per provare, usa solo risposte inventate.",
        hint: "Non raccogliere nomi reali, contatti o informazioni personali.",
      },
      {
        title: "Punti per la mela",
        goal: "Variabili",
        task: "Crea una variabile Punti che parte da zero e aumenta quando il giocatore tocca una mela. Aggiungi una schermata finale al raggiungimento di cinque punti.",
        hint: "Azzera il punteggio quando il gioco ricomincia.",
      },
      {
        title: "Il timer del gioco",
        goal: "Tempo e condizioni",
        task: "Aggiungi un conto alla rovescia di 30 secondi. Alla fine ferma il movimento e mostra il punteggio.",
        hint: "Imposta il timer all'avvio, non solo quando appare il messaggio finale.",
      },
      {
        title: "Cloni in caduta",
        goal: "Ripetizione e oggetti",
        task: "Fai comparire copie di stelline dall'alto a intervalli regolari. Quando una stella raggiunge il fondo, eliminala.",
        hint: "Rimuovi le copie non più visibili per non riempire il gioco.",
      },
      {
        title: "Quiz con due domande",
        goal: "Messaggi e condizioni",
        task: "Crea un quiz con due domande a scelta. Mostra una risposta diversa se la scelta è corretta o sbagliata e aggiorna il punteggio.",
        hint: "Tieni le domande inventate e non chiedere informazioni al giocatore.",
      },
      {
        title: "Messaggi tra sprite",
        goal: "Coordinare eventi",
        task: "Fai inviare un messaggio a uno sprite quando raggiunge la meta; un altro sprite deve reagire mostrando una frase.",
        hint: "Usa nomi di messaggi chiari e controlla che invio e ricezione coincidano.",
      },
      {
        title: "Un suono al momento giusto",
        goal: "Eventi e sequenza",
        task: "Aggiungi un suono all'inizio, uno al completamento e nessun suono durante il movimento. Verifica che gli eventi siano distinti.",
        hint: "Usa suoni dalla libreria dell'app o registrazioni approvate da un adulto.",
      },
      {
        title: "Il labirinto con livelli",
        goal: "Progettazione modulare",
        task: "Crea due livelli con difficoltà crescente. Quando il giocatore raggiunge l'uscita del primo, passa al secondo.",
        hint: "Riporta il personaggio alla posizione iniziale in ogni livello.",
      },
      {
        title: "Bug detective",
        goal: "Debugging",
        task: "Duplica un piccolo progetto e introduci un errore innocuo, per esempio un punteggio che aumenta due volte. Trova e correggi il blocco responsabile.",
        hint: "Osserva il comportamento, formula un'ipotesi e prova una modifica per volta.",
      },
      {
        title: "Progetto: acchiappa-oggetti",
        goal: "Combinare concetti",
        task: "Costruisci un gioco con controlli, oggetti da raccogliere, punteggio e condizione di fine. Scrivi le regole e chiedi a qualcuno di provarlo.",
        hint: "Prima realizza il gioco minimo; aggiungi effetti solo dopo che le regole funzionano.",
      },
      {
        title: "Progetto: versione 2",
        goal: "Test e miglioramento",
        task: "Chiedi a un tester di provare il gioco. Annota un problema osservato, correggilo e confronta la versione iniziale con quella aggiornata.",
        hint: "Chiedi un feedback sul gioco, non raccogliere dati personali del tester.",
      },
    ]),
    data: makeExercises("8-10", "data", [
      {
        title: "Una tabella ordinata",
        goal: "Righe, colonne e intestazioni",
        task: "Crea un foglio con cinque righe di dati inventati su animali: nome della specie, habitat e numero di zampe. Aggiungi intestazioni chiare.",
        hint: "Una riga descrive un elemento; una colonna contiene sempre lo stesso tipo di informazione.",
      },
      {
        title: "Controlla i dati",
        goal: "Completezza e coerenza",
        task: "Esamina la tabella e trova una cella vuota, un valore scritto in modo diverso e una riga duplicata. Correggili e annota le modifiche.",
        hint: "Non cancellare una riga finché non hai verificato che sia davvero un duplicato.",
      },
      {
        title: "Ordina per categoria",
        goal: "Ordinamento",
        task: "Ordina un elenco di libri inventato prima per titolo e poi per numero di pagine. Confronta come cambia la prima e l'ultima riga.",
        hint: "Seleziona l'intera tabella per non separare i valori dalle rispettive righe.",
      },
      {
        title: "Filtra una domanda",
        goal: "Filtri e confronto",
        task: "Filtra il catalogo per habitat e confronta il numero medio di zampe degli animali nei tre habitat. Indica quale media è più alta.",
        hint: "Un filtro nasconde righe; controlla quali record restano prima di confrontare le medie.",
      },
      {
        title: "Somma e media",
        goal: "Formule di base",
        task: "La tabella riporta le pagine di tre libri in più rilevazioni. Calcola il totale delle pagine per ciascun libro e confronta i risultati con una formula.",
        hint: "Somma i valori dello stesso libro; non mescolare le righe di libri diversi.",
      },
      {
        title: "Il numero più grande",
        goal: "Minimo e massimo",
        task: "Crea una tabella con temperature inventate di una settimana. Trova minimo e massimo usando formule e indica in quale giorno si sono verificati.",
        hint: "Mantieni la stessa unità di misura per tutti i valori.",
      },
      {
        title: "Grafico a barre",
        goal: "Visualizzare categorie",
        task: "Raccogli dati fittizi su quattro sport preferiti e crea un grafico a barre con titolo, categorie e asse numerico.",
        hint: "Le barre devono iniziare da zero per confrontare correttamente le quantità.",
      },
      {
        title: "Grafico nel tempo",
        goal: "Visualizzare una serie temporale",
        task: "Usa dati inventati di temperatura per sette giorni e crea un grafico a linee. Descrivi quando il valore sale o scende.",
        hint: "Metti i giorni nell'ordine corretto sull'asse orizzontale.",
      },
      {
        title: "La legenda conta",
        goal: "Leggere un grafico",
        task: "La tabella contiene valutazioni di chiarezza per grafici a barre, a linee e a torta. Confronta la media dei voti, poi spiega perché titolo e legenda aiutano a interpretare un grafico.",
        hint: "Una valutazione è un dato del campione, non una regola valida per ogni lettore.",
      },
      {
        title: "La mia settimana in numeri",
        goal: "Raccolta e tabella",
        task: "Per cinque giorni registra un dato non sensibile, come il numero di pagine lette. Inserisci solo il totale giornaliero, senza orari o dettagli personali.",
        hint: "Chiedi a un adulto prima di usare un dispositivo o un account online.",
      },
      {
        title: "Domanda prima del grafico",
        goal: "Formulare una domanda",
        task: "La tabella riassume record di libri, sport e meteo. Formula una domanda verificabile sui conteggi e usa i dati per individuare la categoria con più record.",
        hint: "La risposta deve essere ricavabile dalle righe della tabella, senza supposizioni esterne.",
      },
      {
        title: "Un grafico, una risposta",
        goal: "Rispondere usando evidenze",
        task: "Crea un grafico dai conteggi di libri, sport e meteo. Scrivi una frase che risponde a quale categoria ha il totale maggiore, citando il valore.",
        hint: "Distingui ciò che il grafico mostra da una possibile spiegazione.",
      },
      {
        title: "Confronta due gruppi",
        goal: "Confronto equo",
        task: "Con dati inventati confronta due gruppi di numeri della stessa dimensione. Calcola la media e descrivi quale è maggiore.",
        hint: "Usa la stessa unità e lo stesso numero di osservazioni per un confronto semplice.",
      },
      {
        title: "Che cosa manca?",
        goal: "Dati mancanti",
        task: "Aggiungi un valore mancante a una tabella di esempio. Segnala la cella, non sostituirla con zero, e spiega perché non sono la stessa cosa.",
        hint: "Zero è una misura; vuoto significa che non è stato registrato un valore.",
      },
      {
        title: "Progetto: gusti inventati",
        goal: "Raccogliere e visualizzare",
        task: "Con dati inventati o conteggi aggregati e anonimi crea una tabella e due grafici sui gusti di una classe o famiglia. Riporta il totale delle risposte.",
        hint: "Non annotare nomi, email o la risposta associata a una persona.",
      },
      {
        title: "Mini-report dei dati",
        goal: "Raccontare risultati",
        task: "Prepara una pagina con domanda, tabella o grafico e due conclusioni sostenute dai numeri. Aggiungi una cosa che i dati non permettono di sapere.",
        hint: "Non confondere una coincidenza con una causa.",
      },
    ]),
  },
  "11-13": {
    label: "Junior developer e analyst · 11–13 anni",
    tools: [
      "Python",
      "Fogli di calcolo",
      "CSV sintetici",
      "Notebook solo con supervisione",
    ],
    coding: makeExercises("11-13", "coding", [
      {
        title: "Input e output",
        goal: "Variabili e conversioni",
        task: "Scrivi un programma Python che chieda un numero e stampi il doppio e il triplo. Gestisci l'input numerico e prova anche un input non valido.",
        hint: "input() restituisce testo: converti il valore e gestisci ValueError.",
      },
      {
        title: "Convertitore di unità",
        goal: "Operatori e funzioni",
        task: "Crea una funzione che converta chilometri in metri e un'altra per convertire minuti in secondi. Aggiungi tre test con risultati attesi.",
        hint: "Dai alla funzione un nome descrittivo e restituisci il risultato.",
      },
      {
        title: "Turtle: poligoni",
        goal: "Cicli e angoli",
        task: "Usa turtle e un ciclo for per disegnare un triangolo, un quadrato e un esagono. Riutilizza una funzione che riceve il numero dei lati.",
        hint: "L'angolo esterno è 360 diviso il numero dei lati.",
      },
      {
        title: "La lista della spesa finta",
        goal: "Liste e indicizzazione",
        task: "Crea una lista di cinque prodotti inventati. Aggiungi un elemento, rimuovine uno e stampa il primo e l'ultimo.",
        hint: "Controlla la lunghezza della lista prima di accedere a un indice.",
      },
      {
        title: "Indovina il numero",
        goal: "Cicli e condizioni",
        task: "Genera un numero casuale da 1 a 20 e chiedi tentativi finché l'utente indovina. Indica se il tentativo è più alto o più basso.",
        hint: "Dai un limite ai tentativi e usa un messaggio di uscita chiaro.",
      },
      {
        title: "Sasso, carta, forbici",
        goal: "Scelte e logica",
        task: "Fai scegliere una mossa all'utente, genera quella del computer e determina pareggio o vincitore. Prova tutte le combinazioni.",
        hint: "Confronta prima il pareggio; poi gestisci le tre condizioni di vittoria.",
      },
      {
        title: "Funzione di conteggio",
        goal: "Funzioni e aggregazioni",
        task: "Scrivi una funzione che riceva una lista di numeri e restituisca minimo, massimo e media. Verifica la lista vuota e i valori decimali.",
        hint: "Evita di dividere per zero quando la lista è vuota.",
      },
      {
        title: "Dizionario dei punteggi",
        goal: "Dizionari e aggiornamenti",
        task: "Crea un dizionario con nomi inventati di squadre e i relativi punteggi. Aggiorna un punteggio e stampa la squadra con più punti.",
        hint: "Per i minori usa nomi fittizi, non nomi di compagni.",
      },
      {
        title: "Cerca un elemento",
        goal: "Ricerca lineare",
        task: "Implementa una funzione che cerchi un valore in una lista e restituisca la posizione o un messaggio di assenza. Prova primo, ultimo e non trovato.",
        hint: "Descrivi cosa deve restituire la funzione prima di scriverla.",
      },
      {
        title: "Ordina senza sort",
        goal: "Algoritmo di ordinamento",
        task: "Ordina una lista corta di numeri con un semplice ordinamento a scelta. Stampa la lista dopo ogni passaggio per capire come cambia.",
        hint: "Usa pochi valori e annota la regola dell'algoritmo.",
      },
      {
        title: "Leggere un CSV",
        goal: "File e righe strutturate",
        task: "Crea a mano un CSV con dati inventati di libri. Leggi le righe con il modulo csv e stampa titolo e pagine senza usare dati personali.",
        hint: 'Usa newline="" e il modulo csv invece di dividere il testo manualmente.',
      },
      {
        title: "Un piccolo quiz",
        goal: "Strutture dati e punteggio",
        task: "Memorizza tre domande in una lista di dizionari, mostra le opzioni e calcola il punteggio finale. Aggiungi una spiegazione alla risposta corretta.",
        hint: "Tieni separati testo, opzioni e risposta attesa.",
      },
      {
        title: "Debug con ipotesi",
        goal: "Test e debugging",
        task: "Scrivi tre test semplici per una funzione che calcola la media. Inserisci intenzionalmente un errore di confine e correggilo usando il messaggio del test.",
        hint: "Riproduci l'errore con il caso più piccolo possibile.",
      },
      {
        title: "Contatore di parole",
        goal: "Stringhe e dizionari",
        task: "Analizza una frase inventata, normalizza maiuscole e punteggiatura e conta quante volte appare ogni parola.",
        hint: "Non inserire testi privati o copiati da messaggi di altre persone.",
      },
      {
        title: "Progetto: avventura a bivi",
        goal: "Comporre un programma",
        task: "Crea una storia testuale con tre scelte, un inventario e almeno due finali. Disegna il diagramma delle scelte prima di programmare.",
        hint: "Usa funzioni piccole per le scene e controlla che ogni scelta raggiunga un finale.",
      },
      {
        title: "Progetto: migliora il codice",
        goal: "Rifattorizzazione e presentazione",
        task: "Riorganizza l'avventura in funzioni, aggiungi istruzioni e prova ogni percorso. Presenta una scelta di progettazione e un bug che hai corretto.",
        hint: "Prima di cambiare il codice, conserva una copia funzionante.",
      },
    ]),
    data: makeExercises("11-13", "data", [
      {
        title: "Il CSV è una tabella",
        goal: "Importare dati",
        task: "Importa un CSV sintetico di libri, pianeti e piante in un foglio di calcolo. Controlla intestazioni, separatore e tipo dei valori.",
        hint: "Non usare dati su persone reali o dataset con informazioni identificabili.",
      },
      {
        title: "Pulizia consapevole",
        goal: "Valori mancanti e duplicati",
        task: "Individua celle vuote, righe duplicate e spazi extra in una tabella sintetica. Correggi solo dopo aver scritto la regola che hai applicato.",
        hint: "Un duplicato potrebbe essere un dato valido: confronta tutte le colonne.",
      },
      {
        title: "Tipi di dato",
        goal: "Numeri, date e testo",
        task: "Trova in un foglio date memorizzate come testo e numeri con unità inserite nella cella. Normalizza i valori e conserva le unità nell'intestazione.",
        hint: "Le date ambigue vanno chiarite prima di convertirle.",
      },
      {
        title: "Filtra e ordina",
        goal: "Esplorare record",
        task: "Su un catalogo inventato applica due filtri e ordina i risultati per una colonna numerica. Scrivi quanti record restano dopo ogni passaggio.",
        hint: "Tieni una copia della tabella iniziale per confrontare i risultati.",
      },
      {
        title: "Statistiche descrittive",
        goal: "Media, mediana e intervallo",
        task: "Calcola media, mediana, minimo e massimo di una lista sintetica. Confronta media e mediana quando aggiungi un valore molto grande.",
        hint: "La mediana è il valore centrale dopo aver ordinato la lista.",
      },
      {
        title: "Grafico e scala",
        goal: "Scegliere una visualizzazione",
        task: "La tabella riporta valutazioni di chiarezza per tre tipi di grafico. Confronta le medie e spiega quale grafico useresti per confrontare categorie o mostrare il tempo.",
        hint: "Le valutazioni sono esempi: scegli il grafico in base alla domanda e ai dati.",
      },
      {
        title: "Tabella pivot guidata",
        goal: "Raggruppare categorie",
        task: "Usa dati sintetici di libri per contare i record per genere e calcolare le pagine medie. Crea una tabella pivot e confrontala con un conteggio manuale.",
        hint: "Verifica quali campi sono righe, valori e aggregazione.",
      },
      {
        title: "La domanda guida l'analisi",
        goal: "Definire una domanda verificabile",
        task: "La tabella contiene misure medie di animali, meteo e libri. Confronta le categorie usando la media e formula una conclusione sostenuta dai dati.",
        hint: "Evita domande che richiedono dati non presenti nella tabella.",
      },
      {
        title: "Campione o popolazione",
        goal: "Ragionare sulla raccolta",
        task: "Confronta due piccoli elenchi sintetici raccolti con metodi diversi. Descrivi chi potrebbe essere escluso e perché il campione non rappresenta tutti.",
        hint: "Un numero grande di risposte non elimina automaticamente i bias.",
      },
      {
        title: "Tendenze e interpretazioni",
        goal: "Confrontare serie senza dedurre cause",
        task: "Confronta le medie delle serie crescente, decrescente e stabile nella tabella. Descrivi il loro andamento e spiega perché un riepilogo non dimostra un rapporto di causa-effetto.",
        hint: "Una tendenza descrive i valori osservati, non spiega da sola perché cambiano.",
      },
      {
        title: "Outlier da verificare",
        goal: "Anomalie e contesto",
        task: "Confronta tre campioni della stessa misura e individua il valore che si discosta dal resto. Verifica come cambia la media del campione che lo contiene.",
        hint: "Non eliminare un outlier solo perché cambia il risultato.",
      },
      {
        title: "SQL: seleziona e filtra",
        goal: "SELECT e WHERE",
        task: "Con una tabella locale di libri inventati scrivi query SELECT per scegliere colonne e WHERE per filtrare un genere o un numero di pagine.",
        hint: "Inizia selezionando poche colonne e controlla i risultati della query.",
      },
      {
        title: "SQL: raggruppa",
        goal: "GROUP BY e COUNT",
        task: "Raggruppa una tabella sintetica per categoria e conta quante righe ci sono in ciascuna. Confronta il risultato con una tabella pivot.",
        hint: "Le colonne selezionate senza aggregazione devono comparire nel GROUP BY.",
      },
      {
        title: "Il grafico ingannevole",
        goal: "Leggere criticamente",
        task: "La tabella mostra valutazioni di quanto tre scale possano enfatizzare una differenza. Individua la media più alta, poi disegna gli stessi dati con assi diversi e spiega l'effetto.",
        hint: "Dichiara sempre unità, intervallo dell'asse e fonte dei dati.",
      },
      {
        title: "Progetto: esplora un dataset",
        goal: "Analisi riproducibile",
        task: "Esamina i conteggi di libri, pianeti e piante nella tabella. Formula una domanda, verifica la risposta e annota fonte, metodo e limiti prima di estendere l'analisi a un CSV.",
        hint: "Con un adulto verifica licenza, contenuto e presenza di dati personali prima di scaricarlo.",
      },
      {
        title: "Progetto: report e limiti",
        goal: "Comunicare evidenze",
        task: "Il dataset conta le voci di un report nelle sezioni Osservazioni, Interpretazioni e Limiti. Individua la sezione più rappresentata; poi prepara un breve report distinguendo dati osservati e interpretazioni e indicando un limite.",
        hint: "Un numero di voci non misura la qualità delle conclusioni: spiega che cosa i dati non dimostrano.",
      },
    ]),
  },
  "14-17": {
    label: "Future tech professional · 14–17 anni",
    tools: ["Python", "Jupyter locale", "Pandas", "SQL", "Matplotlib"],
    coding: makeExercises("14-17", "coding", [
      {
        title: "Python: tipi e conversioni",
        goal: "Tipi, input e validazione",
        task: "Scrivi una CLI che converta unità di misura. Valida input non numerici e valori fuori intervallo; separa conversione e interfaccia in funzioni.",
        hint: "Le funzioni di conversione dovrebbero essere pure e avere test indipendenti.",
      },
      {
        title: "Funzioni con contratto",
        goal: "Interfacce e test",
        task: "Implementa funzioni per calcolare media e mediana. Definisci il comportamento su input vuoto, decimali e valori non validi, quindi aggiungi test unitari.",
        hint: "Rendi espliciti precondizioni, tipo restituito e possibili eccezioni.",
      },
      {
        title: "Collezioni e complessità",
        goal: "Liste, tuple e dizionari",
        task: "Risolvi lo stesso problema di conteggio con una lista e un dizionario. Confronta leggibilità e costo dei passaggi con una lista crescente di dati sintetici.",
        hint: "Motiva la struttura scelta con le operazioni che il programma esegue spesso.",
      },
      {
        title: "Parser di testo",
        goal: "Stringhe e input non fidato",
        task: "Crea un parser per righe in un formato definito da te. Gestisci righe incomplete, spazi e separatori imprevisti senza interrompere l'intero programma.",
        hint: "Convalida ogni campo prima di usarlo e restituisci errori comprensibili.",
      },
      {
        title: "Ricerca e ordinamento",
        goal: "Algoritmi e complessità",
        task: "Implementa ricerca lineare e binaria su dati ordinati. Verifica i casi vuoti, il valore assente e i duplicati; confronta il numero di confronti.",
        hint: "La ricerca binaria richiede che i dati siano già ordinati.",
      },
      {
        title: "Leggere e scrivere CSV",
        goal: "File I/O robusto",
        task: "Leggi un CSV sintetico, valida intestazioni e valori, calcola un riepilogo e scrivilo in un nuovo file. Non sovrascrivere l'originale.",
        hint: "Usa pathlib e csv; gestisci file mancanti e righe malformate.",
      },
      {
        title: "Errori gestiti bene",
        goal: "Eccezioni e logging",
        task: "Aggiungi gestione esplicita per file assente, formato errato e input non valido. Registra un messaggio utile senza nascondere eccezioni inattese.",
        hint: "Non usare un except generico che trasforma ogni errore in un successo.",
      },
      {
        title: "Moduli e pacchetti",
        goal: "Organizzare il codice",
        task: "Dividi un piccolo programma in moduli per logica, I/O e CLI. Definisci un punto di ingresso e verifica gli import dalla cartella del progetto.",
        hint: "Evita di eseguire operazioni o leggere file durante un import.",
      },
      {
        title: "Classi con responsabilità",
        goal: "OOP essenziale",
        task: "Modella una biblioteca immaginaria con classi Book e Catalog. Aggiungi ricerca e prestito, poi testa i casi di libro disponibile e già prestato.",
        hint: "Usa oggetti solo dove semplificano stato e comportamento; non aggiungere classi decorative.",
      },
      {
        title: "Test automatici",
        goal: "Test unitari e casi limite",
        task: "Scrivi test con pytest per una funzione che normalizza dati. Includi valori corretti, vuoti e malformati e assicurati che ogni caso abbia un esito atteso.",
        hint: "Un test deve verificare il comportamento osservabile, non i dettagli interni.",
      },
      {
        title: "API pubblica in sicurezza",
        goal: "HTTP e JSON",
        task: "Interroga un endpoint pubblico documentato, valida status e schema della risposta e stampa solo campi non personali. Rispetta limiti e termini del servizio.",
        hint: "Non inserire chiavi segrete nel codice, non inviare dati personali e chiedi supervisione adulta.",
      },
      {
        title: "Richieste resilienti",
        goal: "Timeout e risposte fallite",
        task: "Aggiungi timeout, gestione degli status HTTP e validazione dei campi a un client didattico. Prova una risposta vuota e una richiesta non raggiungibile.",
        hint: "Non ripetere richieste senza limite e non ignorare errori di rete.",
      },
      {
        title: "SQL parametrizzato",
        goal: "Query e sicurezza dei dati",
        task: "Crea un database SQLite locale con dati inventati. Implementa SELECT e filtri usando query parametrizzate e verifica i risultati con test.",
        hint: "Non costruire query concatenando valori forniti dall'utente.",
      },
      {
        title: "Un piccolo CLI",
        goal: "Argomenti e usabilità",
        task: "Costruisci una CLI che accetti percorso CSV e colonna da analizzare. Mostra help, valida gli argomenti e restituisci codici di uscita appropriati.",
        hint: "Usa argparse e messaggi brevi; non stampare il contenuto integrale del dataset.",
      },
      {
        title: "Progetto: analizzatore locale",
        goal: "Progettazione end-to-end",
        task: "Realizza uno strumento che legge un CSV sintetico, valida i dati, calcola statistiche, salva risultati e grafico. Documenta installazione e limiti.",
        hint: "Mantieni input, calcolo e output separati e usa test per le trasformazioni.",
      },
      {
        title: "Progetto: revisione professionale",
        goal: "Qualità, documentazione e demo",
        task: "Rivedi il progetto: aggiungi README, test dei casi limite e un esempio riproducibile. Presenta le scelte tecniche e una limitazione ancora aperta.",
        hint: "Usa solo dati fittizi o pubblici con licenza verificata.",
      },
    ]),
    data: makeExercises("14-17", "data", [
      {
        title: "Ispezione con Pandas",
        goal: "DataFrame e schema",
        task: "Carica un CSV sintetico in Pandas. Controlla shape, colonne, tipi e prime righe; confronta il numero di record con la fonte.",
        hint: "Non visualizzare o caricare CSV con informazioni personali o riservate.",
      },
      {
        title: "Valori mancanti",
        goal: "Missing data",
        task: "Misura i valori nulli per colonna e confronta completezza delle righe. Scegli una strategia motivata senza sostituire automaticamente ogni mancante con zero.",
        hint: "Documenta quante righe cambiano e come la scelta influenza il risultato.",
      },
      {
        title: "Duplicati e chiavi",
        goal: "Integrità dei record",
        task: "Definisci quali colonne identificano una riga, individua duplicati esatti e potenziali duplicati e verifica i casi prima di rimuoverli.",
        hint: "Due righe simili non sono necessariamente lo stesso evento.",
      },
      {
        title: "Tipi, date e unità",
        goal: "Normalizzazione",
        task: "La tabella conta esempi di date, numeri e valori con unità. Individua la categoria più frequente, poi normalizza un campione mantenendo esplicite le unità.",
        hint: "Controlla fusi orari e formato giorno/mese prima di interpretare le date.",
      },
      {
        title: "Esplorazione descrittiva",
        goal: "Statistiche e distribuzioni",
        task: "Calcola conteggi, media, mediana, quartili e deviazione standard. Visualizza la distribuzione e verifica come pochi valori estremi influenzano la media.",
        hint: "Scegli le statistiche in base alla forma della distribuzione e al tipo di variabile.",
      },
      {
        title: "Groupby spiegato",
        goal: "Aggregazioni",
        task: "Raggruppa le osservazioni sintetiche per tema (libri, pianeti o piante) e calcola conteggio, media e mediana. Confronta il risultato con una tabella pivot.",
        hint: "Mostra sempre il numero di osservazioni insieme alla media.",
      },
      {
        title: "Join senza sorprese",
        goal: "Unire tabelle",
        task: "La tabella riassume righe corrispondenti, righe senza corrispondenza e chiavi duplicate dopo un join. Individua la categoria meno frequente; poi confronta inner e left join su due tabelle sintetiche.",
        hint: "Controlla unicità della chiave nelle due tabelle prima del join.",
      },
      {
        title: "Grafico con domanda",
        goal: "Visualizzazione appropriata",
        task: "Per una domanda scelta crea un grafico a barre, linea o scatter. Aggiungi titolo, unità, fonte e nota sui dati; spiega perché hai scelto quel grafico.",
        hint: "Non usare un grafico a torta per molte categorie o confronti temporali.",
      },
      {
        title: "Outlier: indagine, non cancellazione",
        goal: "Valori anomali",
        task: "Identifica valori estremi con una regola documentata, controlla unità e record originali e confronta risultati con e senza quei valori.",
        hint: "Mantieni la versione originale e dichiara ogni esclusione.",
      },
      {
        title: "Tendenze e interpretazioni",
        goal: "Confrontare serie senza dedurre cause",
        task: "Confronta le mediane delle serie crescente, decrescente e stabile nella tabella. Descrivi l'andamento osservato e spiega perché non dimostra un rapporto di causa-effetto.",
        hint: "Una tendenza descrive i valori osservati, non spiega da sola perché cambiano.",
      },
      {
        title: "SQL: filtri e aggregazioni",
        goal: "SELECT, WHERE, GROUP BY",
        task: "La tabella contiene pagine di libri di tre generi. Usa SQLite per filtrare e sommare le pagine per genere, poi confronta la categoria con il totale più alto con Pandas.",
        hint: "Verifica i valori nulli e il significato delle categorie prima dell'aggregazione.",
      },
      {
        title: "SQL: join e sottoquery",
        goal: "Relazioni tra tabelle",
        task: "La tabella riassume chiavi corrispondenti, mancanti e duplicate. Trova la categoria meno frequente; poi crea due tabelle locali sintetiche e verifica con SQL la cardinalità del join.",
        hint: "Usa alias descrittivi e includi la chiave di collegamento nella verifica.",
      },
      {
        title: "Campionamento e bias",
        goal: "Qualità della raccolta",
        task: "Confronta statistiche di un campione casuale e di un campione selezionato con criterio. Descrivi come la raccolta potrebbe distorcere l'analisi.",
        hint: "Annota seed e metodo per rendere l'esempio riproducibile.",
      },
      {
        title: "Dashboard essenziale",
        goal: "Comunicazione visiva",
        task: "La tabella riporta conteggi di visualizzazioni, clic e conversioni. Individua la metrica con meno eventi; poi progetta una dashboard con queste tre metriche, un filtro e due grafici.",
        hint: "Ogni elemento deve rispondere a una domanda; evita decorazioni che distraggono.",
      },
      {
        title: "Progetto: pipeline dati",
        goal: "Pulizia riproducibile",
        task: "Il riepilogo distingue record importati, validati e da verificare. Individua la fase con meno record; poi progetta una pipeline CSV con validazione, pulizia e report riproducibili.",
        hint: "Verifica licenza, provenienza e privacy del dataset prima di scaricarlo.",
      },
      {
        title: "Progetto: report con limiti",
        goal: "Storytelling e trasparenza",
        task: "Il dataset conta le voci di un report nelle sezioni Osservazioni, Interpretazioni e Limiti. Individua la sezione più rappresentata; poi prepara un notebook che distingue dati osservati e interpretazioni e dichiara un limite dell'analisi.",
        hint: "Un numero di voci non misura la qualità delle conclusioni: spiega che cosa i dati non dimostrano.",
      },
    ]),
  },
};

export const AGE_GROUPS: Array<{
  id: AgeGroupId;
  label: string;
  description: string;
  labelEn: string;
  descriptionEn: string;
}> = [
  {
    id: "5-7",
    label: "5–7 anni",
    description: "Giochi, oggetti e attività con un adulto",
    labelEn: "Ages 5–7",
    descriptionEn: "Games and hands-on activities with an adult",
  },
  {
    id: "8-10",
    label: "8–10 anni",
    description: "Scratch, tabelle e dati inventati",
    labelEn: "Ages 8–10",
    descriptionEn: "Scratch, spreadsheets, and fictional data",
  },
  {
    id: "11-13",
    label: "11–13 anni",
    description: "Python, CSV e ragionamento sui dati",
    labelEn: "Ages 11–13",
    descriptionEn: "Python, CSV files, and data reasoning",
  },
  {
    id: "14-17",
    label: "14–17 anni",
    description: "Python, SQL e analisi riproducibili",
    labelEn: "Ages 14–17",
    descriptionEn: "Python, SQL, and reproducible analysis",
  },
];

export const EXERCISE_MINUTES = 50;
export const TOTAL_EXERCISES_PER_AGE = 32;

export function calculateCurriculumDuration(
  minutesPerSession: number,
  sessionsPerWeek: number
) {
  const weeklyMinutes = minutesPerSession * sessionsPerWeek;
  const weeksPerTrack = Math.ceil((16 * EXERCISE_MINUTES) / weeklyMinutes);
  return {
    weeklyMinutes,
    weeksPerTrack,
    weeksTotal: weeksPerTrack * 2,
    monthsPerTrack: Number((weeksPerTrack / 4).toFixed(1)),
    monthsTotal: Number((weeksPerTrack / 2).toFixed(1)),
    sessionsPerExercise: Math.ceil(EXERCISE_MINUTES / minutesPerSession),
  };
}
