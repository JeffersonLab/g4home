# CLAUDE.md — g4home

This repository is **g4home**, the *Jefferson Lab Geant4 Homepage* — a Jekyll site published with GitHub
Pages at <https://jeffersonlab.github.io/g4home/>. It documents how to install, use, and learn Geant4 at
Jefferson Lab. It is **not** one of the GEMC repositories under `/opt/projects/gemc/`; the GEMC-specific rules
in the global instructions do not apply here.

## Purpose

Static informational site: a landing page plus a handful of topic pages (tutorials, using Geant4 on the CUE
machines / via CVMFS / in Docker, compiling the examples). No application code, no database.

## Layout

- `_config.yml` — site settings and, importantly, the **version single source of truth** (see below).
- `index.md` — landing page (`layout: home`); defines the home-page tiles in its front matter.
- `a_tutorials.md`, `c_installation.md`, `d_use.md`, `j_examples.md` — content pages. The `a_`/`c_`/`d_`/`j_`/
  `m_`/`r_` filename prefixes only exist to order the nav bar. `c_installation.md` summarizes the
  `../gemc/g4install` install workflow and links back to it for the full detail.
- `m_showcase.md`, `r_validation.md` — currently empty, kept but disabled with `published: false` (this also
  removes them from the nav).
- `assets/` — `main.scss` (styles; imports the `minima` theme), `images/`, `gifs/`, `copyCode.js`.
- `scripts/` — helper shell snippets referenced by the pages.
- `_site/` — generated build output; never edit by hand.
- Theme is the **minima** gem (2.5.2); there are no local `_layouts` / `_includes`, so layouts come from the
  gem.

## Navigation

minima builds the top nav from every page that has a `title` in its front matter (ordered by the filename
prefixes above). To hide a page from the nav, set `published: false` (preferred while a page is empty) or
define an explicit `header_pages:` list in `_config.yml`.

## Versions: single source of truth

`_config.yml` has **no Liquid**, so it cannot compose one variable from another. To keep the Geant4 version in
one place, the config stores bare values and the **pages** build the display/image strings from them:

- `g4_version`, `g4_previous`, `tutorial_version` — bare version numbers.
- `container_registry` + `containers` (list of `distro-tag`s) — pages compose
  `{{ site.container_registry }}:{{ site.g4_version }}-<distro>` (see the loop in `d_use.md`).

When bumping a release, edit only those keys — do not hardcode a version number in a page. Bold/italic display
formatting lives in the pages (e.g. `<b><i>{{ site.g4_version }}</i></b>`), not in the config values.

## Home-page tiles

Defined as HTML strings in `index.md` front matter and dropped into a `<table class="alternate">`. Thumbnails
use the `.home-tile` class (`assets/main.scss`) — a fixed 450×300 box with `object-fit: contain` so images of
different aspect ratios share an identical box without stretching or cropping.

## Building locally

Use Ruby 4.0.10, pinned in `.ruby-version` for both local builds and CI. The macOS system Ruby is too old.
On this Mac, select Ruby with `chruby` so its interpreter and gem paths stay together:

```shell
source /opt/homebrew/opt/chruby/share/chruby/chruby.sh
chruby "$(cat .ruby-version)"
ruby --version
bundle check                 # run bundle install if dependencies are missing
bundle exec jekyll build      # output in _site/
bundle exec jekyll serve      # local preview
```

Changing `PATH` alone can leave `GEM_HOME` or `GEM_PATH` pointing at gems built for another Ruby version.
Avoid sourcing the full `.zshrc` in a non-interactive shell; initialize `chruby` directly as shown above.
CI builds and deploys via `.github/workflows/jekyll.yml`, which reads `.ruby-version` automatically.

## Conventions

- Wrap prose and comments at column 112.
- Prefer minimal, reviewable patches; explain the change before editing and show `git diff` after.
- `git add` new files. Do not run `git commit` / `git push` / `gh` unless explicitly asked.
- Reproduce the images used on the pages by following the GEMC asset instructions when relevant.
