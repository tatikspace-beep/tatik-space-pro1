export const SCHOOL_MANUAL_CURRICULUM = {
  "assembly": [
    {
      "section": "1.1",
      "title": "Sezioni (.data, .bss, .text), Direttive (db, dd, dq, equ) e Registri a 64 bit",
      "material": "In sintassi Intel (NASM) l'ordine degli operandi è sempre istruzione destinazione,\nsorgente. .data contiene dati inizializzati, .bss dati non inizializzati (riservati con resb/\nresq), .text il codice eseguibile. I registri a 64 bit (RAX) sono accessibili anche a 32 bit (EAX), 16 bit\n(AX) e 8 bit (AL).\nsection .data\n    messaggio db \"Ciao x86-64!\", 10\n    lunghezza equ $ - messaggio\n    valore    dq 100\nsection .bss\n    buffer    resb 64\nsection .text\n    global _start\n_start:\n    mov rax, [valore]   ; Carica in RAX il valore a 64 bit dalla memoria",
      "exercise": "Definisci nella sezione .data una costante a 64 bit numero dq 42 e una costante simbolica MAX equ 255, poi carica entrambi i valori nei registri rax e rbx."
    },
    {
      "section": "1.2",
      "title": "Trasferimento Dati (mov, lea, movzx) e Indirizzamento di Memoria",
      "material": "mov dst, [src] legge il valore dall'indirizzo di memoria; lea dst, [expr] (Load\nEffective Address) calcola l'indirizzo effettivo senza accedere alla RAM (usato spesso anche per calcoli\naritmetici veloci). xor rax, rax azzera un registro più velocemente di mov rax, 0.\nxor rax, rax                ; Azzera RAX (RFLAGS.ZF = 1)\nlea rdi, [rel messaggio]    ; Carica indirizzo relativo RIP-relative (PIC)\nlea rcx, [rax + rbx*4 + 8]  ; Calcola indirizzo/formula aritmetica in 1 ciclo",
      "exercise": "Dato un array arr dq 10, 20, 30, 40 in .data, usa lea rsi, [rel arr] e l'indirizzamento indicizzato [rsi + 2*8] per caricare il terzo elemento (30) in rax."
    },
    {
      "section": "1.3",
      "title": "Istruzioni Aritmetiche (add, sub, imul, idiv) e Operazioni Bitwise (and, or, xor, shl, shr)",
      "material": "La divisione con segno idiv rbx divide la coppia di registri a 128 bit RDX:RAX per RBX,\nsalvando il quoziente in RAX e il resto in RDX. Prima di idiv usare cqo per estendere il segno di RAX in \nRDX.\nmov rax, 100\nadd rax, 50         ; RAX = 150\nimul rax, 2         ; RAX = 300\ncqo                 ; Estende segno RAX -> RDX:RAX\nmov rbx, 7\nidiv rbx            ; Quoziente in RAX (42), resto in RDX (6)\nshl rax, 1          ; Moltiplica RAX per 2 tramite shift a sinistra",
      "exercise": "Scrivi le istruzioni per calcolare (25 * 4) - 10 usando mov, imul e sub, lasciando il risultato finale nel registro rax."
    },
    {
      "section": "2.1",
      "title": "Confronti (cmp, test), Flag Register (RFLAGS) e Salti Condizionati (je, jne, jg, jl)",
      "material": "cmp a, b esegue una sottrazione virtuale a - b aggiornando i flag (ZF Zero, SF Sign,\nCF Carry, OF Overflow) senza modificare gli operandi. test rax, rax verifica velocemente se un\nregistro è zero.\nmov rax, 15\ncmp rax, 10\njg maggiore         ; Salta se RAX > 10 (con segno)\nmov rbx, 0\njmp fine\nmaggiore:\n    mov rbx, 1\nfine:",
      "exercise": "Implementa un ciclo for in Assembly che sommi in rax i numeri da 1 a 10 usando un contatore rcx, inc rcx, cmp rcx, 10 e jle ciclo."
    },
    {
      "section": "2.2",
      "title": "Lo Stack (push, pop, RSP, RBP) e Stack Frame",
      "material": "Lo Stack cresce verso gli indirizzi bassi: push reg decrementa RSP di 8 byte e salva il\nvalore; pop reg legge e incrementa RSP di 8 byte. Ogni push deve essere bilanciato da un pop prima\ndi ret.\npush rbp\nmov rbp, rsp        ; Prologo standard dello stack frame\nsub rsp, 16         ; Alloca 16 byte locali (mantiene allineamento 16-byte)\n; ... corpo funzione ...\nmov rsp, rbp        ; Epilogo\npop rbp\nret",
      "exercise": "Salva i valori di rax e rbx sullo stack con push, modifica entrambi i registri e ripristina i loro valori originali in ordine inverso con pop."
    },
    {
      "section": "3.1",
      "title": "Convenzione di Chiamata System V AMD64 (call, ret) e Registri Parametri",
      "material": "Su Linux/macOS x86-64 i primi 6 argomenti interi/puntatori di una funzione vengono\npassati nei registri: RDI, RSI, RDX, RCX, R8, R9. Il valore di ritorno va in RAX. I registri RBX,\nRBP, R12-R15 sono callee-saved (devono essere preservati dalla funzione chiamata).\n; Funzione: int64_t somma_due(int64_t a [RDI], int64_t b [RSI])\nsomma_due:\n    mov rax, rdi\n    add rax, rsi\n    ret             ; Restituisce risultato in RAX\n; Chiamata:\nmov rdi, 12\nmov rsi, 30\ncall somma_due      ; RAX ora vale 42",
      "exercise": "Scrivi una funzione max_due conforme all'ABI System V che riceva due interi in rdi e rsi e restituisca il maggiore in rax."
    },
    {
      "section": "3.2",
      "title": "Chiamate di Sistema Linux (syscall: sys_write, sys_exit)",
      "material": "L 'istruzione syscall invoca direttamente il kernel Linux. Il numero della syscall va in RAX\n(es. 1 = sys_write, 60 = sys_exit) e gli argomenti in RDI, RSI, RDX, R10, R8, R9.\n; Scrittura su stdout (fd = 1)\nmov rax, 1                  ; syscall 1: sys_write\nmov rdi, 1                  ; file descriptor 1 (stdout)\nlea rsi, [rel messaggio]    ; puntatore al buffer\nmov rdx, lunghezza          ; numero di byte\nsyscall\n; Uscita pulita (exit code = 0)\nmov rax, 60                 ; syscall 60: sys_exit\nxor rdi, rdi                ; status 0\nsyscall",
      "exercise": "Scrivi un programma completo NASM x86-64 con sezione .data e _start che stampi la stringa \"OK\\n\" su stdout usando sys_write (1) e termini con codice 0 tramite sys_exit (60)."
    }
  ],
  "bash": [
    {
      "section": "1.1",
      "title": "Shebang (#!/usr/bin/env bash), Strict Mode (set -euo pipefail) e Permessi",
      "material": "La prima riga indica l'interprete. set -e interrompe lo script al primo errore; -u blocca\nvariabili non definite; -o pipefail propaga gli errori nelle pipe. Rendi eseguibile con chmod +x\nscript.sh.\n#!/usr/bin/env bash\nset -euo pipefail\nreadonly APP_NAME=\"BackupTool\"\nutente=\"${USER:-sconosciuto}\"\necho \"Avvio $APP_NAME per $utente\"",
      "exercise": "Crea uno script con shebang e set -euo pipefail, definisci una variabile readonly per la directory di lavoro e stampala."
    },
    {
      "section": "1.2",
      "title": "Quoting (\"...\" vs '...'), Command Substitution $(...) e Parameter Expansion",
      "material": "Le virgolette doppie \"$var\" espandono variabili ed evitano problemi con gli spazi; gli\napici singoli '$var' mantengono il testo letterale. $(comando) cattura l'output di un comando.\noggi=$(date +%Y-%m-%d)\nfile=\"report_mensile.tar.gz\"\necho \"Nome senza estensione: ${file%.tar.gz}\"\necho \"Sostituzione: ${file/mensile/annuale}\"\necho \"Default se vuota: ${VARIABILE_VUOTA:-valore_default}\"",
      "exercise": "Salva l'output di whoami in una variabile usando $(...) e usa la Parameter Expansion $ {var^^} per stamparlo tutto in maiuscolo."
    },
    {
      "section": "1.3",
      "title": "Argomenti da Riga di Comando ($0, $1..$9, $@, $#, $?)",
      "material": "$1 è il primo argomento passato allo script, \"$@\" tutti gli argomenti preservando gli spazi, \n$# il numero totale di argomenti e $? l'exit code dell'ultimo comando (0 = successo).\nif [[ $# -lt 1 ]]; then\n    echo \"Uso: $0 <nome_file>\" >&2\n    exit 1\nfi\necho \"File ricevuto: $1 (Totale argomenti: $#)\"",
      "exercise": "Scrivi uno script che controlli che siano stati passati esattamente 2 argomenti ([[ $# -ne 2 ]]), altrimenti stampi un errore su >&2 ed esca con codice 1."
    },
    {
      "section": "2.1",
      "title": "Test Condizionali Avanzati ([[ ... ]]), if/elif/else e case",
      "material": "Preferire sempre [[ ... ]] a [ ... ] in Bash: supporta regex (=~), operatori logici\n(&&, ||), confronto numeri (-eq, -ne, -gt, -lt) e test su file (-f file, -d directory, -z stringa\nvuota).\npercorso=\"/etc/hosts\"\nif [[ -f \"$percorso\" && -r \"$percorso\" ]]; then\n    echo \"File esistente e leggibile\"\nfi\ncase \"${1:-}\" in\n    start|avvia) echo \"Servizio avviato\" ;;\n    stop|ferma)  echo \"Servizio fermato\" ;;\n    *)           echo \"Comando non valido\" ;;\nesac",
      "exercise": "Scrivi un blocco if/elif/else che verifichi se un percorso passato in $1 è una directory (- d), un file regolare (-f) o non esiste."
    },
    {
      "section": "2.2",
      "title": "Cicli (for, C-style for, while IFS= read -r) e Array (Indicizzati e Associativi)",
      "material": "Per leggere un file riga per riga senza alterare spazi o backslash usare sempre while\nIFS= read -r riga; do ... done < file.txt. Gli array associativi richiedono declare -A.\nservizi=(\"nginx\" \"postgresql\" \"redis\")\nfor s in \"${servizi[@]}\"; do\n    echo \"Controllo: $s\"\ndone\ndeclare -A porte=([http]=80 [https]=443)\nfor proto in \"${!porte[@]}\"; do\n    echo \"$proto -> ${porte[$proto]}\"\ndone",
      "exercise": "Crea un array associativo declare -A capitali con 3 coppie Nazione-Capitale e stampale tutte iterando sulle chiavi \"${!capitali[@]}\"."
    },
    {
      "section": "2.3",
      "title": "Funzioni, Variabili local e Gestione Segnali (trap)",
      "material": "Usare sempre local per le variabili dentro le funzioni per non inquinare lo scope globale. \ntrap 'comando' EXIT esegue pulizia automatica all'uscita dello script (es. rimozione file\ntemporanei).\ntmp_file=$(mktemp)\ntrap 'rm -f \"$tmp_file\"' EXIT\nlog_info() {\n    local livello=\"$1\"\n    local msg=\"$2\"\n    printf \"[%s] %s: %s\n\" \"$(date +%H:%M:%S)\" \"$livello\" \"$msg\"\n}\nlog_info \"INFO\" \"Operazione completata\"",
      "exercise": "Scrivi una funzione calcola_somma() con variabili local che prenda due numeri e stampi la somma tramite espansione aritmetica $(( $1 + $2 ))."
    },
    {
      "section": "3.1",
      "title": "Redirezione Flussi (stdin 0, stdout 1, stderr 2), Here-Doc (<<EOF) e Pipeline (|)",
      "material": "> sovrascrive un file; >> accoda; 2>&1 unisce stderr e stdout; /dev/null scarta l'output.\nGli Here-Document inviano blocchi di testo multiriga a un comando.\ncat << 'EOF' > config.env\nAPP_ENV=production\nAPP_DEBUG=false\nEOF\nls /non_esiste > output.log 2>&1 || true",
      "exercise": "Usa un Here-Document cat << EOF > saluto.txt per generare un file di testo contenente il nome dell'utente corrente e la data odierna."
    },
    {
      "section": "3.2",
      "title": "Strumenti Essenziali CLI (grep, sed, awk, find, xargs, jq)",
      "material": "grep -E filtra righe con regex; sed -E sostituisce testo in stream; awk elabora colonne\nstrutturate; jq interroga e trasforma dati JSON da riga di comando.\n# Estrai IP unici da un log con grep, sort e uniq:\ngrep -Eo '([0-9]{1,3}\\.){3}[0-9]{1,3}' access.log | sort -u\n# Somma la seconda colonna di un CSV con awk:\nawk -F',' '{ somma += $2 } END { print \"Totale:\", somma }' vendite.csv\n# Sostituisci testo con sed:\nsed -E 's/http:/https:/g' urls.txt",
      "exercise": "Scrivi una pipeline Bash che usi find . -name \"*.log\" per trovare tutti i file di log e conti quante righe contengono la parola \"ERROR\" usando grep -c."
    }
  ],
  "c": [
    {
      "section": "1.1",
      "title": "Struttura Base, Preprocessore (#include, #define) e Tipi Standard (<stdint.h>)",
      "material": "Ogni programma inizia da int main(void). <stdint.h> fornisce tipi interi portabili a\ndimensione esatta (int32_t, uint8_t, size_t). Le macro #define eseguono sostituzioni testuali\nprima della compilazione.\n#include <stdio.h>\n#include <stdint.h>\n#include <stdbool.h>\n#define MAX_BUFFER 256\n#define QUADRATO(x) ((x) * (x))\nint main(void) {\n    uint32_t id = 1001;\n    bool attivo = true;\n    printf(\"ID: %u, Quadrato: %d\n\", id, QUADRATO(5));\n    return 0;\n}",
      "exercise": "Definisci una macro costante PI 3.14159 e una macro parametrica AREA_CERCHIO(r), poi calcola e stampa l'area per un raggio double r = 4.5."
    },
    {
      "section": "1.2",
      "title": "Input/Output Sicuro (printf, scanf, fgets) e Operatori Bitwise (&, |, ^, <<, >>)",
      "material": "Per leggere stringhe da tastiera evitare gets() (insicura) e usare fgets(buf,\nsizeof(buf), stdin). Gli operatori bitwise manipolano singoli bit (fondamentali nei sistemi\nembedded).\nchar nome[50];\nprintf(\"Inserisci nome: \");\nif (fgets(nome, sizeof(nome), stdin) != NULL) {\n    printf(\"Ciao, %s\", nome);\n}\nuint8_t flags = 0b00000101;\nflags |= (1 << 1); // Imposta il bit 1 a 1 -> 0b00000111",
      "exercise": "Leggi due numeri interi con scanf(\"%d %d\", &a, &b) verificando che scanf restituisca 2, e stampa il risultato dello XOR bitwise a ^ b."
    },
    {
      "section": "1.3",
      "title": "Controllo di Flusso (if/else, switch/case) e Cicli (for, while, do-while)",
      "material": "Lo switch in C valuta solo tipi interi o enum e richiede break per evitare il fall-through. \ndo { ... } while (cond); esegue il corpo almeno una volta.\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue;\n    printf(\"%d \", i);\n}\nchar comando = 'S';\nswitch (comando) {\n    case 'S': printf(\"\nStart\n\"); break;\n    case 'P': printf(\"\nPause\n\"); break;\n    default:  printf(\"\nComando ignoto\n\");\n}",
      "exercise": "Usa un ciclo do-while per calcolare la somma dei numeri da 1 a 100 e stampa il risultato finale."
    },
    {
      "section": "2.1",
      "title": "Array Statici, Stringhe Null-Terminated ('') e Libreria <string.h>",
      "material": "In C una stringa è un array di char terminato dal carattere nullo ''. Usare le varianti\nsicure limitate dalla dimensione: strncpy, strncat, strncmp, snprintf.\n#include <string.h>\nchar destinazione[20];\nsnprintf(destinazione, sizeof(destinazione), \"Codice-%d\", 42);\nsize_t len = strlen(destinazione);\nif (strncmp(destinazione, \"Codice\", 6) == 0) {\n    printf(\"Prefisso valido (len: %zu)\n\", len);\n}",
      "exercise": "Dichiara un array di 5 interi, calcola il numero di elementi con sizeof(arr) / sizeof(arr[0]) e trova il valore massimo con un ciclo for."
    },
    {
      "section": "2.2",
      "title": "Puntatori (*, &), Passaggio per Riferimento, Aritmetica e Puntatori a Funzione",
      "material": "Un puntatore memorizza un indirizzo di memoria. &x ottiene l'indirizzo di x; *ptr\ndereferenzia (accede al valore puntato). Inizializzare sempre i puntatori non assegnati a NULL.\nvoid scambia(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint x = 10, y = 20;\nscambia(&x, &y); // Ora x = 20, y = 10",
      "exercise": "Scrivi una funzione min_max(const int *arr, size_t n, int *min_out, int *max_out) che calcoli contemporaneamente minimo e massimo di un array tramite puntatori di output."
    },
    {
      "section": "2.3",
      "title": "Gestione Dinamica della Memoria (malloc, calloc, realloc, free)",
      "material": "La memoria allocata sullo Heap tramite malloc o calloc (che azzera i byte) sopravvive\nalla funzione chiamante e deve essere sempre liberata con free() per evitare memory leak.\n#include <stdlib.h>\nsize_t n = 5;\nint *vettore = calloc(n, sizeof(int));\nif (vettore == NULL) { return 1; } // Controllo allocazione obbligatorio\nfor (size_t i = 0; i < n; i++) vettore[i] = (int)(i * 10);\nfree(vettore);\nvettore = NULL; // Evita dangling pointer",
      "exercise": "Alloca dinamicamente un array di 3 double con malloc, ridimensionalo a 6 elementi usando realloc, popolalo e infine liberalo con free()."
    },
    {
      "section": "3.1",
      "title": "Strutture (typedef struct), Operatore Freccia (->), Enum e Union",
      "material": "Per accedere ai campi di una struct tramite un puntatore si usa l'operatore freccia ptr-\n>campo (equivalente a (*ptr).campo).\ntypedef enum { STATO_OK = 0, STATO_ERRORE = 1 } Stato;\ntypedef struct {\n    int id;\n    char nome[32];\n    double saldo;\n} Conto;\nvoid deposita(Conto *c, double importo) {\n    if (c != NULL && importo > 0) c->saldo += importo;\n}",
      "exercise": "Definisci una typedef struct chiamata Punto2D con coordinate double x, y e scrivi una funzione sposta(Punto2D *p, double dx, double dy) usando l'operatore ->."
    },
    {
      "section": "3.2",
      "title": "File Input/Output Standard (fopen, fprintf, fgets, fread, fwrite, fclose)",
      "material": "I file si aprono con fopen(\"nome\", \"r\"|\"w\"|\"a\"|\"rb\"|\"wb\") e si chiudono\nsempre con fclose(fp) dopo aver verificato che fp != NULL.\nFILE *fp = fopen(\"log.txt\", \"w\");\nif (fp != NULL) {\n    fprintf(fp, \"Avvio sistema: codice %d\n\", 200);\n    fclose(fp);\n}",
      "exercise": "Scrivi un programma C che apra un file dati.txt in modalità lettura (\"r\") e ne stampi ogni riga a schermo tramite un ciclo while (fgets(riga, sizeof(riga), fp) != NULL)."
    }
  ],
  "cpp": [
    {
      "section": "1.1",
      "title": "Tipi Fondamentali, const, constexpr, auto e Structured Bindings",
      "material": "const garantisce immutabilità a runtime; constexpr valuta espressioni a tempo di\ncompilazione. auto deduce il tipo. Gli Structured Bindings (auto [a, b] = ...) spacchettano tuple,\npair e struct.\n#include <tuple>\nconstexpr double PI = 3.14159;\nauto coppia = std::make_pair(\"ID\", 42);\nauto [chiave, valore] = coppia;",
      "exercise": "Dichiara una costante constexpr int MAX_UTENTI = 100, crea una std::tuple<std::string, int, double> e spacchettala in tre variabili usando auto [nome, eta, saldo]."
    },
    {
      "section": "1.2",
      "title": "Input/Output (<iostream>, std::format C++20) e Stringhe (std::string, std::string_view)",
      "material": "std::string_view (C++17) offre una vista non proprietaria a zero copie su una stringa\n(ideale per parametri di funzioni di sola lettura). std::format formatta stringhe in stile Python.\n#include <iostream>\n#include <string>\n#include <string_view>\n#include <format>\nvoid stampa(std::string_view sv) {\n    std::cout << std::format(\"Testo: {} (len: {})\n\", sv, sv.size());\n}",
      "exercise": "Scrivi una funzione che accetti una std::string_view, verifichi con .starts_with() se inizia con \"ERR\" e formatti un messaggio con std::format."
    },
    {
      "section": "1.3",
      "title": "Riferimenti (&, const &), Puntatori (*, nullptr) e Smart Pointers (<memory>)",
      "material": "Nel C++ moderno si evita new/delete manuale grazie al principio RAII: \nstd::unique_ptr gestisce proprietà esclusiva; std::shared_ptr proprietà condivisa con\nconteggio riferimenti. Passare oggetti grandi per const T& evita copie costose.\n#include <memory>\nint x = 10;\nint& ref = x; // Alias di x\nauto ptr = std::make_unique<int>(42); // Deallocato automaticamente",
      "exercise": "Crea una funzione raddoppia(int& val) che modifichi un intero tramite riferimento e alloca dinamicamente un double usando std::make_unique<double>(99.5)."
    },
    {
      "section": "2.1",
      "title": "Contenitori STL (std::vector, std::array, std::unordered_map, std::set) e Cicli Range- Based",
      "material": "std::vector<T> è il contenitore dinamico predefinito (memoria contigua). \nstd::unordered_map è una hash table O(1). Il ciclo for (const auto& el : vec) itera in\nsicurezza senza copie.\n#include <vector>\n#include <unordered_map>\nstd::vector<int> v = {10, 20, 30};\nv.push_back(40);\nstd::unordered_map<std::string, int> mappa = {{\"Anna\", 25}, {\"Luca\", 30}};\nif (mappa.contains(\"Anna\")) { /* C++20 */ }",
      "exercise": "Popola un std::vector<std::string> con 4 città, aggiungine una con .push_back() e stampale tutte con un ciclo for (const auto& c : citta)."
    },
    {
      "section": "2.2",
      "title": "Lambda Expressions e Libreria <ranges> / <algorithm> (C++20)",
      "material": "Sintassi Lambda: [cattura](parametri) -> ritorno { corpo }. C++20\nintroduce std::views::filter e std::views::transform componibili con l'operatore pipe |.\n#include <vector>\n#include <ranges>\n#include <algorithm>\nstd::vector<int> nums = {1, 2, 3, 4, 5, 6};\nauto pari_doppi = nums\n    | std::views::filter([](int n) { return n % 2 == 0; })\n    | std::views::transform([](int n) { return n * 2; });",
      "exercise": "Ordina un std::vector<int> in ordine decrescente usando std::ranges::sort e una lambda [](int a, int b) { return a > b; }."
    },
    {
      "section": "3.1",
      "title": "Classi, Member Initializer List, Polimorfismo (virtual, override, final) e Rule of Zero",
      "material": "Inizializzare i membri nella lista di inizializzazione del costruttore (: campo(val)) è più\nveloce che assegnarli nel corpo. Le classi base polimorfiche devono avere un distruttore virtual\n~Base() = default;.\nclass Forma {\npublic:\n    virtual double area() const = 0; // Metodo virtuale puro (classe astratta)\n    virtual ~Forma() = default;\n};\nclass Cerchio final : public Forma {\n    double raggio_;\npublic:\n    explicit Cerchio(double r) : raggio_(r) {}\n    double area() const override { return 3.14159 * raggio_ * raggio_; }\n};",
      "exercise": "Crea una classe base astratta Veicolo con metodo virtuale puro velocitaMax() e una classe derivata Auto con costruttore explicit e metodo override."
    },
    {
      "section": "3.2",
      "title": "Templates, Concepts (C++20) e Gestione Eccezioni (try, catch, std::runtime_error)",
      "material": "I concept (C++20) vincolano i parametri template producendo errori di compilazione\nchiari e leggibili. Le eccezioni derivano da std::exception e si catturano per riferimento costante\n(const std::exception& e).\n#include <concepts>\n#include <stdexcept>\ntemplate <typename T>\nrequires std::integral<T> || std::floating_point<T>\nT somma(T a, T b) { return a + b; }\ndouble dividi(double a, double b) {\n    if (b == 0.0) throw std::invalid_argument(\"Divisore zero\");\n    return a / b;\n}",
      "exercise": "Scrivi una funzione template massimo(T a, T b) vincolata dal concept std::totally_ordered e chiamala sia con due interi che con due stringhe."
    }
  ],
  "csharp": [
    {
      "section": "1.1",
      "title": "Tipi Valore, Tipi Riferimento, var e Nullable Reference Types (?)",
      "material": "Tipi valore (int, double, decimal per valute, bool, struct) vivono sullo stack. Il\nsuffisso ? rende qualsiasi tipo nullable (es. string?, int?) prevenendo NullReferenceException\na tempo di compilazione.\ndecimal prezzo = 19.99m;\nint? etaOpzionale = null;\nstring? nome = null;\nint lunghezza = nome?.Length ?? 0;",
      "exercise": "Dichiara una variabile decimal per un saldo, una string? nullable e usa gli operatori ?. e ?? per ottenere il testo in maiuscolo o il valore \"ANONIMO\"."
    },
    {
      "section": "1.2",
      "title": "Stringhe, Interpolazione ($), Verbatim (@) e Raw String Literals (\"\"\")",
      "material": "$\"...\" interpola espressioni; @\"...\" ignora caratteri di escape (percorsi file); \n\"\"\"...\"\"\" (C# 11+) gestisce blocchi multiriga come JSON/SQL senza escape.\nstring utente = \"Sara\";\ndouble voto = 29.567;\nstring msg = $\"Studente: {utente} | Media: {voto:F2}\";\nstring json = \"\"\"\n    { \"linguaggio\": \"C#\", \"framework\": \".NET 8\" }\n    \"\"\";",
      "exercise": "Crea una stringa interpolata che formatti un importo monetario con 2 cifre decimali (:F2) e un Raw String Literal contenente una query SQL su 3 righe."
    },
    {
      "section": "1.3",
      "title": "Switch Expressions e Pattern Matching Avanzato (is, and, or, not, Relazionale)",
      "material": "Il Pattern Matching di C# consente di ispezionare tipi, proprietà e intervalli numerici\ndirettamente dentro espressioni switch o con l'operatore is.\nint temperatura = 28;\nstring clima = temperatura switch\n{\n    < 10 => \"Freddo\",\n    >= 10 and <= 25 => \"Mite\",\n    > 25 and <= 35 => \"Caldo\",\n    _ => \"Estremo\"\n};",
      "exercise": "Scrivi una switch expression con pattern relazionali (<, >=, and) che classifichi una velocità in km/h (0 Fermo, 1..50 Urbano, 51..130 Extraurbano/Autostrada, >130 Eccesso)."
    },
    {
      "section": "2.1",
      "title": "Array, List<T>, Dictionary<TKey, TValue>, HashSet<T> e Collection Expressions ([])",
      "material": "C# 12 introduce la sintassi unificata [1, 2, 3] per inizializzare array, List<T> e \nSpan<T>, supportando anche lo spread [..a, ..b].\nList<string> citta = [\"Palermo\", \"Milano\", \"Roma\"];\ncitta.Add(\"Torino\");\nDictionary<string, int> scorte = new() { [\"Mele\"] = 10, [\"Pere\"] = 5 };\nif (scorte.TryGetValue(\"Mele\", out int qta)) Console.WriteLine(qta);",
      "exercise": "Crea una List<int> usando la sintassi [...], uniscila a una seconda lista usando lo spread [..lista1, ..lista2] e cerca un valore in un Dictionary con TryGetValue()."
    },
    {
      "section": "2.2",
      "title": "Classi, Primary Constructors (C# 12), Properties (get; set; init; required) e Interfacce",
      "material": "init permette di impostare una proprietà solo in fase di inizializzazione; required\nobbliga a valorizzarla. I Primary Constructors dichiarano parametri direttamente sulla firma della classe.\npublic interface INotificabile { void Invia(string testo); }\npublic class EmailService(string mittente) : INotificabile\n{\n    public required string Oggetto { get; init; }\n    public void Invia(string testo) => Console.WriteLine($\"Da {mittente} [{Oggetto}]: \n{testo}\");\n}",
      "exercise": "Crea una classe Prodotto con una proprietà required string Nome { get; init; } e una proprietà decimal Prezzo con setter privato o validato."
    },
    {
      "section": "2.3",
      "title": "Record (record class / record struct) e Mutazione Immutabile (with)",
      "material": "I record offrono uguaglianza basata sui valori (Value Equality) e clonazione non\ndistruttiva tramite l'espressione with.\npublic record Utente(int Id, string Nome, string Ruolo);\nvar u1 = new Utente(1, \"Marco\", \"User\");\nvar u2 = u1 with { Ruolo = \"Admin\" }; // Crea nuovo record modificato",
      "exercise": "Definisci un record Ordine(int Id, decimal Totale, string Stato), crea un'istanza e generane una copia aggiornata allo stato \"Spedito\" usando with."
    },
    {
      "section": "3.1",
      "title": "LINQ Completo (Where, Select, OrderBy, GroupBy, FirstOrDefault, Any, All, Aggregate)",
      "material": "LINQ (Language Integrated Query) interroga qualsiasi collezione IEnumerable<T> o\ndatabase (EF Core) in modo tipizzato e componibile.\nvar numeri = new[] { 12, 5, 8, 21, 4, 18 };\nvar topPari = numeri\n    .Where(n => n % 2 == 0)\n    .OrderByDescending(n => n)\n    .Select(n => $\"Numero: {n}\")\n    .ToList();",
      "exercise": "Data una lista di record Prodotto(string Nome, string Categoria, decimal Prezzo), usa LINQ per filtrare quelli sopra i 50€, raggrupparli per Categoria con .GroupBy() e calcolare il totale con .Sum()."
    },
    {
      "section": "3.2",
      "title": "Generics (<T> where T : ...), Delegati (Func<>, Action<>) ed Extension Methods",
      "material": "Func<In, Out> rappresenta funzioni con ritorno; Action<In> funzioni void. Gli\nExtension Methods (this Tipo parametro in classe statica) aggiungono metodi a tipi esistenti.\npublic static class StringExtensions\n{\n    public static bool IsVuota(this string? s) => string.IsNullOrWhiteSpace(s);\n}\nFunc<int, int, int> somma = (a, b) => a + b;",
      "exercise": "Crea un Extension Method CalcolaIva(this decimal importo, decimal aliquota = 0.22m) e testalo su un numero decimale."
    },
    {
      "section": "3.3",
      "title": "Programmazione Asincrona (async, await, Task<T>, CancellationToken) e Gestione Eccezioni",
      "material": "async Task<T> esegue operazioni I/O senza bloccare il thread. Task.WhenAll()\nesegue più task in parallelo. I filtri eccezioni catch (Exception ex) when (...) catturano errori\ncondizionali.\npublic async Task<string> ScaricaDatiAsync(HttpClient client, string url)\n{\n    try {\n        return await client.GetStringAsync(url);\n    } catch (HttpRequestException ex) when (ex.StatusCode == \nSystem.Net.HttpStatusCode.NotFound) {\n        return \"Risorsa non trovata\";\n    }\n}",
      "exercise": "Scrivi un metodo asincrono AttendiESommaAsync(int a, int b) che simuli un'attesa di 500ms con await Task.Delay(500), restituisca la somma e gestisca eventuali errori con try/ catch/finally."
    }
  ],
  "css": [
    {
      "section": "1.1",
      "title": "Selettori Base, Combinatori e Selettori di Attributo",
      "material": "Base: * (universale), tag, .classe, #id. Combinatori: spazio (discendente), > (figlio\ndiretto), + (fratello adiacente), ~ (fratelli successivi). Attributi: [attr], [attr=\"val\"], \n[attr^=\"inizio\"], [attr$=\"fine\"], [attr*=\"contiene\"].\nnav > ul li a[href^=\"https\"] { color: #0284c7; }\nh2 + p { margin-top: 0; font-weight: bold; }\ninput[type=\"email\"] { border: 1px solid #94a3b8; }",
      "exercise": "Scrivi una regola che selezioni solo i link <a> figli diretti di un <li> il cui attributo href termina con \".pdf\", applicando colore rosso."
    },
    {
      "section": "1.2",
      "title": "Pseudo-classi Strutturali, di Stato e Relazionali (:hover, :nth-child, :is, :where, :has)",
      "material": "Interazione: :hover, :focus, :focus-visible, :active, :disabled, :checked.\nStrutturali: :first-child, :last-child, :nth-child(odd|even|3n+1), :not().\nModerne: :is(), :where() (specificità zero), :has() (selettore genitore).\ntr:nth-child(even) { background-color: #f8fafc; }\n.card:has(img) { padding-top: 0; }\n:is(h1, h2, h3):not(.no-margin) { margin-bottom: 1rem; }",
      "exercise": "Colora di grigio chiaro ogni riga dispari di una tabella con :nth-child() e usa :has() per applicare un bordo rosso a un <div class=\"form-group\"> che contiene un input:invalid."
    },
    {
      "section": "1.3",
      "title": "Pseudo-elementi (::before, ::after, ::placeholder, ::selection, ::marker)",
      "material": "Permettono di stilizzare parti specifiche o inserire contenuto decorativo virtuale tramite la\nproprietà content.\n.badge::before { content: \"★ \"; color: gold; }\ninput::placeholder { color: #9ca3af; font-style: italic; }\n::selection { background: #0284c7; color: white; }",
      "exercise": "Usa ::after su tutti i link con classe .esterno per aggiungere automaticamente il simbolo \" ↗\" dopo il testo."
    },
    {
      "section": "1.4",
      "title": "Cascata, Ereditarietà e Calcolo della Specificità (!important)",
      "material": "La specificità si calcola come punteggio (Inline, ID, Classi/Attributi/\nPseudo-classi, Tag/Pseudo-elementi). Esempio: #nav .item a vale (0, 1, 1, 1). A\nparità di punteggio vince l'ultima regola dichiarata.\n/* Specificità (0, 0, 1, 1) -> vince su 'p' (0, 0, 0, 1) */\np.intro { color: navy; }\np { color: gray; }",
      "exercise": "Calcola il punteggio di specificità dei due selettori #header nav ul li.active a e div#header .active > a:hover e indica quale dei due prevale."
    },
    {
      "section": "2.1",
      "title": "Unità Assolute e Relative (px, %, em, rem, vw, vh, dvh, ch, fr)",
      "material": "px (pixel), % (relativo al genitore), em (relativo al font-size corrente), rem (relativo al font-\nsize di <html>), vw/vh (1% larghezza/altezza viewport), dvh (altezza viewport dinamica mobile), ch\n(larghezza carattere \"0\"), fr (frazione spazio in Grid).\nhtml { font-size: 16px; }\n.titolo { font-size: 2rem; /* 32px */ }\n.paragrafo-leggibile { max-width: 65ch; min-height: 100dvh; }",
      "exercise": "Crea una classe .hero alta esattamente quanto lo schermo dinamico (100dvh) e un contenitore interno largo al massimo 60ch con font-size pari a 1.25rem."
    },
    {
      "section": "2.2",
      "title": "Funzioni Matematiche (calc(), min(), max(), clamp())",
      "material": "calc() esegue operazioni miste tra unità diverse. min() e max() scelgono il valore\nminore/maggiore. clamp(minimo, ideale, massimo) crea tipografia e spaziature fluide senza\nmedia query.\n.sidebar-layout { width: calc(100% - 280px); }\nh1 { font-size: clamp(1.75rem, 4vw + 1rem, 3.5rem); }\n.box { width: min(90%, 1200px); }",
      "exercise": "Scrivi una regola che renda il font-size di un <h2> fluido tra 1.5rem e 2.5rem usando clamp(), e imposti la larghezza di un pannello a calc(100vw - 40px)."
    },
    {
      "section": "2.3",
      "title": "Variabili CSS Custom Properties (--nome, :root, var())",
      "material": "Definiscono token riutilizzabili ereditabili. Dichiarate in :root sono globali; supportano\nvalori di fallback: var(--colore, #000).\n:root {\n  --primary: #2563eb;\n  --spacing: 1rem;\n}\n.btn { background: var(--primary); padding: var(--spacing) calc(var(--spacing) * 2); }",
      "exercise": "Definisci in :root tre variabili per colore primario, colore testo e raggio bordi, poi applicale a una classe .card prevedendo un fallback per il colore primario."
    },
    {
      "section": "3.1",
      "title": "Box Model (content, padding, border, margin, box-sizing, outline, overflow)",
      "material": "box-sizing: border-box include padding e bordo dentro width e height\n(standard moderno). margin gestisce lo spazio esterno (con collasso verticale tra blocchi). overflow:\nhidden | auto | scroll | clip controlla il contenuto eccedente.\n*, *::before, *::after { box-sizing: border-box; }\n.card {\n  width: 320px; padding: 1.5rem;\n  border: 1px solid #cbd5e1; border-radius: 12px;\n  margin: 0 auto; overflow: hidden;\n}",
      "exercise": "Applica box-sizing: border-box globalmente e crea un riquadro .alert con padding interno di 16px 24px, bordo sinistro spesso 4px solido, angoli arrotondati di 8px e centrato orizzontalmente."
    },
    {
      "section": "3.2",
      "title": "Colori, Gradienti, Ombre e Filtri (rgb, hsl, linear-gradient, box-shadow, filter)",
      "material": "Colori: #hex, rgb(r g b / alpha), hsl(hue sat% light% / alpha). Gradienti: \nlinear-gradient(), radial-gradient(). Ombre: box-shadow: x y blur spread color.\nEffetti: opacity, filter: blur() grayscale(), backdrop-filter.\n.glass-card {\n  background: rgba(255, 255, 255, 0.75);\n  backdrop-filter: blur(10px);\n  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.15);\n}\n.hero-bg { background: linear-gradient(135deg, #1e3a8a 0%, #0284c7 100%); }",
      "exercise": "Crea un pulsante con sfondo linear-gradient a 90 gradi tra due colori a scelta e un'ombra esterna morbida con box-shadow."
    },
    {
      "section": "3.3",
      "title": "Tipografia e Gestione del Testo (font-family, line-height, text-overflow, @font-face)",
      "material": "font-weight (100-900), line-height (consigliato 1.5 senza unità per il corpo testo), \nletter-spacing, text-transform, text-decoration. Troncamento su una riga: white-\nspace: nowrap; overflow: hidden; text-overflow: ellipsis;.\n.troncato {\n  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n  font-family: system-ui, -apple-system, sans-serif;\n  line-height: 1.5;\n}",
      "exercise": "Crea una classe .titolo-card che tronchi automaticamente il testo con i puntini di sospensione (...) se supera la larghezza di 250px."
    },
    {
      "section": "4.1",
      "title": "Display e Posizionamento (static, relative, absolute, fixed, sticky, z-index)",
      "material": "relative sposta rispetto a sé stesso e crea contesto per figli assoluti. absolute\nposiziona rispetto al primo antenato non-static. fixed fissa rispetto alla viewport. sticky alterna\nrelative e fixed allo scroll. z-index controlla la profondità.\n.navbar { position: sticky; top: 0; z-index: 100; }\n.badge-notif { position: absolute; top: -8px; right: -8px; }",
      "exercise": "Crea un contenitore .avatar-wrapper posizionato relative e posiziona al suo interno un pallino verde .status-dot in basso a destra usando position: absolute."
    },
    {
      "section": "4.2",
      "title": "Flexbox Completo (Contenitore e Figli)",
      "material": "Layout monodimensionale. Contenitore: display: flex, flex-direction (row/\ncolumn), flex-wrap, justify-content (asse principale), align-items (asse trasversale), gap.\nFigli: flex: grow shrink basis (es. flex: 1), align-self, order.\n.navbar-flex {\n  display: flex; justify-content: space-between;\n  align-items: center; flex-wrap: wrap; gap: 1rem;\n}\n.colonna-espandibile { flex: 1 1 300px; }",
      "exercise": "Usa Flexbox per centrare perfettamente sia orizzontalmente che verticalmente un riquadro dentro un contenitore alto 400px, e disponi 3 card affiancate con gap: 20px che vadano a capo su schermi piccoli (flex-wrap: wrap)."
    },
    {
      "section": "4.3",
      "title": "CSS Grid Completo (Griglie Bidimensionali, repeat, auto-fit, minmax, grid-area)",
      "material": "Layout bidimensionale. grid-template-columns / rows definiscono le tracce. La\nformula repeat(auto-fit, minmax(250px, 1fr)) crea griglie responsive automatiche senza\nmedia query. grid-column: span 2 estende un elemento su più colonne.\n.griglia-prodotti {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1.5rem;\n}\n.elemento-largo { grid-column: 1 / -1; /* Occupa tutta la riga */ }",
      "exercise": "Realizza una griglia CSS con repeat(auto-fit, minmax(220px, 1fr)) e gap: 16px, facendo in modo che il primo elemento .featured occupi 2 colonne su desktop."
    },
    {
      "section": "5.1",
      "title": "Media Queries, Container Queries (@media, @container) e Immagini (object-fit, aspect-ratio)",
      "material": "Approccio Mobile-First con @media (min-width: 768px). @container adatta i figli\nalla larghezza del contenitore genitore (container-type: inline-size). aspect-ratio: 16 /\n9 e object-fit: cover evitano distorsioni delle immagini.\n.thumb { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }\n@media (min-width: 768px) {\n  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; }\n}",
      "exercise": "Scrivi una media query mobile-first che imposti un layout a 1 colonna di default, passi a 2 colonne sopra i 600px e a 4 colonne sopra i 1024px."
    },
    {
      "section": "5.2",
      "title": "Trasformazioni 2D/3D (transform) e Transizioni (transition)",
      "material": "transform applica translate(), scale(), rotate(), skew() senza ricalcolare il\nlayout (ottime prestazioni GPU). transition: proprietà durata easing ritardo anima\nfluidamente il cambio di stato.\n.card-hover {\n  transition: transform 0.25s ease-out, box-shadow 0.25s ease-out;\n}\n.card-hover:hover {\n  transform: translateY(-6px) scale(1.02);\n  box-shadow: 0 12px 20px rgba(0,0,0,0.15);\n}",
      "exercise": "Crea un'icona .ingranaggio che al passaggio del mouse (:hover) ruoti di 90deg e ingrandisca di 1.1 con una transizione fluida di 0.3s."
    },
    {
      "section": "5.3",
      "title": "Animazioni Keyframe (@keyframes e proprietà animation)",
      "material": "@keyframes definisce gli step dell'animazione (from/to o 0%...100%). animation:\nnome durata timing-function delay iteration-count direction fill-mode avvia\nl'animazione anche senza interazione.\n@keyframes pulse {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.08); opacity: 0.7; }\n}\n.spinner-pulse { animation: pulse 1.5s infinite ease-in-out; }",
      "exercise": "Definisci un'animazione @keyframes fadeInSlide che porti un elemento da opacity: 0 e translateY(20px) a opacity: 1 e translateY(0), poi applicala con durata 0.5s e forwards."
    }
  ],
  "dart": [
    {
      "section": "1.1",
      "title": "Variabili (final, const, var, late) e Sound Null Safety (?, ?., ??, ??=)",
      "material": "final assegna un valore una sola volta a runtime; const è una costante a tempo di\ncompilazione. Con la Sound Null Safety nessuna variabile può essere null se non dichiarata con ? (es. \nString?).\nconst double iva = 0.22;\nfinal String nome = \"Giulia\";\nString? citta;\ncitta ??= \"Palermo\"; // Assegna solo se null\nint len = citta?.length ?? 0;",
      "exercise": "Dichiara una costante const, una variabile final e una variabile nullable int? punteggio, usando ?? per ottenere 0 se nulla."
    },
    {
      "section": "1.2",
      "title": "Record (Dart 3), Destructuring e Switch Expressions con Pattern Matching",
      "material": "I Record ((val1, nome: val2)) raggruppano più valori immutabili tipizzati senza\ncreare una classe. Le switch expressions di Dart 3 restituiscono un valore e destrutturano oggetti, liste\ne record.\n(double lat, double lon) coordinate = (38.11, 13.36);\nvar (latitudine, longitudine) = coordinate;\nString descrivi(Object obj) => switch (obj) {\n  int n when n > 0 => \"Intero positivo: $n\",\n  String s => \"Testo lungo ${s.length}\",\n  (var a, var b) => \"Coppia: $a e $b\",\n  _ => \"Altro tipo\",\n};",
      "exercise": "Crea una funzione che restituisca un Record nominato ({String status, int codice}), destrutturalo alla chiamata e valuta codice con una switch expression."
    },
    {
      "section": "1.3",
      "title": "Collezioni (List, Set, Map), Spread Operator (...) e Collection if / for",
      "material": "Dart permette di usare if e for direttamente dentro i letterali di liste, set e mappe\n(pattern fondamentale nella UI di Flutter).\nbool includeAdmin = true;\nvar ruoli = [\n  'User',\n  'Editor',\n  if (includeAdmin) 'Admin',\n  for (var i in [1, 2]) 'Guest_$i',\n];\nvar extra = [...ruoli, 'SuperAdmin'];",
      "exercise": "Crea una List<int> usando un collection for che generi i quadrati dei numeri da 1 a 5, e uniscila a un'altra lista tramite lo spread operator ...."
    },
    {
      "section": "2.1",
      "title": "Funzioni, Parametri Nominali ({required}), Arrow Syntax (=>) e Tear-off",
      "material": "I parametri racchiusi tra graffe {...} sono nominali e opzionali per default, a meno che\nnon siano marcati con required.\ndouble calcolaTotale({required double prezzo, double sconto = 0.0}) =>\n    prezzo * (1 - sconto);\nvoid main() {\n  print(calcolaTotale(prezzo: 100, sconto: 0.2));\n  ['a', 'b'].forEach(print); // Function tear-off\n}",
      "exercise": "Scrivi una funzione arrow formattaUtente({required String nome, int eta = 18}) e invocala passando solo il parametro obbligatorio."
    },
    {
      "section": "2.2",
      "title": "Classi, Costruttori Nominati / Factory, Mixin (with), Sealed Class ed Extension",
      "material": "I mixin riutilizzano comportamento tra gerarchie diverse con with. Le sealed class\n(Dart 3) garantiscono switch esaustivi su tutti i sottotipi (ideali per la gestione dello stato).\nmixin Loggable {\n  void log(String msg) => print('[LOG] $msg');\n}\nsealed class StatoUi {}\nclass Caricamento extends StatoUi {}\nclass DatiPronti extends StatoUi with Loggable {\n  final String contenuto;\n  DatiPronti(this.contenuto);\n}\nextension StringExt on String {\n  String capitalize() => isEmpty ? this : '${this[0].toUpperCase()}${substring(1)}';\n}",
      "exercise": "Crea un'extension su double con un getter String get inEuro => '$ {toStringAsFixed(2)} €'; e definisci una sealed class Esito con due sottoclassi."
    },
    {
      "section": "3.1",
      "title": "Future, async/await, Future.wait, Stream (async*, yield) e Gestione Eccezioni",
      "material": "Future<T> rappresenta un singolo risultato asincrono futuro; Stream<T> una sequenza\nasincrona di eventi nel tempo (ascoltabile con await for).\nFuture<String> scaricaProfilo() async {\n  await Future.delayed(Duration(milliseconds: 200));\n  return \"Profilo caricati\";\n}\nStream<int> contaFinoA(int max) async* {\n  for (int i = 1; i <= max; i++) {\n    await Future.delayed(Duration(milliseconds: 100));\n    yield i;\n  }\n}\nFuture<void> esegui() async {\n  try {\n    final res = await scaricaProfilo();\n    print(res);\n  } on Exception catch (e) {\n    print(\"Errore catturato: $e\");\n  }\n}",
      "exercise": "Scrivi una funzione Future<List<String>> caricaTutto() che esegua in parallelo due Future tramite await Future.wait([...]) dentro un blocco try/catch."
    }
  ],
  "elixir": [
    {
      "section": "1.1",
      "title": "Tipi Base (Atom, Tuple, List, Map), Immutabilità, Match Operator (=) e Pin (^)",
      "material": "In Elixir tutti i dati sono immutabili. L 'operatore = non è assegnazione ma pattern\nmatching (confronta e lega variabili). L 'operatore pin ^x forza il confronto contro il valore esistente di x\nsenza riassegnarla.\n{:ok, risultato} = {:ok, 42}\n[testa | coda] = [10, 20, 30] # testa = 10, coda = [20, 30]\nutente = %{nome: \"Giulia\", ruolo: :admin}\nutente_aggiornato = %{utente | ruolo: :superadmin} # Aggiornamento immutabile",
      "exercise": "Usa il pattern matching con [primo, secondo | resto] = [1, 2, 3, 4, 5] per estrarre i primi due elementi e crea una nuova mappa aggiornata partendo da %{prodotto: \"PC\", prezzo: 800}."
    },
    {
      "section": "1.2",
      "title": "Operatore Pipe (|>) e Trasformazione Dati",
      "material": "L 'operatore pipe |> prende il risultato dell'espressione precedente e lo passa come primo\nargomento alla funzione successiva, rendendo le trasformazioni leggibili dall'alto verso il basso.\ntesto_pulito =\n  \"  elixir è scalabile  \"\n  |> String.trim()\n  |> String.upcase()\n  |> String.replace(\" \", \"_\") # \"ELIXIR_È_SCALABILE\"",
      "exercise": "Scrivi una pipeline con |> che parta da 1..10, filtri i numeri dispari con Enum.filter(&(rem(&1, 2) == 1)), li moltiplichi per 3 con Enum.map(&(&1 * 3)) e li sommi con Enum.sum()."
    },
    {
      "section": "1.3",
      "title": "Controllo di Flusso (case, cond, if/unless) e Costrutto with per Pipeline Fallibili",
      "material": "case fa pattern matching su un valore con guardie when. with concatena più operazioni\nche restituiscono {:ok, val} interrompendosi subito e restituendo l'errore al primo {:error,\nmotivo} (Railway-Oriented Programming).\nwith {:ok, dati} <- {:ok, %{eta: 25}},\n     true <- dati.eta >= 18 do\n  {:ok, \"Accesso consentito\"}\nelse\n  false -> {:error, :minorenne}\n  errore -> errore\nend",
      "exercise": "Scrivi un blocco case che gestisca {:ok, valore} (con guardia when valore > 0), {:ok, 0} e {:error, motivo}."
    },
    {
      "section": "2.1",
      "title": "Moduli (defmodule), Funzioni Multi-Clause, Guardie (when) e Ricorsione",
      "material": "In Elixir non esistono cicli mutabili for/while imperativi: si usano Enum,\ncomprehensions o funzioni ricorsive definite con più clausole selezionate via pattern matching.\ndefmodule Matematica do\n  def fattoriale(0), do: 1\n  def fattoriale(n) when is_integer(n) and n > 0 do\n    n * fattoriale(n - 1)\n  end\nend",
      "exercise": "Crea un modulo ListaUtils con una funzione ricorsiva somma([]) (che restituisce 0) e somma([h | t]) (che restituisce h + somma(t))."
    },
    {
      "section": "2.2",
      "title": "Struct (defstruct), Enum (Eager), Stream (Lazy) e Comprehensions (for)",
      "material": "defstruct definisce mappe tipizzate con campi predefiniti. Stream costruisce pipeline\nlazy eseguite solo quando consumate da Enum.to_list() o Enum.take().\ndefmodule Ordine do\n  @enforce_keys [:id]\n  defstruct [:id, totale: 0.0, stato: :nuovo]\nend\nprimi_cinque_pari =\n  1..1_000_000\n  |> Stream.filter(&(rem(&1, 2) == 0))\n  |> Stream.map(&(&1 * 10))\n  |> Enum.take(5) # [20, 40, 60, 80, 100]",
      "exercise": "Usa una comprehension for x <- 1..20, rem(x, 3) == 0, do: x * x per generare i quadrati dei multipli di 3."
    },
    {
      "section": "3.1",
      "title": "Processi Leggeri BEAM (spawn, send, receive) e Task Asincroni (Task.async / Task.await)",
      "material": "I processi Elixir non sono thread OS ma processi BEAM isolati (pochi KB di RAM) che\ncomunicano esclusivamente inviando messaggi asincroni. Task astrae l'esecuzione parallela con\nraccolta del risultato.\npid = spawn(fn ->\n  receive do\n    {:saluta, mittente, nome} -> send(mittente, {:risposta, \"Ciao #{nome}!\"})\n  end\nend)\nsend(pid, {:saluta, self(), \"Marco\"})\ntask = Task.async(fn -> 21 * 2 end)\nrisultato = Task.await(task) # 42",
      "exercise": "Lancia due task paralleli con Task.async che simulino due calcoli indipendenti e raccogli entrambi i risultati con Task.await_many([t1, t2])."
    },
    {
      "section": "3.2",
      "title": "GenServer (Generic Server con Stato e Supervisione)",
      "material": "GenServer è il mattone fondamentale delle applicazioni fault-tolerant Elixir/OTP per\nmantenere stato mutabile isolato e gestire richieste sincrone (handle_call) e asincrone\n(handle_cast).\ndefmodule Contatore do\n  use GenServer\n  def init(valore_iniziale), do: {:ok, valore_iniziale}\n  def handle_call(:leggi, _from, stato), do: {:reply, stato, stato}\n  def handle_cast({:aggiungi, n}, stato), do: {:noreply, stato + n}\nend\n{:ok, pid} = GenServer.start_link(Contatore, 10)\nGenServer.cast(pid, {:aggiungi, 5})\nvalore = GenServer.call(pid, :leggi) # 15",
      "exercise": "Estendi il GenServer Contatore aggiungendo una clausola handle_cast(:azzera, _stato) che riporti lo stato interno a 0."
    }
  ],
  "go": [
    {
      "section": "1.1",
      "title": "Package, Variabili (:=, var), Costanti (iota) e Zero Values",
      "material": "Ogni file appartiene a un package. Le variabili non inizializzate ricevono uno Zero Value\nsicuro (0, \"\", false, nil). L 'operatore := dichiara e inferisce il tipo nelle funzioni. iota genera costanti\nincrementali.\npackage main\nimport \"fmt\"\nconst (\n    Lunedì = iota // 0\n    Martedì       // 1\n)\nfunc main() {\n    nome := \"Go\"\n    var contatore int // Zero value: 0\n    fmt.Println(nome, contatore, Martedì)\n}",
      "exercise": "Definisci un blocco const con iota per gli stati InAttesa, InCorso e Completato, dichiara una variabile con := e stampali con fmt.Printf."
    },
    {
      "section": "1.2",
      "title": "Condizioni (if con Short Statement, switch) e Cicli (for, range)",
      "material": "Go ha un solo costrutto di ciclo: for (che funge anche da while). switch non richiede \nbreak. for i, v := range slice itera su slice, array, mappe e stringhe.\nif n := 15; n%2 != 0 {\n    fmt.Println(\"Dispari:\", n)\n}\nfor i, lettera := range []string{\"A\", \"B\", \"C\"} {\n    fmt.Printf(\"%d: %s\n\", i, lettera)\n}",
      "exercise": "Scrivi uno switch senza espressione (switch { case x < 0: ... }) per classificare un numero intero e usa un ciclo for in stile while per contare da 5 a 1."
    },
    {
      "section": "1.3",
      "title": "Slice (make, append, slicing) e Map (map[K]V)",
      "material": "Le Slice ([]T) sono viste dinamiche su array; si espandono con append(). Le Map\n(map[K]V) sono hash table; la lettura val, ok := m[k] verifica se la chiave esiste davvero.\nnumeri := []int{10, 20, 30}\nnumeri = append(numeri, 40)\nsottoSlice := numeri[1:3] // [20, 30]\nvoti := make(map[string]int)\nvoti[\"Anna\"] = 30\nif v, ok := voti[\"Anna\"]; ok { fmt.Println(\"Trovato:\", v) }",
      "exercise": "Crea una map[string]float64 per un listino prezzi, inserisci 3 voci, verifica con val, ok := ... se esiste un prodotto ed eliminalo con delete(mappa, chiave)."
    },
    {
      "section": "2.1",
      "title": "Funzioni, Ritorni Multipli, Variadic (...T), Closure e defer",
      "material": "Le funzioni possono restituire più valori contemporaneamente (pattern idiomatico \n(risultato, error)). defer posticipa l'esecuzione di una chiamata al termine della funzione\ncorrente (ideale per chiudere file/connessioni).\nfunc dividi(a, b float64) (float64, error) {\n    if b == 0 { return 0, fmt.Errorf(\"divisione per zero\") }\n    return a / b, nil\n}\nfunc sommaTutto(nums ...int) int {\n    tot := 0\n    for _, n := range nums { tot += n }\n    return tot\n}",
      "exercise": "Scrivi una funzione variadica media(valori ...float64) (float64, error) che restituisca un errore se non viene passato alcun argomento, altrimenti la media aritmetica."
    },
    {
      "section": "2.2",
      "title": "Puntatori (*, &), Struct, Metodi (Value vs Pointer Receiver) e Interfacce Implicite",
      "material": "In Go non esistono classi né implements: un tipo implementa un'interfaccia\nautomaticamente se possiede tutti i suoi metodi. Per modificare una struct dentro un metodo serve un \nPointer Receiver (func (c *Conto) Deposita(...)).\ntype Pagabile interface { Paga(importo float64) }\ntype Conto struct { Saldo float64 }\nfunc (c *Conto) Paga(importo float64) { c.Saldo -= importo }\nfunc eseguiPagamento(p Pagabile, x float64) { p.Paga(x) }",
      "exercise": "Definisci una struct Rettangolo con Base e Altezza, un metodo Area() float64 con value receiver e un metodo Scala(fattore float64) con pointer receiver."
    },
    {
      "section": "2.3",
      "title": "Generics ([T any / comparable]) e Gestione Errori (errors.Is, errors.As, Wrapping %w)",
      "material": "I Generics in Go usano le parentesi quadre [T vincolo]. Gli errori sono valori normali:\nsi incapsulano con fmt.Errorf(\"contesto: %w\", err) e si ispezionano con errors.Is().\nimport \"errors\"\nfunc Contiene[T comparable](slice []T, target T) bool {\n    for _, v := range slice {\n        if v == target { return true }\n    }\n    return false\n}\nvar ErrNonTrovato = errors.New(\"elemento non trovato\")",
      "exercise": "Scrivi una funzione generica Inverti[T any](s []T) []T che restituisca una nuova slice con gli elementi in ordine inverso."
    },
    {
      "section": "3.1",
      "title": "Goroutines (go), Channels (chan), select e sync.WaitGroup / sync.Mutex",
      "material": "go fn() avvia una goroutine leggerissima (pochi KB). I chan comunicano dati in\nsicurezza tra goroutine (ch <- val invia, <-ch riceve). select attende su più canali\ncontemporaneamente.\nimport \"sync\"\nfunc main() {\n    ch := make(chan string, 1)\n    var wg sync.WaitGroup\n    wg.Add(1)\n    go func() {\n        defer wg.Done()\n        ch <- \"Lavoro completato\"\n    }()\n    wg.Wait()\n    fmt.Println(<-ch)\n}",
      "exercise": "Lancia 3 goroutine coordinate da un sync.WaitGroup che inviino ciascuna un numero intero su un canale bufferizzato make(chan int, 3), poi chiudi il canale e somma i risultati nel main."
    }
  ],
  "haskell": [
    {
      "section": "1.1",
      "title": "Funzioni Pure, Immutabilità, Firme di Tipo (::) e Lazy Evaluation",
      "material": "In Haskell tutte le funzioni sono pure (a parità di input restituiscono sempre lo stesso\noutput senza effetti collaterali) e la valutazione è lazy (pigra: le espressioni vengono calcolate solo\nquando strettamente necessarie, permettendo liste infinite).\nsomma :: Int -> Int -> Int\nsomma a b = a + b\nprimiCinquePari :: [Int]\nprimiCinquePari = take 5 [2, 4 ..] -- Lista infinita valutata lazily: [2,4,6,8,10]",
      "exercise": "Scrivi la firma di tipo e l'implementazione di una funzione pura areaRettangolo :: Double -> Double -> Double e usa take 4 [10, 20 ..] per estrarre i primi 4 multipli di 10."
    },
    {
      "section": "1.2",
      "title": "Liste, Operatore Cons (:), Concatenazione (++) e List Comprehensions",
      "material": "Le liste sono omogenee e collegate: x : xs prepone l'elemento x alla coda xs in tempo\nO(1). Le List Comprehensions generano liste filtrando e trasformando insiemi.\nnumeri = 1 : [2, 3, 4] -- [1, 2, 3, 4]\nquadratiPari = [x * x | x <- [1..10], even x] -- [4, 16, 36, 64, 100]",
      "exercise": "Usa una List Comprehension per generare tutte le coppie (x, y) con x in [1..3] e y in [1..3] tali che x /= y."
    },
    {
      "section": "1.3",
      "title": "Pattern Matching, Guardie (|), let/in e Clausola where",
      "material": "Le funzioni possono essere definite per casi tramite Pattern Matching oppure usando\nguardie booleane | (dove otherwise equivale a True). where e let ... in definiscono binding\nlocali immutabili.\nlunghezzaLista :: [a] -> Int\nlunghezzaLista []     = 0\nlunghezzaLista (_:xs) = 1 + lunghezzaLista xs\nclassificaBmi :: Double -> String\nclassificaBmi bmi\n  | bmi < 18.5 = \"Sottopeso\"\n  | bmi < 25.0 = \"Normopeso\"\n  | otherwise  = \"Sovrappeso\"",
      "exercise": "Implementa una funzione ricorsiva sommaLista :: [Int] -> Int usando il pattern matching su lista vuota [] e (x:xs)."
    },
    {
      "section": "2.1",
      "title": "Currying, Applicazione Parziale, Lambda (\\x -> ...), Fold e Composizione (.)",
      "material": "Tutte le funzioni in Haskell accettano un argomento alla volta (Currying). L 'operatore .\ncompone due funzioni (f . g) x = f (g x), mentre $ evita parentesi annidate.\nmoltiplicaPer :: Int -> (Int -> Int)\nmoltiplicaPer k = (* k) -- Applicazione parziale\nelabora :: [Int] -> Int\nelabora = sum . map (* 2) . filter even -- Stile point-free",
      "exercise": "Scrivi una funzione point-free usando . che prenda una lista di stringhe, tenga solo quelle non vuote (not . null) e ne conti il numero totale con length."
    },
    {
      "section": "2.2",
      "title": "Algebraic Data Types (data, newtype) e Typeclasses (Eq, Ord, Show)",
      "material": "data definisce tipi somma e prodotto (ADT). deriving (Show, Eq) genera\nautomaticamente la serializzazione a stringa e il confronto di uguaglianza strutturale.\ndata Forma\n  = Cerchio Double\n  | Rettangolo Double Double\n  deriving (Show, Eq)\narea :: Forma -> Double\narea (Cerchio r)      = pi * r * r\narea (Rettangolo b h) = b * h",
      "exercise": "Definisci un tipo algebrico data Esito = Successo Int | Errore String deriving (Show, Eq) e una funzione descriviEsito :: Esito -> String con pattern matching."
    },
    {
      "section": "3.1",
      "title": "Gestione Funzionale degli Errori (Maybe, Either), Functor (fmap / <$>) e Monad (>>= / do)",
      "material": "Haskell non ha null né eccezioni incontrollate nel codice puro: usa Maybe a (Just x | \nNothing) ed Either e a (Left err | Right val). La sintassi do concatena operazioni monadiche\nin modo sequenziale.\ndividiSicura :: Double -> Double -> Either String Double\ndividiSicura _ 0 = Left \"Divisione per zero\"\ndividiSicura a b = Right (a / b)\ncalcoloConcatenato :: Either String Double\ncalcoloConcatenato = do\n  x <- dividiSicura 100 5\n  y <- dividiSicura x 2\n  return (y + 10) -- Right 20.0",
      "exercise": "Scrivi una funzione testaSicura :: [a] -> Maybe a che restituisca Nothing per [] e Just x per (x:_), e trasformala con fmap (* 10)."
    },
    {
      "section": "3.2",
      "title": "Effetti Collaterali Isolati con il Tipo IO ()",
      "material": "Le operazioni di Input/Output (lettura tastiera, file, rete) sono isolate nel tipo IO a,\nseparando nettamente la logica pura dal mondo esterno.\nmain :: IO ()\nmain = do\n  putStrLn \"Inserisci il tuo nome:\"\n  nome <- getLine\n  putStrLn (\"Benvenuto in Haskell, \" ++ nome ++ \"!\")",
      "exercise": "Scrivi un'azione main :: IO () che legga una riga con getLine, la converta in maiuscolo usando una funzione pura e la stampi con putStrLn."
    }
  ],
  "html": [
    {
      "section": "1.1",
      "title": "Scheletro del Documento (<!DOCTYPE html>, <html>, <head>, <body>)",
      "material": "<!DOCTYPE html> attiva la modalità standard HTML5. <html lang=\"it\"> definisce\nla lingua principale (fondamentale per screen reader e SEO). <head> contiene i metadati invisibili; \n<body> contiene tutto ciò che viene renderizzato a schermo.\n<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Titolo Pagina</title>\n</head>\n<body>\n  <p>Contenuto visibile</p>\n</body>\n</html>",
      "exercise": "Scrivi la struttura minima completa di una pagina HTML5 in lingua inglese (en) con codifica UTF-8 e titolo \"My Portfolio\"."
    },
    {
      "section": "1.2",
      "title": "Metadati e Risorse Esterne (<meta>, <title>, <link>, <base>, <style>, <script>)",
      "material": "<meta name=\"viewport\"> rende il sito responsive su mobile. <meta\nname=\"description\"> imposta lo snippet SEO. <link> collega fogli di stile CSS o favicon. <base>\nfissa l'URL base per tutti i link relativi. <script defer> carica JavaScript senza bloccare il parsing\nHTML.\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Guida completa allo sviluppo web\">\n  <link rel=\"stylesheet\" href=\"stile.css\">\n  <link rel=\"icon\" href=\"favicon.ico\">\n  <script src=\"app.js\" defer></script>\n</head>",
      "exercise": "Crea una sezione <head> completa che includa viewport responsive, descrizione SEO di 10 parole, collegamento a main.css e uno script esterno index.js con attributo defer."
    },
    {
      "section": "2.1",
      "title": "Intestazione, Navigazione e Contenuto Principale (<header>, <nav>, <main>)",
      "material": "<header> contiene logo, titolo o barra superiore (può stare anche dentro un articolo). \n<nav> raggruppa i collegamenti di navigazione principali. <main> racchiude il contenuto centrale unico\ndella pagina (deve essercene solo uno visibile per pagina, mai dentro header/footer/aside).\n<header>\n  <h1>TechBlog</h1>\n  <nav aria-label=\"Menu principale\">\n    <a href=\"/home\">Home</a> | <a href=\"/articoli\">Articoli</a>\n  </nav>\n</header>\n<main>\n  <!-- Contenuto unico della pagina -->\n</main>",
      "exercise": "Costruisci un <header> con un titolo <h1> e un <nav> con 3 link, seguito dal tag <main>."
    },
    {
      "section": "2.2",
      "title": "Sezioni, Articoli, Barre Laterali e Piè di Pagina (<section>, <article>, <aside>, <footer>)",
      "material": "<section> raggruppa contenuti tematicamente correlati (richiede quasi sempre un titolo \n<h2>-<h6>). <article> è un contenuto autonomo e redistribuibile (post di blog, scheda prodotto,\ncommento). <aside> ospita contenuti tangenziali (sidebar, pubblicità, link correlati). <footer>\ncontiene copyright, contatti e note legali.\n<main>\n  <section>\n    <h2>Ultime Notizie</h2>\n    <article>\n      <h3>Rilasciato HTML5.3</h3>\n      <p>Tutte le novità dello standard web...</p>\n    </article>\n  </section>\n  <aside>\n    <h4>Articoli Correlati</h4>\n  </aside>\n</main>\n<footer><p>&copy; 2026 TechBlog</p></footer>",
      "exercise": "Realizza la struttura semantica di un quotidiano online con <main>, una <section> intitolata \"Cronaca\" contenente due <article> distinti, un <aside> per il meteo e un <footer>."
    },
    {
      "section": "2.3",
      "title": "Contenitori Generici e Separatori (<div>, <span>, <hr>, <br>)",
      "material": "<div> è un contenitore a blocco generico senza valore semantico (usato per layout\nCSS). <span> è un contenitore in linea generico per stilizzare parti di testo. <hr> indica uno stacco\ntematico; <br> forza un'interruzione di riga (es. poesie o indirizzi).\n<div class=\"card\">\n  <p>Prezzo: <span class=\"evidenziato\">49,90 €</span></p>\n  <hr>\n  <p>Via Roma 10<br>90100 Palermo</p>\n</div>",
      "exercise": "Crea un <div> che contenga un indirizzo postale su 3 righe usando <br>, una linea divisoria <hr> e un paragrafo in cui una singola parola è racchiusa in uno <span>."
    },
    {
      "section": "3.1",
      "title": "Gerarchia Titoli (<h1>-<h6>), Paragrafi (<p>) e Enfasi (<strong>, <em>, <mark>, <small>)",
      "material": "<h1>-<h6> definiscono la struttura gerarchica (non saltare livelli). <strong> indica forte\nimportanza (grassetto semantico); <em> enfasi tonale (corsivo semantico); <mark> testo evidenziato; \n<small> note legali/postille; <del> e <ins> testo rimosso/inserito.\n<h2>Offerta Speciale</h2>\n<p>Prezzo: <del>100€</del> <ins><strong>75€</strong></ins> (<mark>Solo oggi</mark>)</p>\n<p><em>Attenzione:</em> <small>IVA inclusa.</small></p>",
      "exercise": "Scrivi un annuncio di aggiornamento prodotto mostrando una vecchia versione barrata (<del>), la nuova versione inserita (<ins>), una parola chiave evidenziata (<mark>) e una nota legale in <small>."
    },
    {
      "section": "3.2",
      "title": "Codice, Formule, Date e Abbreviazioni (<code>, <pre>, <kbd>, <sub>, <sup>, <time>, <abbr>)",
      "material": "<code> marca codice informatico; <pre> preserva spazi e a capo; <kbd> tasti da\ntastiera; <sub> pedice (es. H2O); <sup> apice (es. m2); <time datetime=\"...\"> formatta date\nleggibili dalle macchine; <abbr title=\"...\"> spiega sigle.\n<p>Premi <kbd>Ctrl</kbd> + <kbd>S</kbd> per salvare il file <abbr title=\"HyperText \nMarkup Language\">HTML</abbr>.</p>\n<p>Formula: E = mc<sup>2</sup> | Acqua: H<sub>2</sub>O</p>\n<p>Pubblicato il <time datetime=\"2026-12-06\">6 Dicembre 2026</time></p>\n<pre><code>let x = 10;</code></pre>",
      "exercise": "Scrivi un paragrafo che contenga: l'abbreviazione CSS spiegata con <abbr>, la formula chimica dell'anidride carbonica (CO2) con <sub>, una scorciatoia da tastiera con <kbd> e una data con <time>."
    },
    {
      "section": "3.3",
      "title": "Citazioni e Indirizzi (<blockquote>, <q>, <cite>, <address>)",
      "material": "<blockquote cite=\"...\"> è una citazione estesa a blocco; <q> è una citazione\nbreve in linea (aggiunge virgolette automatiche); <cite> indica il titolo di un'opera; <address>\nracchiude i recapiti dell'autore/proprietario.\n<blockquote cite=\"https://esempio.it\">\n  <p>La semplicità è la sofisticazione finale.</p>\n  <footer>— Leonardo da Vinci, <cite>Codici</cite></footer>\n</blockquote>\n<address>Contatta l'autore: <a href=\"mailto:info@sito.it\">info@sito.it</a></address>",
      "exercise": "Inserisci una citazione a blocco con attributo cite, cita il titolo di un libro con <cite> e aggiungi un blocco <address> con email e telefono."
    },
    {
      "section": "4.1",
      "title": "Link e Ancore (<a> e attributi href, target, rel, download)",
      "material": "<a href=\"...\"> crea collegamenti a URL esterni, percorsi relativi, ancore interne\n(#id), email (mailto:) o telefoni (tel:). Quando si usa target=\"_blank\", aggiungere sempre \nrel=\"noopener noreferrer\" per sicurezza. L 'attributo download forza lo scaricamento.\n<a href=\"#sezione-contatti\">Vai ai contatti</a>\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Sito Esterno</\na>\n<a href=\"brochure.pdf\" download=\"Catalogo_2026.pdf\">Scarica PDF</a>",
      "exercise": "Crea 3 link: uno che apra un sito esterno in una nuova scheda in sicurezza, uno che avvii una chiamata telefonica (tel:) e uno che scarichi un file ZIP rinominandolo."
    },
    {
      "section": "4.2",
      "title": "Liste Ordinate, Non Ordinate e di Definizione (<ul>, <ol>, <li>, <dl>, <dt>, <dd>)",
      "material": "<ul> lista puntata; <ol> lista numerata (supporta attributi start, reversed, type=\"A|\nI|1\"); <li> singolo elemento (supporta value). <dl> lista di descrizioni composta da termini (<dt>) e\ndefinizioni (<dd>).\n<ol type=\"I\" start=\"3\">\n  <li>Terzo capitolo</li>\n  <li>Quarto capitolo</li>\n</ol>\n<dl>\n  <dt>HTML</dt>\n  <dd>Linguaggio di markup per la struttura web.</dd>\n</dl>",
      "exercise": "Crea una lista ordinata decrescente (reversed) che parta da 5, e un glossario (<dl>) con due termini tecnici e le rispettive definizioni."
    },
    {
      "section": "4.3",
      "title": "Tabelle Complete (<table>, <caption>, <thead>, <tbody>, <tfoot>, <tr>, <th>, <td>)",
      "material": "<caption> è il titolo della tabella. <thead>, <tbody> e <tfoot> dividono intestazione,\ncorpo e totali. <th scope=\"col|row\"> definisce celle d'intestazione accessibili. colspan e rowspan\nuniscono celle orizzontalmente o verticalmente.\n<table>\n  <caption>Vendite Trimestrali</caption>\n  <thead>\n    <tr><th scope=\"col\">Prodotto</th><th scope=\"col\">Q1</th><th scope=\"col\">Q2</th></\ntr>\n  </thead>\n  <tbody>\n    <tr><th scope=\"row\">Laptop</th><td>120</td><td>150</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><th scope=\"row\">Totale</th><td colspan=\"2\">270 unità</td></tr>\n  </tfoot>\n</table>",
      "exercise": "Costruisci una tabella completa con <caption>, <thead>, <tbody> e <tfoot> che mostri 3 spese mensili e un totale finale che unisca due colonne tramite colspan=\"2\"."
    },
    {
      "section": "5.1",
      "title": "Struttura Form, Etichette e Raggruppamenti (<form>, <label>, <fieldset>, <legend>)",
      "material": "<form action=\"...\" method=\"GET|POST\"> invia dati al server. <label\nfor=\"id\"> lega un'etichetta cliccabile all'id di un input (essenziale per accessibilità). <fieldset>\nraggruppa campi correlati e <legend> ne dà il titolo.\n<form action=\"/registrazione\" method=\"POST\">\n  <fieldset>\n    <legend>Dati Personali</legend>\n    <label for=\"nome\">Nome completo:</label>\n    <input type=\"text\" id=\"nome\" name=\"nome\" required>\n  </fieldset>\n</form>",
      "exercise": "Crea un <form> con metodo POST contenente due <fieldset> con rispettiva <legend> (\"Account\" e \"Indirizzo\") e relative <label> collegate tramite for e id."
    },
    {
      "section": "5.2",
      "title": "Tutti i Tipi di <input> e Attributi di Validazione",
      "material": "Tipi principali: text, password, email, number, tel, url, search, date, time, \ndatetime-local, color, range, file, checkbox, radio, hidden, submit, reset. Validazione: \nrequired, min, max, step, minlength, maxlength, pattern (regex), placeholder, readonly, \ndisabled, autocomplete.\n<input type=\"email\" name=\"mail\" placeholder=\"nome@dominio.it\" required>\n<input type=\"number\" name=\"eta\" min=\"18\" max=\"99\" step=\"1\" required>\n<input type=\"text\" name=\"cap\" pattern=\"[0-9]{5}\" title=\"5 cifre numeriche\" required>\n<input type=\"file\" name=\"cv\" accept=\".pdf,.docx\">\n<input type=\"radio\" name=\"piano\" value=\"base\" checked> Base\n<input type=\"checkbox\" name=\"privacy\" required> Accetto",
      "exercise": "Crea un modulo di prenotazione con: input email obbligatorio, input date con data minima 2026-01-01, input number tra 1 e 10, un gruppo di 2 radio con lo stesso attributo name e una checkbox obbligatoria."
    },
    {
      "section": "5.3",
      "title": "Menu a Tendina, Aree di Testo, Datalist e Output (<select>, <optgroup>, <textarea>, <datalist>, <button>)",
      "material": "<select> crea menu a discesa con <option> raggruppabili in <optgroup\nlabel=\"...\">. <textarea rows cols> permette testo multiriga. <datalist> fornisce\nsuggerimenti automatici collegati a un <input list=\"id\">. <button type=\"submit|button|\nreset\"> crea pulsanti flessibili.\n<select name=\"citta\">\n  <optgroup label=\"Sud\">\n    <option value=\"PA\">Palermo</option>\n    <option value=\"NA\">Napoli</option>\n  </optgroup>\n</select>\n<input list=\"browser\" name=\"browser\">\n<datalist id=\"browser\"><option value=\"Chrome\"><option value=\"Firefox\"></datalist>\n<textarea name=\"note\" rows=\"4\" cols=\"40\" maxlength=\"500\"></textarea>\n<button type=\"submit\">Invia Modulo</button>",
      "exercise": "Crea una <select> con due <optgroup> (\"Frontend\" e \"Backend\"), un campo collegato a una <datalist> di 4 linguaggi, una <textarea> con limite di 200 caratteri e un <button type=\"submit\">."
    },
    {
      "section": "6.1",
      "title": "Immagini Responsive e Didascalie (<img>, <picture>, <source>, <figure>, <figcaption>)",
      "material": "<img src alt width height loading=\"lazy\"> richiede sempre alt per\naccessibilità (vuoto alt=\"\" se decorativa). <picture> serve immagini diverse per risoluzione o\nformato (es. WebP/AVIF). <figure> e <figcaption> associano semanticamente media e didascalia.\n<figure>\n  <picture>\n    <source srcset=\"hero.webp\" type=\"image/webp\">\n    <img src=\"hero.jpg\" alt=\"Panorama costiero\" width=\"800\" height=\"450\" \nloading=\"lazy\">\n  </picture>\n  <figcaption>Figura 1: Costa siciliana al tramonto.</figcaption>\n</figure>",
      "exercise": "Crea un elemento <figure> contenente un tag <picture> con una sorgente WebP, un'immagine JPG di fallback con loading=\"lazy\" e una <figcaption> descrittiva."
    },
    {
      "section": "6.2",
      "title": "Audio, Video, Sottotitoli e Incorporamenti (<video>, <audio>, <track>, <iframe>)",
      "material": "<video> e <audio> supportano controls, autoplay, muted, loop, poster, \npreload. <track kind=\"subtitles\"> aggiunge sottotitoli WebVTT. <iframe src title\nsandbox> incorpora contenuti esterni in sicurezza.\n<video controls width=\"640\" poster=\"anteprima.jpg\">\n  <source src=\"lezione.mp4\" type=\"video/mp4\">\n  <track src=\"sottotitoli_it.vtt\" kind=\"subtitles\" srclang=\"it\" label=\"Italiano\" \ndefault>\n</video>\n<iframe src=\"https://www.openstreetmap.org/export/embed.html\" title=\"Mappa interattiva\" \nloading=\"lazy\"></iframe>",
      "exercise": "Scrivi il codice per un player <video> con controlli, immagine di copertina (poster), due formati sorgente (MP4 e WebM) e una traccia sottotitoli in italiano."
    },
    {
      "section": "6.3",
      "title": "Elementi Interattivi Nativi e Indicatori (<details>, <summary>, <dialog>, <progress>, <meter>)",
      "material": "<details> e <summary> creano un pannello a fisarmonica (accordion) senza\nJavaScript. <dialog> crea finestre modali native. <progress> mostra l'avanzamento di un'attività; \n<meter> misura un valore scalare dentro un intervallo noto (es. spazio disco).\n<details open>\n  <summary>Domanda Frequente: Come funziona?</summary>\n  <p>Funziona nativamente in HTML5 senza JavaScript.</p>\n</details>\n<label>Download: <progress value=\"70\" max=\"100\">70%</progress></label>\n<label>Batteria: <meter value=\"0.85\" min=\"0\" max=\"1\" low=\"0.2\" high=\"0.8\" \noptimum=\"1\">85%</meter></label>",
      "exercise": "Crea due FAQ chiuse usando <details> e <summary>, seguite da una barra di avanzamento <progress> al 45% e un misuratore <meter> per lo spazio disco occupato (75 su 100 GB)."
    },
    {
      "section": "6.4",
      "title": "Grafica Vettoriale, Canvas, Template e Attributi Globali/ARIA (<svg>, <canvas>, <template>, data-*, aria-*)",
      "material": "<svg> disegna grafica vettoriale scalabile. <canvas> fornisce un'area bitmap\ndisegnabile via JS. <template> contiene HTML inerte clonabile da JS. Attributi globali: id, class, \ndata-* (dati custom), hidden, contenteditable, tabindex, e attributi aria-* / role per screen\nreader.\n<svg width=\"100\" height=\"100\" viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Cerchio \nblu\">\n  <circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"#2563eb\" />\n</svg>\n<button type=\"button\" data-user-id=\"42\" aria-expanded=\"false\" aria-\ncontrols=\"menu1\">Apri Menu</button>\n<template id=\"riga-template\"><li class=\"voce\"></li></template>",
      "exercise": "Disegna un rettangolo verde 120x60 dentro un tag <svg> accessibile (role=\"img\" e aria- label) e crea un pulsante con due attributi personalizzati data-prodotto-id e data-prezzo."
    }
  ],
  "java": [
    {
      "section": "1.1",
      "title": "Tipi Primitivi (byte, short, int, long, float, double, boolean, char), var e Casting",
      "material": "Java è fortemente tipizzato. Gli 8 tipi primitivi sono allocati sullo stack. La keyword var\n(Java 10+) inferisce il tipo delle variabili locali. Il casting restringente richiede sintassi esplicita (int).\nint intero = 42;\nlong grande = 9_000_000_000L;\ndouble decimale = 19.99;\nint troncato = (int) decimale; // 19\nvar messaggio = \"Inferito come String\";",
      "exercise": "Dichiara una variabile double prezzo = 49.95, convertila in int tramite casting esplicito, usa var per dichiarare una variabile booleana e stampa entrambi i valori."
    },
    {
      "section": "1.2",
      "title": "String, StringBuilder e Text Blocks (\"\"\")",
      "material": "String è immutabile (usare sempre .equals() per confrontare il contenuto, mai ==). \nStringBuilder è mutabile ed efficiente per concatenazioni in ciclo. I Text Blocks \"\"\"...\"\"\"\ngestiscono stringhe multiriga.\nString s1 = \"Java\";\nboolean uguali = s1.equalsIgnoreCase(\"java\"); // true\nStringBuilder sb = new StringBuilder(\"Ciao\").append(\" Mondo\").reverse();\nString json = \"\"\"\n    { \"linguaggio\": \"Java\", \"versione\": 21 }\n    \"\"\";",
      "exercise": "Usa un ciclo for e uno StringBuilder per costruire una stringa contenente i numeri da 1 a 10 separati da virgola, poi confrontala con un'altra stringa usando .equals()."
    },
    {
      "section": "1.3",
      "title": "Condizioni (if/else), Switch Expressions (->, yield) e Pattern Matching",
      "material": "Le moderne Switch Expressions (Java 14+) restituiscono un valore senza break usando\nla freccia -> e supportano il Pattern Matching per tipo (Java 21).\nString giorno = \"SABATO\";\nString tipo = switch (giorno) {\n    case \"SABATO\", \"DOMENICA\" -> \"Weekend\";\n    default -> {\n        System.out.println(\"Giorno feriale\");\n        yield \"Lavorativo\";\n    }\n};",
      "exercise": "Scrivi una switch expression che accetti un codice voto (\"A\", \"B\", \"C\", \"F\") e restituisca la descrizione testuale corrispondente."
    },
    {
      "section": "1.4",
      "title": "Cicli (for, enhanced for-each, while, do-while) e Array (java.util.Arrays)",
      "material": "Gli array hanno dimensione fissa. Il ciclo for (Tipo elem : collezione) scorre\narray e collezioni senza indici. La classe utility Arrays\noffre .sort(), .binarySearch(), .toString(), .copyOf().\nint[] numeri = {40, 10, 30, 20};\njava.util.Arrays.sort(numeri);\nfor (int n : numeri) {\n    System.out.print(n + \" \");\n}",
      "exercise": "Crea un array di 5 numeri interi, ordinalo con Arrays.sort(), calcola la somma usando un ciclo for-each e stampalo come stringa con Arrays.toString()."
    },
    {
      "section": "2.1",
      "title": "Classi, Costruttori, Incapsulamento (private, public, protected) e static",
      "material": "I campi vanno dichiarati private ed esposti tramite metodi getter/setter. this riferisce\nall'istanza corrente; static appartiene alla classe.\npublic class Conto {\n    private double saldo;\n    private static int totaleConti = 0;\n    public Conto(double saldoIniziale) {\n        this.saldo = saldoIniziale;\n        totaleConti++;\n    }\n    public double getSaldo() { return saldo; }\n}",
      "exercise": "Crea una classe Prodotto con campi privati nome e prezzo, costruttore parametrizzato, getter e un setter che impedisca prezzi negativi."
    },
    {
      "section": "2.2",
      "title": "Ereditarietà (extends, super), Polimorfismo (@Override), Classi Astratte e Interfacce",
      "material": "Una classe estende una sola superclasse (extends) ma può implementare infinite\ninterfacce (implements). Dal Java 8 le interfacce supportano metodi default e static.\ninterface Pagabile {\n    void paga(double importo);\n    default String valuta() { return \"EUR\"; }\n}\nclass CartaCredito implements Pagabile {\n    @Override\n    public void paga(double importo) { System.out.println(\"Pagati \" + importo + \" \" + \nvaluta()); }\n}",
      "exercise": "Definisci un'interfaccia Notificabile con metodo invia(String msg) e implementa due classi: EmailService e SmsService."
    },
    {
      "section": "2.3",
      "title": "Record (record), Enum Avanzati e Sealed Classes (sealed / permits)",
      "material": "record (Java 16+) crea classi dati immutabili con costruttore, getter, equals(), \nhashCode() e toString() automatici. sealed limita quali classi possono estendere una gerarchia.\npublic record Punto(double x, double y) {}\npublic sealed interface Esito permits Successo, Errore {}\npublic record Successo(String dati) implements Esito {}\npublic record Errore(int codice) implements Esito {}",
      "exercise": "Crea un record Utente(String username, String email) con un costruttore compatto che validi che email contenga \"@\"."
    },
    {
      "section": "3.1",
      "title": "Generics (<T>, Wildcards ? extends / ? super) e Collections (List, Set, Map, Queue)",
      "material": "ArrayList (lista dinamica), HashSet (elementi unici), HashMap (chiave-valore), \nArrayDeque (coda/pila). List.of() e Map.of() creano collezioni immutabili.\nList<String> nomi = new java.util.ArrayList<>(List.of(\"Anna\", \"Luca\", \"Marco\"));\nMap<String, Integer> eta = new java.util.HashMap<>();\neta.put(\"Anna\", 28);\nint valore = eta.getOrDefault(\"Paolo\", 0);",
      "exercise": "Crea una Map<String, Double> per un listino prezzi, inserisci 3 prodotti, aggiorna un prezzo con .put() e leggi un prodotto inesistente con .getOrDefault()."
    },
    {
      "section": "3.2",
      "title": "Lambda Expressions, Functional Interfaces e Stream API (.filter, .map, .reduce, .collect)",
      "material": "Le Stream API processano collezioni in stile dichiarativo senza mutare i dati originali.\nOperazioni intermedie: filter, map, sorted, distinct. Terminali: toList(), collect(), \nreduce(), count().\nvar numeri = List.of(1, 2, 3, 4, 5, 6);\nvar risultato = numeri.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * 10)\n    .toList(); // [20, 40, 60]",
      "exercise": "Data una lista di stringhe, usa .stream() per filtrare quelle più lunghe di 4 caratteri, convertirle in maiuscolo con String::toUpperCase e raccoglierle con .toList()."
    },
    {
      "section": "3.3",
      "title": "Optional<T> per Evitare NullPointerException",
      "material": "Optional incapsula un valore potenzialmente assente obbligando a gestire il caso vuoto\ntramite .orElse(), .orElseThrow(), .map(), .ifPresent().\njava.util.Optional<String> opt = java.util.Optional.ofNullable(null);\nString finale = opt.map(String::trim).orElse(\"Valore predefinito\");",
      "exercise": "Scrivi un metodo trovaUtente(int id) che restituisca Optional<String> e usa .orElseThrow() per lanciare un'eccezione se l'ID non esiste."
    },
    {
      "section": "4.1",
      "title": "Eccezioni (try-catch-finally, try-with-resources, throw, throws)",
      "material": "Il costrutto try (Risorsa r = ...) chiude automaticamente qualsiasi oggetto che\nimplementi AutoCloseable.\ntry (var scanner = new java.util.Scanner(\"10 20\")) {\n    System.out.println(scanner.nextInt() + scanner.nextInt());\n} catch (Exception e) {\n    System.err.println(\"Errore lettura: \" + e.getMessage());\n}",
      "exercise": "Crea una classe eccezione personalizzata SaldoInsufficienteException extends Exception e lanciala in un metodo preleva(double importo) gestendola con try-catch."
    },
    {
      "section": "4.2",
      "title": "File I/O Moderno (java.nio.file.Files e Path) e Virtual Threads (Java 21)",
      "material": "Files.writeString() e Files.readString() leggono e scrivono file in una sola\nriga. Executors.newVirtualThreadPerTaskExecutor() esegue migliaia di task concorrenti\nleggeri.\nimport java.nio.file.*;\nPath file = Path.of(\"note.txt\");\nFiles.writeString(file, \"Contenuto salvato con NIO.2\");\nString testo = Files.readString(file);\ntry (var executor = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {\n    executor.submit(() -> System.out.println(\"Eseguito su Virtual Thread\"));\n}",
      "exercise": "Usa Path.of() e Files.writeString() per salvare un elenco di 3 righe su file, rileggilo con Files.readAllLines() e stampa ogni riga."
    }
  ],
  "javascript": [
    {
      "section": "1.1",
      "title": "Dichiarazioni (let, const) e Tipi Primitivi (string, number, bigint, boolean, undefined, null, symbol)",
      "material": "const dichiara riferimenti non riassegnabili (default consigliato); let dichiara variabili\nmutabili con scope di blocco. typeof verifica il tipo (nota storica: typeof null === \"object\").\nconst PI = 3.14159;\nlet punteggio = 0;\nconst idGrande = 9007199254740991n; // BigInt\nconsole.log(typeof PI, typeof idGrande);",
      "exercise": "Dichiara una costante TASSA = 0.22 e una variabile totale; aggiorna totale applicando la tassa e verifica i tipi con typeof."
    },
    {
      "section": "1.2",
      "title": "Operatori Moderni (===, ??, ?., &&, ||, Ternario)",
      "material": "=== confronta valore e tipo senza coercizione. Nullish Coalescing (??) restituisce il valore\na destra solo se a sinistra c'è null o undefined. Optional Chaining (?.) accede a proprietà annidate\nsenza lanciare errori se un nodo è nullo.\nconst utente = { profilo: null };\nconst citta = utente?.profilo?.citta ?? \"Città non inserita\";\nconst stato = (18 >= 18) ? \"Attivo\" : \"Bloccato\";",
      "exercise": "Dato un oggetto config = { porta: 0 }, usa ?? per impostare un fallback a 8080 mantenendo valido lo 0, e usa ?. per leggere config?.db?.host senza errori."
    },
    {
      "section": "1.3",
      "title": "Template Literals e Metodi delle Stringhe",
      "material": "I backtick `...` permettono interpolazione con ${espressione} e stringhe multiriga.\nMetodi principali:\n.trim(), .slice(), .includes(), .startsWith(), .endsWith(), .replaceAll(), .split(),.padStart().\nconst codice = \"42\".padStart(5, \"0\"); // \"00042\"\nconst msg = `Codice ordine: ${codice} - Stato: ${\"ok\".toUpperCase()}`;\nconst parole = \"uno,due,tre\".split(\",\");",
      "exercise": "Data la stringa \" JavaScript è potente \", rimuovi gli spazi esterni, sostituisci tutte le lettere \"e\" con \"3\" usando .replaceAll() e verifica se contiene \"pot3nt3\"."
    },
    {
      "section": "2.1",
      "title": "Condizioni (if/else if/else, switch) e Cicli (for, while, do...while, for...of, for...in)",
      "material": "for...of itera sui valori di array, stringhe, Map e Set. for...in itera sulle chiavi\nenumerabili di un oggetto. switch confronta casi multipli con === (ricorda break).\nconst frutti = [\"Mela\", \"Pera\"];\nfor (const frutto of frutti) { console.log(frutto); }\nconst auto = { marca: \"Alfa\", anno: 2024 };\nfor (const chiave in auto) { console.log(chiave, auto[chiave]); }",
      "exercise": "Usa for...of per sommare tutti i numeri in un array e un costrutto switch per tradurre i codici \"IT\", \"EN\", \"ES\" nei rispettivi nomi di lingua."
    },
    {
      "section": "2.2",
      "title": "Funzioni, Arrow Functions (=>), Parametri Default, Rest (...args) e Closure",
      "material": "Le arrow function hanno sintassi compatta e non creano un proprio this. Il parametro\nrest ...numeri raccoglie argomenti infiniti in un array. Una closure è una funzione che ricorda lo scope\nlessicale in cui è stata creata.\nconst somma = (base = 0, ...numeri) => numeri.reduce((acc, n) => acc + n, base);\nfunction creaContatore() {\n  let count = 0;\n  return () => ++count; // Closure su 'count'\n}\nconst inc = creaContatore(); // inc() -> 1, inc() -> 2",
      "exercise": "Scrivi una funzione creaMoltiplicatore(fattore) che restituisca una arrow function (closure) in grado di moltiplicare qualsiasi numero passato per fattore."
    },
    {
      "section": "3.1",
      "title": "Tutti i Metodi degli Array (.map, .filter, .reduce, .find, .some, .every, .sort, .flatMap)",
      "material": ".map() trasforma; .filter() filtra; .reduce((acc, cur) => ..., init)\naggrega; .find() / .findIndex() cercano il primo match; .some() / .every() restituiscono\nbooleani; .toSorted() (ES2023) ordina senza mutare l'array originale.\nconst prodotti = [{ nome: \"PC\", prezzo: 900 }, { nome: \"Mouse\", prezzo: 25 }];\nconst costosi = prodotti.filter(p => p.prezzo > 100).map(p => p.nome);\nconst totale = prodotti.reduce((somma, p) => somma + p.prezzo, 0);\nconst ordinati = prodotti.toSorted((a, b) => a.prezzo - b.prezzo);",
      "exercise": "Dato const voti = [18, 24, 30, 15, 28], filtra i voti sufficienti (>=18), calcola la loro media con .reduce() e verifica con .some() se c'è almeno un 30."
    },
    {
      "section": "3.2",
      "title": "Oggetti, Destructuring, Spread Operator (...) e Metodi Object.*",
      "material": "Il destructuring estrae proprietà o elementi in variabili. Lo spread ... clona o fonde array/\noggetti. Metodi statici: Object.keys(), Object.values(), Object.entries(), \nObject.fromEntries(), Object.groupBy() (ES2024).\nconst user = { id: 1, nome: \"Elena\", ruolo: \"Admin\" };\nconst { nome, ...resto } = user;\nconst aggiornato = { ...user, ruolo: \"SuperAdmin\" };\nconst raggruppati = Object.groupBy([1, 2, 3, 4], n => n % 2 === 0 ? \"pari\" : \n\"dispari\");",
      "exercise": "Estrai con destructuring titolo e autore (rinominandola in scrittore) da un oggetto libro, poi crea una copia dell'oggetto aggiungendo la proprietà letto: true tramite spread."
    },
    {
      "section": "3.3",
      "title": "Map, Set e JSON (JSON.stringify, JSON.parse)",
      "material": "Set memorizza valori unici (.add, .has, .delete). Map associa chiavi di qualsiasi tipo\na valori (.set, .get, .has). JSON serializza e deserializza oggetti.\nconst unici = [...new Set([1, 2, 2, 3, 3])]; // [1, 2, 3]\nconst cache = new Map();\ncache.set(\"token\", \"xyz123\");\nconst jsonStr = JSON.stringify({ unici, token: cache.get(\"token\") });",
      "exercise": "Rimuovi i duplicati da un array di email usando new Set(), converti il risultato in stringa JSON e poi riconvertilo in oggetto con JSON.parse()."
    },
    {
      "section": "3.4",
      "title": "Classi ES6+, Ereditarietà (extends, super), Campi Privati (#) e Getters/Setters",
      "material": "class definisce blueprint per oggetti. Il prefisso # rende campi e metodi realmente\nprivati. static definisce metodi sulla classe stessa.\nclass ContoBancario {\n  #saldo = 0;\n  constructor(iniziale) { this.#saldo = iniziale; }\n  deposita(importo) { if (importo > 0) this.#saldo += importo; }\n  get saldo() { return this.#saldo; }\n}\nclass ContoPremium extends ContoBancario {\n  constructor(iniziale, bonus) { super(iniziale + bonus); }\n}",
      "exercise": "Crea una classe Rettangolo con campi privati #base e #altezza, un getter area e una sottoclasse Quadrato che chiami super(lato, lato)."
    },
    {
      "section": "4.1",
      "title": "Gestione Errori (try, catch, finally, throw) e Promise (all, race, allSettled)",
      "material": "try/catch/finally intercetta errori sincroni e asincroni. Promise.all() attende\ntutte le promise (fallisce al primo errore); Promise.allSettled() attende tutte restituendo esito e\nvalore/errore di ciascuna.\nfunction dividi(a, b) {\n  if (b === 0) throw new Error(\"Divisione per zero\");\n  return a / b;\n}\ntry { console.log(dividi(10, 0)); }\ncatch (err) { console.error(err.message); }",
      "exercise": "Scrivi una funzione validaEta(n) che lanci un RangeError se n < 0, e gestisci la chiamata con try/catch/finally."
    },
    {
      "section": "4.2",
      "title": "Async / Await e Fetch API",
      "material": "Una funzione async restituisce sempre una Promise. await sospende l'esecuzione fino\nalla risoluzione della Promise. Con fetch() è buona norma verificare sempre response.ok.\nasync function caricaDati(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  } catch (e) {\n    console.error(\"Errore rete:\", e);\n  }\n}",
      "exercise": "Scrivi una funzione asincrona inviaForm(dati) che esegua una fetch con metodo POST, header \"Content-Type\": \"application/json\", body serializzato e controllo res.ok."
    },
    {
      "section": "4.3",
      "title": "Manipolazione DOM, Eventi, Delegation e LocalStorage",
      "material": "querySelector / querySelectorAll selezionano elementi CSS. \nclassList.toggle() gestisce classi. addEventListener() ascolta eventi (click, submit, input).\nL 'event delegation sfrutta e.target.closest() sul contenitore padre.\nconst lista = document.querySelector(\"#todo-list\");\nlista?.addEventListener(\"click\", (e) => {\n  const btn = e.target.closest(\".btn-elimina\");\n  if (btn) btn.parentElement.remove();\n});\nlocalStorage.setItem(\"tema\", \"dark\");\nconst tema = localStorage.getItem(\"tema\");",
      "exercise": "Intercetta l'evento submit di un form, previeni il ricaricamento pagina con e.preventDefault(), leggi il valore di un input, creane un <li> con document.createElement() e salvalo in localStorage."
    },
    {
      "section": "4.4",
      "title": "Moduli ES (export, export default, import)",
      "material": "Permettono di dividere il codice in file riutilizzabili con scope isolato (attivi con <script\ntype=\"module\">).\n// math.js\nexport const IVA = 0.22;\nexport default function calcolaNetto(lordo) { return lordo / (1 + IVA); }\n// app.js\nimport calcolaNetto, { IVA } from \"./math.js\";",
      "exercise": "Crea due moduli simulati: validatori.js con due export nominali (isEmail, isNotEmpty) e un export default, e main.js che li importi entrambi."
    }
  ],
  "julia": [
    {
      "section": "1.1",
      "title": "Variabili, Tipi Numerici, Interpolazione Stringhe ($) e Operatori Matematici",
      "material": "Julia compila Just-In-Time (JIT tramite LLVM) raggiungendo velocità vicine al C. Supporta\nsimboli matematici Unicode (es. π, √), moltiplicazione implicita (2x) e interpolazione con $.\nx = 5\nrisultato = 2x^2 + 3x + 1\nnome::String = \"Julia\"\nprintln(\"Linguaggio: $nome | Calcolo: $(risultato * π)\")",
      "exercise": "Dichiara due variabili raggio::Float64 = 3.5 e calcola circonferenza e area usando la costante π e l'operatore potenza ^, stampando il risultato con interpolazione $."
    },
    {
      "section": "1.2",
      "title": "Condizioni (if / elseif / else / end), Cortocircuito (&&, ||) e Cicli (for, while, Comprehensions)",
      "material": "I blocchi terminano con end e restituiscono un valore. Gli indici partono da 1. I cicli for\nsupportano range inclusivi 1:10 o con passo 1:2:10 e iterazione simultanea con zip() ed \nenumerate().\nvoto = 88\nesito = voto >= 90 ? \"Eccellente\" : (voto >= 60 ? \"Superato\" : \"Respinto\")\nquadrati_pari = [i^2 for i in 1:10 if iseven(i)]\nfor (idx, val) in enumerate(quadrati_pari)\n    println(\"Elemento $idx: $val\")\nend",
      "exercise": "Usa una List Comprehension [x^3 for x in 1:15 if x % 3 == 0] per generare i cubi dei multipli di 3 da 1 a 15."
    },
    {
      "section": "2.1",
      "title": "Array 1-Based, Matrici e Dot-Syntax Broadcasting (.+, .*, f.(x))",
      "material": "In Julia aggiungere un punto . prima di un operatore o dopo il nome di una funzione\n(sin.(v)) applica l'operazione elemento per elemento (broadcasting) fondendo i cicli in un'unica\npassata ad altissime prestazioni senza allocazioni intermedie.\nv = [1.0, 2.0, 3.0, 4.0]\ntrasformato = @. 2 * v^2 + sin(v) # @. applica il punto a tutta l'espressione\nmatrice = [1 2 3; 4 5 6] # Matrice 2x3 (column-major)\ntrasposta = matrice'",
      "exercise": "Dato il vettore prezzi = [10.0, 25.0, 50.0], usa il broadcasting con dot-syntax (o macro @.) per applicare uno sconto del 15% e aggiungere 2 euro di spedizione a ogni elemento."
    },
    {
      "section": "2.2",
      "title": "Tuple, NamedTuple, Dict e Set",
      "material": "Le NamedTuple sono strutture immutabili ultra-veloci allocate sullo stack, ideali per\nconfigurazioni e record leggeri.\nconfig = (host = \"localhost\", porta = 8080, attivo = true)\nprintln(config.host)\ndizionario = Dict(\"IT\" => \"Roma\", \"FR\" => \"Parigi\")\ncitta = get(dizionario, \"ES\", \"Non presente\")",
      "exercise": "Crea un Dict{String, Float64} con 3 prodotti e relativi prezzi, aggiungi un quarto prodotto e calcola la somma di tutti i valori con sum(values(dizionario))."
    },
    {
      "section": "3.1",
      "title": "Funzioni (Classiche, One-Line, Mutanti con !) e Multiple Dispatch",
      "material": "Il Multiple Dispatch è il paradigma centrale di Julia: la funzione sceglie quale metodo\neseguire a runtime in base ai tipi di tutti gli argomenti passati. Per convenzione, le funzioni che\nmodificano gli argomenti terminano con ! (es. push!, sort!).\narea(r::Float64) = π * r^2\narea(b::Float64, h::Float64) = b * h\nfunction normalizza!(vettore::Vector{Float64})\n    m = maximum(vettore)\n    vettore ./= m\n    return vettore\nend",
      "exercise": "Definisci due metodi della stessa funzione descrivi(x) usando il Multiple Dispatch: uno specializzato per x::Int e uno per x::String."
    },
    {
      "section": "3.2",
      "title": "Tipi Compositi (struct, mutable struct), Parametric Types {T} e Macro (@time, @threads)",
      "material": "Le struct sono immutabili per default per massimizzare le ottimizzazioni del\ncompilatore. I tipi parametrici struct Punto{T<:Real} generano codice specializzato per ogni tipo\nnumerico.\nstruct Punto{T<:Real}\n    x::T\n    y::T\nend\ndistanza_origine(p::Punto) = √(p.x^2 + p.y^2)\np1 = Punto(3.0, 4.0)\n@time println(\"Distanza: \", distanza_origine(p1))",
      "exercise": "Definisci una struct Rettangolo{T<:Real} con campi base::T e altezza::T e scrivi una funzione perimetro(r::Rettangolo)."
    }
  ],
  "kotlin": [
    {
      "section": "1.1",
      "title": "Variabili (val vs var), Costanti (const val), Tipi Base e String Templates",
      "material": "val dichiara riferimenti immutabili (preferito); var variabili mutabili. Le stringhe\nsupportano interpolazione diretta con $variabile o ${espressione}.\nconst val MAX_TENTATIVI = 3\nval nome: String = \"Elena\"\nvar punteggio = 10\nprintln(\"Utente: $nome, Punti raddoppiati: ${punteggio * 2}\")",
      "exercise": "Dichiara una val per il prezzo base e una var per la quantità, poi stampa il totale calcolato dentro un String Template ${...}."
    },
    {
      "section": "1.2",
      "title": "Null Safety Completa (Tipo?, Safe Call ?., Elvis Operator ?:, Safe Cast as?)",
      "material": "Kotlin distingue a livello di tipo tra riferimenti non-null (String) e nullable (String?),\neliminando i NullPointerException. L 'operatore Elvis ?: fornisce un fallback se l'espressione a\nsinistra è null.\nval email: String? = null\nval dominio = email?.substringAfter(\"@\") ?: \"nessun-dominio.it\"\nemail?.let { println(\"Invio a $it\") } // Eseguito solo se non null",
      "exercise": "Data una variabile val citta: String? = null, usa ?. e ?: per ottenere la lunghezza della stringa in maiuscolo oppure 0 come valore predefinito."
    },
    {
      "section": "1.3",
      "title": "Espressioni if/else, when Avanazato e Cicli con Range (.., until, downTo, step)",
      "material": "if e when restituiscono valori. when sostituisce lo switch supportando intervalli (in\n1..10), controlli di tipo (is String) e condizioni arbitrarie.\nval voto = 28\nval giudizio = when (voto) {\n    in 18..23 -> \"Sufficiente\"\n    in 24..29 -> \"Buono\"\n    30 -> \"Eccellente\"\n    else -> \"Insufficiente\"\n}\nfor (i in 10 downTo 2 step 2) { print(\"$i \") }",
      "exercise": "Scrivi un'espressione when che classifichi un oggetto x: Any verificando se is Int, is String (stampando la lunghezza grazie allo Smart Cast) o else."
    },
    {
      "section": "2.1",
      "title": "Funzioni Single-Expression, Default/Named Arguments ed Extension Functions",
      "material": "Le Extension Functions aggiungono nuovi metodi a classi esistenti senza ereditarietà\n(fun Tipo.nuovoMetodo()).\nfun String.isEmailValida(): Boolean = this.contains(\"@\") && this.contains(\".\")\nfun creaUtente(nome: String, ruolo: String = \"User\", attivo: Boolean = true) =\n    \"$nome [$ruolo] - Attivo: $attivo\"\nval ok = \"test@dominio.it\".isEmailValida()\nval info = creaUtente(nome = \"Marco\", attivo = false)",
      "exercise": "Scrivi un'extension function Double.conIva(aliquota: Double = 0.22): Double che restituisca il prezzo maggiorato dell'IVA."
    },
    {
      "section": "2.2",
      "title": "Scope Functions (let, apply, run, also, with)",
      "material": "Eseguono un blocco di codice nel contesto di un oggetto: apply configura l'oggetto\n(this) e restituisce l'oggetto stesso; let trasforma un valore (it) ed è ideale con ?.; also esegue\neffetti collaterali (es. logging).\ndata class Config(var host: String = \"\", var porta: Int = 80)\nval cfg = Config().apply {\n    host = \"localhost\"\n    porta = 8080\n}.also { println(\"Config creata: $it\") }",
      "exercise": "Usa StringBuilder().apply { ... }.toString() per costruire una stringa multiriga aggiungendo 3 righe con appendLine()."
    },
    {
      "section": "2.3",
      "title": "Data Class, Sealed Class / Sealed Interface e Object (Singleton)",
      "material": "data class genera automaticamente equals(), hashCode(), toString(), copy()\ne destructuring. sealed interface crea gerarchie chiuse per gestire stati UI o esiti di rete con when\nesaustivo.\ndata class Prodotto(val id: Int, val nome: String, val prezzo: Double)\nval p1 = Prodotto(1, \"Laptop\", 999.0)\nval p2 = p1.copy(prezzo = 899.0)\nsealed interface Risultato {\n    data class Successo(val dati: String) : Risultato\n    data class Errore(val msg: String) : Risultato\n    data object Caricamento : Risultato\n}",
      "exercise": "Definisci una sealed interface StatoPagamento con InCorso, Completato(val ricevuta: String) e Fallito(val motivo: String), e gestiscila con un when senza ramo else."
    },
    {
      "section": "3.1",
      "title": "Collezioni Immutabili/Mutabili, Operazioni Funzionali e Sequence (Lazy)",
      "material": "listOf(), setOf(), mapOf() sono read-only; mutableListOf() consente\nmodifiche. Per pipeline su grandi collezioni si usa .asSequence() per valutazione lazy senza liste\nintermedie.\nval numeri = listOf(1, 2, 3, 4, 5, 6)\nval risultato = numeri.asSequence()\n    .filter { it % 2 == 0 }\n    .map { it * 10 }\n    .toList() // [20, 40, 60]\nval mappa = mapOf(\"IT\" to \"Italia\", \"FR\" to \"Francia\")",
      "exercise": "Data una lista di Prodotto, usa .filter(), .sortedByDescending { it.prezzo } e .associateBy { it.id } per ottenere una mappa indicizzata per ID."
    },
    {
      "section": "3.2",
      "title": "Generics con inline reified e Programmazione Asincrona con Coroutines (suspend, async, Flow)",
      "material": "inline fun <reified T> permette di ispezionare il tipo generico T::class a\nruntime (superando la type erasure JVM). Le suspend function eseguono codice asincrono sequenziale\nsenza callback.\nimport kotlinx.coroutines.*\ninline fun <reified T> filtraPerTipo(lista: List<Any>): List<T> =\n    lista.filterIsInstance<T>()\nsuspend fun caricaProfilo(): String {\n    delay(300L) // Sospende senza bloccare il thread\n    return \"Profilo Utente\"\n}",
      "exercise": "Scrivi una funzione suspend fun calcolaTotaleAsync() che usi coroutineScope e due chiamate parallele async { ... } sommandone i risultati con .await()."
    }
  ],
  "lua": [
    {
      "section": "1.1",
      "title": "Variabili (local vs Globali), Tipi Base e Operatori (#, .., ~=, and/or)",
      "material": "In Lua le variabili sono globali per default: usare sempre local per prestazioni e pulizia.\nSolo false e nil sono falsy (0 e \"\" sono truthy). # calcola la lunghezza, .. concatena stringhe e ~=\nsignifica \"diverso da\".\nlocal nome = \"Lua\"\nlocal versione = 5.4\nlocal titolo = nome .. \" \" .. tostring(versione)\nprint(titolo, \"Lunghezza:\", #titolo)\nlocal porta = config_porta or 8080 -- Idioma per valore di default",
      "exercise": "Dichiara due variabili locali prezzo = 40 e sconto = nil, usa l'idioma or per assegnare 0 se sconto è nil, e stampa una frase concatenata con ..."
    },
    {
      "section": "1.2",
      "title": "Condizioni (if / elseif / else / end) e Cicli (for numerico, while, repeat-until)",
      "material": "I blocchi terminano sempre con end (tranne repeat ... until condizione che\ntermina quando la condizione diventa vera). Il ciclo for i = inizio, fine, passo ha estremi\ninclusi.\nlocal voto = 85\nif voto >= 90 then\n    print(\"Ottimo\")\nelseif voto >= 60 then\n    print(\"Sufficiente\")\nelse\n    print(\"Insufficiente\")\nend\nfor i = 10, 2, -2 do\n    io.write(i .. \" \")\nend",
      "exercise": "Usa un ciclo repeat ... until per sommare i numeri da 1 a 20 finché il contatore supera 20, stampando il totale finale."
    },
    {
      "section": "2.1",
      "title": "Tables Universali (Array 1-based, Dizionari) e Iterazione con ipairs / pairs",
      "material": "La table è l'unica struttura dati composta di Lua: funge da array (con indici che partono\nda 1), mappa chiave-valore e oggetto. ipairs() itera sulle chiavi numeriche sequenziali; pairs() su\ntutte le chiavi.\nlocal frutti = { \"mela\", \"pera\", \"banana\" }\ntable.insert(frutti, \"kiwi\")\nfor i, v in ipairs(frutti) do\n    print(i, v)\nend\nlocal utente = { nome = \"Luca\", ruolo = \"Admin\", attivo = true }\nfor k, v in pairs(utente) do\n    print(k .. \" = \" .. tostring(v))\nend",
      "exercise": "Crea una table carrello con 3 prodotti (chiave = nome prodotto, valore = prezzo) e usa un ciclo pairs() per calcolare la spesa totale."
    },
    {
      "section": "2.2",
      "title": "Funzioni, Ritorni Multipli, Variadic (...) e Closure",
      "material": "Le funzioni sono valori di prima classe e possono restituire più valori\ncontemporaneamente separati da virgola.\nlocal function min_max(lista)\n    local min_v, max_v = lista[1], lista[1]\n    for _, v in ipairs(lista) do\n        if v < min_v then min_v = v end\n        if v > max_v then max_v = v end\n    end\n    return min_v, max_v\nend\nlocal minimo, massimo = min_max({ 14, 3, 29, 8 })\nprint(\"Min:\", minimo, \"Max:\", massimo)",
      "exercise": "Scrivi una funzione variadica somma(...) che raccolga gli argomenti in una table local args = {...} e restituisca sia la somma sia il numero di elementi passati."
    },
    {
      "section": "3.1",
      "title": "Metatables, Metamethods (__index, __add) e Programmazione a Oggetti con Operatore :",
      "material": "Le Metatables permettono di ridefinire operatori (es. __add per +) e implementare classi\ned ereditarietà tramite __index. La sintassi obj:metodo() passa automaticamente obj come primo\nparametro self.\nlocal Conto = {}\nConto.__index = Conto\nfunction Conto:new(titolare, saldo)\n    return setmetatable({ titolare = titolare, saldo = saldo or 0 }, self)\nend\nfunction Conto:deposita(importo)\n    self.saldo = self.saldo + importo\nend\nlocal c = Conto:new(\"Elena\", 100)\nc:deposita(50)\nprint(c.titolare, c.saldo)",
      "exercise": "Crea una classe Lua Rettangolo usando __index con costruttore Rettangolo:new(base, altezza) e metodo Rettangolo:area()."
    },
    {
      "section": "3.2",
      "title": "Gestione Errori (pcall, xpcall, error) e Coroutines (create, resume, yield)",
      "material": "pcall(fn, ...) (protected call) esegue una funzione in modalità protetta catturando\neventuali errori senza far crashare lo script. Le Coroutines implementano il multitasking cooperativo\nsospendibile.\nlocal function rischiosa(x)\n    if x == 0 then error(\"Divisione per zero!\") end\n    return 100 / x\nend\nlocal ok, risultato = pcall(rischiosa, 0)\nif not ok then print(\"Errore intercettato:\", risultato) end\nlocal co = coroutine.create(function()\n    for i = 1, 3 do coroutine.yield(i * 10) end\nend)\nprint(coroutine.resume(co)) -- true 10\nprint(coroutine.resume(co)) -- true 20",
      "exercise": "Scrivi una coroutine che generi 3 messaggi di stato tramite coroutine.yield() e consumali in un ciclo while coroutine.status(co) ~= \"dead\"."
    }
  ],
  "perl": [
    {
      "section": "1.1",
      "title": "Modern Perl (use v5.38), Sigilli ($, @, %) e Operatori Numerici vs Stringa",
      "material": "In Perl il sigillo indica cosa si sta accedendo: $ per scalari (singoli valori), @ per array, %\nper hash. Perl distingue gli operatori di confronto numerici (==, !=, <, >) da quelli testuali (eq, ne,\nlt, gt). L 'operatore // (defined-or) restituisce il valore di destra se quello di sinistra è undef.\nuse v5.38;\nmy $nome = \"Perl\";\nmy $versione = 5.38;\nmy $porta = $ENV{PORT} // 8080;\nmy @linguaggi = (\"Perl\", \"Python\", \"Rust\");\nmy %config = (host => \"localhost\", attivo => 1);\nsay \"Primo: $linguaggi[0], Host: $config{host}, Porta: $porta\";",
      "exercise": "Dichiara un array @prezzi = (10, 25, 40) e un hash %utente = (nome => \"Sara\", ruolo => undef), usa // per stampare \"Guest\" se il ruolo è undef e confronta due stringhe con eq."
    },
    {
      "section": "1.2",
      "title": "Controllo di Flusso (if/elsif/else, unless, Modificatori Postfix) e Cicli (foreach, while, next, last)",
      "material": "unless (cond) equivale a if (!cond). Perl consente di scrivere if, unless e for\ndopo l'istruzione (statement modifiers). Nei cicli, next equivale a continue e last equivale a break.\nuse v5.38;\nmy $saldo = 150;\nsay \"Saldo positivo\" if $saldo > 0;\nsay \"Fondi insufficienti\" unless $saldo >= 10;\nfor my $n (1..10) {\n    next if $n % 2 == 0; # Salta i pari\n    last if $n > 7;      # Esce dal ciclo\n    say \"Dispari: $n\";\n}",
      "exercise": "Usa un ciclo foreach my $k (sort keys %hash) su un hash di 3 prodotti/prezzi per stampare ogni chiave e valore in ordine alfabetico."
    },
    {
      "section": "2.1",
      "title": "Espressioni Regolari Nativa (=~, !~, m//, s///g, Catture $1/$2)",
      "material": "Perl è il riferimento storico per le Regex. =~ applica il pattern; i modificatori /i (case-\ninsensitive), /g (globale), /x (commenti e spazi leggibili) potenziano la leggibilità.\nuse v5.38;\nmy $log = \"2026-12-06 ERROR [AuthService]: Login fallito per utente=admin\";\nif ($log =~ /^(\\d{4}-\\d{2}-\\d{2})\\s+(ERROR|WARN)\\s+\\[(\\w+)\\]:\\s+(.+)$/) {\n    say \"Data: $1 | Livello: $2 | Modulo: $3 | Messaggio: $4\";\n}\nmy $testo = \"ciao   mondo   perl\";\n$testo =~ s/\\s+/ /g; # Normalizza spazi multipli",
      "exercise": "Data una stringa \"Ordine #4592 - Totale: 129.50 EUR\", scrivi una regex con gruppi di cattura per estrarre in $1 il numero d'ordine e in $2 l'importo numerico."
    },
    {
      "section": "2.2",
      "title": "Funzioni Funzionali (map, grep, sort) e Subroutine con Firme Moderne",
      "material": "grep { cond } @lista filtra gli elementi (come filter); map { trasf } @lista\nli trasforma. Con use v5.38; le subroutine supportano firme formali pulite al posto dell'unpacking\nmanuale di @_.\nuse v5.38;\nsub calcola_sconto($prezzo, $perc = 10) {\n    return $prezzo * (1 - $perc / 100);\n}\nmy @numeri = (1..10);\nmy @quadrati_pari = map { $_ ** 2 } grep { $_ % 2 == 0 } @numeri;\nsay join(\", \", @quadrati_pari);",
      "exercise": "Scrivi una subroutine filtra_e_formatta($soglia, @valori) che usi grep per tenere i valori maggiori di $soglia e map per formattarli con sprintf(\"%.2f\", $_)."
    },
    {
      "section": "3.1",
      "title": "Riferimenti (\\, ->, Array/Hash Annidati) e File I/O a 3 Argomenti",
      "material": "Poiché array e hash Perl sono piatti, per creare strutture annidate (Array di Hash) si\nusano i riferimenti ([...] e {...}) acceduti con la freccia ->. Per i file usare sempre open my $fh,\n'<:encoding(UTF-8)', $file.\nuse v5.38;\nmy $utenti = [\n    { id => 1, nome => \"Elena\", skills => [\"Perl\", \"SQL\"] },\n    { id => 2, nome => \"Marco\", skills => [\"Linux\", \"Bash\"] },\n];\nsay $utenti->[0]{skills}[1]; # \"SQL\"\nopen my $out, '>:encoding(UTF-8)', 'report.txt' or die \"Errore apertura: $!\";\nsay {$out} \"Report generato correttamente\";\nclose $out;",
      "exercise": "Costruisci un riferimento ad array di hash con 3 libri (titolo, autore, anno) e stampa con un ciclo for my $libro (@$libri) solo quelli pubblicati dopo il 2020."
    },
    {
      "section": "3.2",
      "title": "Programmazione a Oggetti Nativa Moderna (class, field, method — Perl 5.38+)",
      "material": "Dalla versione 5.38 Perl introduce una sintassi OOP nativa pulita e sicura con class, \nfield (incapsulato per default, con opzioni :param, :reader, :writer) e method (con $self\nautomatico).\nuse v5.38;\nuse experimental 'class';\nclass ContoBancario {\n    field $titolare :param :reader;\n    field $saldo    :param :reader = 0;\n    method deposita($importo) {\n        die \"Importo non valido\" if $importo <= 0;\n        $saldo += $importo;\n    }\n}\nmy $conto = ContoBancario->new(titolare => \"Luca\", saldo => 100);\n$conto->deposita(50);\nsay $conto->titolare . \": \" . $conto->saldo;",
      "exercise": "Definisci una class Prodotto con field $nome :param :reader, field $prezzo :param :reader e un method applica_iva($aliquota = 0.22) che restituisca il prezzo ivato."
    }
  ],
  "php": [
    {
      "section": "1.1",
      "title": "Tag PHP, Strict Types (declare(strict_types=1)), Variabili ($) e Costanti (const)",
      "material": "Tutto il codice PHP sta dentro <?php ... ?>. declare(strict_types=1); disattiva\nla conversione automatica dei tipi nelle funzioni (consigliato in ogni file moderno). Le variabili iniziano\ncon $.\n<?php\ndeclare(strict_types=1);\nconst TASSA_IVA = 0.22;\n$prezzoNetto = 100.0;\n$isAttivo = true;\necho \"Totale: \" . ($prezzoNetto * (1 + TASSA_IVA));",
      "exercise": "Attiva strict_types=1, definisci una costante SCONTO_MAX = 0.30 e una variabile $importo, e stampa il valore scontato usando echo."
    },
    {
      "section": "1.2",
      "title": "Operatori Moderni (===, ??, ??=, ?->, <=> Spaceship)",
      "material": "=== confronta valore e tipo. Null Coalescing (??) restituisce il valore a destra se nullo; ??\n= assegna solo se nullo. Nullsafe operator (?->) chiama metodi su oggetti potenzialmente null.\nSpaceship (<=>) restituisce -1, 0, 1.\n$nome = $_GET['nome'] ?? 'Ospite';\n$dati['visite'] ??= 0;\n$citta = $utente?->getIndirizzo()?->citta ?? 'N/D';\necho 10 <=> 20; // -1",
      "exercise": "Usa ??= per inizializzare a 1 la chiave 'tentativi' di un array $sessione se non esiste, e usa ?-> per leggere $ordine?->cliente?->email con fallback \"nessuna\"."
    },
    {
      "section": "1.3",
      "title": "Stringhe, Interpolazione, Heredoc e Funzioni Stringa (PHP 8+)",
      "material": "Le virgolette doppie \"...\" interpolano variabili (\"Ciao {$nome}\"). Funzioni moderne\nPHP 8: str_contains(), str_starts_with(), str_ends_with(), oltre a trim(), explode(), \nimplode(), str_replace(), mb_strlen().\n$testo = \"  Framework Laravel 11  \";\n$pulito = trim($testo);\n$haLaravel = str_contains($pulito, \"Laravel\"); // true\n$parole = explode(\" \", $pulito);\n$unito = implode(\"-\", $parole); // \"Framework-Laravel-11\"",
      "exercise": "Data la stringa \" fattura_2026_001.pdf \", rimuovi gli spazi con trim(), verifica con str_ends_with() che termini con \".pdf\" e dividila in array usando explode(\"_\", ...)."
    },
    {
      "section": "2.1",
      "title": "Condizioni (if/elseif/else) ed Espressione match (PHP 8+)",
      "material": "A differenza di switch, match usa il confronto stretto (===), non richiede break,\nrestituisce direttamente un valore e supporta condizioni multiple separate da virgola.\n$codice = 404;\n$messaggio = match ($codice) {\n    200, 201 => \"Successo\",\n    400, 404 => \"Errore Client\",\n    500 => \"Errore Server\",\n    default => \"Stato Sconosciuto\",\n};",
      "exercise": "Scrivi un'espressione match che valuti una variabile $ruolo ('admin', 'editor', 'user') e restituisca il livello di permessi corrispondente."
    },
    {
      "section": "2.2",
      "title": "Cicli (foreach, for, while, do-while)",
      "material": "foreach ($array as $chiave => $valore) è il ciclo principale in PHP per\nscorrere sia array indicizzati che associativi.\n$listino = [\"Pane\" => 1.50, \"Latte\" => 1.20, \"Caffè\" => 3.80];\nforeach ($listino as $prodotto => $prezzo) {\n    echo \"{$prodotto}: \" . number_format($prezzo, 2) . \" EUR\n\";\n}",
      "exercise": "Crea un array associativo con 4 città e relative temperature, poi usa foreach per stampare solo le città con temperatura superiore a 20 gradi."
    },
    {
      "section": "2.3",
      "title": "Array, Destructuring e Funzioni Array (array_map, array_filter, array_reduce, array_column)",
      "material": "Gli array in PHP sono mappe ordinate versatili. Supportano lo spread operator [...$a,\n...$b] e il destructuring [$primo, $secondo] = $arr.\n$utenti = [\n    ['id' => 1, 'nome' => 'Anna', 'attivo' => true],\n    ['id' => 2, 'nome' => 'Luca', 'attivo' => false],\n];\n$attivi = array_filter($utenti, fn($u) => $u['attivo']);\n$nomi = array_column($attivi, 'nome'); // ['Anna']\n$prezzi = [10, 20, 30];\n$ivato = array_map(fn($p) => $p * 1.22, $prezzi);",
      "exercise": "Dato $numeri = [5, 12, 8, 20, 3], usa array_filter() per tenere i numeri >= 10, array_map() per raddoppiarli e array_sum() per sommarli."
    },
    {
      "section": "3.1",
      "title": "Funzioni Tipizzate, Union Types, Named Arguments e Arrow Functions (fn)",
      "material": "Le funzioni supportano type hints per parametri e ritorno (es. int|float, ?string\nnullable), argomenti nominali (nome: valore) e arrow function compatte (fn($x) => $x * 2) che\ncatturano automaticamente le variabili esterne.\nfunction calcolaSconto(float $prezzo, float $perc = 0.10, bool $arrotonda = false): \nfloat {\n    $res = $prezzo * (1 - $perc);\n    return $arrotonda ? round($res, 2) : $res;\n}\necho calcolaSconto(prezzo: 99.90, arrotonda: true);",
      "exercise": "Crea una funzione formattaPrezzo(int|float $valore, string $valuta = 'EUR'): string e chiamala usando i Named Arguments invertendo l'ordine dei parametri."
    },
    {
      "section": "3.2",
      "title": "Classi, Constructor Property Promotion, Readonly Properties, Interfacce e Trait",
      "material": "La Constructor Property Promotion dichiara e inizializza proprietà direttamente nella firma\ndi __construct(). readonly impedisce modifiche dopo l'inizializzazione. I trait riutilizzano metodi\ntra classi diverse.\ntrait Timestampable {\n    public function oraAttuale(): string { return date('Y-m-d H:i:s'); }\n}\nclass Prodotto {\n    use Timestampable;\n    public function __construct(\n        public readonly int $id,\n        public string $nome,\n        private float $prezzo\n    ) {}\n    public function getPrezzo(): float { return $this->prezzo; }\n}",
      "exercise": "Crea una classe Utente usando Constructor Property Promotion con readonly string $uuid, public string $email e private string $passwordHash."
    },
    {
      "section": "3.3",
      "title": "Backed Enums (enum) e Gestione Eccezioni (try, catch, finally, throw)",
      "material": "Gli enum tipizzati sostituiscono le vecchie costanti di stato e possono avere metodi. \nthrow in PHP 8 è un'espressione usabile anche dentro ?? o match.\nenum StatoOrdine: string {\n    case InAttesa = 'pending';\n    case Pagato = 'paid';\n    public function etichetta(): string {\n        return match($this) { self::InAttesa => 'In attesa', self::Pagato => \n'Pagato' };\n    }\n}\ntry {\n    $stato = StatoOrdine::from('paid');\n    echo $stato->etichetta();\n} catch (\\ValueError $e) {\n    echo \"Stato non valido\";\n}",
      "exercise": "Definisci un Backed Enum RuoloUtente: string con casi Admin = 'admin' e Cliente = 'customer', aggiungi un metodo isAdmin(): bool e testalo in un blocco try/catch."
    },
    {
      "section": "4.1",
      "title": "Superglobali ($_GET, $_POST, $_SESSION), Sicurezza XSS/CSRF e Password Hashing",
      "material": "Mai fidarsi dell'input utente: sanificare ogni output HTML con \nhtmlspecialchars($str, ENT_QUOTES, 'UTF-8') contro XSS. Le password vanno salvate\nsempre con password_hash() e verificate con password_verify().\nsession_start();\n$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);\n$hash = password_hash(\"Segreta123!\", PASSWORD_DEFAULT);\n$valida = password_verify(\"Segreta123!\", $hash);\necho htmlspecialchars($email ?: \"Email non valida\", ENT_QUOTES, 'UTF-8');",
      "exercise": "Scrivi uno script che legga $_POST['username'], lo protegga con htmlspecialchars() e crei l'hash sicuro di $_POST['password'] tramite password_hash()."
    },
    {
      "section": "4.2",
      "title": "File I/O, JSON e Database Sicuro con PDO (Prepared Statements)",
      "material": "json_encode(..., JSON_THROW_ON_ERROR) e json_decode(..., true, 512,\nJSON_THROW_ON_ERROR) gestiscono JSON in sicurezza. Per i database usare sempre PDO con\nPrepared Statements (prepare + execute) per prevenire al 100% le SQL Injection.\n$dati = ['utente' => 'Marco', 'ruolo' => 'Admin'];\nfile_put_contents('utente.json', json_encode($dati, JSON_PRETTY_PRINT | \nJSON_THROW_ON_ERROR));\n$pdo = new PDO('mysql:host=localhost;dbname=app;charset=utf8mb4', 'user', 'pass', [\n    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n]);\n$stmt = $pdo->prepare('SELECT id, nome FROM utenti WHERE email = :email');\n$stmt->execute(['email' => 'marco@test.it']);\n$utente = $stmt->fetch();",
      "exercise": "Scrivi una query PDO con Prepared Statement (INSERT INTO prodotti (nome, prezzo) VALUES (:nome, :prezzo)) ed eseguila passando un array associativo di parametri."
    }
  ],
  "powershell": [
    {
      "section": "1.1",
      "title": "Cmdlet (Verbo-Sostantivo), Variabili ($var), Tipizzazione Forte e Quoting",
      "material": "I comandi seguono lo schema Verbo-Sostantivo (es. Get-Process). Tutte le\nvariabili iniziano con $. Le virgolette doppie \"...\" espandono variabili e sotto-espressioni $(...); gli\napici singoli '...' sono letterali.\n[string]$nome = \"Admin\"\n[int]$porta = 8080\nWrite-Output \"Server: $nome su porta $($porta + 1)\"\nGet-Help Get-Service -Examples",
      "exercise": "Dichiara due variabili tipizzate [double]$prezzo = 50.0 e [double]$iva = 0.22, e stampa il prezzo ivato usando una sotto-espressione $(...) dentro virgolette doppie."
    },
    {
      "section": "1.2",
      "title": "Operatori di Confronto (-eq, -ne, -gt, -lt, -like, -match, -in) e Logici (-and, -or, -not)",
      "material": "PowerShell non usa == o > per i confronti (perché > serve a redirigere su file!): usa\noperatori testuali come -eq (uguale), -ne (diverso), -gt (maggiore), -lt (minore), -like (wildcard *), \n-match (regex).\n$stato = \"Running\"\nif ($stato -eq \"Running\" -and \"srv-web-01\" -like \"srv-*\") {\n    Write-Output \"Server operativo\"\n}",
      "exercise": "Scrivi una condizione if che verifichi se una variabile $email corrisponde a una regex base usando -match '^[\\w.-]+@[\\w.-]+\\.\\w+$'."
    },
    {
      "section": "1.3",
      "title": "La Pipeline ad Oggetti (|) e i Cmdlet di Manipolazione (Where-Object, Select-Object, ForEach-Object, Sort-Object)",
      "material": "A differenza di Bash (che passa testo), PowerShell passa oggetti .NET completi lungo la\npipe |. Dentro i blocchi script { ... }, $_ (o $PSItem) rappresenta l'oggetto corrente.\nGet-Process |\n    Where-Object { $_.CPU -gt 10 } |\n    Sort-Object -Property CPU -Descending |\n    Select-Object -First 5 -Property Name, Id, CPU",
      "exercise": "Usa Get-Service in pipeline con Where-Object { $_.Status -eq 'Running' }, ordinali per DisplayName e seleziona solo le proprietà Name e DisplayName."
    },
    {
      "section": "1.4",
      "title": "Array (@()), Hashtable (@{}) e Oggetti Personalizzati ([PSCustomObject])",
      "material": "[PSCustomObject]@{ ... } è il modo standard e più veloce per creare oggetti\nstrutturati esportabili direttamente in CSV o JSON.\n$lista = @(\"Nodo1\", \"Nodo2\", \"Nodo3\")\n$config = @{ Host = \"10.0.0.1\"; Porta = 443 }\n$report = [PSCustomObject]@{\n    Server = $config.Host\n    Stato  = \"OK\"\n    Data   = (Get-Date).ToString(\"yyyy-MM-dd\")\n}",
      "exercise": "Crea una Hashtable $utente con chiavi Nome, Ruolo e Attivo, convertila in [PSCustomObject] e aggiungila a un array $elenco."
    },
    {
      "section": "2.1",
      "title": "Controllo di Flusso (if/elseif/else, switch -Wildcard / -Regex) e Cicli (foreach, for, while)",
      "material": "Lo switch in PowerShell supporta -Wildcard, -Regex e può iterare automaticamente\nsu interi array. Usare sempre foreach ($item in $collezione) per iterazioni veloci in memoria.\n$codice = 404\nswitch ($codice) {\n    200 { \"OK\"; break }\n    { $_ -ge 400 -and $_ -lt 500 } { \"Errore Client: $_\"; break }\n    default { \"Altro stato\" }\n}\nforeach ($n in 1..5) { Write-Output \"Iterazione $n\" }",
      "exercise": "Scrivi uno switch -Wildcard che valuti una stringa $file distinguendo tra \"*.log\", \"*.csv\" e default."
    },
    {
      "section": "2.2",
      "title": "Funzioni Avanzate ([CmdletBinding()], param(), [Parameter(Mandatory)], ValueFromPipeline)",
      "material": "L 'attributo [CmdletBinding()] trasforma una funzione in un cmdlet completo con\nparametri comuni (-Verbose, -ErrorAction) e validazione degli input.\nfunction Get-PrezzoIvato {\n    [CmdletBinding()]\n    param(\n        [Parameter(Mandatory = $true, ValueFromPipeline = $true)]\n        [ValidateRange(0, 100000)]\n        [double]$Importo,\n        [double]$Aliquota = 0.22\n    )\n    process {\n        [Math]::Round($Importo * (1 + $Aliquota), 2)\n    }\n}",
      "exercise": "Crea una funzione avanzata Test-PortaLocale con parametro obbligatorio [int]$Porta validato con [ValidateRange(1, 65535)]."
    },
    {
      "section": "3.1",
      "title": "Gestione Errori (try / catch / finally e -ErrorAction Stop)",
      "material": "In PowerShell molti errori sono non-terminanti e non attivano il blocco catch a meno che\nnon si specifichi -ErrorAction Stop sul comando.\ntry {\n    $contenuto = Get-Content -Path \"C: ile_inesistente.txt\" -ErrorAction Stop\n}\ncatch [System.IO.FileNotFoundException] {\n    Write-Warning \"File non trovato: $($_.Exception.Message)\"\n}\nfinally {\n    Write-Verbose \"Pulizia completata\"\n}",
      "exercise": "Scrivi un blocco try/catch che tenti di convertire una stringa invalida in intero [int]\"abc\", catturando l'eccezione e stampando $_.Exception.Message."
    },
    {
      "section": "3.2",
      "title": "Formati Dati (ConvertTo-Json, ConvertFrom-Json, Export-Csv) e Chiamate Web (Invoke-RestMethod)",
      "material": "Invoke-RestMethod esegue chiamate HTTP REST e converte automaticamente la\nrisposta JSON in oggetti PowerShell nativi navigabili con la notazione punto.\n$dati = @(\n    [PSCustomObject]@{ Id = 1; Nome = \"ServerA\" },\n    [PSCustomObject]@{ Id = 2; Nome = \"ServerB\" }\n)\n$dati | ConvertTo-Json -Depth 5 | Out-File \"server.json\" -Encoding utf8\n$dati | Export-Csv -Path \"server.csv\" -NoTypeInformation\n# Esempio chiamata API GET:\n# $risposta = Invoke-RestMethod -Uri \"https://api.example.com/status\" -Method Get",
      "exercise": "Crea una stringa JSON con 2 oggetti utente, convertila in oggetti PowerShell usando ConvertFrom-Json e filtra solo gli utenti attivi con Where-Object."
    }
  ],
  "python": [
    {
      "section": "1.1",
      "title": "Variabili, Tipi Primitivi (int, float, str, bool, None) e Type Casting",
      "material": "Python assegna dinamicamente i tipi. type() restituisce il tipo; isinstance() verifica\nl'appartenenza. Il casting (int(), float(), str(), bool()) converte esplicitamente i valori.\na = \"150\"\nb = int(a) + 25.5      # float: 175.5\nvuoto = None           # NoneType\nprint(isinstance(b, float), bool(0), bool(\"testo\"))",
      "exercise": "Converti la stringa \"3.1415\" in float, moltiplicala per 2, converti il risultato in intero e verifica con isinstance() che sia un int."
    },
    {
      "section": "1.2",
      "title": "Input, Output (print) e Formattazione Avanzata (f-string, format)",
      "material": "print() usa sep per separare gli argomenti e end per chiudere la riga. input() legge\nsempre una stringa. Le f-string supportano allineamento (:<10, :>10, :^10), decimali (:.2f) e\nseparatori delle migliaia (:,).\nimporto = 12500.456\nprint(\"A\", \"B\", sep=\"-\", end=\" | \")\nprint(f\"Totale: {importo:,.2f} EUR\")",
      "exercise": "Chiedi nome e stipendio annuo con input(), dividi per 12 e stampa il mensile allineato a destra su 12 caratteri con 2 decimali e separatore delle migliaia."
    },
    {
      "section": "1.3",
      "title": "Operatori Aritmetici, di Assegnazione, Confronto, Logici, Identità e Bitwise",
      "material": "Aritmetici: + - * / // % **. Assegnazione: += -= *= /= //= %= **=. Walrus\noperator (:=): assegna e restituisce un valore dentro un'espressione. Identità: is, is not.\nAppartenenza: in, not in. Bitwise: & | ^ ~ << >>.\nif (n := len(\"Python\")) > 5:\n    print(f\"Lunghezza {n}, resto per 4: {n % 4}, potenza: {n ** 2}\")\nprint(5 & 3, 5 | 3, 1 << 3)  # Bitwise AND, OR, Shift a sinistra",
      "exercise": "Usa il walrus operator := dentro un if per acquisire un numero dall'utente, verificare che sia maggiore di 100 e calcolarne quoziente intero (//) e resto (%) diviso per 7."
    },
    {
      "section": "2.1",
      "title": "Indicizzazione, Slicing e Caratteri di Escape",
      "material": "Lo slicing segue s[start:stop:step]. Indici negativi partono dalla fine (-1 è l'ultimo\ncarattere). Prefisso r\"...\" crea raw string (ignora , ).\ns = \"Programmazione\"\nprint(s[0:7], s[-4:], s[::-1])  # 'Program', 'ione', invertita\npercorso = r\"C:\nuova_cartella est.txt\"",
      "exercise": "Data la stringa \"ABCDEFGHIJ\", estrai: i caratteri in posizione pari, gli ultimi 3 caratteri invertiti e la sottostringa dal terzo al settimo carattere."
    },
    {
      "section": "2.2",
      "title": "Tutti i Metodi delle Stringhe",
      "material": "Case: .upper(), .lower(), .title(), .capitalize(), .swapcase().\nPulizia: .strip(), .lstrip(), .rstrip().\nRicerca: .find(), .rfind(), .index(), .count(), .startswith(), .endswith().\nTrasformazione: .replace(), .split(), .rsplit(), .splitlines(), .join(), .zfill().\nVerifica: .isalpha(), .isdigit(), .isalnum(), .isspace().\nraw = \"  id:0042;nome:mario rossi  \"\nparti = raw.strip().split(\";\")\ncodice = parti[0].split(\":\")[1].zfill(6)  # '000042'\nnome = parti[1].split(\":\")[1].title()     # 'Mario Rossi'",
      "exercise": "Data la stringa \" errore_404: pagina non trovata \", rimuovi gli spazi ai lati, sostituisci \"_\" con \" \", verifica se inizia con \"errore\" e trasformala in formato titolo."
    },
    {
      "section": "3.1",
      "title": "Condizioni (if, elif, else) e Operatore Ternario",
      "material": "Valuta espressioni booleane in cascata. Valori \"Falsy\": 0, \"\", [], {}, None, False.\nTernario: A if cond else B.\npunti = 85\nesito = \"Promosso\" if punti >= 60 else \"Bocciato\"\nif punti >= 90: grado = \"A\"\nelif punti >= 75: grado = \"B\"\nelse: grado = \"C\"",
      "exercise": "Scrivi una catena if/elif/else che classifichi l'indice BMI (<18.5 Sottopeso, <25 Normopeso, <30 Sovrappeso, >=30 Obesità) e usa un ternario per stampare se il valore è valido (>0)."
    },
    {
      "section": "3.2",
      "title": "Structural Pattern Matching (match / case)",
      "material": "Confronta strutture complesse (tuple, liste, dizionari, classi) con guardie condizionali (if),\ncattura multipla (|) e wildcard (_).\nevento = {\"tipo\": \"click\", \"x\": 120, \"y\": 45}\nmatch evento:\n    case {\"tipo\": \"click\", \"x\": x, \"y\": y} if x > 100:\n        print(f\"Click a destra: ({x}, {y})\")\n    case {\"tipo\": \"key\", \"tasto\": \"ESC\" | \"Q\"}:\n        print(\"Uscita\")\n    case _:\n        print(\"Altro evento\")",
      "exercise": "Crea un match/case che analizzi una lista di comandi: [\"somma\", a, b] stampa a+b, [\"moltiplica\", a, b] stampa a*b, [\"esci\"] termina, _ stampa errore."
    },
    {
      "section": "3.3",
      "title": "Cicli (for, while), Funzioni di Iterazione e Controllo (break, continue, pass, else)",
      "material": "range(start, stop, step), enumerate(iter, start), zip(iter1, iter2), \nreversed(). break interrompe il ciclo; continue salta all'iterazione successiva; pass è un\nsegnaposto vuoto; else nel ciclo gira solo se non c'è stato break.\nfor idx, (k, v) in enumerate(zip([\"a\", \"b\"], [10, 20]), 1):\n    if v == 15: break\n    print(idx, k, v)\nelse:\n    print(\"Ciclo completato senza interruzioni\")",
      "exercise": "Usa while per cercare il primo numero primo maggiore di 50. Usa un ciclo for interno per verificare i divisori con break ed else."
    },
    {
      "section": "4.1",
      "title": "Liste (list) e Tutti i Metodi",
      "material": "Collezioni ordinate mutabili. Metodi: .append(x), .extend(it), .insert(i,\nx), .remove(x), .pop(i), .clear(), .index(x), .count(x), .sort(key=...,\nreverse=...), .reverse(), .copy(). Funzioni: sorted(), len(), min(), max(), sum().\nparole = [\"banana\", \"kiwi\", \"albicocca\"]\nparole.sort(key=len, reverse=True)  # Ordina per lunghezza decrescente\nparole.extend([\"pera\", \"uva\"])\nestratto = parole.pop(1)",
      "exercise": "Data una lista di tuple [(\"Luca\", 25), (\"Anna\", 19), (\"Marco\", 31)], ordinala sul posto per età usando .sort(key=lambda x: x[1]), poi inserisci un nuovo elemento in testa."
    },
    {
      "section": "4.2",
      "title": "Tuple (tuple) e Unpacking Avanzato",
      "material": "Sequenze immutabili. Supportano solo .count() e .index(). L 'operatore asterisco *\nraccoglie gli elementi residui durante l'unpacking.\nrecord = (\"ID01\", 10, 20, 30, \"ATTIVO\")\ncodice, *valori, stato = record  # valori = [10, 20, 30]",
      "exercise": "Crea una tupla con 6 numeri, estrai il primo e l'ultimo numero in due variabili e i 4 centrali in una lista chiamata centrali."
    },
    {
      "section": "4.3",
      "title": "Insiemi (set e frozenset)",
      "material": "Elementi unici non ordinati. frozenset è la versione immutabile (usabile come chiave di\ndizionario). Metodi: .add(), .update(), .remove() (errore se manca), .discard() (nessun\nerrore), .pop(). Operatori: | (unione), & (intersezione), - (differenza), ^ (differenza simmetrica), <=\n(sottoinsieme).\ns1, s2 = {1, 2, 3}, {3, 4, 5}\nprint(s1 ^ s2)  # {1, 2, 4, 5} (elementi non in comune)\ns1.discard(99)  # Non solleva KeyError",
      "exercise": "Dati due insiemi di permessi utente e richiesti, verifica se richiesti <= utente (ha tutti i permessi) e calcola quali permessi mancano usando la differenza tra insiemi."
    },
    {
      "section": "4.4",
      "title": "Dizionari (dict) e Tutti i Metodi",
      "material": "Mappature chiave-valore ordinate per inserimento. Metodi: .get(k,\ndef), .setdefault(k, def), .update(), .pop(k,\ndef), .popitem(), .keys(), .values(), .items(), dict.fromkeys(chiavi, val). Unione\ncon d1 | d2.\nd1 = {\"a\": 1, \"b\": 2}\nd2 = {\"b\": 3, \"c\": 4}\nunito = d1 | d2  # {'a': 1, 'b': 3, 'c': 4}\nunito.setdefault(\"d\", 0)",
      "exercise": "Conta la frequenza di ogni carattere in una stringa usando un dizionario e il metodo .get(char, 0) + 1."
    },
    {
      "section": "4.5",
      "title": "Comprehensions (List, Set, Dict) e Generator Expressions",
      "material": "Costruzione dichiarativa di collezioni, anche annidate. Le parentesi tonde (...) creano\nun generatore lazy (risparmia memoria).\nmatrice = [[1, 2], [3, 4]]\npiatta = [num for riga in matrice for num in riga]\ninv_dict = {v: k for k, v in {\"a\": 1, \"b\": 2}.items()}",
      "exercise": "Crea con una dict comprehension una mappa dei numeri da 1 a 10 come chiavi e \"pari\" o \"dispari\" come valori."
    },
    {
      "section": "5.1",
      "title": "Funzioni (def), Parametri (*args, **kwargs, /, *) e Type Hints",
      "material": "*args raccoglie argomenti posizionali in tupla; **kwargs raccoglie argomenti nominali\nin dizionario. / forza parametri solo posizionali; * forza parametri solo nominali.\ndef crea_utente(nome: str, /, *, ruolo: str = \"user\", **extra) -> dict:\n    return {\"nome\": nome, \"ruolo\": ruolo, **extra}\nprint(crea_utente(\"Sara\", ruolo=\"admin\", attiva=True))",
      "exercise": "Scrivi una funzione che accetti un numero variabile di voti (*args) e un parametro nominale obbligatorio peso: float = 1.0, restituendo la media pesata."
    },
    {
      "section": "5.2",
      "title": "Scope (LEGB: global, nonlocal), Lambda, map(), filter(), reduce()",
      "material": "global modifica variabili globali; nonlocal modifica variabili della funzione esterna\n(closure). lambda crea funzioni anonime su una riga.\nfrom functools import reduce\nnumeri = [1, 2, 3, 4, 5]\npari_quad = list(map(lambda x: x**2, filter(lambda x: x % 2 == 0, numeri)))\nprodotto = reduce(lambda a, b: a * b, numeri)",
      "exercise": "Usa filter() e lambda per estrarre le parole palindrome da una lista, poi usa map() per convertirle in maiuscolo."
    },
    {
      "section": "5.3",
      "title": "Decoratori (@decorator) e Generatori (yield, yield from)",
      "material": "Un decoratore avvolge una funzione per estenderne il comportamento senza modificarla.\nUn generatore usa yield per produrre valori uno alla volta mantenendo lo stato.\nfrom functools import wraps\ndef logga(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(f\"Eseguo {fn.__name__}\")\n        return fn(*args, **kwargs)\n    return wrapper\ndef fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b",
      "exercise": "Crea un decoratore @misura_tempo usando time.perf_counter() che stampi i secondi impiegati da una funzione ad eseguirsi."
    },
    {
      "section": "6.1",
      "title": "Classi, Costruttore (__init__), Attributi e Metodi (@classmethod, @staticmethod)",
      "material": "self riferisce all'istanza; cls alla classe. @staticmethod non riceve né self né cls.\nConvenzioni: _protetto, __privato (name mangling).\nclass Conto:\n    tasso = 0.02\n    def __init__(self, saldo: float):\n        self.__saldo = saldo\n    @classmethod\n    def cambia_tasso(cls, nuovo: float): cls.tasso = nuovo\n    @staticmethod\n    def valuta_valida(val: str) -> bool: return val in (\"EUR\", \"USD\")",
      "exercise": "Crea una classe Prodotto con attributo di classe iva = 0.22, costruttore con nome e prezzo netto, e un metodo che restituisca il prezzo ivato."
    },
    {
      "section": "6.2",
      "title": "Property (@property, @setter), Ereditarietà, super() e Classi Astratte (ABC)",
      "material": "@property espone un metodo come attributo controllato. super() richiama i metodi\ndella superclasse. ABC e @abstractmethod definiscono interfacce obbligatorie.\nfrom abc import ABC, abstractmethod\nclass Forma(ABC):\n    @abstractmethod\n    def area(self) -> float: pass\nclass Quadrato(Forma):\n    def __init__(self, lato: float): self._lato = lato\n    @property\n    def lato(self): return self._lato\n    @lato.setter\n    def lato(self, val):\n        if val <= 0: raise ValueError(\"Lato positivo richiesto\")\n        self._lato = val\n    def area(self) -> float: return self._lato ** 2",
      "exercise": "Crea una classe base Veicolo e una sottoclasse AutoElettrica che estenda il costruttore usando super() aggiungendo l'attributo batteria_kwh."
    },
    {
      "section": "6.3",
      "title": "Metodi Magici (Dunder Methods) e Dataclasses (@dataclass)",
      "material": "Dunder methods personalizzano operatori e comportamenti: __str__, __repr__, \n__len__, __eq__, __add__, __getitem__, __enter__/__exit__. @dataclass genera\nautomaticamente __init__, __repr__ e __eq__.\nfrom dataclasses import dataclass\n@dataclass(frozen=True)\nclass Punto:\n    x: float\n    y: float\n    def __add__(self, altro: \"Punto\") -> \"Punto\":\n        return Punto(self.x + altro.x, self.y + altro.y)",
      "exercise": "Implementa una classe Carrello con una lista interna di articoli e definisci __len__ (numero articoli) e __contains__ (per usare l'operatore in)."
    },
    {
      "section": "7.1",
      "title": "Gestione Eccezioni (try, except, else, finally, raise, Eccezioni Custom)",
      "material": "try esegue il codice a rischio; except cattura errori specifici; else gira se non ci sono\nerrori; finally gira sempre (pulizia risorse); raise lancia un'eccezione.\nclass SaldoInsufficienteError(Exception): pass\ntry:\n    x = int(\"abc\")\nexcept ValueError as e:\n    print(f\"Errore conversione: {e}\")\nfinally:\n    print(\"Operazione conclusa\")",
      "exercise": "Definisci un'eccezione personalizzata EtaNonValidaError e lanciala con raise dentro una funzione se l'età passata è negativa o > 130."
    },
    {
      "section": "7.2",
      "title": "File I/O, Context Manager (with), pathlib, JSON e CSV",
      "material": "with open(..., encoding=\"utf-8\") chiude automaticamente il file. Modalità: \"r\",\n\"w\", \"a\", \"rb\", \"wb\". pathlib.Path gestisce percorsi multipiattaforma.\nimport json\nfrom pathlib import Path\ndati = {\"utente\": \"Anna\", \"livello\": 5}\np = Path(\"config.json\")\np.write_text(json.dumps(dati, indent=2), encoding=\"utf-8\")\nletto = json.loads(p.read_text(encoding=\"utf-8\"))",
      "exercise": "Scrivi una lista di dizionari su un file JSON usando json.dump() con indentazione 4, poi rileggila e stampa solo i record che soddisfano una condizione."
    },
    {
      "section": "7.3",
      "title": "Moduli Standard Chiave (collections, itertools, datetime, re) e Asyncio",
      "material": "Counter conta occorrenze; defaultdict evita KeyError; re gestisce espressioni\nregolari; datetime gestisce date/orari; async def e await gestiscono la concorrenza asincrona.\nimport re, asyncio\nfrom collections import Counter\nfrom datetime import datetime, timedelta\nconteggio = Counter(\"abracadabra\")\nemail_valide = re.findall(r\"[\\w.-]+@[\\w.-]+\\.\\w+\", \"Contatti: info@test.it, err\")\ndomani = datetime.now() + timedelta(days=1)\nasync def task():\n    await asyncio.sleep(0.1)\n    return \"Fatto\"",
      "exercise": "Usa re.findall() per estrarre tutte le date nel formato GG/MM/AAAA da un testo e Counter per trovare l'anno più frequente."
    }
  ],
  "r": [
    {
      "section": "1.1",
      "title": "Assegnazione (<-), Vettori Atomici (c, seq, rep), Operazioni Vettoriali e Valori NA",
      "material": "In R l'operatore idiomatico di assegnazione è <- e gli indici partono da 1. Quasi tutte le\noperazioni sono vettorizzate (agiscono sull'intero vettore senza cicli). NA rappresenta un dato mancante.\nvoti <- c(28, 30, NA, 25, 29)\nvoti_puliti <- voti[!is.na(voti)]\nmedia <- mean(voti, na.rm = TRUE)\nsequenza <- seq(from = 0, to = 100, by = 20)",
      "exercise": "Crea un vettore prezzi <- c(15, 40, NA, 60, 25), estrai solo gli elementi maggiori di 20 escludendo gli NA e calcola la somma totale con sum(..., na.rm = TRUE)."
    },
    {
      "section": "1.2",
      "title": "Strutture Dati (Factor, List, Matrix e Data Frame)",
      "material": "factor codifica variabili categoriche (es. livelli ordinati); list contiene oggetti di tipo\ndiverso; data.frame è la tabella fondamentale con colonne di uguale lunghezza.\ndf <- data.frame(\n  nome = c(\"Anna\", \"Marco\", \"Luca\"),\n  eta = c(24, 31, 28),\n  ruolo = factor(c(\"Junior\", \"Senior\", \"Mid\"), levels = c(\"Junior\", \"Mid\", \"Senior\"))\n)\ndf$senior <- df$eta >= 30",
      "exercise": "Costruisci un data.frame con 4 prodotti (colonne prodotto, prezzo, quantita), aggiungi una colonna calcolata totale e filtra le righe con totale > 50."
    },
    {
      "section": "1.3",
      "title": "Condizioni (if/else vs ifelse Vettoriale), Cicli e Famiglia apply (lapply, sapply, tapply)",
      "material": "ifelse(condizione, vero, falso) valuta condizioni su interi vettori. In R si\npreferiscono funzioni della famiglia apply ai cicli for per applicare funzioni a liste, colonne o gruppi.\npunti <- c(45, 78, 92, 55)\nesito <- ifelse(punti >= 60, \"Promosso\", \"Bocciato\")\nlista_num <- list(a = 1:5, b = 10:15)\nmedie <- sapply(lista_num, mean)",
      "exercise": "Dato un vettore di temperature c(8, 22, 34, 15), usa ifelse() per etichettare come \"Caldo\" i valori sopra i 25 gradi e \"Fresco\" gli altri."
    },
    {
      "section": "2.1",
      "title": "Funzioni Personalizzate e Operatore Pipe Nativo (|>)",
      "material": "L 'ultima espressione valutata in una funzione R viene restituita automaticamente.\nL 'operatore pipe nativo |> (R 4.1+) passa il risultato dell'espressione a sinistra come primo argomento\ndella funzione a destra.\nnormalizza <- function(x) {\n  (x - min(x, na.rm = TRUE)) / (max(x, na.rm = TRUE) - min(x, na.rm = TRUE))\n}\nrisultato <- c(10, 20, 30, 40) |> normalizza() |> round(2)",
      "exercise": "Scrivi una funzione calcola_zscore(x) che sottragga la media mean(x) e divida per la deviazione standard sd(x), e applicala usando il pipe |>."
    },
    {
      "section": "2.2",
      "title": "Pipeline Dati con dplyr (filter, select, mutate, arrange, group_by, summarise, left_join)",
      "material": "dplyr offre una grammatica coerente per manipolare Data Frame e Tibble: filter()\nseleziona righe, select() colonne, mutate() crea/modifica variabili, group_by() + summarise()\naggrega per gruppi.\nlibrary(dplyr)\nreport <- vendite |>\n  filter(anno == 2026, importo > 0) |>\n  mutate(importo_ivato = importo * 1.22) |>\n  group_by(regione) |>\n  summarise(\n    totale = sum(importo_ivato),\n    ordini = n(),\n    .groups = \"drop\"\n  ) |>\n  arrange(desc(totale))",
      "exercise": "Usando il dataset integrato mtcars, scrivi una pipeline dplyr che filtri le auto con cyl >= 6, raggruppi per cyl e calcoli il consumo medio mean(mpg)."
    },
    {
      "section": "3.1",
      "title": "Modellazione Statistica (summary, cor, t.test, Regressione Lineare lm)",
      "material": "R utilizza la sintassi a formule y ~ x1 + x2 per esprimere relazioni tra variabile\ndipendente e predittori nei modelli statistici.\nmodello <- lm(mpg ~ wt + hp, data = mtcars)\nsummary(modello)\npredizioni <- predict(modello, newdata = data.frame(wt = 3.0, hp = 120))",
      "exercise": "Adatta un modello di regressione lineare semplice lm(dist ~ speed, data = cars), ispeziona i coefficienti con coef() e calcola la correlazione con cor(cars$speed, cars$dist)."
    },
    {
      "section": "3.2",
      "title": "Grafica Dichiarativa a Livelli con ggplot2 (ggplot, aes, geom_*, facet_wrap, theme)",
      "material": "ggplot2 costruisce grafici sommando livelli con +: dati, mappatura estetica aes(x, y,\ncolor), geometrie (geom_point(), geom_line(), geom_col()) e sfaccettature (facet_wrap()).\nlibrary(ggplot2)\nggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl))) +\n  geom_point(size = 3) +\n  geom_smooth(method = \"lm\", se = FALSE) +\n  labs(title = \"Consumo vs Peso\", x = \"Peso (1000 lbs)\", y = \"Miglia per gallone\", \ncolor = \"Cilindri\") +\n  theme_minimal()",
      "exercise": "Scrivi il codice ggplot2 per creare un istogramma (geom_histogram(bins = 15)) della variabile mpg del dataset mtcars con titolo personalizzato tramite labs()."
    }
  ],
  "ruby": [
    {
      "section": "1.1",
      "title": "Oggetti Puri, Variabili, Costanti, Simboli (:symbol) e Interpolazione Stringhe",
      "material": "In Ruby tutto è un oggetto (anche numeri e nil). I Simboli (:chiave) sono identificatori\nimmutabili e leggeri usati come chiavi negli Hash. L 'interpolazione usa \"#{espressione}\".\nTASSA_IVA = 0.22\nnome = \"Matteo\"\nruolo = :admin\nputs \"Utente: #{nome.upcase} | Ruolo: #{ruolo}\"",
      "exercise": "Dichiara una costante SCONTO = 0.15, una variabile prezzo = 120.0 e un simbolo :attivo, e stampa il prezzo scontato tramite interpolazione #{}."
    },
    {
      "section": "1.2",
      "title": "Condizioni (if/elsif/else, unless), Modificatori Inline e Safe Navigation (&.)",
      "material": "unless equivale a if not. I modificatori inline rendono il codice espressivo (es. \nreturn if x.nil?). Solo false e nil sono falsy (0 e \"\" sono truthy!). L 'operatore &. evita \nNoMethodError su nil.\neta = 20\nputs \"Accesso consentito\" unless eta < 18\nutente = nil\nnome_maiuscolo = utente&.nome&.upcase || \"Ospite\"",
      "exercise": "Scrivi una riga usando un modificatore inline unless per stampare \"Numero positivo\" solo se n <= 0 è falso, e usa &. su una variabile nil."
    },
    {
      "section": "1.3",
      "title": "Case/When e Pattern Matching Avanzato (case / in - Ruby 3+)",
      "material": "Oltre al classico case/when (con range 1..10), Ruby 3 introduce case/in per\ndestrutturare Hash e Array verificandone forma e contenuto.\nrisposta = { status: 200, dati: [\"Mario\", \"Luigi\"] }\ncase risposta\nin { status: 200, dati: [primo, *altri] }\n  puts \"Primo utente: #{primo}, restanti: #{altri.size}\"\nin { status: 404 }\n  puts \"Non trovato\"\nelse\n  puts \"Altro esito\"\nend",
      "exercise": "Usa case/in per estrarre nome e ruolo da un Hash { utente: { nome: \"Sara\", ruolo: \"Admin\" } } stampando un messaggio personalizzato."
    },
    {
      "section": "2.1",
      "title": "Array, Hash (Sintassi Chiave-Simbolo) e Modulo Enumerable (.map, .select, .reject, .reduce)",
      "material": "Gli Hash usano la sintassi pulita { chiave: \"valore\" }. Il modulo Enumerable\nfornisce potenti metodi funzionali; la notazione abbreviata &:metodo chiama quel metodo su ogni\nelemento.\nnumeri = [1, 2, 3, 4, 5, 6]\npari_doppi = numeri.select(&:even?).map { |n| n * 2 } # [4, 8, 12]\nsomma = numeri.reduce(0, :+) # 21\nprofilo = { nome: \"Elena\", citta: \"Palermo\" }\nprofilo[:attivo] = true",
      "exercise": "Dato un array di parole %w[ruby python go rust], usa .select per tenere quelle con più di 3 caratteri, .map(&:upcase) e .join(\", \")."
    },
    {
      "section": "2.2",
      "title": "Metodi (Keyword Arguments), Blocchi (yield), Proc e Lambda (->)",
      "material": "In Ruby l'ultima espressione di un metodo è restituita automaticamente (return\nimplicito). I metodi possono accettare un blocco di codice ed eseguirlo con yield.\ndef esegui_con_log(azione:)\n  puts \"Inizio: #{azione}\"\n  risultato = yield if block_given?\n  puts \"Fine: #{risultato}\"\nend\nesegui_con_log(azione: \"Calcolo\") { 10 * 5 }\nmoltiplica = ->(a, b) { a * b }\nputs moltiplica.call(4, 5)",
      "exercise": "Scrivi un metodo ripeti(volte:) che usi volte.times { yield } per eseguire il blocco passato un numero specificato di volte."
    },
    {
      "section": "3.1",
      "title": "Classi, attr_accessor, Ereditarietà (<), Moduli/Mixin (include/extend) e Data.define",
      "material": "attr_accessor :campo genera getter e setter. Ruby usa ereditarietà singola ma\nconsente composizione multipla tramite module e include. Data.define (Ruby 3.2+) crea Value\nObjects immutabili.\nmodule Tracciabile\n  def timestamp = Time.now.strftime(\"%H:%M:%S\")\nend\nclass Ordine\n  include Tracciabile\n  attr_accessor :totale\n  def initialize(totale)\n    @totale = totale\n  end\nend\nPunto = Data.define(:x, :y)\np = Punto.new(x: 10, y: 20)",
      "exercise": "Crea un modulo Formattabile con un metodo in_euro che formatti @prezzo, e includilo in una classe Articolo con attr_accessor :nome, :prezzo."
    },
    {
      "section": "3.2",
      "title": "Gestione Eccezioni (begin, rescue, else, ensure, raise)",
      "material": "rescue cattura l'eccezione (simile a catch), ensure viene eseguito sempre (simile a \nfinally), e raise solleva un'eccezione.\ndef dividi(a, b)\n  raise ArgumentError, \"Divisore zero\" if b.zero?\n  a / b.to_f\nrescue ArgumentError => e\n  puts \"Errore: #{e.message}\"\n  nil\nensure\n  puts \"Operazione terminata\"\nend",
      "exercise": "Scrivi un metodo leggi_intero(str) che converta una stringa con Integer(str) (che solleva ArgumentError se invalida) e la gestisca con rescue restituendo 0."
    }
  ],
  "rust": [
    {
      "section": "1.1",
      "title": "Variabili (let, let mut), Costanti (const), Shadowing e Tipi Scalari/Composti",
      "material": "In Rust le variabili sono immutabili per default. Si usa mut per renderle modificabili. Lo \nshadowing permette di ridichiarare una variabile con let cambiando anche tipo.\nconst MAX_PUNTI: u32 = 100_000;\nlet mut contatore: i32 = 0;\ncontatore += 1;\nlet testo = \"42\";\nlet testo: u32 = testo.parse().unwrap(); // Shadowing",
      "exercise": "Dichiara una variabile mutabile mut saldo: f64 = 150.0, sottrai 25.5, e usa lo shadowing per convertire una stringa \"10\" in intero i32."
    },
    {
      "section": "1.2",
      "title": "Ownership (Move vs Clone), Borrowing (&T, &mut T) e Slice (&str, &[T])",
      "material": "Ogni valore ha un solo proprietario; quando viene passato a una funzione avviene uno\nspostamento (Move) che invalida il vecchio riferimento. Per leggere senza prendere possesso si usa un\nprestito immutabile &T; per modificare si usa un prestito mutabile &mut T (massimo uno attivo alla\nvolta).\nfn calcola_lunghezza(s: &String) -> usize { s.len() }\nfn aggiungi_esclamativo(s: &mut String) { s.push('!'); }\nlet mut frase = String::from(\"Ciao Rust\");\nlet len = calcola_lunghezza(&frase);\naggiungi_esclamativo(&mut frase);",
      "exercise": "Scrivi una funzione primo_parola(s: &str) -> &str che prenda una string slice e restituisca la porzione fino al primo spazio (o l'intera stringa se non ci sono spazi)."
    },
    {
      "section": "1.3",
      "title": "Espressioni di Controllo (if/else, loop con valore di ritorno, while, for)",
      "material": "In Rust if e loop sono espressioni che restituiscono un valore. L 'ultima riga di un blocco\nsenza punto e virgola (;) è il valore restituito.\nlet numero = 7;\nlet tipo = if numero % 2 == 0 { \"Pari\" } else { \"Dispari\" };\nlet mut i = 0;\nlet risultato = loop {\n    i += 1;\n    if i == 5 { break i * 10; } // Restituisce 50\n};",
      "exercise": "Usa un ciclo for n in 1..=20 per stampare \"FizzBuzz\" se divisibile per 15, \"Fizz\" se per 3, \"Buzz\" se per 5, altrimenti il numero."
    },
    {
      "section": "2.1",
      "title": "Struct, Tuple Struct e Blocchi impl (Metodi &self, &mut self e Costruttori)",
      "material": "Rust separa i dati (struct) dal comportamento (impl). Le funzioni associate senza \nself fungono da costruttori (es. Self::new(...)).\n#[derive(Debug, Clone)]\nstruct Rettangolo { base: f64, altezza: f64 }\nimpl Rettangolo {\n    fn new(base: f64, altezza: f64) -> Self { Self { base, altezza } }\n    fn area(&self) -> f64 { self.base * self.altezza }\n    fn ridimensiona(&mut self, fattore: f64) { self.base *= fattore; self.altezza *= \nfattore; }\n}",
      "exercise": "Definisci una struct ContoBancario con titolare: String e saldo: f64, implementa new, deposita(&mut self, importo: f64) e saldo(&self) -> f64."
    },
    {
      "section": "2.2",
      "title": "Enum con Dati Associati, match Esaustivo, if let e let-else",
      "material": "Gli enum in Rust sono Algebraic Data Types: ogni variante può trasportare dati diversi. Il\ncompilatore garantisce che match copra tutti i casi possibili.\nenum Messaggio {\n    Esci,\n    Sposta { x: i32, y: i32 },\n    Scrivi(String),\n}\nfn elabora(msg: Messaggio) {\n    match msg {\n        Messaggio::Esci => println!(\"Chiusura\"),\n        Messaggio::Sposta { x, y } => println!(\"Coordinate: {x}, {y}\"),\n        Messaggio::Scrivi(testo) => println!(\"Testo: {testo}\"),\n    }\n}",
      "exercise": "Crea un enum StatoHttp con varianti Ok(String), NotFound ed ErroreServer(u16) e gestiscilo con un'espressione match che restituisca una stringa descrittiva."
    },
    {
      "section": "2.3",
      "title": "Option<T>, Result<T, E> e Propagazione Errori con Operatore ?",
      "material": "Rust non ha null né eccezioni: usa Option::Some(v) / None per valori opzionali e \nResult::Ok(v) / Err(e) per operazioni fallibili. L 'operatore ? propaga automaticamente l'errore al\nchiamante.\nfn dividi(a: f64, b: f64) -> Result<f64, String> {\n    if b == 0.0 { return Err(String::from(\"Divisione per zero\")); }\n    Ok(a / b)\n}\nfn calcola() -> Result<f64, String> {\n    let x = dividi(10.0, 2.0)?; // Estrae 5.0 o ritorna Err\n    Ok(x + 3.0)\n}",
      "exercise": "Scrivi una funzione radice_quadrata(x: f64) -> Result<f64, &'static str> che restituisca Err se x < 0.0 altrimenti Ok(x.sqrt()), e usala con l'operatore ? dentro un'altra funzione."
    },
    {
      "section": "3.1",
      "title": "Vec<T>, HashMap<K, V> e Pipeline di Iteratori (.iter, .filter, .map, .collect)",
      "material": "Gli iteratori in Rust sono lazy (pigri) e a costo zero (zero-cost abstractions): non eseguono\nlavoro finché non viene chiamato un adattatore consumatore come .collect() o .sum().\nuse std::collections::HashMap;\nlet numeri = vec![1, 2, 3, 4, 5, 6];\nlet pari_quadrati: Vec<i32> = numeri.iter()\n    .filter(|&&n| n % 2 == 0)\n    .map(|&n| n * n)\n    .collect();\nlet mut punteggi = HashMap::new();\npunteggi.entry(String::from(\"TeamA\")).or_insert(10);",
      "exercise": "Dato un Vec<&str> di parole, usa .iter(), .filter() e .map() per ottenere un nuovo Vec<String> contenente in maiuscolo solo le parole con più di 3 lettere."
    },
    {
      "section": "3.2",
      "title": "Trait, Generics (<T: Trait>), Smart Pointers e Thread con Canali (mpsc)",
      "material": "I trait definiscono comportamenti condivisi (simili alle interfacce). Il sistema dei tipi di\nRust impedisce data race a tempo di compilazione tramite i trait Send e Sync.\nuse std::sync::mpsc;\nuse std::thread;\ntrait Riassumibile { fn riassumi(&self) -> String; }\nfn stampa_riassunto<T: Riassumibile>(item: &T) {\n    println!(\"{}\", item.riassumi());\n}\nlet (tx, rx) = mpsc::channel();\nthread::spawn(move || { tx.send(\"Messaggio dal thread\").unwrap(); });\nprintln!(\"{}\", rx.recv().unwrap());",
      "exercise": "Definisci un trait Calcolabile con metodo fn valore(&self) -> f64, implementalo per una struct Fattura e scrivi una funzione generica stampa_totale<T: Calcolabile>(doc: &T)."
    }
  ],
  "scala": [
    {
      "section": "1.1",
      "title": "Variabili (val vs var), Tipi Unificati, Sintassi Scala 3 e String Interpolator",
      "material": "val crea un riferimento immutabile (standard idiomatico); var un riferimento mutabile.\nScala 3 supporta la sintassi pulita basata sull'indentazione senza parentesi graffe obbligatorie. Gli\ninterpolatori s\"...\" e f\"...\" formattano stringhe e numeri.\nval linguaggio: String = \"Scala\"\nvar versione = 3.5\nval info = s\"Linguaggio: $linguaggio ${versione + 0.1}\"\nval prezzoFormattato = f\"Totale: ${19.987}%.2f EUR\"",
      "exercise": "Dichiara una val per il nome prodotto e una val per il prezzo unitario, poi usa l'interpolatore f\"...\" per stampare il prezzo con 2 cifre decimali."
    },
    {
      "section": "1.2",
      "title": "Espressioni if/then/else e Pattern Matching Avanzato (match / case)",
      "material": "In Scala quasi tutto è un'espressione che restituisce un valore. Il match decostruisce tipi,\ncollezioni, tuple e case class supportando guardie condizionali (if).\nval numero = 15\nval tipo = if numero % 2 == 0 then \"Pari\" else \"Dispari\"\ndef descrivi(x: Any): String = x match\n  case 0 => \"Zero\"\n  case n: Int if n > 0 => s\"Intero positivo: $n\"\n  case s: String => s\"Stringa lunga ${s.length}\"\n  case (a, b) => s\"Tupla con $a e $b\"\n  case _ => \"Altro tipo\"",
      "exercise": "Scrivi una funzione classificaVoto(voto: Int): String con match usando guardie case v if v >= 90 => ... per restituire \"Ottimo\", \"Buono\" (>= 70), \"Sufficiente\" (>= 60) o \"Insufficiente\"."
    },
    {
      "section": "1.3",
      "title": "Collezioni Immutabili (List, Vector, Map, Set) e For-Comprehensions (for / yield)",
      "material": "Le collezioni di default in Scala sono immutabili e persistenti. Le For-Comprehensions\n(for ... yield) sono zucchero sintattico per concatenare map, flatMap e withFilter in modo\nleggibile.\nval numeri = List(1, 2, 3, 4, 5, 6)\nval quadratiPari = for\n  n <- numeri\n  if n % 2 == 0\nyield n * n // List(4, 16, 36)\nval capitali = Map(\"IT\" -> \"Roma\", \"FR\" -> \"Parigi\")\nval aggiornata = capitali + (\"ES\" -> \"Madrid\")",
      "exercise": "Data una lista di parole List(\"scala\", \"java\", \"go\", \"rust\"), usa una for- comprehension con filtro e yield per ottenere in maiuscolo solo quelle con almeno 4 lettere."
    },
    {
      "section": "2.1",
      "title": "Funzioni di Ordine Superiore, Lambda (=>), Placeholder (_) e Currying",
      "material": "Le funzioni possono avere liste multiple di parametri (Currying), permettendo\nl'applicazione parziale e una migliore inferenza dei tipi.\ndef applicaTassa(aliquota: Double)(prezzo: Double): Double =\n  prezzo * (1.0 + aliquota)\nval conIva22 = applicaTassa(0.22)\nval prezzi = List(10.0, 20.0, 50.0).map(conIva22)\nval somma = prezzi.reduce(_ + _)",
      "exercise": "Scrivi una funzione curried sconta(percentuale: Double)(importo: Double): Double e usala con .map() su una lista di prezzi."
    },
    {
      "section": "2.2",
      "title": "Case Class, Enum (Algebraic Data Types), Trait ed Extension Methods (Scala 3)",
      "material": "case class genera immutabilità, uguaglianza strutturale, copy() e pattern matching.\nGli enum di Scala 3 modellano gerarchie di dati algebrici (ADT). extension aggiunge metodi a tipi\nesistenti.\ncase class Utente(id: Int, nome: String, attivo: Boolean)\nval u1 = Utente(1, \"Chiara\", true)\nval u2 = u1.copy(attivo = false)\nenum EsitoPagamento:\n  case Completato(idTransazione: String)\n  case Fallito(motivo: String)\nextension (s: String)\n  def toSlug: String = s.trim.toLowerCase.replace(\" \", \"-\")",
      "exercise": "Definisci un enum StatoOrdine con varianti InPreparazione, Spedito(tracking: String) e Consegnato, e gestiscilo con un match esaustivo."
    },
    {
      "section": "3.1",
      "title": "Type Classes con given e using (Scala 3)",
      "material": "Scala 3 sostituisce i vecchi implicit con given (definizione dell'istanza canonica) e \nusing (parametro contestuale iniettato dal compilatore), realizzando il polimorfismo ad-hoc (Type\nClasses).\ntrait Formattabile[A]:\n  def formatta(valore: A): String\ngiven Formattabile[Double] with\n  def formatta(valore: Double): String = f\"$valore%.2f EUR\"\ndef stampa[A](x: A)(using f: Formattabile[A]): Unit =\n  println(f.formatta(x))",
      "exercise": "Crea un given Formattabile[Int] che formatti un numero intero come \"ID-#$valore\" e testalo chiamando stampa(42)."
    },
    {
      "section": "3.2",
      "title": "Gestione Funzionale degli Errori (Option, Try, Either) e Concorrenza (Future)",
      "material": "In Scala si evitano null ed eccezioni non controllate usando Option[A] (Some/None), \nTry[A] (Success/Failure) ed Either[E, A] (Left per errore, Right per successo), componibili\ncon for-comprehension.\nimport scala.util.{Try, Success, Failure}\ndef dividi(a: Int, b: Int): Either[String, Int] =\n  if b == 0 then Left(\"Divisione per zero\") else Right(a / b)\nval risultato = for\n  x <- dividi(100, 5)\n  y <- dividi(x, 2)\nyield y * 10 // Right(100)",
      "exercise": "Scrivi una funzione parsaIntero(s: String): Either[String, Int] usando Try(s.toInt).toEither.left.map(_ => \"Formato non valido\") e componi due chiamate in una for-comprehension."
    }
  ],
  "solidity": [
    {
      "section": "1.1",
      "title": "Pragma, Contratto Base, Tipi EVM (uint256, address, bytes32) e Variabili Globali",
      "material": "Ogni file inizia con // SPDX-License-Identifier: MIT e pragma solidity\n^0.8.28; (che include controlli nativi contro overflow/underflow). msg.sender è l'indirizzo chiamante, \nmsg.value l'importo in Wei inviato.\n// SPDX-License-Identifier: MIT\npragma solidity ^0.8.28;\ncontract RegistroBase {\n    address public immutable owner;\n    uint256 public contatore;\n    bytes32 public constant RUOLO_ADMIN = keccak256(\"ADMIN\");\n    constructor() {\n        owner = msg.sender;\n    }\n}",
      "exercise": "Crea un contratto BancaBase con una variabile address public immutable proprietario impostata nel constructor() e una funzione deposita() external payable che incrementi uint256 public totaleDepositi con msg.value."
    },
    {
      "section": "1.2",
      "title": "Data Location (storage, memory, calldata) e Strutture Dati (mapping, struct, enum)",
      "material": "storage è lo stato persistente sulla blockchain (costoso in gas); memory è temporaneo\nin RAM durante la chiamata; calldata è immutabile ed economico per i parametri external. I \nmapping sono tabelle hash a costo O(1) non iterabili.\nenum Stato { Attivo, Sospeso, Chiuso }\nstruct Utente {\n    string nome;\n    uint256 saldo;\n    Stato stato;\n}\nmapping(address => Utente) public utenti;\nfunction registra(string calldata _nome) external {\n    utenti[msg.sender] = Utente(_nome, 0, Stato.Attivo);\n}",
      "exercise": "Definisci una struct Prodotto con string titolo e uint256 prezzo, un mapping(uint256 => Prodotto) public catalogo e una funzione aggiungiProdotto(uint256 id, string calldata titolo, uint256 prezzo) external."
    },
    {
      "section": "2.1",
      "title": "Visibilità (external, public, internal, private) e Mutabilità (view, pure, payable)",
      "material": "view legge lo stato senza modificarlo (0 gas se chiamata esternamente); pure non legge\nné modifica lo stato; payable abilita la ricezione di Ether (ETH).\nuint256 private tasso = 5;\nfunction leggiTasso() external view returns (uint256) {\n    return tasso;\n}\nfunction calcolaInteresse(uint256 capitale) external pure returns (uint256) {\n    return (capitale * 5) / 100;\n}",
      "exercise": "Scrivi una funzione external pure chiamata sommaSicura(uint256 a, uint256 b) che restituisca la somma e una funzione external view che restituisca il saldo ETH del contratto address(this).balance."
    },
    {
      "section": "2.2",
      "title": "Modificatori (modifier), Eventi (event / emit / indexed) e Custom Errors",
      "material": "I modifier eseguono pre-condizioni prima del corpo della funzione indicato da _;. I \nCustom Errors (error NomeErrore() + revert) consumano molto meno gas rispetto alle stringhe\nin require.\nerror NonAutorizzato(address chiamante);\nerror SaldoInsufficiente(uint256 disponibile, uint256 richiesto);\nevent Prelievo(address indexed utente, uint256 importo);\naddress public admin;\nmodifier soloAdmin() {\n    if (msg.sender != admin) revert NonAutorizzato(msg.sender);\n    _;\n}",
      "exercise": "Crea un Custom Error ImportoNullo(), un evento DepositoEffettuato(address indexed da, uint256 valore) e un modificatore nonZero(uint256 val) che esegua revert ImportoNullo() se val == 0."
    },
    {
      "section": "3.1",
      "title": "Ereditarietà (is, virtual, override) e Interfacce (interface)",
      "material": "Solidity supporta l'ereditarietà multipla con la parola chiave is. Una funzione nella classe\nbase deve essere marcata virtual per poter essere ridefinita con override nella derivata.\ninterface IERC20Minimo {\n    function transfer(address to, uint256 amount) external returns (bool);\n}\ncontract Base {\n    function versione() public pure virtual returns (string memory) {\n        return \"v1\";\n    }\n}\ncontract Derivato is Base {\n    function versione() public pure override returns (string memory) {\n        return \"v2\";\n    }\n}",
      "exercise": "Definisci un'interface IVault con la firma function saldoDi(address utente) external view returns (uint256); e implementala in un contratto Vault is IVault."
    },
    {
      "section": "3.2",
      "title": "Sicurezza: Pattern Checks-Effects-Interactions e Trasferimento ETH con call",
      "material": "Per prevenire attacchi di Reentrancy, seguire sempre l'ordine: 1) Checks (verifica\ncondizioni), 2) Effects (aggiorna i saldi in storage), 3) Interactions (invia ETH esternamente con \npayable(msg.sender).call{value: importo}(\"\")).\nmapping(address => uint256) public saldi;\nfunction preleva(uint256 importo) external {\n    // 1. Checks\n    uint256 disponibile = saldi[msg.sender];\n    if (disponibile < importo) revert SaldoInsufficiente(disponibile, importo);\n    // 2. Effects (aggiorna prima dello spostamento fondi!)\n    saldi[msg.sender] = disponibile - importo;\n    // 3. Interactions\n    (bool ok, ) = payable(msg.sender).call{value: importo}(\"\");\n    require(ok, \"Trasferimento ETH fallito\");\n    emit Prelievo(msg.sender, importo);\n}",
      "exercise": "Scrivi una funzione prelevaTutto() external sicura contro la Reentrancy applicando rigorosamente il pattern Checks-Effects-Interactions sul mapping saldi[msg.sender]."
    }
  ],
  "sql": [
    {
      "section": "1.1",
      "title": "CREATE TABLE, Tipi di Dato e Vincoli (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, DEFAULT)",
      "material": "Definisce lo schema della tabella. I vincoli garantiscono l'integrità dei dati a livello di\ndatabase: PRIMARY KEY identifica univocamente la riga; FOREIGN KEY ... ON DELETE CASCADE\ncollega tabelle; CHECK impone regole sui valori.\nCREATE TABLE categorie (\n  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nome VARCHAR(100) NOT NULL UNIQUE\n);\nCREATE TABLE prodotti (\n  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nome VARCHAR(150) NOT NULL,\n  prezzo DECIMAL(10, 2) NOT NULL CHECK (prezzo >= 0),\n  categoria_id INT REFERENCES categorie(id) ON DELETE SET NULL,\n  creato_il TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);",
      "exercise": "Crea una tabella utenti con id chiave primaria auto-incrementante, email unica e obbligatoria, eta con vincolo CHECK (eta >= 18) e attivo booleano con default TRUE."
    },
    {
      "section": "1.2",
      "title": "ALTER TABLE, DROP TABLE, TRUNCATE, Indici (CREATE INDEX) e Viste (CREATE VIEW)",
      "material": "ALTER TABLE modifica colonne/vincoli; TRUNCATE svuota velocemente una tabella; \nCREATE INDEX velocizza le ricerche su colonne filtrate spesso; CREATE VIEW salva una query come\ntabella virtuale.\nALTER TABLE prodotti ADD COLUMN sconto DECIMAL(4, 2) DEFAULT 0.00;\nCREATE INDEX idx_prodotti_categoria ON prodotti(categoria_id);\nCREATE VIEW vista_prodotti_attivi AS\n  SELECT id, nome, prezzo FROM prodotti WHERE prezzo > 0;",
      "exercise": "Aggiungi una colonna telefono VARCHAR(20) alla tabella utenti, crea un indice sulla colonna email e definisci una vista utenti_maggiorenni."
    },
    {
      "section": "2.1",
      "title": "INSERT, UPDATE, DELETE, RETURNING e UPSERT (ON CONFLICT / ON DUPLICATE KEY)",
      "material": "Mai eseguire UPDATE o DELETE senza clausola WHERE! ON CONFLICT DO UPDATE\ninserisce la riga oppure la aggiorna se la chiave unica esiste già.\nINSERT INTO categorie (nome) VALUES ('Elettronica'), ('Libri') RETURNING id;\nUPDATE prodotti SET prezzo = prezzo * 1.10 WHERE categoria_id = 1;\nDELETE FROM prodotti WHERE prezzo = 0;",
      "exercise": "Inserisci due record nella tabella utenti, aggiorna l'email di uno specifico utente filtrando per id ed elimina gli utenti con attivo = FALSE."
    },
    {
      "section": "2.2",
      "title": "SELECT, DISTINCT, WHERE, Operatori (BETWEEN, IN, LIKE/ILIKE, IS NULL), ORDER BY, LIMIT/OFFSET",
      "material": "Ordine logico di esecuzione: FROM -> WHERE -> GROUP BY -> HAVING ->\nSELECT -> DISTINCT -> ORDER BY -> LIMIT. % nel LIKE sostituisce qualsiasi sequenza di\ncaratteri; _ un singolo carattere.\nSELECT DISTINCT nome, prezzo\nFROM prodotti\nWHERE prezzo BETWEEN 10.00 AND 100.00\n  AND nome LIKE 'Laptop%'\n  AND categoria_id IS NOT NULL\nORDER BY prezzo DESC\nLIMIT 10 OFFSET 0;",
      "exercise": "Estrai i primi 5 prodotti ordinati dal più costoso al meno costoso il cui nome contiene \"Pro\" e il cui prezzo è compreso tra 50 e 500 euro."
    },
    {
      "section": "2.3",
      "title": "Espressioni Condizionali (CASE WHEN ... THEN ... ELSE ... END) e COALESCE",
      "material": "CASE WHEN porta la logica if/else dentro le query SQL. COALESCE(a, b,\n'default') restituisce il primo valore non NULL.\nSELECT nome,\n  COALESCE(sconto, 0) AS sconto_applicato,\n  CASE\n    WHEN prezzo < 20 THEN 'Economico'\n    WHEN prezzo <= 100 THEN 'Medio'\n    ELSE 'Premium'\n  END AS fascia_prezzo\nFROM prodotti;",
      "exercise": "Scrivi una query che classifichi gli ordini tramite CASE WHEN in 'Piccolo' (<50€), 'Standard' (50-200€) e 'VIP' (>200€), usando COALESCE per sostituire eventuali note NULL con 'Nessuna nota'."
    },
    {
      "section": "3.1",
      "title": "Funzioni di Aggregazione (COUNT, SUM, AVG, MIN, MAX), GROUP BY e HAVING",
      "material": "WHERE filtra le singole righe prima del raggruppamento; HAVING filtra i gruppi dopo\nl'aggregazione. Tutte le colonne nella SELECT non aggregate devono comparire nel GROUP BY.\nSELECT categoria_id,\n       COUNT(*) AS totale_prodotti,\n       ROUND(AVG(prezzo), 2) AS prezzo_medio\nFROM prodotti\nWHERE prezzo > 0\nGROUP BY categoria_id\nHAVING COUNT(*) >= 3;",
      "exercise": "Data una tabella vendite(cliente_id, importo, data), calcola il totale speso e il numero di ordini per ogni cliente, mostrando solo i clienti con spesa totale superiore a 1.000€."
    },
    {
      "section": "3.2",
      "title": "Tutti i Tipi di JOIN (INNER, LEFT, RIGHT, FULL OUTER, CROSS, SELF JOIN)",
      "material": "INNER JOIN restituisce solo le corrispondenze in entrambe le tabelle. LEFT JOIN\nmantiene tutte le righe della tabella di sinistra (mettendo NULL a destra se manca corrispondenza: utile\ncon WHERE b.id IS NULL per trovare record orfani).\nSELECT p.nome AS prodotto, COALESCE(c.nome, 'Senza Categoria') AS categoria\nFROM prodotti p\nLEFT JOIN categorie c ON p.categoria_id = c.id;\n-- Trovare categorie senza alcun prodotto:\nSELECT c.nome FROM categorie c\nLEFT JOIN prodotti p ON c.id = p.categoria_id\nWHERE p.id IS NULL;",
      "exercise": "Scrivi una query con LEFT JOIN tra clienti e ordini per elencare tutti i clienti che non hanno mai effettuato alcun ordine."
    },
    {
      "section": "3.3",
      "title": "Operatori Insiemistici (UNION, UNION ALL, INTERSECT, EXCEPT)",
      "material": "Combinano i risultati di due query con lo stesso numero e tipo di colonne. UNION rimuove\ni duplicati; UNION ALL li mantiene (molto più veloce).\nSELECT email FROM clienti_attivi\nUNION ALL\nSELECT email FROM newsletter_iscritti;",
      "exercise": "Usa EXCEPT per trovare tutte le email presenti nella tabella iscritti_evento che non sono presenti nella tabella partecipanti_effettivi."
    },
    {
      "section": "4.1",
      "title": "Subquery (IN, EXISTS) e Common Table Expressions (WITH / CTE)",
      "material": "Le CTE (WITH nome AS (...)) rendono leggibili query complesse e possono essere\nricorsive (WITH RECURSIVE) per alberi gerarchici. EXISTS verifica l'esistenza di almeno una riga nella\nsubquery.\nWITH vendite_top AS (\n  SELECT cliente_id, SUM(importo) AS totale\n  FROM ordini\n  GROUP BY cliente_id\n)\nSELECT c.nome, v.totale\nFROM clienti c\nJOIN vendite_top v ON c.id = v.cliente_id\nWHERE v.totale > (SELECT AVG(totale) FROM vendite_top);",
      "exercise": "Scrivi una CTE chiamata prodotti_cari che estragga i prodotti con prezzo superiore alla media generale, poi selezionali unendoli al nome della loro categoria."
    },
    {
      "section": "4.2",
      "title": "Window Functions (OVER, PARTITION BY, ORDER BY, ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD)",
      "material": "Eseguono calcoli su una \"finestra\" di righe correlate senza collassare le righe come fa \nGROUP BY. Essenziali per classifiche, totali progressivi e confronti con la riga precedente/successiva.\nSELECT nome, categoria_id, prezzo,\n  RANK() OVER (PARTITION BY categoria_id ORDER BY prezzo DESC) AS classifica_cat,\n  SUM(prezzo) OVER (ORDER BY id) AS totale_progressivo,\n  prezzo - LAG(prezzo) OVER (ORDER BY id) AS diff_precedente\nFROM prodotti;",
      "exercise": "Usa ROW_NUMBER() OVER (PARTITION BY reparto ORDER BY stipendio DESC) per individuare i 2 dipendenti più pagati di ogni reparto aziendale."
    },
    {
      "section": "4.3",
      "title": "Transazioni ACID (BEGIN, COMMIT, ROLLBACK, SAVEPOINT)",
      "material": "Raggruppano più operazioni in un'unità atomica: o riescono tutte (COMMIT) o vengono\nannullate tutte in caso di errore (ROLLBACK).\nBEGIN;\nUPDATE conti SET saldo = saldo - 200 WHERE id = 1;\nUPDATE conti SET saldo = saldo + 200 WHERE id = 2;\nCOMMIT;",
      "exercise": "Scrivi una transazione SQL che inserisca un nuovo ordine e scali la quantità disponibile nella tabella magazzino, terminando con COMMIT."
    }
  ],
  "swift": [
    {
      "section": "1.1",
      "title": "Variabili (let vs var), Tipi Base, Type Inference e String Interpolation",
      "material": "let dichiara costanti immutabili (da preferire); var variabili mutabili. L 'interpolazione nelle\nstringhe usa \\(espressione).\nlet linguaggio = \"Swift\"\nvar versione: Double = 6.0\nlet descrizione = \"Linguaggio: \\(linguaggio) \\(versione)\"",
      "exercise": "Dichiara una costante let prezzoBase = 80.0 e una variabile var sconto = 0.15, e stampa il prezzo scontato tramite String Interpolation \\(...)."
    },
    {
      "section": "1.2",
      "title": "Optionals (Tipo?, if let, guard let, Optional Chaining ?., Nil-Coalescing ??)",
      "material": "Un Optional (String?) rappresenta un valore o nil. guard let ... else {\nreturn } esegue un'uscita anticipata (early exit) rendendo la variabile non-optional per tutto il resto\ndella funzione.\nfunc saluta(utente: String?) {\n    guard let nome = utente else {\n        print(\"Utente ospite\")\n        return\n    }\n    print(\"Benvenuto, \\(nome.uppercased())\")\n}\nlet porta = config?.porta ?? 8080",
      "exercise": "Scrivi una funzione calcolaLunghezza(testo: String?) -> Int che usi guard let per restituire 0 se testo è nil, altrimenti il numero di caratteri (.count)."
    },
    {
      "section": "1.3",
      "title": "Switch Avanzato (Range, Tuple, where) e Cicli (for-in, while, repeat-while)",
      "material": "Lo switch in Swift deve essere esaustivo, non richiede break e supporta intervalli\n(1...10), tuple e clausole where.\nlet punto = (2, 2)\nswitch punto {\ncase (0, 0): print(\"Origine\")\ncase let (x, y) where x == y: print(\"Sulla diagonale: \\(x)\")\ndefault: print(\"Altro punto\")\n}\nfor i in stride(from: 0, to: 10, by: 2) { print(i) }",
      "exercise": "Usa uno switch su un intero voto per classificare 0..<60 (\"Insufficiente\"), 60...79 (\"Buono\"), 80...100 (\"Ottimo\") e default (\"Non valido\")."
    },
    {
      "section": "1.4",
      "title": "Collezioni (Array, Dictionary, Set) e Metodi Funzionali (.map, .filter, .reduce, .compactMap)",
      "material": "Tutte le collezioni in Swift sono Value Types (copiate con comportamento copy-on-\nwrite). .compactMap() trasforma gli elementi scartando automaticamente i risultati nil.\nlet stringhe = [\"10\", \"abc\", \"25\", \"40\"]\nlet numeriValidi = stringhe.compactMap { Int($0) } // [10, 25, 40]\nlet sommaPari = numeriValidi.filter { $0 % 2 == 0 }.reduce(0, +)",
      "exercise": "Dato un array di prezzi [12.5, 45.0, 8.0, 120.0], filtra quelli superiori a 20, applica uno sconto del 10% con .map() e calcola il totale con .reduce(0, +)."
    },
    {
      "section": "2.1",
      "title": "Funzioni (Argument Labels, Parameter Names, inout) e Trailing Closures",
      "material": "I parametri hanno un'etichetta esterna per la chiamata e un nome interno (_ omette\nl'etichetta esterna). Se l'ultimo parametro è una closure, si può scrivere fuori dalle parentesi (Trailing\nClosure).\nfunc applicaSconto(su prezzo: Double, percentuale: Double = 0.10) -> Double {\n    prezzo * (1 - percentuale)\n}\nlet finale = applicaSconto(su: 100.0)\nlet ordinati = [5, 1, 4, 2].sorted { $0 < $1 }",
      "exercise": "Scrivi una funzione scambia(_ a: inout Int, _ b: inout Int) che scambi i valori di due variabili passate con &."
    },
    {
      "section": "2.2",
      "title": "Struct (Value Type, mutating) vs Class (Reference Type) e Computed Properties",
      "material": "In Swift si prediligono le struct (sicure, senza memory leak). I metodi di una struct\nche ne modificano lo stato richiedono mutating. Le Computed Properties calcolano valori\ndinamicamente.\nstruct Rettangolo {\n    var base: Double\n    var altezza: Double\n    var area: Double { base * altezza } // Computed property\n    mutating func scala(di fattore: Double) {\n        base *= fattore; altezza *= fattore\n    }\n}",
      "exercise": "Crea una struct Conto con proprietà saldo: Double, una computed property isInRosso: Bool e un metodo mutating func deposita(_ importo: Double)."
    },
    {
      "section": "2.3",
      "title": "Enum con Associated Values, Protocolli (protocol) ed Extension",
      "material": "Gli enum possono associare dati tipizzati a ogni caso. I protocol definiscono contratti\nimplementabili da struct, classi ed enum anche tramite extension.\nprotocol Descrivibile { var descrizione: String { get } }\nenum EsitoRete: Descrivibile {\n    case successo(dati: String)\n    case errore(codice: Int)\n    var descrizione: String {\n        switch self {\n        case .successo(let d): return \"OK: \\(d)\"\n        case .errore(let c): return \"Errore HTTP \\(c)\"\n        }\n    }\n}",
      "exercise": "Definisci un protocollo Calcolabile con metodo func valore() -> Double e fallo adottare a una struct Fattura tramite un'extension."
    },
    {
      "section": "3.1",
      "title": "Generics (<T: Protocol>), Error Handling (throws, do-try-catch) e Concorrenza (async/await, actor)",
      "material": "Le funzioni fallibili dichiarano throws e si invocano con try dentro un blocco do {\n... } catch { ... }. Gli actor proteggono lo stato mutabile condiviso contro data race.\nenum ErroreValidazione: Error { case importoNegativo }\nfunc elaboraPagamento(_ importo: Double) throws -> String {\n    guard importo > 0 else { throw ErroreValidazione.importoNegativo }\n    return \"Pagati \\(importo) EUR\"\n}\nactor ContatoreSicuro {\n    private var valore = 0\n    func incrementa() { valore += 1 }\n}",
      "exercise": "Chiama elaboraPagamento(-10) dentro un blocco do { try ... } catch { ... } gestendo l'errore, e scrivi una funzione generica trovaIndice<T: Equatable>(di elemento: T, in array: [T]) -> Int?."
    }
  ],
  "typescript": [
    {
      "section": "1.1",
      "title": "Tipi Primitivi e Tipi Speciali (string, number, boolean, any, unknown, void, never)",
      "material": "unknown è la versione sicura di any (richiede un controllo di tipo prima dell'uso). void\nindica assenza di valore di ritorno. never rappresenta valori che non si verificano mai (es. funzioni che\nlanciano eccezioni o controlli esaustivi).\nlet dato: unknown = \"Ciao TS\";\nif (typeof dato === \"string\") {\n  console.log(dato.toUpperCase()); // Sicuro grazie al narrowing\n}\nfunction fallisci(msg: string): never {\n  throw new Error(msg);\n}",
      "exercise": "Dichiara una variabile di tipo unknown, verifica con typeof se è un number e in tal caso moltiplicala per 2; altrimenti lancia un errore usando una funzione con tipo di ritorno never."
    },
    {
      "section": "1.2",
      "title": "Array Tipizzati, ReadonlyArray e Tuple (anche con elementi opzionali e rest)",
      "material": "Gli array si scrivono T[] o Array<T>. readonly T[] impedisce mutazioni (.push). Le\nTuple sono array a lunghezza fissa con tipi specifici per ogni posizione, supportano etichette e parametri\nopzionali (?).\nconst numeri: readonly number[] = [10, 20, 30];\ntype RispostaHTTP = [codice: number, messaggio: string, dettagli?: string];\nconst ok: RispostaHTTP = [200, \"Successo\"];",
      "exercise": "Definisci una tupla tipizzata Coordinata3D composta da tre numeri etichettati [x, y, z] più una stringa opzionale per il nome del punto, e crea un array readonly di tali coordinate."
    },
    {
      "section": "1.3",
      "title": "Enum vs Union di Tipi Letterali (as const)",
      "material": "Gli enum creano oggetti a runtime. Nel TypeScript moderno si preferiscono spesso le\nunion di stringhe letterali derivate da oggetti con as const (zero overhead a runtime).\nconst RUOLI = { ADMIN: \"ADMIN\", EDITOR: \"EDITOR\", GUEST: \"GUEST\" } as const;\ntype Ruolo = typeof RUOLI[keyof typeof RUOLI]; // \"ADMIN\" | \"EDITOR\" | \"GUEST\"\nlet mioRuolo: Ruolo = \"ADMIN\";",
      "exercise": "Crea un oggetto STATI_ORDINE con as const contenente IN_ATTESA, SPEDITO e CONSEGNATO, estrai il tipo StatoOrdine e assegna un valore valido."
    },
    {
      "section": "2.1",
      "title": "Union Types (|), Intersection Types (&), Type Alias e Interface",
      "material": "A | B accetta A oppure B. A & B fonde tutte le proprietà di A e B. interface descrive\nla forma di oggetti/classi ed è estendibile con extends; type può rappresentare qualsiasi tipo (union,\ntuple, primitivi). Proprietà opzionali: prop?: T; sola lettura: readonly prop: T.\ninterface Identificabile { readonly id: string; }\ninterface Utente extends Identificabile {\n  nome: string;\n  email?: string;\n}\ntype UtenteConRuolo = Utente & { ruolo: \"user\" | \"admin\" };",
      "exercise": "Definisci un'interfaccia Prodotto con readonly id: number, nome: string e sconto?: number. Crea poi un type ProdottoScontato che intersechi Prodotto con { prezzoFinale: number }."
    },
    {
      "section": "2.2",
      "title": "Funzioni Tipizzate, Call Signatures e Function Overloads",
      "material": "Si tipizzano parametri e valore di ritorno. Gli overloads definiscono firme multiple per una\nstessa funzione in base ai tipi passati in ingresso.\nfunction formatta(valore: string): string;\nfunction formatta(valore: number): string;\nfunction formatta(valore: string | number): string {\n  return typeof valore === \"number\" ? valore.toFixed(2) : valore.trim();\n}",
      "exercise": "Scrivi una funzione con overload chiamata cerca che accetti un id: number (restituendo string) oppure una query: string (restituendo string[])."
    },
    {
      "section": "3.1",
      "title": "Type Narrowing, Discriminated Unions e Custom Type Guards (is)",
      "material": "Il narrowing restringe un tipo union tramite typeof, instanceof, in, o tramite una\nproprietà discriminante comune. Una funzione con ritorno param is Tipo è un predicato di tipo\npersonalizzato.\ntype Esito = { ok: true; dati: string } | { ok: false; errore: string };\nfunction gestisci(res: Esito) {\n  if (res.ok) console.log(res.dati);\n  else console.error(res.errore);\n}\nfunction isStringa(x: unknown): x is string { return typeof x === \"string\"; }",
      "exercise": "Crea una discriminated union Forma con { tipo: \"cerchio\"; raggio: number } e { tipo: \"quadrato\"; lato: number }, e scrivi una funzione che calcoli l'area usando uno switch (forma.tipo)."
    },
    {
      "section": "3.2",
      "title": "Classi TypeScript (public, private, protected, readonly, abstract, implements)",
      "material": "I modificatori nel costruttore (es. constructor(private readonly id: number))\ncreano e assegnano automaticamente la proprietà. Le classi possono implementare una o più \ninterface tramite implements.\ninterface Salvabile { salva(): void; }\nclass Documento implements Salvabile {\n  constructor(public titolo: string, private contenuto: string) {}\n  salva(): void { console.log(`Salvo ${this.titolo}`); }\n}",
      "exercise": "Definisci un'interfaccia Notificabile con metodo invia(msg: string): boolean e implementala in una classe EmailNotifica con proprietà private destinatario: string nel costruttore."
    },
    {
      "section": "4.1",
      "title": "Generics (<T>) e Vincoli (extends)",
      "material": "I Generics creano componenti riutilizzabili che preservano il tipo esatto passato\ndall'utente. <T extends Vincolo> limita i tipi ammessi.\ninterface ConLunghezza { length: number; }\nfunction logLunghezza<T extends ConLunghezza>(elemento: T): T {\n  console.log(elemento.length);\n  return elemento;\n}\nconst s = logLunghezza(\"TypeScript\"); // s mantiene il tipo string",
      "exercise": "Scrivi una funzione generica primoElemento<T>(lista: T[]): T | undefined e una funzione estraiProprieta<T, K extends keyof T>(ogg: T, chiave: K): T[K]."
    },
    {
      "section": "4.2",
      "title": "Operatori Avanzati (keyof, typeof, ReturnType, Awaited, satisfies)",
      "material": "keyof T estrae l'union delle chiavi di T. satisfies verifica che un valore rispetti un tipo\nsenza allargare o perdere la specificità inferita dei suoi valori. Awaited<T> estrae il tipo risolto da una\nPromise.\nconst palette = {\n  rosso: [255, 0, 0],\n  verde: \"#00ff00\"\n} satisfies Record<string, string | number[]>;\npalette.rosso.map(x => x); // Funziona! TS sa che 'rosso' è number[]",
      "exercise": "Crea un oggetto configRotte che mappi nomi di rotte a stringhe usando satisfies Record<string, `/${string}`> in modo che ogni percorso debba iniziare obbligatoriamente con /."
    },
    {
      "section": "4.3",
      "title": "Tutti i Utility Types Essenziali (Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract)",
      "material": "Partial<T> rende tutte le proprietà opzionali; Required<T> tutte obbligatorie; \nReadonly<T> immutabili; Pick<T, K> seleziona solo le chiavi K; Omit<T, K> rimuove le chiavi K; \nRecord<K, V> costruisce un dizionario tipizzato.\ninterface Articolo { id: number; titolo: string; testo: string; bozza: boolean; }\ntype NuovoArticolo = Omit<Articolo, \"id\">;\ntype AggiornaArticolo = Partial<NuovoArticolo>;\ntype Anteprima = Pick<Articolo, \"id\" | \"titolo\">;",
      "exercise": "Partendo da un'interfaccia Utente (id, nome, password, ruolo), usa Omit per creare UtentePubblico (senza password), Partial per UtentePatch e Record<string, UtentePubblico> per una mappa utenti."
    },
    {
      "section": "4.4",
      "title": "Mapped Types, Conditional Types (T extends U ? X : Y) e infer",
      "material": "I Mapped Types iterano sulle chiavi per generare nuovi tipi ([K in keyof T]). I\nConditional Types applicano logica condizionale a livello di tipo, usando infer per catturare tipi interni.\ntype Nullable<T> = { [K in keyof T]: T[K] | null };\ntype ElementoArray<T> = T extends (infer U)[] ? U : T;\ntype Num = ElementoArray<number[]>; // number",
      "exercise": "Crea un Mapped Type Getters<T> che trasformi ogni proprietà prop: Tipo di un'interfaccia in un metodo getProp: () => Tipo usando Template Literal Types (`get${Capitalize<string & K>}`)."
    }
  ]
} as const;
