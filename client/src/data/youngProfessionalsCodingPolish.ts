import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_PL: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "wiek 5–7 · Robot Strzałka",
      goal: "Sekwencje i instrukcje",
      task: "Narysuj siatkę 4 × 4. Wybierz zabawkę jako robota i inną zabawkę jako cel. Idź do przodu, skręć w prawo i skręć w lewo, a następnie zbuduj i przetestuj trasę.",
      hint: "Podawaj po jednej instrukcji. Jeśli robot pójdzie w złą stronę, zmień tylko jedną strzałkę.",
    },
    {
      title: "wiek 5–7 · Podłoga to lawa",
      goal: "Planowanie i debugowanie",
      task: "Spójrz na siatkę z kwadratami lawy. Zaprogramuj bezpieczną drogę do gwiazdy, a następnie wypróbuj inną sekwencję i napraw ją bez dotykania lawy.",
      hint: "Podążaj lewą krawędzią w górę, a następnie przejdź wzdłuż górnej krawędzi.",
    },
    {
      title: "wiek 5–7 · Historia w trzech przykazaniach",
      goal: "Kolejność działań",
      task: "Wybierz postać i opowiedz, co dzieje się na początku, w środku i na końcu. Pokaż trzy akcje za pomocą rysunków lub bloków ScratchJr.",
      hint: "Przesuń jedną akcję i sprawdź jak zmienia się historia.",
    },
    {
      title: "wiek 5–7 · Postać się porusza",
      goal: "Rozpocznij wydarzenia i ruch",
      task: "W ScratchJr wybierz tło i postać. Dodaj blok startowy i bloki ruchu, aby przybliżyć postać do obiektu.",
      hint: "Zacznij od kilku kroków i sprawdź, gdzie zakończy się postać.",
    },
    {
      title: "wiek 5–7 · Powtórz taniec",
      goal: "Powtórzenie",
      task: "Utwórz taniec z dwoma różnymi ruchami. Użyj bloku Powtórz, aby uruchomić sekwencję trzy razy, a następnie porównaj ją z wersją bez pętli.",
      hint: "Umieść tylko te ruchy, które chcesz powtórzyć w Powtórz.",
    },
    {
      title: "wiek 5–7 · Wyścig żółwi",
      goal: "Porównywanie parametrów",
      task: "Wybierz dwie postacie i zorganizuj krótki wyścig. Zmień odległość, jaką każda z nich pokonuje i zobacz, która dotrze pierwsza.",
      hint: "Zmień jedną liczbę na raz, aby zobaczyć jej efekt.",
    },
    {
      title: "wiek 5–7 · Duży, mały, niewidzialny",
      goal: "Wygląd i kolejność",
      task: "Zmień rozmiar postaci: mały, potem duży i znowu mały. Dodaj pauzę pomiędzy akcjami.",
      hint: "Za każdym razem. sprawdź, czy sekwencja zaczyna się od początku",
    },
    {
      title: "wiek 5–7 · Gwiazdy Dźwięku",
      goal: "Kliknij wydarzenia",
      task: "Dodaj trzy gwiazdki do sceny. Zaprogramuj każdą z nich tak, aby reagowała na dotyk innym dźwiękiem lub ruchem.",
      hint: "Przetestuj każdą gwiazdę z osobna, zanim przetestujesz je wszystkie razem.",
    },
    {
      title: "wiek 5–7 · Spotkanie w kosmosie",
      goal: "Wydarzenia i interakcja",
      task: "Przesuń rakietę w stronę planety. Kiedy dwie postacie się spotkają, wpraw planetę w ruch lub wyświetl wiadomość.",
      hint: "Najpierw spraw, aby spotkanie zadziałało, a następnie dodaj efekt.",
    },
    {
      title: "wiek 5–7 · Kolorowe przesłanie",
      goal: "Komunikacja pomiędzy postaciami",
      task: "Niech jedna postać wyśle kolorową wiadomość, a drugą zaprogramuje tak, aby reagowała po odebraniu wiadomości.",
      hint: "Bloki wysyłające i odbierające muszą używać tego samego koloru.",
    },
    {
      title: "wiek 5–7 · Jedne drzwi, dwie sceny",
      goal: "Sekwencja opowieści",
      task: "Utwórz dwie strony. Na pierwszej postać dociera do drzwi. Na drugiej postać wchodzi do nowego pokoju i się przywita.",
      hint: "Zdecyduj, co musi się wydarzyć, zanim historia przejdzie na drugą stronę.",
    },
    {
      title: "wiek 5–7 · Głos Postaci",
      goal: "Dźwięk i opowiadanie historii",
      task: "Nagraj krótką linijkę dla postaci i dodaj ją we właściwym momencie historii. Poproś osobę dorosłą o pomoc w zakresie uprawnień do mikrofonu.",
      hint: "Zapisz jedną prostą linijkę; nie podawaj pełnego imienia i nazwiska ani danych osobowych.",
    },
    {
      title: "wiek 5–7 · Ryba w ruchu",
      goal: "Ciągłe pętle",
      task: "Stwórz akwarium z dwiema poruszającymi się rybami, powtarzając sekwencję. Dodaj prosty sposób na zatrzymanie lub ponowne uruchomienie sceny.",
      hint: "Używaj niekończącej się pętli tylko dla akcji, która powinna być kontynuowana.",
    },
    {
      title: "wiek 5–7 · Przyjazny Labirynt",
      goal: "Precyzja i debugowanie",
      task: "Narysuj labirynt z kilkoma ścieżkami. Zaprogramuj postać tak, aby dotarła do wyjścia, przetestuj trasę i napraw kroki, które powodują, że uderza ona w ścianę.",
      hint: "Jeśli utknie, wróć do ostatniego prawidłowego miejsca i zmień następne polecenie.",
    },
    {
      title: "wiek 5–7 · Złap gwiazdę",
      goal: "Projektowanie reguł gry",
      task: "Stwórz prostą grę: postać porusza się w stronę gwiazdy i świętuje, gdy jej dotknie. Przetestuj regułę więcej niż raz.",
      hint: "Buduj jedną regułę na raz: ruch, następnie spotkanie z gwiazdą, a następnie świętowanie.",
    },
    {
      title: "wiek 5–7 · Projekt: Moja gra",
      goal: "Projektowanie i testowanie",
      task: "Narysuj ekran gry zawierający bohatera, cel i dwa obiekty. Zbuduj scenę, spróbuj zagrać i wyjaśnij dorosłemu, jak wygrać.",
      hint: "Małe dzieci powinny wykonywać tę czynność razem z osobą dorosłą.",
    },
  ],
  "8-10": [
    {
      title: "wiek 8–10 · Przeglądaj współrzędne",
      goal: "Współrzędne X i Y",
      task: "W Scratchu utwórz duszka i umieść go na środku, a następnie w każdym z czterech rogów, używając współrzędnych. Oznacz każdą pozycję.",
      hint: "Zmieniaj po jednej współrzędnej na raz i zwróć uwagę, w którą stronę porusza się duszek.",
    },
    {
      title: "wiek 8–10 · Płynna animacja",
      goal: "Pętle i kostiumy",
      task: "Przełączaj się między dwoma kostiumami duszków w pętli i dodaj krótkie oczekiwanie. Dostosuj synchronizację, aż ruch będzie wyglądał naturalnie.",
      hint: "Bez oczekiwania pętla może działać zbyt szybko, aby zobaczyć.",
    },
    {
      title: "wiek 8–10 · Sterowanie klawiaturą",
      goal: "Zdarzenia i wejście",
      task: "Utwórz postać sterowaną za pomocą klawiszy strzałek. Dodaj granice, aby nie mogła opuścić ekranu.",
      hint: "Najpierw przetestuj jeden kierunek, a następnie użyj tego samego pomysłu dla pozostałych.",
    },
    {
      title: "wiek 8–10 · Niewidzialna ściana",
      goal: "Warunki",
      task: "Narysuj kolorowy labirynt. Jeśli postać dotknie ściany, odeślij ją z powrotem do poprzedniego miejsca lub do punktu początkowego.",
      hint: "Przetestuj kontrolę kolizji, zanim ukończysz cały labirynt.",
    },
    {
      title: "wiek 8–10 · Przycisk efektów",
      goal: "Wydarzenia i wygląd",
      task: "Dodaj przycisk, który po kliknięciu zmienia kolor i rozmiar duszka. Dodaj drugie kliknięcie, które przywraca oryginalny wygląd.",
      hint: "Zresetuj efekty po rozpoczęciu projektu.",
    },
    {
      title: "wiek 8–10 · Postać zadaje pytanie",
      goal: "Dane wejściowe i odpowiedzi",
      task: "Niech postać zapyta, które zwierzę lubi ktoś najbardziej, i na tej podstawie ułóż zdanie. Użyj wymyślonych odpowiedzi do testowania.",
      hint: "Nie zbieraj prawdziwych nazwisk, danych kontaktowych ani danych osobowych.",
    },
    {
      title: "wiek 8–10 · Punkty dla Apple",
      goal: "Zmienne",
      task: "Utwórz zmienną o nazwie Wynik, która zaczyna się od zera i zwiększa się, gdy gracz dotknie jabłka. Dodaj ekran końcowy, gdy wynik osiągnie pięć.",
      hint: "Zresetuj wynik po ponownym uruchomieniu gry.",
    },
    {
      title: "wiek 8–10 · Zegar gry",
      goal: "Czas i warunki",
      task: "Dodaj 30-sekundowe odliczanie. Kiedy skończy się czas, zatrzymaj ruch i pokaż wynik.",
      hint: "Uruchom licznik czasu na początku, a nie tylko wtedy, gdy pojawi się komunikat końcowy.",
    },
    {
      title: "wiek 8–10 · Spadające klony",
      goal: "Powtórzenie i obiekty",
      task: "Twórz kopie małych gwiazdek pojawiających się od góry w regularnych odstępach. Usuń każdą gwiazdkę, gdy dotrze do dołu.",
      hint: "Usuń kopie, które nie są już widoczne, aby nie wypełniały gry.",
    },
    {
      title: "wiek 8–10 · Quiz składający się z dwóch pytań",
      goal: "Wiadomości i warunki",
      task: "Utwórz quiz z dwoma pytaniami wielokrotnego wyboru. Pokaż inną odpowiedź w przypadku dobrego lub złego wyboru i zaktualizuj wynik.",
      hint: "Ułóż pytania i nie proś gracza o podanie danych osobowych.",
    },
    {
      title: "wiek 8–10 · Wiadomości pomiędzy duszkami",
      goal: "Koordynowanie wydarzeń",
      task: "Niech jeden duszek wyśle wiadomość, gdy osiągnie cel; inny duszek powinien zareagować, pokazując zdanie.",
      hint: "Używaj wyraźnych nazw wiadomości i sprawdzaj, czy wysyłanie i odbieranie odpowiadają.",
    },
    {
      title: "wiek 8–10 · Dźwięk we właściwym czasie",
      goal: "Zdarzenia i kolejność",
      task: "Dodaj jeden dźwięk na początku i drugi po zakończeniu gry, ale nie ma dźwięku podczas ruchu. Sprawdź, czy zdarzenia są oddzielne.",
      hint: "Używaj dźwięków z biblioteki aplikacji lub nagrań zatwierdzonych przez osobę dorosłą.",
    },
    {
      title: "wiek 8–10 · Labirynt Poziomów",
      goal: "Modułowa konstrukcja",
      task: "Utwórz dwa poziomy, które stają się trudniejsze. Kiedy gracz dotrze do pierwszego wyjścia, przejdź na drugi poziom.",
      hint: "Przywróć postać do jej pozycji początkowej na każdym poziomie.",
    },
    {
      title: "wiek 8–10 · Detektyw błędów",
      goal: "Debugowanie",
      task: "Zduplikuj mały projekt i dodaj nieszkodliwy błąd, np. wynik zwiększający się dwukrotnie. Znajdź i napraw blok, który go powoduje.",
      hint: "Obserwuj, co się stanie, zgaduj i testuj jedną zmianę na raz.",
    },
    {
      title: "wiek 8–10 · Project: Złap obiekty",
      goal: "Łączenie pojęć",
      task: "Stwórz grę ze sterowaniem, przedmiotami kolekcjonerskimi, wynikiem i warunkiem końcowym. Napisz zasady i poproś kogoś o przetestowanie.",
      hint: "Najpierw utwórz najprostszą działającą grę; dodaj efekty po zadziałaniu reguł.",
    },
    {
      title: "wiek 8–10 · Projekt: wersja 2",
      goal: "Testowanie i doskonalenie",
      task: "Poproś testera o wypróbowanie gry. Zanotuj jeden problem, napraw go i porównaj pierwszą wersję z zaktualizowaną.",
      hint: "Poproś o opinię na temat gry; nie zbieraj danych osobowych testera.",
    },
  ],
  "11-13": [
    {
      title: "wiek 11–13 · Wejście i wyjście",
      goal: "Zmienne i konwersje",
      task: "Napisz program w języku Python, który pyta o liczbę i wypisuje jej podwójną i potrójną wartość. Obsługuj wprowadzanie numeryczne i spróbuj także wprowadzić nieprawidłowe dane.",
      hint: "input() zwraca tekst:, konwertuje wartość i obsługuje ValueError.",
    },
    {
      title: "wiek 11–13 · Konwerter jednostek",
      goal: "Operatory i funkcje",
      task: "Utwórz jedną funkcję do konwersji kilometrów na metry i drugą do konwersji minut na sekundy. Dodaj trzy testy z oczekiwanymi wynikami.",
      hint: "Nadaj każdej funkcji opisową nazwę i zwróć jej wynik.",
    },
    {
      title: "wiek 11–13 · Żółw: Wielokąty",
      goal: "Pętle i kąty",
      task: "Użyj żółwia i pętli for, aby narysować trójkąt, kwadrat i sześciokąt. Użyj ponownie funkcji, która przyjmuje liczbę boków.",
      hint: "Kąt zewnętrzny wynosi 360 podzielonych przez liczbę boków.",
    },
    {
      title: "wiek 11–13 · Gotowa lista zakupów",
      goal: "Listy i indeksowanie",
      task: "Utwórz listę pięciu gotowych produktów. Dodaj jeden element, usuń jeden i wydrukuj pierwszy i ostatni element.",
      hint: "Sprawdź długość listy przed użyciem indeksu.",
    },
    {
      title: "wiek 11–13 · Zgadnij liczbę",
      goal: "Pętle i warunki",
      task: "Wygeneruj losową liczbę od 1 do 20 i pytaj o domysły, aż użytkownik ją otrzyma. Powiedz, czy każde zgadnięcie jest za wysokie, czy za niskie.",
      hint: "Ogranicz liczbę domysłów i użyj jasnego komunikatu wyjściowego.",
    },
    {
      title: "wiek 11–13 · Kamień, papier, nożyczki",
      goal: "Wybory i logika",
      task: "Pozwól użytkownikowi wybrać ruch, wygeneruj ruch komputera i zdecyduj, czy będzie remis, czy kto wygra. Przetestuj każdą kombinację.",
      hint: "Najpierw sprawdź remis, a następnie zastosuj trzy zwycięskie warunki.",
    },
    {
      title: "wiek 11–13 · Funkcja zliczania",
      goal: "Funkcje i agregacja",
      task: "Napisz funkcję, która pobiera listę liczb i zwraca wartość minimalną, maksymalną i średnią. Sprawdza puste listy i wartości dziesiętne.",
      hint: "Nie dziel przez zero, gdy lista jest pusta.",
    },
    {
      title: "wiek 11–13 · Słownik punktacji",
      goal: "Słowniki i aktualizacje",
      task: "Utwórz słownik wymyślonych nazw drużyn i ich wyników. Zaktualizuj jeden wynik i wydrukuj drużynę z największą liczbą punktów.",
      hint: "Używaj fikcyjnych imion, a nie imion kolegów z klasy.",
    },
    {
      title: "wiek 11–13 · Wyszukaj przedmiot",
      goal: "Wyszukiwanie liniowe",
      task: "Napisz funkcję, która wyszukuje wartość na liście i zwraca jej pozycję lub nieznalezioną wiadomość. Testuje pierwszy element, ostatni element i brakującą wartość.",
      hint: "Zdecyduj, co funkcja powinna zwrócić, zanim ją zapiszesz.",
    },
    {
      title: "wiek 11–13 · Sortuj Bez sortowania()",
      goal: "Algorytmy sortowania",
      task: "Sortuj krótką listę liczb, korzystając z wybranej przez siebie prostej metody sortowania. Drukuj listę po każdym kroku, aby zobaczyć, jak się zmienia.",
      hint: "Użyj tylko kilku wartości i zapisz regułę algorytmu.",
    },
    {
      title: "wiek 11–13 · Przeczytaj plik CSV",
      goal: "Pliki i wiersze strukturalne",
      task: "Utwórz ręcznie plik CSV z wymyślonymi danymi książki. Przeczytaj jego wiersze za pomocą modułu csv Pythona i wydrukuj każdy tytuł i liczbę stron. Nie używaj danych osobistych.",
      hint: 'Użyj znaku newline="" i modułu csv zamiast ręcznie dzielić tekst.',
    },
    {
      title: "wiek 11–13 · Mały quiz",
      goal: "Struktury danych i scoring",
      task: "Zapisz trzy pytania na liście słowników, pokaż opcje i oblicz końcowy wynik. Dodaj wyjaśnienie prawidłowej odpowiedzi.",
      hint: "Zachowaj oddzielnie tekst pytania, opcje wyboru i oczekiwaną odpowiedź.",
    },
    {
      title: "wiek 11–13 · Debugowanie z hipotezą",
      goal: "Testowanie i debugowanie",
      task: "Napisz trzy proste testy dla funkcji obliczającej średnią. Celowo dodaj błąd występujący na krawędzi, a następnie napraw go za pomocą komunikatu testowego.",
      hint: "Odtwórz błąd na najmniejszym możliwym przykładzie.",
    },
    {
      title: "wiek 11–13 · Licznik słów",
      goal: "Ciągi i słowniki",
      task: "Analizuj wymyślone zdanie, normalizuj wielkość liter i interpunkcję oraz policz, jak często pojawia się każde słowo.",
      hint: "Nie wpisuj prywatnego tekstu ani nie kopiuj wiadomości innych osób.",
    },
    {
      title: "wiek 11–13 · Project: Przygoda z wyborem ścieżki",
      goal: "Łączenie programu",
      task: "Utwórz opowiadanie tekstowe z trzema możliwościami wyboru, inwentarzem i co najmniej dwoma zakończeniami. Narysuj diagram wyboru przed rozpoczęciem kodowania.",
      hint: "Użyj małych funkcji dla scen i sprawdź, czy każdy wybór może osiągnąć zakończenie.",
    },
    {
      title: "wiek 11–13 · Project: Ulepsz kod",
      goal: "Refaktoryzacja i prezentacja",
      task: "Zorganizuj przygodę w funkcje, dodawaj instrukcje i testuj każdą ścieżkę. Przedstaw jeden wybrany projekt i jeden naprawiony błąd.",
      hint: "Zachowaj kopię roboczą przed zmianą kodu.",
    },
  ],
  "14-17": [
    {
      title: "wiek 14–17 · Typy i konwersje Python:",
      goal: "Typy, dane wejściowe i walidacja",
      task: "Napisz narzędzie wiersza poleceń, które konwertuje jednostki miary. Sprawdza poprawność danych nienumerycznych i danych wejściowych spoza zakresu; Oddzielna logika konwersji i interfejs na funkcje.",
      hint: "Funkcje konwersji powinny być czyste i posiadać niezależne testy.",
    },
    {
      title: "wiek 14–17 · Funkcje z kontraktami",
      goal: "Interfejsy i testy",
      task: "Zaimplementuj funkcje do obliczania średniej i mediany. Zdefiniuj zachowanie pustych danych wejściowych, miejsc dziesiętnych i nieprawidłowych wartości, a następnie dodaj testy jednostkowe.",
      hint: "Wyraźnie określ warunki wstępne, typy zwracanych wartości i możliwe wyjątki.",
    },
    {
      title: "wiek 14–17 · Kolekcje i złożoność",
      goal: "Listy, krotki i słowniki",
      task: "Rozwiąż ten sam problem z liczeniem za pomocą listy i słownika. Porównaj czytelność i wymaganą pracę przy użyciu coraz większych syntetycznych zbiorów danych.",
      hint: "Wybierz strukturę danych w oparciu o najczęściej wykonywane przez program operacje.",
    },
    {
      title: "wiek 14–17 · Parser tekstu",
      goal: "Ciągi i niezaufane dane wejściowe",
      task: "Zbuduj analizator składni linii w zdefiniowanym formacie. Obsługa niekompletnych linii, spacji i nieoczekiwanych separatorów bez zatrzymywania całego programu.",
      hint: "Zweryfikuj każde pole przed jego użyciem i zwróć zrozumiałe błędy.",
    },
    {
      title: "wiek 14–17 · Szukaj i sortuj",
      goal: "Algorytmy i złożoność",
      task: "Implementuj wyszukiwanie liniowe i binarne na posortowanych danych. Sprawdź puste dane wejściowe, brakujące wartości i duplikaty; porównaj liczbę porównań.",
      hint: "Wyszukiwanie binarne wymaga najpierw posortowania danych.",
    },
    {
      title: "wiek 14–17 · Czytaj i zapisuj plik CSV",
      goal: "Solidne operacje we/wy plików",
      task: "Odczytaj syntetyczny plik CSV, sprawdź jego nagłówki i wartości, oblicz podsumowanie i zapisz go w nowym pliku. Nie zastępuj oryginału.",
      hint: "Użyj pathlib i csv; obsłuż brakujące pliki i zniekształcone wiersze.",
    },
    {
      title: "wiek 14–17 · Radź sobie z błędami w jasny sposób",
      goal: "Wyjątki i rejestrowanie",
      task: "Wyraźna obsługa brakującego pliku, nieprawidłowego formatu i nieprawidłowych danych wejściowych. Rejestrowanie przydatnej wiadomości bez ukrywania nieoczekiwanych wyjątków.",
      hint: "Nie używaj szerokiego bloku z wyjątkiem, który zamienia każdy błąd w sukces.",
    },
    {
      title: "wiek 14–17 · Moduły i pakiety",
      goal: "Kod organizacyjny",
      task: "Podziel mały program na moduły dla logiki, wejść/wyjść i interfejsu wiersza poleceń. Zdefiniuj punkt wejścia i sprawdź importy z folderu projektu.",
      hint: "Unikaj wykonywania operacji lub czytania plików podczas importu.",
    },
    {
      title: "wiek 14–17 · Zajęcia z obowiązkami",
      goal: "Podstawowe programowanie obiektowe",
      task: "Modeluj wyimaginowaną bibliotekę za pomocą klas Książka i Katalog. Dodaj wyszukiwanie i wypożyczanie, a następnie testuj dostępne i już wypożyczone książki.",
      hint: "Używaj obiektów tylko wtedy, gdy upraszczają stan i zachowanie; Unikaj klas dekoracyjnych.",
    },
    {
      title: "wiek 14–17 · Testy automatyczne",
      goal: "Testy jednostkowe i przypadki brzegowe",
      task: "Napisz testy pytest dla funkcji normalizującej dane. Uwzględnij prawidłowe, puste i zniekształcone wartości, każda z oczekiwanym wynikiem.",
      hint: "Test powinien sprawdzać obserwowalne zachowanie, a nie szczegóły wewnętrzne.",
    },
    {
      title: "wiek 14–17 · Bezpiecznie korzystaj z publicznego API",
      goal: "HTTP i JSON",
      task: "Zadzwoń do udokumentowanego publicznego punktu końcowego, sprawdź stan i schemat odpowiedzi oraz wydrukuj tylko pola nieosobowe. Postępuj zgodnie z ograniczeniami i warunkami usługi.",
      hint: "Nie umieszczaj tajnych kluczy w kodzie ani nie wysyłaj danych osobowych; Poproś osobę dorosłą o nadzór.",
    },
    {
      title: "wiek 14–17 · Odporne żądania",
      goal: "Przekroczenia limitu czasu i nieudane odpowiedzi",
      task: "Dodawanie limitów czasu, obsługi statusu HTTP i sprawdzania poprawności pól do klienta uczącego się. Testowanie pustej odpowiedzi i nieosiągalnego żądania.",
      hint: "Nie próbuj ponownie bez limitu lub zignoruj błędy sieciowe.",
    },
    {
      title: "wiek 14–17 · Sparametryzowany SQL",
      goal: "Zapytania i bezpieczeństwo danych",
      task: "Utwórz lokalną bazę danych SQLite ze zmyślonymi danymi. Napisz zapytania i filtry SELECT przy użyciu parametrów, a następnie zweryfikuj wyniki za pomocą testów.",
      hint: "Nie twórz zapytań poprzez łączenie wartości dostarczonych przez użytkownika.",
    },
    {
      title: "wiek 14–17 · Małe narzędzie wiersza poleceń",
      goal: "Argumenty i użyteczność",
      task: "Zbuduj narzędzie wiersza poleceń, które akceptuje ścieżkę CSV i kolumnę do analizy. Wyświetla pomoc, sprawdza poprawność argumentów i zwraca odpowiednie kody wyjścia.",
      hint: "Użyj argparse i krótkich wiadomości; nie drukuj całego zestawu danych.",
    },
    {
      title: "wiek 14–17 · Analizator danych lokalnych Project:",
      goal: "Projekt od końca do końca",
      task: "Zbuduj narzędzie, które odczytuje syntetyczny plik CSV, sprawdza poprawność danych, oblicza statystyki i zapisuje wyniki oraz wykres. Konfiguracja dokumentu i ograniczenia.",
      hint: "Trzymaj dane wejściowe, obliczenia i dane wyjściowe oddzielnie i przetestuj transformacje.",
    },
    {
      title: "wiek 14–17 · Profesjonalna recenzja Project:",
      goal: "Jakość, dokumentacja i wersja demonstracyjna",
      task: "Przejrzyj projekt: dodaj plik README, testy brzegowe i powtarzalny przykład. Przedstaw swoje wybory techniczne i jedno ograniczenie, które pozostaje.",
      hint: "Używaj wyłącznie danych fikcyjnych lub danych publicznych ze zweryfikowaną licencją.",
    },
  ],
};
