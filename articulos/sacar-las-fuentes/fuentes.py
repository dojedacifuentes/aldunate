"""
fuentes.py · Saca la bibliografía de un paper en PDF y la deja en una planilla.

    python -m pip install pymupdf
    python fuentes.py articulo.pdf

Deja al lado del PDF un archivo «articulo - fuentes.csv», que se abre con Excel.
Con --sin-internet sólo extrae: no pregunta nada en Crossref.
Con --correo tu@correo.cl te identificas ante Crossref, que es de buena educación.

Qué envía: el texto de cada referencia (autor, año, título) a Crossref, y su DOI a doi.org si hace falta.
El PDF no sale de tu computador.
EVA · Escuela de Derecho PUCV · versión 1, diciembre de 2026. Úsalo, cámbialo, regálalo.
Lee los PDF con PyMuPDF, que tiene licencia AGPL.
"""
import argparse, csv, json, re, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request
from collections import Counter
from difflib import SequenceMatcher
from pathlib import Path
from statistics import median

try:
    import pymupdf
except ImportError:
    import fitz as pymupdf                                            # así se llamaba en las versiones antiguas

TITULO = re.compile(r"^\W*(?:\d+\.?|[IVX]+\.)?\s*(referencias(?: bibliogr[áa]ficas)?|bibliograf[íi]a(?: citada)?|obras citadas|"
                    r"references(?: cited)?|works cited|literature cited|reference list)\s*[:.]?$", re.I)
FIN = re.compile(r"^\W*(?:\d+\.?\s+)?(ap[ée]ndices?|anexos?|appendi(?:x|ces)|supplementa\w+.*|sobre (?:el|la|los|las) autor\w*|"
                 r"about the authors?|publisher.s note.*|author contributions?|acknowledge?ments?|agradecimientos|reconocimientos|"
                 r"normas? citadas?|jurisprudencia citada)\b.{0,60}$", re.I)
NUMERO = re.compile(r"^(?:\[(\d{1,3})\]\.?\s*|(\d{1,3})\.\s+)(?=\S)")
DOI = re.compile(r"10\.\d{4,9}/(?:[^\s\"<>]|<[^\s\"<>]+>)+", re.I)          # los antiguos de Wiley llevan < > adentro
ANIO = re.compile(r"\b(1[5-9]\d\d|20[0-4]\d)[a-z]?\b")


def limpio(t):
    """Quita los espacios invisibles y los guiones fantasma con que los PDF parten las palabras."""
    t = re.sub("-?\u00ad\\s*$", "-", re.sub("[\u200b-\u200d\ufeff]", "", t.strip()))
    return unicodedata.normalize("NFKC", t.replace("\u00ad", "").replace("\u2011", "-")).strip()


def lineas_del_pdf(ruta):
    """Cada línea del PDF con su página, su posición y su tamaño de letra. Quita encabezados y pies que se repiten."""
    doc, salida = pymupdf.open(ruta), []
    for n, pagina in enumerate(doc):
        for bloque in pagina.get_text("dict", flags=pymupdf.TEXT_PRESERVE_WHITESPACE)["blocks"]:
            filas = {}
            for linea in bloque.get("lines", []):                     # una misma línea puede venir partida en trozos
                filas.setdefault(round(linea["bbox"][3] / 3), []).append(linea)
            for trozos in filas.values():
                trozos.sort(key=lambda l: l["bbox"][0])
                texto = limpio(" ".join("".join(s["text"] for s in l["spans"]).strip() for l in trozos))
                if texto:
                    salida.append({"p": n, "x": trozos[0]["bbox"][0], "y": trozos[0]["bbox"][1] / pagina.rect.height,
                                   "ancho": pagina.rect.width, "t": texto,
                                   "letra": max(s["size"] for l in trozos for s in l["spans"])})
    borde = lambda l: l["y"] < .1 or l["y"] > .9
    clave = lambda l: re.sub(r"\d+", "#", l["t"])
    veces = Counter(clave(l) for l in salida if borde(l))
    return [l for l in salida if not (borde(l) and (veces[clave(l)] > 2 or re.fullmatch(r"\W*\d+\W*", l["t"])))]


def seccion_de_referencias(lineas):
    """Lo que va desde el último título «Referencias» hasta el siguiente título conocido."""
    titulos = [i for i, l in enumerate(lineas) if TITULO.match(l["t"])]
    if not titulos:
        raise SystemExit("No encontré un título «Referencias» o «Bibliografía». Si el paper cita sólo a pie de página, esto no sirve.")
    desde = titulos[-1] + 1
    hasta = next((i for i in range(desde + 3, len(lineas)) if FIN.match(lineas[i]["t"])), len(lineas))
    comun = median(l["letra"] for l in lineas[desde:hasta])
    return [l for l in lineas[desde:hasta] if l["letra"] > comun * .88]      # la letra más chica es de las notas al pie


def columna(l):
    return l["p"], l["x"] > l["ancho"] * .48


def parece_inicio(lineas, i):
    """La línea anterior terminó, ésta parte con mayúscula y hay un año cerca."""
    return i == 0 or bool(re.search(r"([.)\]]|10\.\d{4,}/\S+|https?://\S+)$", lineas[i - 1]["t"]) and re.match(r"[*—A-ZÁÉÍÓÚÑ]", lineas[i]["t"])
                          and ANIO.search(" ".join(x["t"] for x in lineas[i:i + 3])))


def separar(lineas):
    """Decide dónde empieza cada referencia. Prueba cinco maneras y se queda con la que deja mejores referencias."""
    margen, saltos = {}, []
    for l in lineas:
        margen[columna(l)] = min(margen.get(columna(l), 9e9), l["x"])
    for a, b in zip(lineas, lineas[1:]):
        saltos.append(b["y"] - a["y"] if columna(a) == columna(b) else None)
    normal = median([s for s in saltos if s and s > 0] or [1])
    lejos = lambda i: i == 0 or (saltos[i - 1] > normal * 1.25 if saltos[i - 1] is not None else parece_inicio(lineas, i))
    sangria = [l["x"] - margen[columna(l)] for l in lineas]

    numeradas, espera = [], 1
    for i, l in enumerate(lineas):
        m = NUMERO.match(l["t"])
        if m and int(m.group(1) or m.group(2)) == espera:
            numeradas.append(i)
            espera += 1
    todas = range(len(lineas))
    maneras = [
        numeradas,                                                    # [1], [2], [3]…
        [i for i in todas if sangria[i] < 4],                         # sangría francesa: la primera línea sobresale
        [i for i in todas if 4 <= sangria[i] < 40],                   # sangría común: la primera línea entra
        [i for i in todas if lejos(i)],                               # un espacio más grande entre una y otra
        [i for i in todas if parece_inicio(lineas, i)],               # nada de lo anterior: se mira cómo termina la previa
    ]

    def nota(inicios):
        total = 0
        for a, b in zip(inicios, inicios[1:] + [len(lineas)]):
            texto = " ".join(l["t"] for l in lineas[a:b])
            sana = b - a <= 15 and len(texto) > 40 and re.match(r"[\[\d*—«“\"A-ZÁÉÍÓÚÑ]", texto)
            total += -1.5 if not sana else 1 if ANIO.search(texto) else -.5
        return total

    # las tres primeras se fijan en cómo está dibujada la página: son más de fiar que adivinar por el texto
    notas = [nota(m) * (1.2 if k < 3 else 1) for k, m in enumerate(maneras[1:])]
    inicios = maneras[0] if len(numeradas) >= 5 else maneras[1 + notas.index(max(notas))]
    grupos = [lineas[a:b] for a, b in zip(inicios, inicios[1:] + [len(lineas)])]
    if len(grupos) > 1:                                               # la última no se lleva lo que venga después
        ultima, tope = grupos[-1], max(len(g) for g in grupos[:-1])
        corte = next((i for i in range(1, len(ultima)) if i >= tope or re.search(r"[.)/\d]$", ultima[i - 1]["t"]) and (
            columna(ultima[i]) != columna(ultima[i - 1]) or ultima[i]["y"] - ultima[i - 1]["y"] > normal * 1.4)), len(ultima))
        grupos[-1] = ultima[:corte]
    return [[l["t"] for l in g] for g in grupos]


def unir(renglones):
    """Une los renglones: «inteligen-» + «cia» = «inteligencia», y pega los enlaces que el PDF cortó."""
    texto = renglones[0]
    for r in renglones[1:]:
        cola = texto.split()[-1]
        enlace = re.search(r"https?://|doi\.org|^10\.\d{4,9}/", cola, re.I)
        if not enlace and re.search(r"[a-záéíóúñ]-$", texto) and r[:1].islower():
            texto = texto[:-1] + r
        elif enlace and (cola.endswith("/") or re.match(r"[a-z\d/_-]", r) and not re.match(r"\d{4}\)", r)):
            texto += r
        else:
            texto += " " + r
    texto = re.sub(r"(doi\.org/|doi:\s?)(10\.)\s+(?=\d)", r"\1\2", texto, flags=re.I)
    return re.sub(r"\s+", " ", NUMERO.sub("", texto)).strip()


def llano(t):
    t = unicodedata.normalize("NFKD", re.sub(r"<[^>]+>", " ", t or "").lower())
    return " ".join(re.findall(r"[a-z0-9]+", "".join(c for c in t if not unicodedata.combining(c))))


def parecido(titulo, referencia):
    """Cuánto del título aparece, en orden, dentro de la referencia. De 0 a 1."""
    a, b = llano(titulo).split(), llano(referencia).split()
    if len(a) < 2:
        return 0
    if "".join(a) in "".join(b):                                      # da lo mismo si el PDF se comió un guion
        return 1
    return sum(m.size for m in SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks()) / len(a)


def mismo_autor(obra, referencia):
    apellidos = {llano(a.get("family")).split(" ")[0] for a in obra.get("author", [])} - {""}
    return bool(apellidos & set(llano(referencia).split()))


def preguntar(url):
    """Una pregunta por segundo: es el límite que pide Crossref a quien pregunta sin cuenta. None = no existe."""
    pedido = urllib.request.Request(url, headers={"User-Agent": "fuentes.py/1"})
    for espera in (1.1, 5, 15):
        time.sleep(espera)
        try:
            with urllib.request.urlopen(pedido, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
        except (OSError, ValueError):
            pass
    raise ConnectionError


def revisar(ref, doi, correo):
    """Compara la referencia con el registro de Crossref y dice, sin adornos, qué encontró."""
    crossref, firma = "https://api.crossref.org/works", "mailto=" + urllib.parse.quote(correo) if correo else ""
    try:
        if doi:
            hallada = preguntar(f"{crossref}/{urllib.parse.quote(doi, safe='')}?{firma}")
            if hallada is None:
                if preguntar("https://doi.org/api/handles/" + urllib.parse.quote(doi)):
                    return "El DOI existe, pero fuera de Crossref: ábrelo", "", ""       # arXiv y Zenodo, por ejemplo
                return "OJO: ese DOI no lleva a ninguna parte", "", ""
            obra = hallada["message"]
            titulo = (obra.get("title") or [""])[0]
            calza, autor = parecido(titulo, ref) >= .75, mismo_autor(obra, ref)
            if calza and (autor or not obra.get("author")):
                return "Coincide", titulo, doi
            if calza or autor:                                        # pasa, por ejemplo, con los títulos traducidos
                return "Mismo título, otro autor: mírala" if calza else "Mismo autor, otro título: mírala", titulo, doi
            return "OJO: el DOI lleva a otra obra", titulo, doi
        busca = urllib.parse.urlencode({"rows": 5, "select": "DOI,title,author", "query.bibliographic": ref[:400]})
        for obra in preguntar(f"{crossref}?{busca}&{firma}")["message"]["items"]:
            titulo = (obra.get("title") or [""])[0]
            if parecido(titulo, ref) >= .85 and mismo_autor(obra, ref):
                return "Sin DOI en el paper; éste parece ser", titulo, obra["DOI"]
        return "No aparece en Crossref: búscala a mano", "", ""
    except ConnectionError:
        return "Crossref no contestó", "", ""


def main():
    p = argparse.ArgumentParser(description="Saca la bibliografía de un paper en PDF.")
    p.add_argument("pdf")
    p.add_argument("--sin-internet", action="store_true")
    p.add_argument("--correo", default="")
    o = p.parse_args()
    sys.stdout.reconfigure(errors="replace")                          # una letra rara en pantalla no detiene el trabajo
    ruta = Path(o.pdf)
    refs = [unir(r) for r in separar(seccion_de_referencias(lineas_del_pdf(ruta)))]
    refs = [r for r in refs if len(r) > 25]
    for i, ref in enumerate(refs[1:], 1):                             # «—. (2020)» quiere decir «el mismo autor de arriba»
        refs[i] = re.sub(r"^[—–_-]{1,5}[.,]?\s*(?=\()", lambda _: refs[i - 1].split("(")[0], ref)
    print(f"{len(refs)} referencias en «{ruta.name}»")

    filas = []
    for n, ref in enumerate(refs, 1):
        m = DOI.search(ref)
        doi = urllib.parse.unquote(m.group(0)).rstrip(".,;:)]}") if m else ""
        anio = ANIO.search(DOI.sub("", ref))
        estado, titulo, propuesto = ("Sin revisar", "", "") if o.sin_internet else revisar(ref, doi, o.correo)
        filas.append([n, ref, anio.group(0) if anio else "", doi, estado, titulo, f"https://doi.org/{doi or propuesto}" if doi or propuesto else ""])
        if not o.sin_internet:
            print(f"{n:>3}. {estado} · {ref[:70]}")

    salida = ruta.with_name(f"{ruta.stem} - fuentes.csv")
    with open(salida, "w", newline="", encoding="utf-8-sig") as f:      # así Excel en español respeta tildes y columnas
        tabla = csv.writer(f, delimiter=";")
        tabla.writerow(["N.º", "Referencia", "Año", "DOI del paper", "Revisión", "Título en Crossref", "Enlace"])
        tabla.writerows(filas)
    print("\nResumen: " + " · ".join(f"{v} {k}" for k, v in Counter(f[4] for f in filas).most_common()))
    print(f"Planilla: {salida}")


if __name__ == "__main__":
    main()
