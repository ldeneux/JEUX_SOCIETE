#!/usr/bin/env python3
"""Fabrique une carte de bataille navale (grille terre/mer) à partir de Natural Earth.

Usage :
  python3 build_carte.py --id mediterranee --nom "Méditerranée" \
      --lon0 -6 --lon1 36 --lat0 30 --lat1 46 --cell 0.2 --out cartes/mediterranee.json

Sortie JSON : cols, rows, bbox, grille terre/mer en bits (base64, bit de poids fort
en premier, ligne par ligne, 1 = terre, 0 = mer), spawns vides à remplir à la main.
Données : Natural Earth 50m (domaine public).
"""
import argparse, base64, json, math, os, urllib.request
import numpy as np
from PIL import Image, ImageDraw

URL = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson"
SS = 4  # suréchantillonnage : une case est terre si plus de 50 % est couverte


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--id", required=True)
    ap.add_argument("--nom", required=True)
    ap.add_argument("--lon0", type=float, required=True)
    ap.add_argument("--lon1", type=float, required=True)
    ap.add_argument("--lat0", type=float, required=True)
    ap.add_argument("--lat1", type=float, required=True)
    ap.add_argument("--cell", type=float, default=0.2, help="taille d'une case en degrés de latitude")
    ap.add_argument("--land", default="ne_50m_land.geojson")
    ap.add_argument("--out", required=True)
    ap.add_argument("--ascii", action="store_true", help="affiche un aperçu texte")
    a = ap.parse_args()

    if not os.path.exists(a.land):
        urllib.request.urlretrieve(URL, a.land)

    # projection équirectangulaire corrigée par le cosinus de la latitude moyenne
    k = math.cos(math.radians((a.lat0 + a.lat1) / 2))
    cols = round((a.lon1 - a.lon0) * k / a.cell)
    rows = round((a.lat1 - a.lat0) / a.cell)

    def pts(ring):
        return [((lo - a.lon0) * k / a.cell * SS, (a.lat1 - la) / a.cell * SS) for lo, la in ring]

    im = Image.new("L", (cols * SS, rows * SS), 0)
    d = ImageDraw.Draw(im)
    for f in json.load(open(a.land))["features"]:
        g = f["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        for p in polys:
            d.polygon(pts(p[0]), fill=255)
            for hole in p[1:]:
                d.polygon(pts(hole), fill=0)
    terre = np.array(im.resize((cols, rows), Image.BOX)) >= 128

    out = {
        "id": a.id, "nom": a.nom, "cols": cols, "rows": rows,
        "bbox": {"lon0": a.lon0, "lon1": a.lon1, "lat0": a.lat0, "lat1": a.lat1},
        "cellDeg": a.cell, "cosLat": round(k, 5),
        "landBits": base64.b64encode(np.packbits(terre.flatten()).tobytes()).decode(),
        "spawns": [],  # à remplir : [{"joueurs": 4, "positions": [{"x": 0, "y": 0}, ...]}]
    }
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    json.dump(out, open(a.out, "w"), ensure_ascii=False)
    print(f"{a.id}: {cols}x{rows} cases, {terre.mean()*100:.1f} % de terre -> {a.out}")
    if a.ascii:
        for r in terre[::2]:
            print("".join("#" if v else "." for v in r[::2]))


if __name__ == "__main__":
    main()
