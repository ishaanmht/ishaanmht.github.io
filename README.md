# ishaanmht.github.io

Single-page academic site, built by GitHub Pages with Jekyll.

| To change | Edit |
| --- | --- |
| Bio, research, experience, teaching, contact | `_pages/about.md` |
| A paper | its file in `_publications/` |
| Styles | `assets/css/site.css` |
| Colours | the variables at the top of `assets/css/site.css`. The dark values are listed twice (system setting and header switch); change both |
| Résumé | replace the PDFs in `files/` (keep the names; `Mehta_Ishaan_Resume_.pdf` is a copy that keeps old links working). The academic CV is not published. |

## Adding a paper

Copy a file in `_publications/`. The home page list, the paper's own page and the feed are generated from it.

- `status` is `published`, `preprint` or `review` and picks the group. `order` sorts within the group.
- `under_review_at` names the journal or conference reviewing it. Delete the line once a decision is made.
- `equal` lists the authors who contributed equally.
- `published: false` hides a paper everywhere, for example while a manuscript must stay anonymous.

## Local preview

`bundle install`, then `bundle exec jekyll serve`.
