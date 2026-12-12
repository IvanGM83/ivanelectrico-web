#!/usr/bin/env python3
"""Portada 1280x720 con la identidad de Iván Eléctrico.

Uso:
  python3 scripts/portada/portada.py --titulo "Titular" --categoria Tesla \
      [--dato "+49,9 %"] [--fondo foto.png] [--pose incredulidad|manos] --salida public/img/noticias/slug.jpg

Con --fondo, la foto ocupa toda la portada y PULSE no aparece (salvo que se pida --pose).
"""
import argparse, hashlib, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

D = os.path.dirname(os.path.abspath(__file__))
W, H = 1280, 720
MENTA, DATO, PLATA, AMARILLO = (22, 220, 184), (109, 247, 216), (241, 245, 247), (255, 214, 10)
POSES = {"incredulidad": "pulse_incredulidad.png", "manos": "pulse_manos_cabeza_9x16.png"}


def fuente(nombre, tam):
    return ImageFont.truetype(os.path.join(D, nombre), tam)


def fondo():
    img = Image.new("RGB", (W, H), (3, 11, 12))
    capa = Image.new("RGB", (W, H), (0, 0, 0))
    d = ImageDraw.Draw(capa)
    for r in range(900, 0, -6):
        t = r / 900
        c = tuple(int(a * (1 - t) + b * t) for a, b in zip((18, 59, 51), (3, 11, 12)))
        d.ellipse([900 - r, 200 - r, 900 + r, 200 + r], fill=c)
    img = Image.blend(img, capa, 1.0)
    d = ImageDraw.Draw(img)
    for i in range(0, W, 64):
        d.line([(i, 0), (i - 300, H)], fill=(10, 40, 35), width=1)
    return img


def fondo_foto(ruta):
    f = Image.open(ruta).convert("RGB")
    esc = max(W / f.width, H / f.height)
    f = f.resize((round(f.width * esc), round(f.height * esc)), Image.LANCZOS)
    x, y = (f.width - W) // 2, (f.height - H) // 2
    f = f.crop((x, y, x + W, y + H))
    oscuro = Image.new("RGB", (W, H), (3, 11, 12))
    mascara = Image.new("L", (W, H), 0)
    m = ImageDraw.Draw(mascara)
    for i in range(W):
        t = max(0.0, 1 - i / (W * 0.72))
        m.line([(i, 0), (i, H)], fill=int(255 * (0.18 + 0.72 * t ** 1.3)))
    abajo = Image.new("L", (W, H), 0)
    a = ImageDraw.Draw(abajo)
    for j in range(H - 200, H):
        a.line([(0, j), (W, j)], fill=int(170 * (j - (H - 200)) / 200))
    mascara = Image.fromarray(__import__("numpy").maximum(__import__("numpy").array(mascara), __import__("numpy").array(abajo)))
    return Image.composite(oscuro, f, mascara)


def envolver(texto, f, ancho, d):
    lineas, actual = [], ""
    for p in texto.split():
        prueba = (actual + " " + p).strip()
        if d.textlength(prueba, font=f) <= ancho:
            actual = prueba
        else:
            if actual:
                lineas.append(actual)
            actual = p
    if actual:
        lineas.append(actual)
    return lineas


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--titulo", required=True)
    ap.add_argument("--categoria", default="Noticia")
    ap.add_argument("--dato", default="")
    ap.add_argument("--pose", choices=POSES.keys())
    ap.add_argument("--fondo", help="Foto de fondo relacionada con la noticia")
    ap.add_argument("--credito", default="", help="Autoría y licencia de una foto real, p. ej. 'Foto: Autor · Wikimedia Commons · CC BY 4.0'")
    ap.add_argument("--salida", required=True)
    a = ap.parse_args()

    img = fondo_foto(a.fondo) if a.fondo else fondo()
    d = ImageDraw.Draw(img)

    if not a.fondo or a.pose:
        pulse(img, a)
    d = ImageDraw.Draw(img)
    componer(img, d, a)


def pulse(img, a):
    pose = a.pose or list(POSES)[int(hashlib.md5(a.titulo.encode()).hexdigest(), 16) % len(POSES)]
    p = Image.open(os.path.join(D, POSES[pose])).convert("RGBA")
    p = p.crop(p.getbbox())
    escala = (H * 0.98) / p.height
    p = p.resize((int(p.width * escala), int(p.height * escala)), Image.LANCZOS)
    if p.width > 620:
        p = p.crop(((p.width - 620) // 2, 0, (p.width + 620) // 2, p.height))
    fundido = Image.new("L", p.size, 255)
    fd_ = ImageDraw.Draw(fundido)
    for i in range(140):
        fd_.line([(i, 0), (i, p.height)], fill=int(255 * i / 140))
    p.putalpha(Image.composite(p.getchannel("A"), Image.new("L", p.size, 0), fundido))
    brillo = Image.new("RGBA", p.size, MENTA + (0,))
    brillo.putalpha(p.getchannel("A").filter(ImageFilter.GaussianBlur(28)).point(lambda v: v * 0.55))
    x = W - p.width + 40
    img.paste(brillo, (x, H - p.height), brillo)
    img.paste(p, (x, H - p.height), p)


def componer(img, d, a):
    margen, ancho_txt = 64, 700
    fc = fuente("Inter-Black.ttf", 24)
    chip = a.categoria.upper()
    cw = d.textlength(chip, font=fc) + 36
    d.rounded_rectangle([margen, 60, margen + cw, 104], radius=22, fill=(8, 40, 34), outline=MENTA, width=2)
    if a.fondo:
        d.rounded_rectangle([margen, 60, margen + cw, 104], radius=22, fill=(3, 11, 12), outline=MENTA, width=2)
    d.text((margen + 18, 82), chip, font=fc, fill=MENTA, anchor="lm")

    texto = a.titulo.upper()
    for tam in range(104, 44, -4):
        ft = fuente("Anton-Regular.ttf", tam)
        lineas = envolver(texto, ft, ancho_txt, d)
        alto = len(lineas) * tam * 1.08
        if alto <= (360 if a.dato else 450) and len(lineas) <= 5:
            break
    y = 140
    for i, l in enumerate(lineas):
        sombra = (0, 0, 0)
        d.text((margen + 4, y + 4), l, font=ft, fill=sombra)
        d.text((margen, y), l, font=ft, fill=AMARILLO if i == 0 else PLATA)
        y += int(tam * 1.08)

    if a.dato:
        tam_d = 120
        while tam_d > 60 and d.textlength(a.dato.upper(), font=fuente("Anton-Regular.ttf", tam_d)) > ancho_txt:
            tam_d -= 6
        fd = fuente("Anton-Regular.ttf", tam_d)
        d.text((margen, y + 10), a.dato.upper(), font=fd, fill=DATO)

    fm = fuente("Inter-Bold.ttf", 26)
    d.line([(margen, H - 70), (margen + 60, H - 70)], fill=MENTA, width=4)
    d.text((margen + 76, H - 70), "IVANELECTRICO.COM", font=fm, fill=PLATA, anchor="lm")
    if a.credito:
        fcr = fuente("Inter-Bold.ttf", 15)
        tw = d.textlength(a.credito, font=fcr)
        d.rounded_rectangle([W - tw - 40, H - 44, W - 16, H - 16], radius=6, fill=(3, 11, 12))
        d.text((W - 28, H - 30), a.credito, font=fcr, fill=PLATA, anchor="rm")

    os.makedirs(os.path.dirname(os.path.abspath(a.salida)), exist_ok=True)
    img.convert("RGB").save(a.salida, quality=86, optimize=True)
    print(a.salida)


if __name__ == "__main__":
    main()
