# PCTO · Il mio percorso — Elaborato di Maturità

Sito web one-page per la presentazione orale dell'elaborato di maturità
sulle attività di **PCTO** (Percorsi per le Competenze Trasversali e l'Orientamento).

## Struttura del progetto

```
├── index.html          → struttura e contenuti (tutti i testi sono qui)
├── css/
│   └── styles.css      → design: palette pastello, glassmorphism, animazioni
├── js/
│   └── main.js         → interazioni: parallax, reveal, contatori, menu mobile
└── images/             → illustrazioni in stile pastello (una per sezione)
```

## Come personalizzare

- **Testi** → modifica direttamente `index.html` (ogni sezione è commentata).
- **Il tuo nome** → cerca i commenti `TODO` nel file (`<!-- TODO: ... -->`).
- **Esperienze** → nel blocco `.timeline` ci sono 4 card già pronte:
  copiane per aggiungerne altre (modifica periodo, titolo, chips e dettagli).
- **Colori** → tutte le variabili sono in cima a `css/styles.css` (blocco `:root`):
  `--lav`, `--blue`, `--pink`, `--mint`, `--peach`, ecc.
- **Immagini** → sostituisci i file in `images/` mantenendo gli stessi nomi.
- **Livelli competenze** → percentuali in `data-width` / `data-target`,
  soft skills in `data-level` (1–5).

## Come avviare

Basta aprire `index.html` in un browser, oppure servire la cartella:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

Nessuna dipendenza da installare: solo HTML, CSS e JavaScript.

## Contenuti del sito

1. **Home** — hero con titolo impattante e obiettivi del percorso
2. **Chi sono** — presentazione, competenze iniziali e aspettative
3. **Le esperienze** — timeline interattiva (4 esperienze con dettagli espandibili)
4. **Competenze** — hard skills con barre animate, soft skills, legami con le materie
5. **Cosa mi ha lasciato** — crescita personale, consapevolezze, futuro, riflessione
6. **Collegamenti interdisciplinari** — matematica, fisica, informatica, filosofia, inglese, italiano
7. **Conclusione** — bilancio, valutazione, ringraziamenti
