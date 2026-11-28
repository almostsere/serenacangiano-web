# Serena Cangiano

Design researcher. My work on *Design for Digital Autonomies and Literacies* treats digital spaces as sites of learning, care and cultural production: a physical-digital lab (FabLab SUPSI, which I have led since 2012), public space, editorial space and the learning space of the MA in Interaction Design (MAInD) at SUPSI, a programme I built from its founding as the MAS in Interaction Design in 2011.

This repository is the source of my website. Every project, publication, course, exhibition, talk, product and role is a Markdown file with structured front matter, so the site, the CV and future applications all draw on the same open record.

## How the repository is organised

| Folder | Content |
|---|---|
| `_temi/` | The four research themes |
| `_progetti/` | Research projects (funded, commissioned, in progress) |
| `_pubblicazioni/` | Publications |
| `_didattica/` | Teaching, programmes, supervision |
| `_mostre/` | Exhibitions and public programmes |
| `_talk/` | Talks and keynotes |
| `_prodotti/` | Products and prototypes |
| `_ruoli/` | Boards, juries, networks, ventures |
| `_data/` | Site settings, home page text, taxonomy, keywords |
| `_templates/` | Empty templates for new entries |

The site is built with [Eleventy](https://www.11ty.dev) and published on GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

```
npm install
npm run serve    # local preview, drafts included
npm run build    # public build in _site/
```

Entries with `published: false` are not published. Working notes in square brackets, such as `[DA COMPLETARE]`, are removed from the public build.

## Licence

Text and images: CC BY 4.0 unless noted otherwise. The Square Playful Learning Starter Kit in `files/square-kit/` is CC BY-NC-SA. Code: MIT.
