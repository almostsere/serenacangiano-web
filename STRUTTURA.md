# Struttura narrativa del sito

Il sito segue i blocchi del CV accademico. È un sito personale, valido per qualsiasi candidatura: nessun riferimento a bandi o posizioni specifiche.

| Pagina | URL | Blocco del CV | Fonte dati |
|---|---|---|---|
| Home | `/` | Positioning Statement + Narrative Profile (5 blocchi) | `_data/home.yml` |
| Tema A | `/themes/open-innovation/` | Open innovation, digital literacy and learning spaces | `_temi/open-innovation.md` |
| Tema B | `/themes/care-health/` | Care, health and participatory data | `_temi/care-health.md` |
| Tema C | `/themes/ai-public-space/` | Synthetic and intimate agents | `_temi/ai-public-space.md` |
| Tema D | `/themes/editorial-curatorial/` | Editorial, curatorial and publishing practice | `_temi/editorial-curatorial.md` |
| Didattica | `/teaching/` | Teaching & Pedagogical Innovation | `pagine/teaching.md`, `_data/courses.yml` |
| Progetti | `/projects/` + una pagina ciascuno | Research Funding | `_progetti/*.md` |
| Pubblicazioni | `/publications/` | Selected Publications | `_data/publications.yml` |
| Mostre e talk | `/public/` | Exhibitions + Talks | `_data/exhibitions.yml`, `_data/talks.yml` |
| Profilo | `/about/` | Leadership, Knowledge Transfer, Employment & Education | `_data/leadership.yml`, `_data/transfer.yml`, `_data/cv.yml` |

Ogni pagina tema ha la stessa forma: testo narrativo, poi due riquadri
**Literacy** e **Dissemination**, poi le schede dei progetti collegati.

## Cosa NON va online

- Nessun riferimento a bandi o candidature specifiche.
- Le References.
- Le voci con `[DA VERIFICARE]` (campo `verify: true`) finché non sono chiuse.
- I progetti con `published: false` (fondi in richiesta: Tracing Interactions, AGEncy; proposta WP4).

## Da adattare per il pubblico


## Proposte non finanziate e idee

Ogni scheda in `_progetti/` ha un campo `status`:
`funded`, `commissioned` (mandati), `in-review`, `not-funded`, `self-initiated`.

Le proposte non finanziate compaiono nella pagina del loro tema, in una sezione
"Ideas in waiting" sotto i progetti finanziati. La scheda racconta cosa avrebbe fatto
il progetto e dove l'idea è andata dopo (corsi, pubblicazioni, altri progetti).
Così mostrano la continuità della ricerca invece di sembrare tentativi falliti.

L'elenco completo di tutto il lavoro, con lo stato da confermare, è in `INVENTARIO.csv`.

## File scaricabili

`files/` contiene materiali che il sito offre in download, per esempio
`files/square-kit/` (Square Playful Learning Starter Kit, CC BY-NC-SA).

## Tassonomia (dal CV)

Ogni sezione del CV è una cartella; ogni voce è una scheda `.md`.
Il vocabolario completo è in `_data/tassonomia.yml`, i modelli vuoti in `_templates/`.

| Cartella | Sezione del CV | Pagina | Schede | Campo `type` |
|---|---|---|---|---|
| `_progetti/` | Research Funding (+ archivio) | `/projects/` | 27 | (usa `status`) |
| `_pubblicazioni/` | Selected Publications | `/publications/` | 16 | book, journal-article, conference-paper, book-chapter, report |
| `_mostre/` | Exhibitions, Curatorial & Public Programmes | `/public/` | 11 | exhibition, workshop |
| `_talk/` | Selected Talks & Keynotes | `/public/` | 13 | keynote, talk, panel, workshop, public-meeting |
| `_didattica/` | Teaching & Pedagogical Innovation | `/teaching/` | 26 | course, programme-leadership, summer-school, workshop-series, seminar, learning-format, workshop, continuing-education, supervision |
| `_prodotti/` | From education to market (+ prototipi) | `/products/` | 6 | product |
| `_ruoli/` | Leadership, Networks + Knowledge Transfer | `/about/` | 19 | affiliation, board, reviewer, jury, mentor, program-chair, venture, delegation |
| `_temi/` | Research Themes A–D | `/themes/` | 4 | — |

Campi comuni a tutte le schede: `title`, `type`, `period`, `themes`, `projects`,
`role`, `partners`, `place`, `link`, `thumb`, `source`, `published`, `verify`.

- `themes` collega la scheda a uno o più temi A–D: così ogni pagina tema raccoglie
  progetti, pubblicazioni, corsi, mostre e talk dello stesso filone.
- `projects` collega la scheda ai progetti (slug dei file in `_progetti/`).
- Temi e progetti sono stati assegnati in automatico per parole chiave: vanno rivisti.
- Le schede con `[DA VERIFICARE]` hanno `published: false` finché non sono chiuse.

Employment & Education restano dati (`_data/cv.yml`), non schede.

## Validazioni (segni a matita)

Nel pannello laterale di ogni voce, la sezione **Validation** raccoglie brevi note di chi ha lavorato
o partecipato con me, mostrate come segni a matita (font Reenie Beanie, SIL OFL).

- Chi vuole lasciare un segno clicca **Sign this**: si apre su GitHub il modulo
  `.github/ISSUE_TEMPLATE/validation.yml`, con la voce già compilata. Serve un account GitHub.
- Le issue arrivano con l'etichetta `validation`. Dopo averle lette, aggiungo l'etichetta **`validated`**:
  solo queste compaiono sul sito. Per toglierne una, rimuovo l'etichetta.
- Il workflow `deploy.yml` ricostruisce il sito quando un'etichetta viene aggiunta o tolta;
  `_data/validations.js` legge le issue approvate dall'API di GitHub.
- Da creare una volta nel repository: le etichette `validation` e `validated`.
- Anteprima locale con dati finti: `VALIDATION_SAMPLE=percorso/esempio.json npx @11ty/eleventy`.
