"""Génère la section « Avis clients » (FR/EN, avec avis / vide / confirmation)
à partir d'un seul gabarit, pour que les deux langues restent identiques.

Usage : python3 build.py <dossier_sortie>
"""
import json
import sys
from html import escape
from pathlib import Path

HERE = Path(__file__).parent
T = json.loads((HERE / "textes-avis.json").read_text(encoding="utf-8"))


def e(s):
    return escape(s, quote=True)


SPRITE = """<svg class="sav3-sprite" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <symbol id="sav3-i-star" viewBox="0 0 24 24"><path d="M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.27 6.37L12 17.05 6.31 20.22l1.27-6.37L2.8 9.45l6.45-.75z"/></symbol>
  <symbol id="sav3-i-quote" viewBox="0 0 24 24"><path d="M4 11.5C4 7.9 6.1 5.4 9.6 4.5l.7 1.6C8.3 6.9 7.3 8.2 7.1 10H10v8H4zm10 0c0-3.6 2.1-6.1 5.6-7l.7 1.6c-2 .8-3 2.1-3.2 3.9H20v8h-6z"/></symbol>
  <symbol id="sav3-i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
  <symbol id="sav3-i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
  <symbol id="sav3-i-shield" viewBox="0 0 24 24"><path d="M12 3l7.5 3v5.6c0 4.4-3.1 8.2-7.5 9.4-4.4-1.2-7.5-5-7.5-9.4V6z"/><path d="M8.7 12.2l2.3 2.3 4.4-4.6"/></symbol>
  <symbol id="sav3-i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="sav3-i-chat" viewBox="0 0 24 24"><path d="M20 12a7.5 7.5 0 0 1-11 6.6L4.5 20l1.4-4.2A7.5 7.5 0 1 1 20 12z"/><path d="M9 11h6M9 14h4"/></symbol>
  <symbol id="sav3-i-user" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1.2-3.6 3.8-5.4 7-5.4s5.8 1.8 7 5.4"/></symbol>
  <symbol id="sav3-i-lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/></symbol>
</svg>"""


def icon(name, cls="sav3-icon"):
    return f'<svg class="{cls}" aria-hidden="true" focusable="false"><use href="#sav3-i-{name}"></use></svg>'


def stars(n):
    out = []
    for i in range(1, 6):
        c = "star--on" if i <= n else "star--off"
        out.append(f'<svg class="{c}" aria-hidden="true" focusable="false"><use href="#sav3-i-star"></use></svg>')
    return "".join(out)


def review_li(t, r, lang, i=1):
    y, m = r["date"].split("-")
    month = t["months"][int(m) - 1]
    date_txt = f"{month} {y}"
    name = f'{r["prenom"]} {r["initiale_nom"]}'
    svc_key = r["service"]
    svc_cls = " review__service--peinture" if svc_key == "peinture" else ""
    place = f'\n              <span class="review__place">{e(r["ville"])}</span>' if r["ville"] else ""
    text = r[lang]
    long_cls = " review--long" if len(text) > 280 else ""
    return f"""        <!-- EXEMPLE — avis fictif pour l'aperçu. À supprimer : seuls les avis réels approuvés sont affichés. -->
        <li class="review{long_cls}" id="avis-{i}" data-review data-exemple="true">
          <div class="review__top">
            <span class="review__mark">{icon("quote")}</span>
            <p class="review__rating">
              <span class="review__stars">{stars(r["note"])}</span>
              <span class="review__score" aria-hidden="true">{e(t["score"].replace("{n}", str(r["note"])))}</span>
              <span class="sav3-sr">{e(t["rating_sr"].replace("{n}", str(r["note"])))}</span>
            </p>
          </div>
          <blockquote class="review__quote">
            <p class="review__text">{e(text)}</p>
          </blockquote>
          <footer class="review__foot">
            <div class="review__who">
              <span class="review__avatar" aria-hidden="true">{e(r["initiales"])}</span>
              <span>
                <cite class="review__name">{e(name)}</cite>{place}
              </span>
            </div>
            <div class="review__tags">
              <span class="review__service{svc_cls}">{e(t["services"][svc_key])}</span>
              <time class="review__date" datetime="{r["date"]}">{e(date_txt)}</time>
            </div>
          </footer>
        </li>"""


def wall(t, lang, state):
    head = f"""      <div class="sav3-wall" data-reviews-wall>
        <div class="sav3-wall__bar">
          <p class="sav3-wall__label">{icon("shield")}{e(t["wall_label"])}</p>"""
    if state == "vide":
        steps = "\n".join(
            f'            <li class="sav3-steps__item"><span class="sav3-steps__num" aria-hidden="true">{i + 1}</span><span>{e(x)}</span></li>'
            for i, x in enumerate(t["steps"]))
        return head + f"""
        </div>
        <!-- ÉTAT VIDE : affiché quand aucun avis n'est publié. Aucune note, aucun compteur. -->
        <div class="sav3-wall__empty">
          <span class="sav3-wall__empty-icon">{icon("chat")}</span>
          <h3 class="sav3-wall__empty-title">{e(t["empty_title"])}</h3>
          <p class="sav3-wall__empty-text">{e(t["empty_text"])}</p>
          <a class="sav3-btn sav3-btn--gold" href="#avis-formulaire">{e(t["empty_cta"])}</a>
        </div>
        <div class="sav3-wall__index">
          <p class="sav3-wall__index-label" id="avis-etapes-titre">{e(t["steps_label"])}</p>
          <ol class="sav3-steps" aria-labelledby="avis-etapes-titre">
{steps}
          </ol>
        </div>
      </div>"""

    summary_example = t["summary"].replace("{note}", "<span class=\"sav3-wall__summary-score\">{note}</span>")
    items = "\n".join(review_li(t, r, lang, i + 1) for i, r in enumerate(T["exemples"]["liste"]))
    hexes = "\n".join(
        f'''            <li><a class="sav3-hex" href="#avis-{i + 1}" data-reviews-goto="{i}"{' aria-current="true"' if i == 0 else ''}><span class="sav3-hex__shape" aria-hidden="true">{e(r["initiales"])}</span><span class="sav3-sr">{e(t["index_item"].replace("{name}", r["prenom"] + " " + r["initiale_nom"]))}</span></a></li>'''
        for i, r in enumerate(T["exemples"]["liste"]))
    return head + f"""
          <!-- NOTE MOYENNE : à rendre côté serveur UNIQUEMENT si au moins 5 avis sont publiés.
               {e(t["summary_hint"])}
          <p class="sav3-wall__summary">{summary_example}</p>
          -->
          <div class="sav3-wall__nav" role="group" aria-label="{e(t["nav_label"])}" data-reviews-nav hidden>
            <button class="sav3-wall__btn" type="button" data-reviews-prev aria-label="{e(t["prev"])}">{icon("left")}</button>
            <p class="sav3-wall__count" aria-live="polite"><span class="sav3-sr">{e(t["count_sr_prefix"])} </span><span data-reviews-current>1</span><span aria-hidden="true"> / </span><span class="sav3-sr"> {e(t["count_sr_of"])} </span><span data-reviews-total>{len(T["exemples"]["liste"])}</span></p>
            <button class="sav3-wall__btn" type="button" data-reviews-next aria-label="{e(t["next"])}">{icon("right")}</button>
          </div>
        </div>
        <div class="sav3-wall__viewport" tabindex="0" role="region" aria-label="{e(t["viewport_label"])}" data-reviews-viewport>
          <ol class="sav3-wall__list">
{items}
          </ol>
        </div>
        <div class="sav3-wall__index">
          <p class="sav3-wall__index-label" id="avis-index-titre">{e(t["index_label"])}</p>
          <ol class="sav3-wall__hexes" aria-labelledby="avis-index-titre">
{hexes}
          </ol>
        </div>
      </div>"""


def pledge(t):
    icons = ["user", "shield", "lock"]
    items = "\n".join(
        f'        <li class="sav3-pledge__item"><span class="sav3-pledge__icon">{icon(icons[i])}</span>{e(p)}</li>'
        for i, p in enumerate(t["pledge"])
    )
    return f"""      <ul class="sav3-pledge" aria-label="{e(t["pledge_label"])}">
{items}
      </ul>"""


def form(t, lang, success=False):
    services = "\n".join(
        f'                <option value="{k}">{e(v)}</option>' for k, v in t["services"].items()
    )
    rating_opts = "\n".join(
        f"""              <div class="rating__option">
                <input class="rating__input" type="radio" id="avis-note-{n}" name="note" value="{n}" required>
                <label class="rating__label" for="avis-note-{n}"><span class="rating__tile"><svg aria-hidden="true" focusable="false"><use href="#sav3-i-star"></use></svg></span><span class="sav3-sr">{e(t["rating_option"].replace("{n}", str(n)))}</span></label>
              </div>"""
        for n in range(1, 6)
    )
    rating_vals = "".join(
        f'<span class="rating__value-item rating__value-item--{i}">{e(v)}</span>'
        for i, v in enumerate(t["rating_values"])
    )
    hidden_form = " hidden" if success else ""
    hidden_success = "" if success else " hidden"
    return f"""    <div class="review-form" id="avis-formulaire">
      <!-- CONFIRMATION : le serveur retire « hidden » ici et l'ajoute au <form> après un envoi réussi
           (par ex. redirection POST → /?avis=merci#avis-formulaire). -->
      <div class="review-form__success" role="status"{hidden_success}>
        <span class="review-form__success-icon">{icon("check")}</span>
        <h3 class="review-form__title" id="avis-merci-titre">{e(t["success_title"])}</h3>
        <p class="review-form__success-text">{e(t["success_text"])}</p>
        <a class="review-form__link" href="#avis">{e(t["success_back"])}</a>
      </div>

      <form class="review-form__form" method="post" action="/api/avis" accept-charset="UTF-8" aria-labelledby="avis-form-titre" data-review-form{hidden_form}
        data-msg-required="{e(t["msg_required"])}"
        data-msg-email="{e(t["msg_email"])}"
        data-msg-short="{e(t["msg_short"])}"
        data-msg-long="{e(t["msg_long"])}"
        data-msg-rating="{e(t["msg_rating"])}"
        data-msg-consent="{e(t["msg_consent"])}">
        <h3 class="review-form__title" id="avis-form-titre">{e(t["form_title"])}</h3>
        <p class="review-form__intro">{e(t["form_intro"])}</p>
        <p class="review-form__req">{e(t["form_req"])}</p>
        <p class="review-form__alert" role="alert" data-review-alert hidden>{e(t["form_alert"])}</p>

        <input type="hidden" name="langue" value="{lang}">
        <div class="review-form__hp" aria-hidden="true">
          <label for="avis-site-web">{e(t["honeypot"])}</label>
          <input type="text" id="avis-site-web" name="site_web" tabindex="-1" autocomplete="off">
        </div>

        <div class="review-form__fields">
          <div class="review-form__row review-form__row--names">
            <div class="field" data-field="text" data-error="avis-prenom-err" data-msg-required="{e(t["msg_first_name"])}">
              <label class="field__label" for="avis-prenom">{e(t["first_name"])}</label>
              <input class="field__control" type="text" id="avis-prenom" name="prenom" autocomplete="given-name" maxlength="60" required aria-describedby="avis-prenom-err">
              <p class="field__error" id="avis-prenom-err" hidden></p>
            </div>
            <div class="field" data-field="text" data-error="avis-nom-err" data-msg-required="{e(t["msg_last_name"])}">
              <label class="field__label" for="avis-nom">{e(t["last_name"])}</label>
              <input class="field__control" type="text" id="avis-nom" name="nom" autocomplete="family-name" maxlength="60" required aria-describedby="avis-nom-err">
              <p class="field__error" id="avis-nom-err" hidden></p>
            </div>
          </div>

          <div class="field" data-field="email" data-error="avis-courriel-err" data-msg-required="{e(t["msg_email_required"])}">
            <label class="field__label" for="avis-courriel">{e(t["email"])}</label>
            <p class="field__hint" id="avis-courriel-aide">{e(t["email_hint"])}</p>
            <input class="field__control" type="email" id="avis-courriel" name="courriel" autocomplete="email" maxlength="254" required aria-describedby="avis-courriel-aide avis-courriel-err">
            <p class="field__error" id="avis-courriel-err" hidden></p>
          </div>

          <div class="review-form__row review-form__row--pair">
            <div class="field">
              <label class="field__label" for="avis-ville">{e(t["city"])} <span class="field__opt">{e(t["optional"])}</span></label>
              <input class="field__control" type="text" id="avis-ville" name="ville" autocomplete="address-level2" maxlength="60" aria-describedby="avis-ville-aide">
              <p class="field__hint" id="avis-ville-aide">{e(t["city_hint"])}</p>
            </div>
            <div class="field" data-field="select" data-error="avis-service-err" data-msg-required="{e(t["msg_service"])}">
              <label class="field__label" for="avis-service">{e(t["service"])}</label>
              <div class="field__select">
                <select class="field__control" id="avis-service" name="service" required aria-describedby="avis-service-err">
                  <option value="">{e(t["service_placeholder"])}</option>
{services}
                </select>
              </div>
              <p class="field__error" id="avis-service-err" hidden></p>
            </div>
          </div>

          <fieldset class="rating" data-field="rating" data-error="avis-note-err" aria-describedby="avis-note-err">
            <legend class="rating__legend">{e(t["rating_legend"])}</legend>
            <div class="rating__options">
{rating_opts}
            </div>
            <p class="rating__value" aria-hidden="true">{rating_vals}</p>
            <p class="field__error" id="avis-note-err" hidden></p>
          </fieldset>

          <div class="field" data-field="comment" data-error="avis-commentaire-err" data-msg-required="{e(t["msg_comment_required"])}">
            <label class="field__label" for="avis-commentaire">{e(t["comment"])}</label>
            <textarea class="field__control" id="avis-commentaire" name="commentaire" rows="5" minlength="20" maxlength="1000" required aria-describedby="avis-commentaire-aide avis-commentaire-err" data-review-text></textarea>
            <div class="field__foot">
              <p class="field__hint" id="avis-commentaire-aide">{e(t["comment_hint"])}</p>
              <p class="field__counter" aria-hidden="true" data-review-counter>0 / 1000</p>
            </div>
            <p class="field__error" id="avis-commentaire-err" hidden></p>
          </div>

          <div class="check" data-field="consent" data-error="avis-consentement-err">
            <input class="check__input" type="checkbox" id="avis-consentement" name="consentement" value="oui" required aria-describedby="avis-consentement-err">
            <label class="check__label" for="avis-consentement">{e(t["consent"])} <a href="{t["privacy_href"]}">{e(t["privacy_link"])}</a></label>
            <p class="field__error" id="avis-consentement-err" hidden></p>
          </div>
        </div>

        <div class="review-form__submit">
          <button class="sav3-btn sav3-btn--gold" type="submit">{e(t["submit"])}</button>
          <p class="review-form__moderation">{icon("shield")}<span>{e(t["moderation"])}</span></p>
        </div>
      </form>
    </div>"""


def section(lang, state="avis", success=False):
    t = T[lang]
    return f"""<!-- ==========================================================
     SAV3GROUP — Section « Avis clients » ({lang.upper()}, état : {state}{", confirmation" if success else ""})
     CSS : avis-clients.css · JS (facultatif) : avis-clients.js
     ========================================================== -->
<section class="sav3-reviews" id="avis" aria-labelledby="avis-titre">
{SPRITE}
  <div class="sav3-reviews__inner">
    <div class="sav3-reviews__layout">
      <div class="sav3-reviews__col">
        <header class="sav3-reviews__head">
          <div class="sav3-reviews__titles">
            <p class="sav3-reviews__eyebrow">{e(t["eyebrow"])}</p>
            <h2 class="sav3-reviews__title" id="avis-titre">{e(t["title1"])} <span class="sav3-reviews__title-accent">{e(t["title2"])}</span></h2>
          </div>
          <p class="sav3-reviews__lead">{e(t["lead"])}</p>
        </header>
{wall(t, lang, state)}
{pledge(t)}
      </div>
{form(t, lang, success)}
    </div>
  </div>
</section>
"""


def page(lang, body, title):
    return f"""<!doctype html>
<html lang="{T[lang]["lang"]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self'; font-src 'self'">
<title>{e(title)}</title>
<link rel="stylesheet" href="../avis-clients.css">
<script src="../avis-clients.js" defer></script>
</head>
<body class="demo">
{body}
</body>
</html>
"""


if __name__ == "__main__":
    out = Path(sys.argv[1])
    (out / "demo").mkdir(parents=True, exist_ok=True)
    variants = {
        "avis-clients.fr.html": ("fr", "avis", False),
        "avis-clients.en.html": ("en", "avis", False),
        "avis-clients-vide.fr.html": ("fr", "vide", False),
        "avis-clients-vide.en.html": ("en", "vide", False),
    }
    for name, (lang, state, succ) in variants.items():
        html = section(lang, state, succ)
        (out / name).write_text(html, encoding="utf-8")
        (out / "demo" / name).write_text(page(lang, html, f"Aperçu — {name}"), encoding="utf-8")
    for lang in ("fr", "en"):
        html = section(lang, "avis", True)
        (out / "demo" / f"avis-clients-merci.{lang}.html").write_text(page(lang, html, "Aperçu — confirmation"), encoding="utf-8")
    print("ok")
