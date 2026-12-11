"""Filigranes Léon se balade : 2 versions par photo perso.
Usage : python3 filigrane.py <dossier_roadbook> <police.ttf> <source.jpg>=<nom-final> [...]
 - <dossier>/photos/<nom>.jpg          : version roadbook, « © Léon se balade » discret
 - <dossier>/photos-reseaux/<nom>.jpg  : version réseaux, logo sans fond (crème sur sombre, brun sur clair)
"""
import sys, os
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageFilter, ImageStat
RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
logo = Image.open(os.path.join(RACINE, "Logo.PNG")).convert("RGBA"); A = logo.getchannel("A")
creme = Image.new("RGBA", logo.size, (247, 243, 233, 255)); creme.putalpha(A)

def charger(src):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGBA"); im.thumbnail((1600, 1600)); return im

def roadbook(im, police):
    W, H = im.size; f = ImageFont.truetype(police, int(min(W, H) * 0.028))
    t = "© Léon se balade"; bb = f.getbbox(t); tw, th = bb[2] - bb[0], bb[3]; m = int(min(W, H) * 0.025)
    x, y = W - tw - m, H - th - m
    lum = ImageStat.Stat(im.crop((x, y, x + tw, y + th)).convert("L")).mean[0]
    fg, shc = ((255, 255, 255, 190), (0, 0, 0, 120)) if lum < 170 else ((60, 50, 40, 170), (255, 255, 255, 110))
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((x + 1, y + 1), t, font=f, fill=shc)
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(2)))
    lay = Image.new("RGBA", im.size, (0, 0, 0, 0)); ImageDraw.Draw(lay).text((x, y), t, font=f, fill=fg); im.alpha_composite(lay)
    return im

def reseaux(im):
    W, H = im.size; s = int(min(W, H) * 0.17); m = int(min(W, H) * 0.02); x, y = W - s - m, H - s - m
    lum = ImageStat.Stat(im.crop((x, y, x + s, y + s)).convert("L")).mean[0]
    lg = (logo if lum > 150 else creme).resize((s, s), Image.LANCZOS)
    a = lg.getchannel("A").point(lambda v: int(v * 0.55))
    sh = Image.new("RGBA", (s, s), (255, 255, 255, 255) if lum > 150 else (0, 0, 0, 255)); sh.putalpha(a)
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(3)), (x + 2, y + 2)); im.alpha_composite(lg, (x, y))
    return im, ("brun" if lum > 150 else "crème")

if __name__ == "__main__":
    dossier, police = sys.argv[1], sys.argv[2]
    for arg in sys.argv[3:]:
        src, nom = arg.split("=")
        roadbook(charger(src), police).convert("RGB").save(f"{dossier}/photos/{nom}.jpg", quality=80, optimize=True, progressive=True)
        im, c = reseaux(charger(src))
        im.convert("RGB").save(f"{dossier}/photos-reseaux/{nom}.jpg", quality=80, optimize=True, progressive=True)
        print(nom, c)
