import { Activity, BookOpen, MapPin, Calculator, ShieldAlert, FileText, Phone } from "lucide-react";

export const kryminalnyContent = [
    {
        id: "analiza",
        title: "1. Analiza i zjawiska patologiczne",
        content: "Analizowanie struktury, dynamiki i geografii przestępczości kryminalnej i towarzyszących zjawisk patologii społecznej w celu wdrażania skutecznych form i metod jej rozpoznawania, zapobiegania i zwalczania.",
        articles: ["Art. 258 KK (Zorganizowana grupa przestępcza)"]
    },
    {
        id: "zwalczanie_ciezkich",
        title: "2. Rozpoznawanie i zwalczanie przestępczości kryminalnej (najcięższej)",
        content: `Rozpoznawanie, zapobieganie, zwalczanie przestępczości kryminalnej i wykrywanie sprawców, w szczególności o przestępstwa:
- zabójstwa (dokonane i usiłowania),
- zgwałcenia i inne przestępstwa o podłożu dewiacji seksualnych,
- podpalenia,
- rozboje z bronią lub niebezpiecznym narzędziem,
- przestępstwa związane z prostytucją i handlem żywym towarem,
- produkcja, posiadanie i dystrybucja broni oraz materiałów wybuchowych,
- zamachy terrorystyczne,
- czynne napaści na funkcjonariuszy Policji.`,
        articles: [
            "Art. 148 KK (Zabójstwo)",
            "Art. 197 KK (Zgwałcenie do 12 lat pozbawienia wolności)",
            "Art. 163 KK (Sprowadzenie zdarzenia niebezpiecznego np. pożaru)",
            "Art. 280 KK (Rozbój)",
            "Art. 204 KK (Zmuszanie do prostytucji)",
            "Art. 263 KK (Posiadanie broni palnej)",
            "Art. 222 KK (Naruszenie nietykalności cielesnej lub czynna napaść)"
        ]
    },
    {
        id: "rozpoznanie",
        title: "3. Praca procesowa i rozpoznanie",
        content: "Obejmowanie rozpoznaniem operacyjnym zorganizowanych grup przestępczych. Organizowanie i prowadzenie pracy dochodzeniowo-śledczej oraz operacyjnej, w tym z osobowymi źródłami informacji (OZI).",
        articles: ["Praca Operacyjna i Zbieranie Śladów"]
    },
    {
        id: "poszukiwania",
        title: "4. Poszukiwania i identyfikacja",
        content: "Poszukiwanie osób ukrywających się przed organami ścigania i wymiarem sprawiedliwości (Listy Gończe), a także osób zaginionych oraz identyfikacja osób i zwłok o nieustalonej tożsamości. Koordynowanie poszukiwań prowadzonych przez podległe komisariaty Policji.",
        articles: ["Czynności ustaleń miejsca pobytu", "Oględziny zwłok oznaczonych n/n"]
    },
    {
        id: "zabezpieczenie_mienia",
        title: "5. Zabezpieczenie majątkowe",
        content: "Ujawnianie i zabezpieczanie mienia u podejrzanych na poczet przyszłych grzywien, kar dodatkowych i roszczeń odszkodowawczych.",
        articles: ["Zabezpieczenie Mienia art. 291 KPK"]
    },
    {
        id: "funkcje_nadzorcze",
        title: "6. Funkcje nadzorcze nad komisariatami",
        content: "Wykonywanie funkcji nadzorczych nad pracą operacyjną oraz dochodzeniowo-śledczą w odniesieniu do podległych komisariatów Policji. Udzielanie bieżącego instruktażu, badania analityczne oraz wspólne realizacje.",
        articles: []
    }
];
