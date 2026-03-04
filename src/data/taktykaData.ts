export const taktykaData = [
  {
    id: "modul-1",
    title: "1. Oś Czasu i Procedury",
    description: "Postępowanie sprawdzające, dochodzenie, śledztwo i uprawnienia stron.",
    content: `
      <h3>I. Etapy postępowania i kluczowe terminy (Oś czasu)</h3>
      <div class="content-block">
        <h4>1. Postępowanie sprawdzające (Art. 307 k.p.k.)</h4>
        <ul>
          <li><strong>Termin podstawowy:</strong> Niezwłocznie po otrzymaniu zawiadomienia o przestępstwie.</li>
          <li><strong>Termin maksymalny:</strong> 30 dni.</li>
          <li><strong>Cel:</strong> Ustalenie, czy zachodzi uzasadnione podejrzenie popełnienia przestępstwa.</li>
          <li><strong>Ograniczenia:</strong> Nie przeprowadza się dowodów z opinii biegłego ani czynności wymagających spisania protokołu (wyjątek: przesłuchanie zawiadamiającego).</li>
        </ul>
        
        <h4>2. Dochodzenie w niezbędnym zakresie (Art. 308 k.p.k.)</h4>
        <ul>
          <li><strong>Termin (czas trwania):</strong> W granicach konieczności (zabezpieczenie śladów).</li>
          <li><strong>Termin na wydanie postanowienia:</strong> Do 5 dni od dnia pierwszej czynności procesowej.</li>
          <li><strong>Wymóg:</strong> W ciągu 5 dni prokurator musi wydać postanowienie o wszczęciu śledztwa/dochodzenia lub o umorzeniu.</li>
        </ul>

        <h4>3. Dochodzenie (Art. 325i k.p.k.)</h4>
        <ul>
          <li><strong>Termin podstawowy:</strong> 2 miesiące.</li>
          <li><strong>Przedłużenie (I stopień):</strong> Do 3 miesięcy (Prokurator).</li>
        </ul>

        <h4>4. Śledztwo (Art. 310 k.p.k.)</h4>
        <ul>
          <li><strong>Termin podstawowy:</strong> 3 miesiące.</li>
          <li><strong>Przedłużenie (I stopień):</strong> Do roku (Prokurator nadzorujący).</li>
        </ul>
      </div>

      <h3>II. Kluczowe procedury i uprawnienia (Art. 182, 183, 308)</h3>
      <div class="content-block">
        <h4>1. Prawo do odmowy składania zeznań (Art. 182 k.p.k.)</h4>
        <p><strong>Kto:</strong> Osoba najbliższa dla oskarżonego/podejrzanego. Jeśli świadek skorzysta z art. 182, jego wcześniejsze zeznania nie mogą służyć za dowód.</p>
        
        <h4>2. Prawo do uchylenia się od odpowiedzi (Art. 183 k.p.k.)</h4>
        <p>Świadek może uchylić się od odpowiedzi na konkretne pytanie, jeśli odpowiedź mogłaby narazić go na odpowiedzialność karną.</p>
        
        <h4>3. Zatrzymanie osoby (Art. 244 i 248 k.p.k.)</h4>
        <ul>
          <li><strong>Czas zatrzymania przez Policję:</strong> Maksymalnie 48 godzin.</li>
          <li><strong>Decyzja sądu:</strong> Sąd ma kolejne 24 godziny. Łącznie max 72h.</li>
        </ul>
      </div>
    `
  },
  {
    id: "modul-2",
    title: "2. Taktyka Procesowa i Status",
    description: "Zmiana statusu na podejrzanego, umorzenia, przesłanki art. 17 k.p.k.",
    content: `
      <h3>I. Zmiana statusu osoby i prawa stron</h3>
      <div class="content-block">
        <h4>1. Przedstawienie zarzutów (Art. 313 k.p.k.)</h4>
        <p>Moment przejścia ze świadka (musi mówić prawdę) na podejrzanego (może odmawiać i mijać się z prawdą).</p>
        
        <h4>2. Obrona obligatoryjna (Art. 79 i 80 k.p.k.)</h4>
        <p class="warning-text">Kiedy musisz wezwać obrońcę, inaczej czynność jest nieważna:</p>
        <ul>
          <li>Podejrzany nie ukończył 18 lat.</li>
          <li>Jest głuchy, niemy lub niewidomy.</li>
          <li>Zachodzi wątpliwość poczytalności.</li>
        </ul>
      </div>

      <h3>II. Zakończenie postępowania (Warianty)</h3>
      <div class="content-block">
        <h4>1. Wniosek o skazanie bez rozprawy (Art. 335 k.p.k.)</h4>
        <p>Dobrowolne poddanie się karze. Podejrzany przyznaje się, a kara jest uzgadniana z prokuratorem (brak aktu oskarżenia, szybki finał).</p>
        
        <h4>2. Umorzenie postępowania</h4>
        <ul>
          <li>Wobec niewykrycia sprawcy (Art. 322 k.p.k.). Wpisanie do rejestru i praca operacyjna trwa "na półce".</li>
          <li>Wobec braku danych uzasadniających podejrzenie (Art. 17 § 1).</li>
        </ul>
      </div>

      <h3>III. Negatywne przesłanki procesowe (Art. 17 k.p.k.) [CHECKLISTA]</h3>
      <div class="content-block">
        <ol>
          <li>Brak czynu lub dostatecznych danych.</li>
          <li>Czyn nie społecznie szkodliwy (Znikoma szkodliwość).</li>
          <li>Przedawnienie karalności.</li>
          <li>Brak skargi uprawnionego oskarżyciela (np. ofiara kradzieży wewnątrzrodzinnej nie składa wniosku).</li>
        </ol>
      </div>
    `
  },
  {
    id: "modul-3",
    title: "3. Środki Zapobiegawcze i Ekspertyzy",
    description: "Dozór, poręczenia, powołanie biegłych i zawieszenia.",
    content: `
      <h3>I. Wolnościowe Środki Zapobiegawcze</h3>
      <div class="content-block">
        <h4>1. Dozór Policji (Art. 275 k.p.k.)</h4>
        <p>Nadzór nad podejrzanym. Naruszenie może skutkować surowszym środkiem (wypuszczenie Listu Gończego na TA).</p>
        
        <h4>2. Nakaz opuszczenia lokalu (Art. 275a k.p.k.)</h4>
        <p>Przemoc domowa. Policjant ma prawo użyć natychmiastowo tego prawa. Naruszenie tego = osobne przestępstwo (Art. 244b k.k.).</p>
      </div>

      <h3>II. Biegli i Ekspertyzy (Art. 193 k.p.k.)</h3>
      <div class="content-block">
        <p>Dowody z opinii. Potrzebne postanowienie o dopuszczeniu dowodu. W przypadku problemów psychicznych (Art. 202 k.p.k.) musi powołać <b>dwóch</b> psychiatrów.</p>
      </div>

      <h3>III. Zawieszenie Postępowania (Art. 22 k.p.k.)</h3>
      <div class="content-block">
        <p>To nie umorzenie. Termin przedawnienia biegnie. Tryb używany gdy np. sprawca ukrywa się (Poszukiwany) lub oczekujesz na pomoc prawną z zagranicy długie miesiące.</p>
      </div>
    `
  },
  {
    id: "modul-4",
    title: "4. Czynności Specjalistyczne i Cyfrowe",
    description: "Oględziny cyfrowe, BTS, Niebieski Pokój, Konfrontacje.",
    content: `
      <h3>I. Dowody Cyfrowe i Telekomunikacyjne</h3>
      <div class="content-block">
        <h4>1. Bilingi i BTS (Art. 218 k.p.k.)</h4>
        <p>Od operatora tylko z postanowieniem Prokuratora/Sądu (z wyjątkiem trybu życia i śmierci, ale to obwarowane). Nienaruszanie struktury komputera – to zadanie dla biegłego.</p>
        <h4>2. Podsłuch procesowy (Art. 237 k.p.k.)</h4>
        <p>Sąd nakazuje, a nie prokurator. Max 3 miesiące. Dowód idący prosto na wokandę.</p>
      </div>

      <h3>II. Świadkowie Ochronni - Zagrożenie uniewinnienia</h3>
      <div class="content-block warning-block">
        <h4>1. Przesłuchanie dziecka (Art. 185a i b k.p.k.)</h4>
        <p>ZABRONIONE JEST by policjant pisał protokół dla ofiary przestępstw seksualnych/pedofilii na komendzie. Prowadzi to SĄD w Niebieskim Pokoju z psychologiem. Policjant tylko przyjmuje notatkę i wnioskuje.</p>
        
        <h4>2. Przesłuchanie DOROSŁEJ ofiary zgwałcenia</h4>
        <p>Również przesłuchuje SĄD. Policjant zabezpiecza dowody, ale nie rozpytuje szeroko ze szczegółami. Grozi "owocem zatrutego drzewa".</p>
      </div>
    `
  },
  {
    id: "modul-5",
    title: "5. Technika Przesłuchań",
    description: "Czego wolno, a czego unikać by nie spalić protokołu i dane niejawne.",
    content: `
      <h3>I. Metodyka (Art. 171 k.p.k.)</h3>
      <div class="content-block">
        <p>Najpierw narracja, swoboda wypowiedzi, a dopiero później pytania. Zakazuje się przymusu, podstępów. Poligraf (wariograf) zabroniony w samym przesłuchaniu!</p>
      </div>

      <h3>II. Ochrona w protokole - Dane Zastrzeżone</h3>
      <div class="content-block">
        <h4>Art. 191 § 3 k.p.k. - Bardzo Ważne</h4>
        <p>Jeśli świadek boi się o zdrowie/rodzinę, adres podajesz jako np. "Prokuratura/Komenda". Adres zamieszkania chowa się w załączniku niejawnym dla sądu. Pisma przyjdą na rewir.</p>
      </div>

      <h3>III. Pośrednicy i Tłumacze</h3>
      <div class="content-block">
        <p>Przesłuchanie obcokrajowca lub niemowy wymaga wezwania i ślubowania tłumacza. Dokument przesłuchania głuchoniemego bez papierów tłumacza to błąd kardynalny upadający od razu z woli adwokata.</p>
      </div>
    `
  },
  {
    id: "modul-6",
    title: "6. Nieletni i Młodociani",
    description: "Pole Minowe pomiędzy Sądami Rodzinnymi a KPK.",
    content: `
      <h3>I. Kalkulator Wieku</h3>
      <div class="content-block">
        <ul>
          <li><strong>Poniżej 13 lat:</strong> Tylko prewencja. Nie podlega karze.</li>
          <li><strong>13 do 17 lat:</strong> Podlega Sądowi Rodzinnemu (PID). Nieletni sprawca czynu karalnego.</li>
          <li><strong>WYJĄTEK (Od 15 lat - Bandycki 10 KK):</strong> Morderstwo, brutalny gwałt itp. Odpowiada jak dorosły. Wdraża się KPK + obrońcę z racji nieletności!</li>
          <li><strong>Powyżej 17 roku:</strong> W prawie karnym traktowany już jak dorosły (PDOZ / Zwykły Dołek).</li>
        </ul>
      </div>

      <h3>II. Prowadzenie Czynności</h3>
      <div class="content-block">
        <p>W sprawach nieletnich do 17 roku nie stosujemy ostrzeżeń "233 kk o odpowiedzialności karnej". Wymagany jest w przesłuchaniu rodzic/opiekun prawny albo nauczyciel!</p>
      </div>
    `
  },
  {
    id: "modul-7",
    title: "7. Akta, Biurokracja, ENA/END",
    description: "Jak układać podziały segregatorowe i kwalifikować zbiegi.",
    content: `
      <h3>I. Tomy A i B</h3>
      <div class="content-block">
        <h4>Akta A (Dla Sądu)</h4>
        <p>Fakty i dowody: Protokoły, opinie, zarzuty, KRK kartoteki kaukaskie. Tu obrońca podsądnego ogląda co masz na klienta.</p>
        <h4>Akta B (Robocze)</h4>
        <p>Bilingi robocze, notatki służbowe, plany śledcze i zabezpieczone adresy. NIE UDZIELASZ ICH PODEJRZANEMU W ART. 321.</p>
      </div>

      <h3>II. Zbiegi (Art. 11 § 2 k.k.)</h3>
      <div class="content-block">
        <p>Kto kradnie z rozbojem okradając kiosk z szybą... stosuje się kumulatywną ocenę. "Przy zastos. art. 11 § 2 k.k." oznacza "Złamał dwa prawa jednym ciosem".</p>
      </div>

      <h3>III. Stosunki zza Granicy (ENA/END)</h3>
      <div class="content-block">
        <p>Europejski Nakaz Aresztowania poszukuje krytych, END (Europejski Nakaz Dochodzeniowy) powołuje prokuraturę zagraniczną do przesłuchania Niemca, Czecha – polska policja tam nie dzwoni prywatnie.</p>
      </div>
    `
  },
  {
    id: "modul-8",
    title: "8. Prawa Drogowe i Tajemnice",
    description: "Prawo Jazdy, Dowody rejestracyjne, Mediacja, Zrywanie blokad lekarskich.",
    content: `
      <h3>I. Zatrzymanie Praw Jazdy (Art. 135 PoRD)</h3>
      <div class="content-block">
        <p>Zatrzymujesz przy pijanych i ciężkich. Policjant ma tylko <strong>7 dni</strong> by wręczyć to do Prokuratora, Pan P. ma kolejne 14 dni by to zaakceptować u Sędziego. Niedopilnowanie terminów uwalnia prawo jazdy za błąd systemowy!</p>
      </div>

      <h3>II. Mur Tajemniczości</h3>
      <div class="content-block">
        <ul>
          <li><strong>Tajemnica Lekarska:</strong> Przerywana wyłącznie nakazem Sądu.</li>
          <li><strong>Tajemnica Adwokacka (Art. 178 k.p.k.):</strong> Absolutna, niezrywalna. Obrońcy nie wolno tknąć / przesłuchać, spora pułapka!</li>
          <li><strong>Tajemnica Bankowa:</strong> Postanowienie wydawane przez prowadzącego prokuratora rzuca banki na kolana w sprawach o oszustwa.</li>
        </ul>
      </div>

      <h3>III. Magazyn Dowodowy (Depozyt)</h3>
      <div class="content-block">
        <p>Nie chomikuj rzeczy. Telefon powraca do pasera tylko gdy udowodni Ci, że to jego po 230 k.p.k. Lecz gdy nielokalny spór: Sąd podejmuje się rozstrzygnięcia jako Depozyt Sądowy.</p>
      </div>
    `
  },
  {
    id: "modul-9",
    title: "9. Cyber / Krypto Oszustwa BLIK",
    description: "Hacking, wyciąganie bilingów BLIK, seed phrase.",
    content: `
      <h3>I. Świat Krypto-Fraudy</h3>
      <div class="content-block">
        <p>Gotówka jest w sieci (blockchain). Hasło dostępowe "SEED PHRASE" składające się zazwyczaj z 12/24 słów trzyma się w głowach na kartkach. Zabezpiecz fizyczną kartkę, nie rób testowego wklepywania na własnym kompie operacyjnym - błąd techniczny! Sprzęt (Ledgery) zablokowany bez PINu to martwa cegła z art. 217 kpk.</p>
      </div>

      <h3>II. BLIK i Phishing z OLX</h3>
      <div class="content-block">
        <p>Nie trać czasu goniąc VPN Hackerów w Afryce w sprawach OLX BLIK. Celem numer 1 dla "śledzi" jest namierzenie <strong>Bankomatu i odbieraka "Słupa"</strong>. Monitoring i kod 6/6 jest w 95% do zidentyfikowania - w przeciwieństwie do czystego przejęcia IP.</p>
      </div>
      
      <h3>III. Zrzut Facebook / Messenger (Zasada URL)</h3>
      <div class="content-block">
        <p>Papierowy zrzut ekranu obroni w dyskusji tylko mecenas obrony, mówiąc że to Photoshop. Sporządź dowód oględzin Rzeczy (Konta), wypisz numery IP, całe URL a same zdj. i logi wydaj jako niepodważalny załącznik do protokołu.</p>
      </div>
    `
  },
  {
    id: "modul-10",
    title: "10. KSIP - Zarządzenie i Obsługa",
    description: "Zbiory danych, procedury rejestracji zdarzeń, nadawanie uprawnień i kary RODO.",
    content: `
      <h3>I. Krajowy System Informacyjny Policji (Struktura)</h3>
      <div class="content-block">
        <h4>1. Główne Zbiory Danych Systemu:</h4>
        <ul>
          <li><strong>Osoba:</strong> Identyfikatory OIO, Aliasy, Zdjęcia Sygnalityczne.</li>
          <li><strong>Fakt:</strong> Zbiory statystyczne, wydarzenia z SWD, przestępstwa (Biuletyn).</li>
          <li><strong>Rzecz:</strong> Skradzione przedmioty i utracone dokumenty.</li>
          <li><strong>Podmiot:</strong> Organizacje, stowarzyszenia podejrzane o oszustwa.</li>
          <li><strong>Rejestr Wykroczeń.</strong></li>
        </ul>
        <p><em>Poza tym, z systemu wchodzimy do baz zewnętrznych: CEPiK, PESEL, SIS, REGON, KRK (Krajowy Rejestr Karny), Interpol.</em></p>
      </div>

      <h3>II. Kategoryzacja Rejestracji (Statusy)</h3>
      <div class="content-block">
        <h4>1. Rejestracja Czynna</h4>
        <p>Sprawy w toku – nie zakończono wykonywania czynności służbowych. Widnieją również nierozstrzygnięte wykroczenia (w postępowaniach o mienie) lub notowania kryminalne w czasie trwania orzeczonego środka.</p>
        
        <h4>2. Rejestracja Zakończona</h4>
        <p>Zakończone czynności Policji lub przekazanie materiałów innemu organowi. Zamknięte wykroczenia (prawomocnie zapłacony mandat).</p>
      </div>

      <h3>III. Dyscyplina i Kary (Ochrona Danych)</h3>
      <div class="content-block warning-block">
        <h4>1. Raportowanie Naruszeń</h4>
        <p>Kierownicy muszą bezwzględnie w <strong style="color:var(--status-warning)">72 godziny</strong> zgłosić każde naruszenie ochrony danych osobowych mogących stwarzać ryzyko praw fizycznych do Prezesa Urzędu Ochrony Danych Osobowych (UODO).</p>
        
        <h4>2. Uprawnienia po odejściu ze służby</h4>
        <p>Jeżeli funkcjonariusz umiera, odchodzi ze służby lub zostaje zawieszony – jego uprawnienia trzeba natychmiastowo <strong>cofnąć na osobnym wniosku</strong> zanim opuści jednostkę i zda "obiegówkę". Posiadając dostęp do zbiorów unijnych (SIS, VIS) musisz legitymować się certyfikatem specjalnego przeszkolenia unijnego z Ochrony Danych.</p>
      </div>
    `
  },
  {
    id: "modul-11",
    title: "11. KPK - Rozprawa Główna (50 Złotych Zasad)",
    description: "Postępowanie przejściowe, zasady jawności, tryby konsensualne, dowody przed sądem.",
    content: `
      <h3>I. Podstawowe Pojęcia i Kontrola Oskarżenia</h3>
      <div class="content-block">
        <h4>1. Cele i Etapy:</h4>
        <p>Rozprawa główna to drugie stadium postępowania karnego po śledztwie/dochodzeniu. Pełni funkcję jurysdykcyjną (rozstrzygnięcie), wychowawczą, satysfakcyjną oraz profilaktyczną. Dzieli się na: <strong>postępowanie przejściowe, właściwą rozprawę (przewód sądowy) i czynności końcowe.</strong></p>
        <h4>2. Kontrola Aktu Oskarżenia:</h4>
        <ul>
          <li><strong>Formalna:</strong> Sąd sprawdza wymogi pism. Braki do uzupełnienia w <strong>7 dni</strong>. Oskarżony ma też 7 dni na własne wnioski dowodowe po doręczeniu.</li>
          <li><strong>Merytoryczna:</strong> Prezes sądu (Art. 339) kieruje część spraw na posiedzenia zamknięte by omówić m.in. ugody lub warunkowe umorzenie.</li>
        </ul>
      </div>

      <h3>II. Tryby Konsensualne i Jawność Postępowania</h3>
      <div class="content-block">
        <h4>1. Ugody z Prokuratorem:</h4>
        <p>Tryby uregulowane w rzadkich artykułach (335 §1 i §2, 338a, 387 KPK). Nie wolno w nich zmieniać samej kwalifikacji prawnej, a jedynie negocjować wymiar kary. Wymagany brak sprzeciwu pokrzywdzonego! Istotą jest rezygnacja z przesłuchiwania świadków przez Sąd.</p>
        <h4>2. Jawność i Publiczność na Sali:</h4>
        <p>Zawsze jawne (wymóg Konstytucji). Wyłączenia fakultatywne i obligatoryjne (sprawy o pomówienie i niepoczytalność). Sąd musi wyrazić zgodę na nagrywanie dyktafonem, lecz ogłoszenie wyroku jest <strong>zawsze</strong> publiczne absolutnie dla wszystkich.</p>
      </div>

      <h3>III. Przebieg i Przewód Sądowy</h3>
      <div class="content-block">
        <h4>1. Obecność Stron:</h4>
        <ul>
          <li><strong>Oskarżony:</strong> Jego obecność to prawo, a nie obowiązek, chyba że to sprawa o Zbrodnię (doprowadza się obowiązkowo). Za zakłócanie powagi sądu zostanie usunięty na korytarz.</li>
          <li><strong>Prokurator:</strong> Ma obowiązek uczestnictwa, chyba że sprawa weszła z dochodzenia. Brak prokuratora w dochodzeniu obarcza system sądu - sędzia sam musi pytać co niszczy kontradyktoryjność.</li>
        </ul>
        <h4>2. Dowody i Wyrok:</h4>
        <p>Sąd musi poruszać się "sztywno" w granicach czynu, ale jest władcą prawa - może sam zmienić kwalifikację zarzutów z prokuratury (np. kradzież na kradzież z włamaniem), o ile to ogłosi.</p>
        <p>Podczas tajnej narady składu orzekającego, jeśli sędziowie się nie zgadzają, najmniej korzystny głos łączy się ze zbliżonym <strong>na korzyść oskarżonego</strong>.</p>
      </div>
    `
  },
  {
    id: "modul-12",
    title: "12. KPK - Postępowania Szczególne",
    description: "Tryby: prywatnoskargowy, nakazowy i przyspieszony. Zredukowane formy procesu.",
    content: `
      <h3>I. Charakterystyka Trybów Szczególnych i Zredukowanych</h3>
      <div class="content-block">
        <p>W dziale X KPK wyróżniamy uproszczone, zredukowane tryby pozwalające na szybsze procedowanie "drobnych" spraw, co oszczędza czas oraz "nie używa armat na wróble". Najważniejsze tryby to:</p>
        <ul>
          <li><strong>1. Tryb z oskarżenia prywatnego.</strong></li>
          <li><strong>2. Tryb nakazowy (niejako zaoczny).</strong></li>
          <li><strong>3. Tryb przyspieszony (tzw. "sądy 48-śmiogodzinne").</strong></li>
        </ul>
        <p>We wszystkich tych sprawach sędzia orzeka <strong>jednoosobowo</strong>.</p>
      </div>

      <h3>II. Postępowanie Prywatnoskargowe i Oskarżenie Wzajemne</h3>
      <div class="content-block">
        <p>Brak śledztwa / dochodzenia. Należą tu: zniewaga, zniesławienie, naruszenie nietykalności, lekki uszczerbek zdrowiu. Przedawnienie wynosi 1 rok od ustalenia kim jest sąsiad-sprawca.</p>
        <p><strong>Rola Policji:</strong> Policja w tym trybie po zawiadomieniu ma wyłącznie obowiązek pomóc ofierze zabezpieczyć niezbędne dowody (np. screenshoty zniesławień lub nagrania monitoringu).</p>
        <p><strong>Cechy Unikalne:</strong></p>
        <ul>
          <li>Ugoda - na początku odbywa się obowiązkowe posiedzenie pojednawcze.</li>
          <li>Zgłoszenie wzajemne - oskarżony np. odwraca kartę i również wytacza sprawę składajacemu samemu powołując drugie uderzenia pięścią, stając się podwójnie pokrzywdzonym i oskarżonym.</li>
        </ul>
      </div>

      <h3>III. Postępowanie Nakazowe</h3>
      <div class="content-block warning-block">
        <h4>Bezwzględne Warunki:</h4>
        <p>Sąd orzeka cicho, bez wzywania w zaciszu gabinetu, jeżeli dowody są ewidentne. Można "dostać pismem" maksymalnie "zawiasy" prac społecznych lub grzywnę do 100 000 złotych!</p>
        <p><strong>Środek Zaskarżenia: SPRZECIW</strong>. Ma się jedynie <strong>7 dni</strong>. Skuteczne przekazanie listonoszowi sprzeciwu kasuje automatycznie stary wyrok całkowicie w pył, wyrok traci wszelką moc, a sprawa zaczyna się przed realnie otwartym sądem w standardowym procesie.</p>
      </div>

      <h3>IV. Postępowanie Przyspieszone</h3>
      <div class="content-block">
        <p>Stosowane na chuliganach, złapanych "na gorąco". Trzeba dowieźć do aresztu sędziego w ciągu twardych limitowanych <strong>48 godzin!</strong></p>
        <p>Brak tu klasycznego "Aktu Oskarżenia", zastępuje go Wniosek o Rozpoznanie Sprawy zgłoszony bezpośrednio przez Policję, omijając Biuro Podawcze Prokuratury.</p>
        <p>Sędziowie mogą prowadzić "przesłuchania online" na odległość np. ze zdemolowanego stadionu prosto do gabinetu sądu. Terminy apelacji okrojone są z 14 do zaledwie regulaminowych 7 dni.</p>
      </div>
    `
  },
  {
    id: "modul-13",
    title: "13. Dane Teleadresowe i Regulamin KMP Lublin",
    description: "Kompletna Struktura KWP i KMP z Lublina, spisy telefonów oraz wyciąg z Regulaminu jednostki z Północnej.",
    content: `
      <h3>I. Struktura Organizacyjna KWP w Lublinie</h3>
      <div class="content-block">
        <h4>1. Komendant Wojewódzki Policji w Lublinie (Piony Główne)</h4>
        <ul>
          <li>Sztab Policji</li>
          <li>Samodzielny Pododdział Kontrterrorystyczny (SPKP)</li>
          <li>Wydział Konwojowy</li>
          <li>Wydział Postępowań Administracyjnych</li>
          <li>Oddział Prewencji Policji (OPP)</li>
          <li>Jednoosobowe stanowisko ds. Audytu Wewnętrznego</li>
          <li>Zespół ds. Ochrony Praw Człowieka</li>
          <li>Zespół Ochrony Pracy</li>
          <li>Zespół Prawny</li>
          <li>Zespół Prasowy</li>
          <li>Wydział Komunikacji Społecznej</li>
          <li>Sekcja Psychologów</li>
          <li>Ośrodek Szkolenia Policji w Lublinie</li>
          <li>Wydział Bezpieczeństwa Informacji</li>
          <li>Wydział Finansów</li>
          <li>Wydział Kadr i Szkolenia</li>
          <li>Wydział Kontroli</li>
        </ul>

        <h4>2. I Zastępca Komendanta Wojewódzkiego Policji w Lublinie (Pion Prewencji)</h4>
        <ul>
          <li>Wydział Prewencji</li>
          <li>Wydział Ruchu Drogowego</li>
        </ul>

        <h4>3. Zastępca Komendanta Wojewódzkiego Policji w Lublinie (Pion Kryminalny)</h4>
        <ul>
          <li>Wydział Kryminalny</li>
          <li>Wydział Techniki Operacyjnej</li>
          <li>Wydział Wywiadu Kryminalnego</li>
          <li>Laboratorium Kryminalistyczne</li>
          <li>Wydział do walki z Korupcją</li>
          <li>Wydział do walki z Przestępczością Ekonomiczną</li>
          <li>Wydział Poszukiwań i Identyfikacji Osób</li>
          <li>Wydział do walki z Przestępczością Narkotykową</li>
          <li>Wydział do walki z Przestępczością Cyfrową</li>
        </ul>

        <h4>4. Zastępca Komendanta Wojewódzkiego Policji w Lublinie (Pion Logistyki)</h4>
        <ul>
          <li>Wydział Zaopatrzenia</li>
          <li>Wydział Transportu</li>
          <li>Wydział Inwestycji i Remontów</li>
          <li>Sekcja Zamówień Publicznych</li>
          <li>Wydział Łączności i Informatyki</li>
        </ul>
      </div>

      <h3>II. Komenda Miejska Policji (KMP) w Lublinie - Centrala</h3>
      <div class="content-block">
        <p><strong>Siedziba:</strong> ul. Północna 3, 20-064 LUBLIN</p>
        <h4>Najważniejsze telefony operacyjne (Otwierane z sieci zewn. tel: 47):</h4>
        <ul>
          <li><strong>Sekretariat:</strong> tel. 811-43-05 | fax 811-57-53</li>
          <li><strong>Wydział Kryminalny:</strong> tel. 811-57-27 | fax 811-51-11</li>
          <li><strong>Wydział dw. z Przestępczością Przeciwko Mieniu (WM):</strong> tel. 811-44-07 | fax 811-51-79</li>
          <li><strong>Wydział Techniki Kryminalistycznej:</strong> tel. 811-46-49 | fax 811-46-43</li>
          <li><strong>Wydział dw. z Przestępczością Narkotykową:</strong> tel. 811-54-77 | fax 811-50-29</li>
          <li><strong>Wydział dw. z Przestępczością Gospodarczą (PG):</strong> tel. 811-53-14 | fax 811-45-87</li>
          <li><strong>Wydział Prewencji:</strong> tel. 811-50-42 | fax 811-50-44</li>
          <li><strong>Wydział Sztab Policji (Dyżurny):</strong> tel. 811-41-49 | fax 811-56-70</li>
          <li><strong>Wydział Ruchu Drogowego (WRD):</strong> tel. 811-48-50 | fax 811-48-69</li>
          <li><strong>Wydział ds. Wykroczeń i Przestępstw w Ruchu Drogowym:</strong> tel. 811-57-59 | fax 811-53-49</li>
          <li><strong>Wydział Wywiadowczy ("Tajemni"):</strong> tel. 811-58-60 | fax 811-51-06</li>
          <li><strong>Wydział Kadr i Szkolenia:</strong> tel. 811-43-23 | fax 811-52-35</li>
          <li><strong>Wydział Wspomagający:</strong> tel. 811-53-13 | fax 811-41-51</li>
          <li><strong>Zespół Kontroli ("Wewnętrzny"):</strong> tel. 811-46-47 | fax 811-58-79</li>
          <li><strong>Zespół ds. Ochrony Informacji Niejawnych:</strong> tel. 811-58-81 | fax 811-46-60</li>
          <li><strong>Jednoosobowe Stanowisko ds. Prasowo-Informacyjnych:</strong> tel. 811-56-58</li>
          <li><strong>Stanowisko Samodzielne - Radca Prawny:</strong> tel. 811-50-43</li>
        </ul>
      </div>

      <h3>III. Spis Komisariatów Policji podległych KMP w Lublinie</h3>
      <div class="content-block">
        <ol>
          <li><strong>Komisariat I Policji (Centrum/Stare Miasto):</strong> al. Unii Lubelskiej 23 | tel. 811-24-00 | fax: 811-24-09</li>
          <li><strong>Komisariat II Policji (Kalinowszczyzna):</strong> ul. Walecznych 1 | tel. 811-45-72 | fax: 811-15-93</li>
          <li><strong>Komisariat III Policji (Dziesiąta/Abramowice):</strong> ul. Władysława Kunickiego 42 | tel. 811-58-00 | fax: 811-15-96</li>
          <li><strong>Komisariat IV Policji (LSM/Czuby):</strong> ul. Tomasza Zana 45 | tel. 811-48-00 | fax: 811-15-98</li>
          <li><strong>Komisariat V Policji (Czechów/Sławin):</strong> ul. Koncertowa 4A | tel. 811-47-00 | fax: 811-16-01</li>
          <li><strong>Komisariat VI Policji (Bronowice/Felin/Tatary):</strong> ul. Gospodarcza 1B | tel. 811-47-80 | fax: 811-16-03</li>
          <li><strong>Komisariat VII Policji (Czuby Północ/Węglin):</strong> ul. Wyżynna 18 | tel. 811-49-20 | fax: 811-16-04</li>
          <li><strong>Komisariat Policji w Bełżycach:</strong> ul. Lubelska 82, Bełżyce | tel. 812-63-10 | fax: 811-16-35</li>
          <li><strong>Komisariat Policji w Bychawie:</strong> ul. Marszałka Józefa Piłsudskiego 44, Bychawa | tel. 812-92-10 | fax: 811-16-30</li>
          <li><strong>Komisariat Policji w Niemcach:</strong> ul. Różana 18, Niemce | tel. 812-64-10 | fax: 811-16-33</li>
        </ol>
      </div>

      <h3>IV. Regulamin Komendy Miejskiej Policji w Lublinie</h3>
      <div class="content-block warning-block">
        <h4>Przepisy Ogólne i Tryb Kierowania</h4>
        <ul>
          <li>Komendą Miejską Policji w Lublinie (ul. Północna 3) kieruje <strong>Komendant Miejski Policji</strong> wspomagany przez I Zastępcę oraz Zastępcę.</li>
          <li><strong>Służba i praca</strong> trwają standardowo od <strong>7:30 do 15:30</strong> od poniedziałku do piątku, z wyjątkiem stanowisk pracujących zmianowo zgodnie z rozkładem i zapotrzebowaniem linii (grafikiem). Naczelnicy i pracownicy obowiązkowo prowadzą listę obecności oraz ewidencję wyjść krótkotrwałych w godzinach służbowych. Pozostali funkcjonariusze potwierdzają rozkaz i meldunek dowodzący o przybyciu do jednostki macierzystej.</li>
          <li><strong>Skargi i wnioski</strong> mieszkańców przyjmowane są osobiście przez Komendanta we wszystkie <strong>poniedziałki w godzinach od 14:00 do 17:00</strong>.</li>
        </ul>
        
        <h4>Struktura Prawa Procesowego (Wydziały Śledcze Główne):</h4>
        <ol>
          <li><strong>Wydział Kryminalny:</strong> Najwyższy pion w hierarchii. Odpowiada m.in. za zabójstwa (usiłowania i zbrodnie dewiacyjne), rozboje z życiem i mieniem, podpalenia mienia zagrażające życiu oraz ogół ścigania zorganizowanej grupy. Rządzi też poszukiwaniami krajowymi gończymi osób listowanymi i zagnińmi.</li>
          <li><strong>Wydział do walki z Przestępczością Przeciwko Mieniu (WM):</strong> Profiluje portfel i chroni mienie potężne. Obejmuje m.in. fałszerstwa znaków pienięznych i walut bez pokrycia. Bierze straty połamaniowe kradieży przewyższające ogólną skalę 80 000 zł, koordynuje kradzieże samochodów na zlecenie (paserskie dziuplowe). Ściga "na Wnuczka / Policjanta / BLIK".</li>
          <li><strong>Wydział do walki z Przestępczością Narkotykową:</strong> Obsadza rynek i dystrybucję zakazaną, wędrując w dół łańcucha do hurtu i fabrykacji. Nadzoruje poszczególne akcje komisariatów rejonowych jeśli trop prowadzi do szeroko zakrojonego dealera masowego rozprzestrzeniającego śmierć społeczna w obrębie miasteczka studenckiego.</li>
          <li><strong>Wydział do walki z Przestępczością Gospodarczą (PG):</strong> Ściga patologię tzw. 'Białych kołnierzy' w tym urzędników wysokiego szczebla przekupnych przy zamówieniach publicznych. Poszukuje oszustów unikających podatków karnoskarbowych oraz tropi przekrętwa gospodarcze masowe dokonywane bezpośrednio w rozproszonej sieci łączącej globalnie INTERNET.</li>
          <li><strong>Wydział Techniki Kryminalistycznej:</strong> Technicy "Kryminalni" są na każdy gwizdek operacyjnego. Odtwarzają w programach i portretują pamięciówki sprawców do posłania do patroli na radio. Daktyloskopują świeżo aresztowanych, a po udrękach uczestniczą prawnie w formalnych oględzinach sekcji na prosektorium rycząc u boku powielanego ze śledztwem biegłych.</li>
        </ol>

        <h4>Pion Prewencji i Udzielania Pomocy Doraźnej ("Mundurowi"):</h4>
        <ol>
          <li><strong>Wydział Prewencji:</strong> Główne rdzenie nadzorowania nad patrolami. Tworzy też latem sezonowe potężne eskadry "Patroli Płatnych / Ponadnormatywnych" co jeżdżą i wodują na "Zalewie Zemborzyckim". Spinają Niebieskie Karty domowe. Dokonują deportów z kraju we współudziale sądowm. Mają też zwierzchnictwo nad ochroną dzieci.</li>
          <li><strong>Wydział Sztab Policji:</strong> Sztab i dyżurny to nerwy wojny - stąd idzie rozkaz na całe miasto po zgłoszeniu do CPiD. Ustawiają stopnie alertowe Terror i bronią placówki. Zawiadują rejestrem pościgu KSIP oraz utrzymują izolatki zwane POiZ / PDOZ czyli słynny "Dołek", do dyspozycji śledczej KMP.</li>
          <li><strong>Wydział Ruchu Drogowego (WRD):</strong> Czuwa by nikt na przejściach nie uległ zgładzeniu. Esrkortuje transporty Gabarytowe a w razie wjazdu prezydenta puszczają Vipa na pilotach drogą uświęconą i wybrukowaną bezkolizyjnie. Tworzą raporty uszkodzeń mechaniki dla ubezpieczalni z PZU do WARTA na prośbę klientów poszkodowanych. Koordynacja programu statystyki wypadków "SEWIK".</li>
          <li><strong>Wydział ds. Wykroczeń i Przestępstw w Ruchu Drogowym:</strong> Pracują intelektualnie na sali sądowej wnosząc odpalenia apelacji w wyrokach na rzecz prokuratury (oskarżyciele publiczni z Prawa Wykroczeń po oddalonym przez upartego "szeryfa w pasacie" madnacie na art. 54). Opracowują i gromadzą analizy rekwizytowe techników z śladem drogomierzy i skrzynek ze stłuczek w pasach autostrad.</li>
          <li><strong>Wydział Wywiadowczy ("Tajemni/Wywiad"):</strong> Pracujący incognito bez odznaczeń policyjnych wyciągają bezpośrednio na parkietach disco chuliganów naruszających prawo z ukrycia. Atakują tam "gdzie boli", stawiają się bez ostrzeżenia na zlotach subkultur w środku nocy, celem wyjęcia złoczyńcy prewencyjnie. Ubezpieczają na cicho mecze wyższego formatu ryzyka np. żużel lub Arena Pucharowa.</li>
        </ol>

        <h4>Pion Obsługi ("Tyły Armii"):</h4>
        <ol>
          <li><strong>Wydział Wspomagający:</strong> Krwiobieg całej logijstki komend - płacenie faktur od pociągów obławczych po gaz kaloryfeoru. To do nich uderza oficer z dołka po zepsute gniazdo w radiostacji by IT od ręki lutowało uszkodzone sprzętu informatyczne i serwery kryjące sekrety narad. Obsługują medycynę pracy dla schorowanych funkcjonariuszy. Opłacają też na boku od ubrań za pranie - "równoważniki sortowe z pralki". Administracja SMI i KCIK z dostępem.</li>
          <li><strong>Wydział Kadr i Szkolenia:</strong> Zajęcie się awansami by docenić na święto policji. Wysyłanie chętnych kadetów i absolwentów bez pagonu na 6 miesięcy nauki poligonowej do Szkół Slużb takich jak "Szczytno", żeby wkraczały w kadry zawodowej prewencji w Lublinie po rzuceni przysięgi na orła. Reprezentują i stawiają komisje przed orderowymi mianami nagradanymi.</li>
          <li><strong>Zespół Kontroli ("Wewnętrzni ZK"):</strong> Każdy obawia się Zespołu Kontroli bo staje ze stoperem sprawdzającym co do joty zgrzytanie trybiku naruszeń etyki moralnej i weryfikacjii oskarżeń składanych przez ludzi (za pomocą skrzyń i telefonu od obywateli).</li>
          <li><strong>Zespół Ochrony Informacji Niejawnych:</strong> Używają sejfów w systemie kancelaryjnym zablokowanej tajności na szczypty podwyższonej po zbrojne do Top Secret. Przebijają certyfikaty dostępowe naczelników z urzędami państwa by żaden informator zewnętrznego frontu nie wypił z pancerzu strzeżonej bazy Lubelskiej tajemnicy (w randze Certyfikatu ABW od Ściśle).</li>
          <li><strong>Zespół Prezydialny:</strong> Rozsyłają pocztą po mieście pieczęci od komesów. Są z radcą prawnym biura do tworzenia decyzji na gładko papierem tak by komendant naczelny tylko spinał swą pieczątke by nabrały wagi dekretu miejskiego dla KMP na Północnej. Spotykają się przed kamerami u dziennikarzy pod wezwaniem i szumem prasowym oddając honor komendzie.</li>
        </ol>
      </div>
    `
  },
  {
    id: "modul-14",
    title: "14. Przestępstwa z Nienawiści i Symbolika Totalitarna (Hate Crimes)",
    description: "Algorytmy kwalifikacji (KK) wobec ekstremizmu, badanie motywacji rasistowskiej/ksenofobicznej oraz lista zakazanej propagandy i procedur dowodowych.",
    content: `
      <h3>I. Merytoryka "Hate Crimes" i Kwalifikacja Prawna (K.K.)</h3>
      <div class="content-block warning-block">
        <p>Obszar wysoce wrażliwy medialnie i politycznie. Błąd policjanta (nadgorliwe zatrzymanie historyka-rekonstruktora albo zbagatelizowanie swastyki) kończy się aferą w prasie. Kontekst to słowo klucz!</p>
        
        <h4>1. Przemoc i Groźba (Art. 119 § 1 k.k.) – Najcięższy kaliber</h4>
        <ul>
          <li><strong>Czyn:</strong> Stosowanie przemocy (bicie, szarpanie) lub groźby bezprawnej ("Zabiję cię").</li>
          <li><strong>Motywacja (Klucz):</strong> Wyłącznie z powodu przynależności narodowej, etnicznej, rasowej, politycznej, wyznaniowej lub bezwyznaniowości.</li>
          <li><strong>Rozróżnienie dla AI i policjanta:</strong> Jeśli sprawca bije ofiarę, bo ta "krzywo spojrzała", to pospolite pobicie (Art. 158 k.k.). Jeśli bije i krzyczy "Wypieprzaj z Polski, [obraźliwe słowo na C/Ż/R]", to potężny Art. 119 k.k.</li>
          <li><strong>Proces:</strong> Art. 119 ścigany jest zawsze z urzędu i ma wysokie widełki (do 5 lat) względem zwykłej groźby 190 k.k (do lat 3 na wniosek).</li>
        </ul>

        <h4>2. Nawoływanie do nienawiści i Faszyzm (Art. 256 k.k.) – Propaganda</h4>
        <ul>
          <li><strong>§ 1 (Propagowanie):</strong> Publiczne propagowanie faszystowskiego lub innego totalitarnego ustroju państwa (komunizm też, ale orzecznictwo jest tu nieco łagodniejsze).</li>
          <li><strong>§ 1 (Nawoływanie):</strong> Publiczne nawoływanie do nienawiści na tle różnic (rasa, religia itd.).</li>
          <li><strong>§ 2 (Produkcja/Obrót):</strong> Produkowanie, utrwalanie, sprowadzanie, posiadanie <strong>w celu rozpowszechniania</strong> druków/nagrań/symboli totalitarnych.</li>
          <li><strong>Nowe podejście (§ 1a):</strong> Karalne jest też publiczne pochwalanie prowadzenia wojny napastniczej (np. litera "Z" w kontekście Ukrainy).</li>
        </ul>

        <h4>3. Znieważenie Grupy/Osoby (Art. 257 k.k.) – Słowa</h4>
        <ul>
          <li><strong>Czyn:</strong> Publiczne znieważenie danej grupy ludności albo poszczególnej osoby z powodu jej ustalonej przynależności.</li>
          <li><strong>Naruszenie nietykalności:</strong> Np. oplucie, lekkie popchnięcie tylko z rasistowskiej motywacji podpada wprost pod ten artykuł, będąc surowszym od 216 kk.</li>
        </ul>
      </div>

      <h3>II. Symbolika Zakazana vs. Dozwolona (Pole Minowe)</h3>
      <div class="content-block">
        <p>Sam fizyczny symbol jest bardzo rzadko przestępstwem, przestępstwem jest celowe użycie go w intencjonalnym celu!</p>
        
        <h4>Symbole jednoznacznie łączone z Totalitaryzmem (Nazizm)</h4>
        <ul>
          <li><strong>Swastyka (Hakenkreuz):</strong> Zakazana całkowicie. Jedyny wyjątek to kontekst stricte historyczny bądź rzadki religijny (hinduizm).</li>
          <li><strong>Runy SS (Siegrune):</strong> Charakterystyczna, geometryczna, kanciasta podwójna błyskawica znana z pagonów oficerów. Skrajnie zakazana.</li>
          <li><strong>Totenkopf (Czaszka SS):</strong> Bardzo specyficzny profil czaszki umiejscowionej nad złączonymi piszczelami - pamiętaj, iż nie każda przypadkowa czaszka z ciucha to nazi-symbol.</li>
          <li><strong>Logika Numerologiczna "1488":</strong> 
              14 words ("We must secure the existence of our people..."). <br/>
              88 (Heil Hitler - 'H' to 8 litera w tablicy alfabetu polskiego i łac.).<br/>
              Użycie 88 w połączeniu z 14 i innymi elementami to zadeklarowany, rasistowski sygnał neonazistowski (dog whistle).</li>
          <li><strong>Krzyż Celtycki:</strong> W Polsce sam w sobie <strong>NIE</strong> widnieje w wykazie symboli prawnie ucinanych (stanowi np. zarejestrowany prawomocnie logotyp legalnej partii NOP), JEDNAKŻE w otoczeniu i sąsiedztwie z hasłami typu "White Power" i zamieszczony na bazgrole bloku zmienia charakter stając się jednoznacznie propagowaniem z ujęcia 256 kk.</li>
        </ul>

        <h4>Inne Emblematy Historyczne i Nowoczesne</h4>
        <ul>
          <li><strong>Sierp i Młot:</strong> Uznane na płaszczyźnie europejskiej za symbol terroru, lecz w orzeczeniach Trybunału Konstytucyjnego często bagatelizowane jako legalny symbol "czystego ruchu robotniczego" do momentu dopóki jawnie nie zachwalają krwawego stalinizmu.</li>
          <li><strong>Z:</strong> Rosyjska litera operacyjna. Może być z automatu ścigana z Art. 256 § 1a (wojna napastnicza) jeśli zostaje eksponowana dla poparcia aktu agresji imperialnej w rejonie europy wschodniej.</li>
        </ul>
      </div>

      <h3>III. Kontratypy Prawne i Ochrona Działaczy (Art. 256 § 3)</h3>
      <div class="content-block warning-block">
        <p>Gdy zachodzi poniższa działalność społeczna przestępstwo totalitaryzmu z zasady znika. Warunek: Przekaz nie może służyć ukrytej intencji ("koncert dla wodza").</p>
        <ul>
          <li><strong>Artystyczna:</strong> Plany filmowe, stroje postaci w sztukach na starym mieście czy teatrach miejskich.</li>
          <li><strong>Edukacyjna:</strong> Nauczyciele pokazujący rycinki młodzieży, referaty na uniwerstytecie.</li>
          <li><strong>Kolekcjonerstwo Zamknięte:</strong> Entuzjaści przechowujący niemieckie orderowe Żelazne Krzyże pochowane prywatnie w szufladach domowych w domu (bez zamiaru szerzenia tego ideologicznie).</li>
          <li><strong>Naukowa:</strong> Front okładki nowej obiektywnej książki o historii rządu NSDAP i wojnie.</li>
        </ul>
      </div>

      <h3>IV. Algorytmy Śledcze i Dokumentacja Operacyjna Miejsca Zdewastowanego (Hate-Speech)</h3>
      <div class="content-block">
        <h4>1. Procedury Formalne na Miejscu Działania:</h4>
        <p>Policjantowi nie wolno odgórnie bawić się w wydawcę opinii politologicznej w protokole! <strong>Zabezpieczanie Dowodów (Odzież, Wlepki na wiatach):</strong> Ściągasz np. szalik z obraźliwym celownikiem i chowasz głęboko na protokole depozytów - niech ocenia To fachowiec prawny (Biegły Sądowy z okręgu z dziedziny politologi / socjologii czy językoznawstwa na prośbę z Postanowienia). Wlepki skrobiemy i pakujemy lub dokładnie doświetlamy miarką krzyżową na zdjęciach po krawędziach z bliska aparatami. Szacujemy wymiar bazgrołów względem zarzutu ze 288 (zniszczenie otynkowania ściany na mieniu bloku).</p>

        <h4>2. Wytyczne Oficera Dochodzeniowego w Logice "HATE CRIMES" (Kalkulator Sądowy):</h4>
        <ul>
          <li><strong>Analiza Motywu Osobistego (KROK 1):</strong> Jeśli sąsiad pobił sąsiada uchodźcę bo mu zablokował wyjazd na parkingu to prywatny swar - zwykłe wulgarne 216 kk oraz uszkodzenia ciała / znieważenie publiczne. Jeśli rzucił się do szyi mijanej ukraińskiej pary z pobudki narodowości - czyste 119 kk i Hate Crime (z Urzędu na 5 lat!)</li>
          <li><strong>Słownictwo Agresora (KROK 2):</strong> Krzyk w zwarciu w stosunku do koloru ciała ("czarn*"), narodu ("ż*", "ukr") - natychmiast wrzucamy Art. 257. UWAGA!: Osoby nieheteronormatywne ("gej", "p*dał") ujęto fatalnie z luką na korzyść w prawie karnym jako wyeliminowane spod opieki i tarczy art. 257. Atak z powodu seksualności traktujemy pod tym kątem jako pospolity (sąd może lecz rzadko podciąga je pod grupę społeczną). Obrażający musi liczyć na prywatne zaskarżenie poszkodowanego.</li>
          <li><strong>Hejt Internetowy w SM (KROK 4):</strong> Wpisy sieciowe np: "Gonić ich z tego kraju bydle", "Do gazu z tymi imigrantami!" to twarde przestępstwo Art. 256 § 2 (Propagowanie, Nawoływanie). Należy dokonać utrwalenia stron (Protokół Oględzin Strony WWW - wydruk PrintScreen na papierze lub zgryw) IP i wysłać sprawę z Urzędu Prokuratorowi.</li>
        </ul>

        <h4>Checklista Wymogów Dodatkowych:</h4>
        <ol>
          <li>Czyn przy wstawieniu się za Art. 256 oraz 257 musi być ze swej strony <strong>publiczny</strong> (miejsce spacerowe sieci itp.). Gdy sprawca ubliża grupie za zamkniętymi potężnymi dębowymi drzwiami wewnątrz biura jest to w 100% zjawisko wyłącznie z art 216 zniewag prywatnoskargowych.</li>
          <li>Tzw. zjawiska rasistowskie na ciele lub budowli pcha z Urzędu <strong>PROKURATOR, nie ofiara</strong>. Nie jest namalowanym na szybie nakazem konieczny Wniosek od oplutej pokrzywdzonej - nikt na niego nie czeka policja działa do razu na sztywno, nawet po ustaniu pretensji za wybaczeniem ze strony poszkodowanej uderzonej.</li>
          <li>Znieważone być może równie Państwo Polskie jako Naród art. (133 k.k.). O ile samą ofiarą nie jest obcokrajowiec a grupa na tle narodu.</li>
        </ol>
      </div>
    `
  }
];
