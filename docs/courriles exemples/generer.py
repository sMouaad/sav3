"""Génère les 9 courriels transactionnels SAV3GROUP (HTML + texte brut)
à partir d'un seul jeu de composants, compatibles Outlook (Word), Gmail et Apple Mail.

Les gabarits gardent la syntaxe Handlebars : {{var}}, {{#if x}}…{{/if}},
{{#each lignes}}{{this.libelle}} / {{this.valeur}}{{/each}}.

Usage : python3 generer.py <dossier_sortie>
"""
import json
import sys
from pathlib import Path

FONT = "Arial, Helvetica, sans-serif"

# Couleurs
NAVY = "#0B1E42"
NAVY_DEEP = "#06122B"
NAVY_2 = "#142C5F"
BLUE = "#136D9D"
GOLD = "#F2B13C"
PAGE = "#F3F8FB"
LINE = "#DDE6EF"
TEXT = "#0F1E36"
MUTED = "#4A5B74"
ICE = "#F1F9FD"

HEX_IMG = "{{assetsUrl}}/hex-or.png"


# ---------------------------------------------------------------------------
# Composants
# ---------------------------------------------------------------------------

def head(lang, title):
    return f"""<!DOCTYPE html>
<html lang="{lang}" dir="ltr" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>{title}</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>table,td,a,span,p,h1,h2{{font-family:Arial,Helvetica,sans-serif !important;}}</style>
<![endif]-->
<style>
:root{{color-scheme:light dark;supported-color-schemes:light dark;}}
@media only screen and (max-width:600px){{
  .container{{width:100% !important;}}
  .px{{padding-left:20px !important;padding-right:20px !important;}}
  .pt-sm{{padding-top:24px !important;}}
  .h1{{font-size:24px !important;line-height:30px !important;}}
  .stack{{display:block !important;width:100% !important;max-width:100% !important;}}
  .btn-cell{{display:block !important;width:100% !important;padding:0 0 12px 0 !important;}}
  .btn{{display:block !important;}}
  .btn-table{{width:100% !important;}}
  .kv-l{{display:block !important;width:100% !important;padding:12px 0 2px 0 !important;}}
  .kv-v{{display:block !important;width:100% !important;padding:0 0 12px 0 !important;border-top:0 !important;}}
  .hide-sm{{display:none !important;}}
}}
@media (prefers-color-scheme:dark){{
  .bg-page{{background-color:{NAVY_DEEP} !important;}}
  .card{{background-color:#0E2148 !important;}}
  .box{{background-color:#0E2148 !important;border-color:#2B4577 !important;}}
  .soft{{background-color:#132B57 !important;}}
  .review{{border:1px solid #2B4577 !important;}}
  .t-strong{{color:#FFFFFF !important;}}
  .t-body{{color:#E3EAF2 !important;}}
  .t-muted{{color:#C3D2E3 !important;}}
  .line{{border-color:#2B4577 !important;}}
  .lnk{{color:#8FD0EE !important;}}
  .btn-outline{{background-color:transparent !important;border-color:#FFFFFF !important;color:#FFFFFF !important;}}
}}
[data-ogsb] .bg-page{{background-color:{NAVY_DEEP} !important;}}
[data-ogsb] .card,[data-ogsb] .box{{background-color:#0E2148 !important;}}
[data-ogsb] .soft{{background-color:#132B57 !important;}}
[data-ogsc] .t-strong{{color:#FFFFFF !important;}}
[data-ogsc] .t-body{{color:#E3EAF2 !important;}}
[data-ogsc] .t-muted{{color:#C3D2E3 !important;}}
[data-ogsc] .lnk{{color:#8FD0EE !important;}}
[data-ogsc] .btn-outline{{border-color:#FFFFFF !important;color:#FFFFFF !important;}}
</style>
</head>"""


def preheader(text):
    filler = "&#8199;&#65279;&#847; " * 40
    return (f'<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;'
            f'overflow:hidden;mso-hide:all;color:{PAGE};">{text}{filler}</div>')


def shell(lang, title, pre, body, footer):
    """Page + en-tête marine + filet or + carte blanche + pied."""
    return f"""{head(lang, title)}
<body class="bg-page" style="margin:0;padding:0;width:100%;background-color:{PAGE};-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
{preheader(pre)}
<table role="presentation" class="bg-page" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="{PAGE}" style="width:100%;background-color:{PAGE};">
<tr>
<td align="center" style="padding:32px 12px;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
<table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;margin:0 auto;">
<tr>
<td class="px" bgcolor="{NAVY}" style="background-color:{NAVY};padding:28px 32px;border-radius:12px 12px 0 0;">
<img src="{{{{logoUrl}}}}" width="264" height="44" alt="SAV3GROUP" style="display:block;width:264px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;font-family:{FONT};font-size:22px;font-weight:bold;color:#FFFFFF;">
</td>
</tr>
<tr>
<td height="4" bgcolor="{GOLD}" style="height:4px;line-height:4px;font-size:4px;background-color:{GOLD};">&nbsp;</td>
</tr>
<tr>
<td class="card px pt-sm" bgcolor="#FFFFFF" style="background-color:#FFFFFF;padding:36px 32px 32px 32px;border-radius:0 0 12px 12px;">
{body}
</td>
</tr>
<tr>
<td class="px" style="padding:24px 32px 8px 32px;">
{footer}
</td>
</tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td>
</tr>
</table>
</body>
</html>
"""


def h1(text):
    return (f'<h1 class="h1 t-strong" style="margin:0;font-family:{FONT};font-size:28px;line-height:34px;'
            f'font-weight:bold;color:{NAVY};">{text}</h1>')


def p(text, size=16, color=TEXT, cls="t-body", top=12, weight="normal"):
    return (f'<p class="{cls}" style="margin:{top}px 0 0 0;font-family:{FONT};font-size:{size}px;line-height:{round(size*1.5)}px;'
            f'font-weight:{weight};color:{color};">{text}</p>')


def spacer(h):
    return f'<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="{h}" style="height:{h}px;line-height:{h}px;font-size:{h}px;">&nbsp;</td></tr></table>'


def h2(text):
    """Intertitre avec puce hexagonale (PNG ; décorative, alt vide)."""
    return f"""<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr>
<td width="14" valign="middle" style="width:14px;padding:0 10px 0 0;"><img src="{HEX_IMG}" width="14" height="16" alt="" style="display:block;width:14px;height:16px;border:0;"></td>
<td valign="middle"><h2 class="t-strong" style="margin:0;font-family:{FONT};font-size:18px;line-height:24px;font-weight:bold;color:{NAVY};">{text}</h2></td>
</tr>
</table>"""


def tag(text):
    """Étiquette or (ex. service)."""
    return f"""<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
<tr>
<td bgcolor="{GOLD}" style="background-color:{GOLD};border-radius:12px;padding:7px 14px;font-family:{FONT};font-size:14px;line-height:18px;font-weight:bold;color:{NAVY_DEEP};">{text}</td>
</tr>
</table>"""


def hex_cell(text, size=44, fs=16):
    """Hexagone or avec texte (initiales, numéro d'étape).
    Image d'arrière-plan + repli VML pour Outlook. Si les images sont bloquées,
    le texte reste lisible (marine sur fond de carte)."""
    h = round(size * 1.1547)
    return f"""<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr>
<td width="{size}" height="{h}" align="center" valign="middle" background="{HEX_IMG}" style="width:{size}px;height:{h}px;background-image:url('{HEX_IMG}');background-repeat:no-repeat;background-position:center center;background-size:{size}px {h}px;text-align:center;vertical-align:middle;">
<!--[if gte mso 9]><v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:{size}px;height:{h}px;"><v:fill type="frame" src="{HEX_IMG}" /><v:textbox inset="0,0,0,0" style="v-text-anchor:middle;"><![endif]-->
<div style="font-family:{FONT};font-size:{fs}px;line-height:{h}px;font-weight:bold;color:{NAVY_DEEP};text-align:center;">{text}</div>
<!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
</td>
</tr>
</table>"""


def button(href, label, kind="gold", width=240):
    if kind == "gold":
        fill, stroke, color, cls = GOLD, GOLD, NAVY_DEEP, "btn"
    else:
        fill, stroke, color, cls = "#FFFFFF", NAVY, NAVY, "btn btn-outline"
    return f"""<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="{href}" style="height:50px;v-text-anchor:middle;width:{width}px;" arcsize="24%" strokecolor="{stroke}" strokeweight="2px" fillcolor="{fill}">
<w:anchorlock/>
<center style="color:{color};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">{label}</center>
</v:roundrect>
<![endif]-->
<!--[if !mso]><!-->
<a href="{href}" class="{cls}" style="display:inline-block;box-sizing:border-box;min-width:{min(width, 200)}px;background-color:{fill};border:2px solid {stroke};border-radius:12px;color:{color};font-family:{FONT};font-size:16px;line-height:20px;font-weight:bold;text-align:center;text-decoration:none;padding:13px 24px;mso-hide:all;">{label}</a>
<!--<![endif]-->"""


def buttons_row(btns, full=False):
    """Boutons côte à côte (empilés sur téléphone). btns = [(html, cond_open, cond_close)]."""
    cells = []
    n = len(btns)
    for i, (html, o, c) in enumerate(btns):
        pad = "0 12px 0 0" if i < n - 1 else "0"
        width = f' width="{100 // n}%"' if full else ""
        cells.append(f'{o}<td class="btn-cell"{width} valign="top" style="padding:{pad};">\n{html}\n</td>{c}')
    width = ' width="100%"' if full else ""
    layout = "table-layout:fixed;" if full else ""
    return f"""<table role="presentation"{width} cellpadding="0" cellspacing="0" border="0" class="btn-table" style="{layout}margin-top:24px;">
<tr>
{chr(10).join(cells)}
</tr>
</table>"""


def kv_table(rows):
    """rows : liste de chaînes <tr> déjà construites (ou blocs Handlebars)."""
    return f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px;">
{rows}
</table>"""


def kv(label, value):
    return f"""<tr>
<td class="kv-l line t-muted" width="38%" valign="top" style="width:38%;padding:12px 16px 12px 0;border-top:1px solid {LINE};font-family:{FONT};font-size:14px;line-height:20px;color:{MUTED};">{label}</td>
<td class="kv-v line t-body" valign="top" style="padding:12px 0;border-top:1px solid {LINE};font-family:{FONT};font-size:15px;line-height:22px;font-weight:bold;color:{TEXT};word-break:break-word;">{value}</td>
</tr>"""


def each_lignes():
    return "{{#each lignes}}\n" + kv("{{this.libelle}}", "{{this.valeur}}") + "\n{{/each}}"


def box(inner, top=28, soft=False):
    if soft:
        return f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:{top}px;">
<tr>
<td class="soft" bgcolor="{ICE}" style="background-color:{ICE};border-radius:12px;padding:20px 24px;">
{inner}
</td>
</tr>
</table>"""
    return f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:{top}px;">
<tr>
<td class="box" bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:1px solid {LINE};border-radius:12px;padding:20px 24px 8px 24px;">
{inner}
</td>
</tr>
</table>"""


def message_block(title):
    return f"""{{{{#if message}}}}
{box(h2(title) + f'''
<p class="t-body" style="margin:12px 0 12px 0;font-family:{FONT};font-size:15px;line-height:23px;color:{TEXT};white-space:pre-wrap;word-break:break-word;">{{{{message}}}}</p>''')}
{{{{/if}}}}"""


def link(href, text):
    return f'<a href="{href}" class="lnk" style="color:{BLUE};font-weight:bold;text-decoration:underline;">{text}</a>'


def stars_line(lang):
    aria = "Note : {{note}} sur 5" if lang.startswith("fr") else "Rating: {{note}} out of 5"
    return (f'<span role="img" aria-label="{aria}" style="font-family:{FONT};font-size:20px;line-height:24px;letter-spacing:2px;">'
            f'<span aria-hidden="true" style="color:{GOLD};">{{{{etoilesPleines}}}}</span>'
            f'<span aria-hidden="true" style="color:#8DA2BC;">{{{{etoilesVides}}}}</span></span>'
            f'<span aria-hidden="true" style="font-family:{FONT};font-size:15px;line-height:24px;font-weight:bold;color:#FFFFFF;">&nbsp;&nbsp;{{{{note}}}}/5</span>')


def review_card(lang, with_author=True, with_service=True):
    """L'avis tel qu'il serait publié (panneau marine, comme sur le site)."""
    author = ""
    if with_author:
        author = f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td width="44" valign="middle" style="width:44px;padding:0 14px 0 0;">
{hex_cell("{{initiales}}", 44, 16)}
</td>
<td valign="middle" style="font-family:{FONT};">
<p style="margin:0;font-family:{FONT};font-size:16px;line-height:22px;font-weight:bold;color:#FFFFFF;">{{{{prenomInitiale}}}}</p>
{{{{#if ville}}}}<p style="margin:2px 0 0 0;font-family:{FONT};font-size:14px;line-height:20px;color:#C3D2E3;">{{{{ville}}}}</p>{{{{/if}}}}
</td>
</tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="16" style="height:16px;line-height:16px;font-size:16px;">&nbsp;</td></tr></table>"""
    service = ""
    if with_service:
        service = f"""<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
<tr>
<td bgcolor="{NAVY_2}" style="background-color:{NAVY_2};border-radius:12px;padding:6px 12px;font-family:{FONT};font-size:14px;line-height:18px;font-weight:bold;color:#D3ECF8;">{{{{service}}}}</td>
</tr>
</table>"""
    return f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
<tr>
<td class="review" bgcolor="{NAVY}" style="background-color:{NAVY};border-radius:12px;padding:24px;">
{author}
<p style="margin:0;">{stars_line(lang)}</p>
<p style="margin:14px 0 0 0;font-family:{FONT};font-size:17px;line-height:26px;color:#FFFFFF;white-space:pre-wrap;word-break:break-word;">{{{{commentaire}}}}</p>
{service}
</td>
</tr>
</table>"""


def steps(items):
    rows = []
    for i, (title, text) in enumerate(items, 1):
        rows.append(f"""<tr>
<td width="40" valign="top" style="width:40px;padding:{'0' if i == 1 else '16px'} 14px 0 0;">
{hex_cell(str(i), 36, 15)}
</td>
<td valign="top" style="padding:{'4px' if i == 1 else '20px'} 0 0 0;">
<p class="t-strong" style="margin:0;font-family:{FONT};font-size:16px;line-height:22px;font-weight:bold;color:{NAVY};">{title}</p>
<p class="t-body" style="margin:4px 0 0 0;font-family:{FONT};font-size:15px;line-height:22px;color:{TEXT};">{text}</p>
</td>
</tr>""")
    return f"""<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
{chr(10).join(rows)}
</table>"""


def contact_block(lang):
    if lang.startswith("fr"):
        q = "Une question ? Répondez simplement à ce courriel ou écrivez-nous à " + link("mailto:info@sav3group.com", "info@sav3group.com") + "."
        tel = "Téléphone : " + link("tel:{{telephoneEntrepriseLien}}", "{{telephoneEntreprise}}")
    else:
        q = "Any questions? Simply reply to this email or write to us at " + link("mailto:info@sav3group.com", "info@sav3group.com") + "."
        tel = "Phone: " + link("tel:{{telephoneEntrepriseLien}}", "{{telephoneEntreprise}}")
    return box(p(q, 15, TEXT, "t-body", 0) + p(tel, 15, TEXT, "t-body", 8), top=28, soft=True)


def footer_team(extra=""):
    return p("Envoyé depuis {{site}} le {{date}}. Langue du formulaire : {{langue}}." + extra, 14, MUTED, "t-muted", 0)


def footer_legal(lang, reason):
    if lang.startswith("fr"):
        l1 = "SAV3GROUP · Entretien ménager commercial et résidentiel à Ottawa, Gatineau et leurs régions environnantes."
    else:
        l1 = "SAV3GROUP · Commercial and residential cleaning in Ottawa, Gatineau and the surrounding areas."
    return (p(l1, 14, MUTED, "t-muted", 0) + "\n" + p(reason, 14, MUTED, "t-muted", 8) + "\n"
            + p(link("{{siteUrl}}", "{{site}}"), 14, MUTED, "t-muted", 8))


# ---------------------------------------------------------------------------
# Courriels
# ---------------------------------------------------------------------------

def coord_rows(with_company=True):
    rows = [kv("Nom", "{{nom}}")]
    if with_company:
        rows.append("{{#if entreprise}}\n" + kv("Entreprise", "{{entreprise}}") + "\n{{/if}}")
    rows.append(kv("Courriel", link("mailto:{{courriel}}", "{{courriel}}")))
    rows.append("{{#if telephone}}\n" + kv("Téléphone", link("tel:{{telephoneLien}}", "{{telephone}}")) + "\n{{/if}}")
    return "\n".join(rows)


def team_contact_buttons():
    return buttons_row([
        (button("mailto:{{courriel}}", "Répondre", "gold", 200), "", ""),
        (button("tel:{{telephoneLien}}", "Appeler {{telephone}}", "outline", 270), "{{#if telephone}}", "{{/if}}"),
    ])


def email_A():
    body = "\n".join([
        h1("Nouvelle demande de soumission"),
        tag("{{service}}"),
        box(h2("Coordonnées") + kv_table(coord_rows(True)) + team_contact_buttons() + spacer(16)),
        box(h2("Détails") + kv_table(each_lignes())),
        message_block("Message"),
    ])
    return shell("fr-CA", "Nouvelle demande de soumission – {{service}} – {{nom}}",
                 "{{service}} – {{nom}}", body, footer_team())


def email_C():
    body = "\n".join([
        h1("Nouvelle candidature"),
        box(h2("Coordonnées") + kv_table(coord_rows(False)) + team_contact_buttons() + spacer(16)),
        box(h2("Détails") + kv_table(each_lignes())),
        message_block("Message"),
    ])
    return shell("fr-CA", "Nouvelle candidature – {{nom}}", "Candidature de {{nom}}", body, footer_team())


STEPS = {
    "fr": [
        ("Nous étudions votre demande", "Selon le type de site, nous pouvons vous joindre pour préciser certains points."),
        ("Visite d'évaluation au besoin", "Pour un site commercial ou un projet particulier, une visite permet d'évaluer les surfaces et les accès."),
        ("Vous recevez une proposition", "La soumission précise l'étendue des tâches, la fréquence et les conditions."),
    ],
    "en": [
        ("We review your request", "Depending on the type of site, we may contact you to clarify certain points."),
        ("Assessment visit if needed", "For a commercial site or a specific project, a visit lets us assess the surfaces and access."),
        ("You receive a proposal", "The quote sets out the scope of work, the frequency and the terms."),
    ],
}


def email_B(lang):
    fr = lang == "fr"
    body = "\n".join([
        h1("Merci, {{prenom}} !" if fr else "Thank you, {{prenom}}!"),
        p("Votre demande de soumission a bien été envoyée à notre équipe." if fr
          else "Your quote request has been sent to our team.", 17, TEXT, "t-body", 12),
        spacer(16),
        h2("La suite" if fr else "What happens next"),
        steps(STEPS[lang]),
        box(h2("Récapitulatif de votre demande" if fr else "Summary of your request") + kv_table(each_lignes())),
        message_block("Votre message" if fr else "Your message"),
        contact_block(lang),
    ])
    subject = ("Nous avons bien reçu votre demande de soumission – SAV3GROUP" if fr
               else "We received your quote request – SAV3GROUP")
    pre = ("Votre demande de soumission a bien été envoyée à notre équipe." if fr
           else "Your quote request has been sent to our team.")
    reason = ("Vous recevez ce courriel à la suite de votre demande de soumission sur notre site." if fr
              else "You are receiving this email because you sent a quote request on our website.")
    return shell("fr-CA" if fr else "en-CA", subject, pre, body, footer_legal(lang, reason))


def email_D(lang):
    fr = lang == "fr"
    body = "\n".join([
        h1("Merci, {{prenom}} !" if fr else "Thank you, {{prenom}}!"),
        p("Votre candidature a bien été envoyée à notre équipe." if fr
          else "Your application has been sent to our team.", 17, TEXT, "t-body", 12),
        p("Pour transmettre un CV, l'équipe vous communiquera la procédure appropriée après réception de votre candidature." if fr
          else "To send a résumé, our team will let you know the appropriate procedure after receiving your application.",
          16, TEXT, "t-body", 12),
        box(h2("Récapitulatif de votre candidature" if fr else "Summary of your application") + kv_table(each_lignes())),
        message_block("Votre message" if fr else "Your message"),
        contact_block(lang),
    ])
    subject = ("Nous avons bien reçu votre candidature – SAV3GROUP" if fr
               else "We received your application – SAV3GROUP")
    pre = ("Votre candidature a bien été envoyée à notre équipe." if fr
           else "Your application has been sent to our team.")
    reason = ("Vous recevez ce courriel à la suite de votre candidature sur notre site." if fr
              else "You are receiving this email because you sent an application on our website.")
    return shell("fr-CA" if fr else "en-CA", subject, pre, body, footer_legal(lang, reason))


def email_E():
    info = kv_table("\n".join([
        kv("Nom complet", "{{nomComplet}}"),
        kv("Courriel", link("mailto:{{courriel}}", "{{courriel}}")),
    ]))
    body = "\n".join([
        h1("Nouvel avis à vérifier"),
        p("Voici l'avis tel qu'il serait publié sur le site.", 16, TEXT, "t-body", 12),
        review_card("fr", True, True),
        box(h2("Informations non publiées") + info),
        buttons_row([
            (button("{{lienPublier}}", "Publier l'avis", "gold", 254), "", ""),
            (button("{{lienRefuser}}", "Refuser", "outline", 254), "", ""),
        ], full=True).replace('min-width:200px;', 'width:100%;'),
        p("Le lien ouvre une page de confirmation : rien n'est publié sans votre clic.", 14, MUTED, "t-muted", 12),
    ])
    return shell("fr-CA", "Nouvel avis à vérifier – {{note}}/5 – {{prenomInitiale}}",
                 "{{note}}/5 – {{prenomInitiale}} : avis en attente de vérification.", body, footer_team())


def email_F(lang):
    fr = lang == "fr"
    body = "\n".join([
        h1("Merci, {{prenom}} !" if fr else "Thank you, {{prenom}}!"),
        p("Votre avis a bien été reçu. Il sera publié sur notre site après vérification par notre équipe." if fr
          else "Your review has been received. It will be published on our website once our team has checked it.",
          17, TEXT, "t-body", 12),
        spacer(16),
        h2("Votre avis" if fr else "Your review"),
        review_card(lang, False, False),
        contact_block(lang),
    ])
    subject = "Merci pour votre avis – SAV3GROUP" if fr else "Thank you for your review – SAV3GROUP"
    pre = ("Votre avis a bien été reçu. Il sera publié après vérification par notre équipe." if fr
           else "Your review has been received. It will be published once our team has checked it.")
    reason = ("Vous recevez ce courriel à la suite de votre avis sur notre site." if fr
              else "You are receiving this email because you left a review on our website.")
    return shell("fr-CA" if fr else "en-CA", subject, pre, body, footer_legal(lang, reason))


# ---------------------------------------------------------------------------
# Texte brut
# ---------------------------------------------------------------------------

RULE = "------------------------------------------------------------"


def txt_lignes():
    return "{{#each lignes}}{{this.libelle}} : {{this.valeur}}\n{{/each}}"


def txt_contact(fr):
    if fr:
        return ("Une question ? Répondez simplement à ce courriel ou écrivez-nous à info@sav3group.com.\n"
                "Téléphone : {{telephoneEntreprise}}")
    return ("Any questions? Simply reply to this email or write to us at info@sav3group.com.\n"
            "Phone: {{telephoneEntreprise}}")


def txt_legal(fr, reason):
    l1 = ("SAV3GROUP · Entretien ménager commercial et résidentiel à Ottawa, Gatineau et leurs régions environnantes."
          if fr else "SAV3GROUP · Commercial and residential cleaning in Ottawa, Gatineau and the surrounding areas.")
    return f"{RULE}\n{l1}\n{reason}\n{{{{siteUrl}}}}"


def txt_team_common(title, service=True, company=True):
    parts = [title.upper(), ""]
    if service:
        parts += ["Service : {{service}}", ""]
    parts += ["COORDONNÉES", "Nom : {{nom}}"]
    if company:
        parts += ["{{#if entreprise}}Entreprise : {{entreprise}}\n{{/if}}Courriel : {{courriel}}"]
    else:
        parts += ["Courriel : {{courriel}}"]
    parts += ["{{#if telephone}}Téléphone : {{telephone}}\n{{/if}}",
              "Répondre : mailto:{{courriel}}",
              "{{#if telephone}}Appeler : tel:{{telephoneLien}}\n{{/if}}",
              "DÉTAILS", txt_lignes(),
              "{{#if message}}MESSAGE\n{{message}}\n\n{{/if}}" + RULE,
              "Envoyé depuis {{site}} le {{date}}. Langue du formulaire : {{langue}}."]
    return "\n".join(parts) + "\n"


def txt_A():
    return txt_team_common("Nouvelle demande de soumission", True, True)


def txt_C():
    return txt_team_common("Nouvelle candidature", False, False)


def txt_B(lang):
    fr = lang == "fr"
    s = STEPS[lang]
    steps_txt = "\n\n".join(f"{i}. {t}\n   {d}" for i, (t, d) in enumerate(s, 1))
    return "\n".join([
        "Merci, {{prenom}} !" if fr else "Thank you, {{prenom}}!",
        "",
        "Votre demande de soumission a bien été envoyée à notre équipe." if fr else "Your quote request has been sent to our team.",
        "",
        "LA SUITE" if fr else "WHAT HAPPENS NEXT",
        "",
        steps_txt,
        "",
        "RÉCAPITULATIF DE VOTRE DEMANDE" if fr else "SUMMARY OF YOUR REQUEST",
        txt_lignes(),
        ("{{#if message}}VOTRE MESSAGE\n{{message}}\n\n{{/if}}" if fr else "{{#if message}}YOUR MESSAGE\n{{message}}\n\n{{/if}}")
        + txt_contact(fr),
        "",
        txt_legal(fr, "Vous recevez ce courriel à la suite de votre demande de soumission sur notre site." if fr
                  else "You are receiving this email because you sent a quote request on our website."),
    ]) + "\n"


def txt_D(lang):
    fr = lang == "fr"
    return "\n".join([
        "Merci, {{prenom}} !" if fr else "Thank you, {{prenom}}!",
        "",
        "Votre candidature a bien été envoyée à notre équipe." if fr else "Your application has been sent to our team.",
        "",
        "Pour transmettre un CV, l'équipe vous communiquera la procédure appropriée après réception de votre candidature." if fr
        else "To send a résumé, our team will let you know the appropriate procedure after receiving your application.",
        "",
        "RÉCAPITULATIF DE VOTRE CANDIDATURE" if fr else "SUMMARY OF YOUR APPLICATION",
        txt_lignes(),
        ("{{#if message}}VOTRE MESSAGE\n{{message}}\n\n{{/if}}" if fr else "{{#if message}}YOUR MESSAGE\n{{message}}\n\n{{/if}}")
        + txt_contact(fr),
        "",
        txt_legal(fr, "Vous recevez ce courriel à la suite de votre candidature sur notre site." if fr
                  else "You are receiving this email because you sent an application on our website."),
    ]) + "\n"


def txt_E():
    return "\n".join([
        "NOUVEL AVIS À VÉRIFIER",
        "",
        "Voici l'avis tel qu'il serait publié sur le site.",
        "",
        "{{prenomInitiale}}{{#if ville}} · {{ville}}{{/if}}",
        "Note : {{note}}/5  {{etoilesPleines}}{{etoilesVides}}",
        "Service : {{service}}",
        "",
        "« {{commentaire}} »",
        "",
        "INFORMATIONS NON PUBLIÉES",
        "Nom complet : {{nomComplet}}",
        "Courriel : {{courriel}}",
        "",
        "Publier l'avis : {{lienPublier}}",
        "Refuser : {{lienRefuser}}",
        "",
        "Le lien ouvre une page de confirmation : rien n'est publié sans votre clic.",
        "",
        RULE,
        "Envoyé depuis {{site}} le {{date}}. Langue du formulaire : {{langue}}.",
    ]) + "\n"


def txt_F(lang):
    fr = lang == "fr"
    return "\n".join([
        "Merci, {{prenom}} !" if fr else "Thank you, {{prenom}}!",
        "",
        "Votre avis a bien été reçu. Il sera publié sur notre site après vérification par notre équipe." if fr
        else "Your review has been received. It will be published on our website once our team has checked it.",
        "",
        "VOTRE AVIS" if fr else "YOUR REVIEW",
        ("Note : {{note}}/5  {{etoilesPleines}}{{etoilesVides}}" if fr else "Rating: {{note}}/5  {{etoilesPleines}}{{etoilesVides}}"),
        "",
        "« {{commentaire}} »" if fr else "“{{commentaire}}”",
        "",
        txt_contact(fr),
        "",
        txt_legal(fr, "Vous recevez ce courriel à la suite de votre avis sur notre site." if fr
                  else "You are receiving this email because you left a review on our website."),
    ]) + "\n"


def typo_fr(doc):
    """Espace insécable avant ! ? : dans le texte du corps (pas dans le <head>)."""
    import re
    head_part, body_part = doc.split("</head>", 1)
    body_part = re.sub(r">([^<]+)<", lambda m: ">" + m.group(1).replace(" !", "&nbsp;!").replace(" ?", "&nbsp;?").replace(" :", "&nbsp;:") + "<", body_part)
    return head_part + "</head>" + body_part


EMAILS = {
    "A-soumission-equipe.fr": (email_A, txt_A, "Nouvelle demande de soumission – {{service}} – {{nom}}"),
    "B-soumission-client.fr": (lambda: email_B("fr"), lambda: txt_B("fr"), "Nous avons bien reçu votre demande de soumission – SAV3GROUP"),
    "B-soumission-client.en": (lambda: email_B("en"), lambda: txt_B("en"), "We received your quote request – SAV3GROUP"),
    "C-candidature-equipe.fr": (email_C, txt_C, "Nouvelle candidature – {{nom}}"),
    "D-candidature-client.fr": (lambda: email_D("fr"), lambda: txt_D("fr"), "Nous avons bien reçu votre candidature – SAV3GROUP"),
    "D-candidature-client.en": (lambda: email_D("en"), lambda: txt_D("en"), "We received your application – SAV3GROUP"),
    "E-avis-equipe.fr": (email_E, txt_E, "Nouvel avis à vérifier – {{note}}/5 – {{prenomInitiale}}"),
    "F-avis-client.fr": (lambda: email_F("fr"), lambda: txt_F("fr"), "Merci pour votre avis – SAV3GROUP"),
    "F-avis-client.en": (lambda: email_F("en"), lambda: txt_F("en"), "Thank you for your review – SAV3GROUP"),
}

if __name__ == "__main__":
    out = Path(sys.argv[1])
    (out / "gabarits").mkdir(parents=True, exist_ok=True)
    subjects = {}
    for name, (html_fn, txt_fn, subject) in EMAILS.items():
        doc = html_fn()
        if name.endswith(".fr"):
            doc = typo_fr(doc)
        (out / "gabarits" / f"{name}.html").write_text(doc, encoding="utf-8")
        (out / "gabarits" / f"{name}.txt").write_text(txt_fn(), encoding="utf-8")
        subjects[name] = subject
    (out / "gabarits" / "objets.json").write_text(json.dumps(subjects, ensure_ascii=False, indent=2), encoding="utf-8")
    print("ok", len(EMAILS))
