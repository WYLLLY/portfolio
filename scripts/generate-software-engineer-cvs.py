"""Generate the bilingual one-page CVs (ReportLab; Liberation fonts).
Run from repository root; the legacy aliases remain byte-identical.
"""
from pathlib import Path
import os
import shutil
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "cv"
FONT_DIR = Path(os.environ.get("CV_FONT_DIR", "/usr/share/fonts/truetype/liberation"))
for key, name in (("Serif", "LiberationSerif-Regular.ttf"), ("SerifBold", "LiberationSerif-Bold.ttf"), ("Sans", "LiberationSans-Regular.ttf"), ("SansBold", "LiberationSans-Bold.ttf")):
    pdfmetrics.registerFont(TTFont(key, str(FONT_DIR / name)))
W,H = 594.96,841.92
X,RIGHT = 53.85,541.5
INK,MUTED,GREEN,RULE = map(HexColor, ("#131817", "#3e4945", "#314b41", "#b8c2bc"))
BASE = "https://portfolio-wheat-five-66.vercel.app"
PROJECT = BASE + "/projects/"
COPY = {
"EN": {
"role": "Junior Software Engineer · Backend Python / Java",
"mobility": ["French citizen (EU) · Available immediately · Open to relocation at my own expense", "Available for on-site, hybrid or fully remote work"],
"sections": ["Technical projects", "Technical skills", "Professional experience", "Education and languages"],
"payment": ["Concurrent requests with the same idempotency key return identical responses:", "one transfer and one journal entry verified by an integration test."],
"matching": ["Price-time FIFO order book, bounded concurrent admission and deterministic PostgreSQL", "journal replay; verified with 500 generated cases and integration tests."],
"trading": "Paper trading, exact-cent settlement, account isolation, React dashboard.",
"ai": ["Durable workflows, worker recovery and SSE progress; OpenAI Responses adapter", "and cost limits tested with simulated providers."],
"migration": "Resumable backfill, parity checks and rollback under synthetic load.",
"reliability": "Fault injection, invariants and recovery under load.",
"infra": "OpenTofu, GitHub Actions, rollback and restore drills.",
"multi": "TypeScript, tenant isolation and role-based access (RBAC).",
"skills": [("Backend", "Python, Java 21, Spring Boot, FastAPI, REST, SQLAlchemy, SQL, PostgreSQL, Redis"), ("Full stack", "JavaScript, TypeScript, React, WebSocket, SSE"), ("Testing and delivery", "pytest, JUnit, Testcontainers, TDD, Docker, Git, GitHub Actions, Linux"), ("Agentic development", "Claude Code and Codex: planning, delegation, testing, independent review")],
"agent_tail": "and validation.",
"jobs": [("KILO Shop", "Sales Associate · Feb 2023 – Nov 2026"), ("UNIQLO", "Sales Associate · 2021 – 2023"), ("McDonald’s", "Crew Member · 2018 – 2019")],
"edu": ("French Baccalaureate (STMG)", "Lycée Clemenceau, Villemomble · 2018"),
"lang": ("French", "Native · English C1 · German B1 · Spanish B1"),
},
"FR": {
"role": "Software Engineer junior · Backend Python / Java",
"mobility": ["Citoyen français UE · Disponible immédiatement · Mobilité internationale à mes frais", "Présentiel, hybride ou télétravail intégral"],
"sections": ["Projets techniques", "Compétences techniques", "Expérience professionnelle", "Formation et langues"],
"payment": ["Deux requêtes concurrentes avec la même clé d’idempotence : réponses identiques,", "un seul transfert et une seule écriture de journal, vérifiés par un test d’intégration."],
"matching": ["Carnet d’ordres FIFO prix-temps, admission concurrente bornée et rejeu déterministe", "du journal PostgreSQL ; 500 cas générés et tests d’intégration."],
"trading": "Trading simulé, règlement au centime, isolation des comptes, interface React.",
"ai": ["Workflows durables, reprise des workers et suivi SSE ; adaptateur OpenAI Responses", "et limites de coût testés avec des fournisseurs simulés."],
"migration": "Backfill reprenable, contrôle de parité et rollback sous charge simulée.",
"reliability": "Pannes simulées, invariants et reprise sous charge.",
"infra": "OpenTofu, GitHub Actions, rollback et restauration.",
"multi": "TypeScript, isolation des organisations et rôles (RBAC).",
"skills": [("Backend", "Python, Java 21, Spring Boot, FastAPI, REST, SQLAlchemy, SQL, PostgreSQL, Redis"), ("Full stack", "JavaScript, TypeScript, React, WebSocket, SSE"), ("Tests et livraison", "pytest, JUnit, Testcontainers, TDD, Docker, Git, GitHub Actions, Linux"), ("Développement agentique", "Claude Code et Codex : planification, délégation, tests, revue")],
"agent_tail": "indépendante et validation.",
"jobs": [("KILO Shop", "Vendeur · févr. 2023 – nov. 2026"), ("UNIQLO", "Vendeur · 2021 – 2023"), ("McDonald’s", "Équipier polyvalent · 2018 – 2019")],
"edu": ("Baccalauréat STMG", "Lycée Clemenceau, Villemomble · 2018"),
"lang": ("Français", "langue maternelle · Anglais C1 · Allemand B1 · Espagnol B1"),
}}

def render(lang):
    d=COPY[lang]
    path=OUT / f"William_Decatoire_CV_Software_Engineer_{lang}.pdf"
    c=canvas.Canvas(str(path), pagesize=(W,H), pageCompression=1, invariant=1)
    c.setTitle(f"William Decatoire | Software Engineer CV ({lang})")
    c.setAuthor("William Decatoire")
    def draw(s,y,font="Sans",size=10.8,color=INK,x=X,link=None,underline=False):
        width=pdfmetrics.stringWidth(s,font,size)
        assert x+width <= RIGHT+0.5, (lang,s,x+width)
        c.setFont(font,size); c.setFillColor(color); c.drawString(x,H-y,s)
        if link:
            c.linkURL(link,(x,H-y-2,x+width,H-y+size),relative=0,thickness=0)
        if underline:
            c.setStrokeColor(MUTED); c.setLineWidth(.45); c.line(x,H-y-1.6,x+width,H-y-1.6)
        return x+width
    def line(y):
        c.setStrokeColor(RULE); c.setLineWidth(.55); c.line(X,H-y,RIGHT,H-y)
    def section(title,y):
        line(y-16); draw(title,y,"SansBold",10.4,GREEN)
    def labeled(title,detail,y,link=None):
        x=draw(title,y,"SansBold",link=link)
        draw(" · "+detail,y,x=x)
    def headline(title,slug,tech,details,y,size=14.2):
        draw(title,y,"SerifBold",size,link=PROJECT+slug)
        draw(tech,y+14,"Sans",9,MUTED)
        for i,s in enumerate(details): draw(s,y+29+14*i)
    draw("William Decatoire",87,"Serif",49)
    draw(d["role"],116.2,"SansBold",13.6)
    x=X
    contacts=[("william.decatoire@gmail.com","mailto:william.decatoire@gmail.com"),("+33 6 58 67 59 90","tel:+33658675990"),("Portfolio",BASE+"/"),("GitHub","https://github.com/WYLLLY"),("LinkedIn","https://www.linkedin.com/in/william-d-55b7073b7/")]
    for i,(label,url) in enumerate(contacts):
        if i: x=draw(" · ",138.8,"Sans",9.5,MUTED,x)
        x=draw(label,138.8,"Sans",9.5,MUTED,x,url,True)
    for i,s in enumerate(d["mobility"]): draw(s,161.2+i*11.6,"SansBold",9.8,GREEN)
    section(d["sections"][0],195)
    headline("Payment & Ledger System","payment-ledger-system","Python · FastAPI · PostgreSQL",d["payment"],221,18)
    headline("Matching Engine","matching-engine-java","Java 21 · Spring Boot · PostgreSQL",d["matching"],292)
    labeled("Trading Simulator",d["trading"],352,PROJECT+"trading-simulator-java")
    headline("AI Task Execution Platform","ai-task-execution-platform","FastAPI · PostgreSQL · Redis",d["ai"],374)
    for i,(name,key,slug) in enumerate([("PostgreSQL Migration Lab","migration","postgresql-migration-lab"),("Distributed Reliability Lab","reliability","distributed-systems-reliability-testing"),("Infrastructure & CI/CD","infra","automated-infrastructure-cicd"),("Multi-Tenant SaaS","multi","typescript-multi-tenant-saas")]):
        labeled(name,d[key],431+i*14.25,PROJECT+slug)
    section(d["sections"][1],501)
    for i,(name,detail) in enumerate(d["skills"]): labeled(name,detail,520+i*17)
    draw(d["agent_tail"],585)
    section(d["sections"][2],614)
    for i,(name,detail) in enumerate(d["jobs"]): labeled(name,detail,633+i*17)
    section(d["sections"][3],690)
    labeled(*d["edu"],710)
    labeled(*d["lang"],727)
    c.showPage(); c.save()
    shutil.copyfile(path,OUT/f"William_Decatoire_CV_{lang}.pdf")

for language in COPY: render(language)
