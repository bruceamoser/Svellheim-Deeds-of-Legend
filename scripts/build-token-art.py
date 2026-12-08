"""Rebuild the module's masked Foundry token subjects from its shipped portraits."""
import json
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
CROPS = ROOT / "art-direction/token-crops.json"


def magick(*args):
    run(["magick", "-limit", "thread", "1", *map(str, args)], check=True)


def render(group, slug, crop, size, mask):
    # Coordinates are percentages of the square portrait. The authored crop
    # fills Foundry's central two thirds, with a little room above for a crest.
    cx, cy, width = crop
    if not (0 <= cx <= 100 and 0 <= cy <= 100 and 0 < width <= 100):
        raise ValueError(f"Invalid crop for {slug}: {crop}")
    enlarged = round(size * (2 / 3) * 100 / width)
    left = round(size / 2 - enlarged * cx / 100)
    top = round(size / 2 - enlarged * cy / 100)
    source = ROOT / f"assets/{group}/{slug}.webp"
    target = ROOT / f"assets/tokens/{group}/{slug}.webp"
    target.parent.mkdir(parents=True, exist_ok=True)
    magick("-size", f"{size}x{size}", "xc:none", "(", source, "-resize",
           f"{enlarged}x{enlarged}!", ")", "-geometry", f"{left:+d}{top:+d}",
           "-compose", "Over", "-composite", mask, "-compose", "DstIn",
           "-composite", "-quality", "89", target)


def main():
    crops = json.loads(CROPS.read_text())
    with TemporaryDirectory() as directory:
        masks = {}
        for group, records in crops.items():
            for slug, crop in records.items():
                pack = "campaign-actors" if group == "campaign" else group
                actor = json.loads((ROOT / "content" / pack / f"{slug}.json").read_text())
                footprint = max(actor["prototypeToken"][key] for key in ("width", "height"))
                size = 1024 if footprint > 1 else 512
                if size not in masks:
                    mask = Path(directory) / f"mask-{size}.png"
                    # Combine the circular lower edge with a shallow upper
                    # window for transparent artwork such as hair and antlers.
                    magick("-size", f"{size}x{size}", "xc:none", "-fill", "white", "-draw",
                           f"circle {size/2},{size/2} {size*5/6},{size/2} "
                           f"ellipse {size/2},{size*.34} {size*.225},{size*.235} 0,360", mask)
                    masks[size] = mask
                render(group, slug, crop, size, masks[size])


if __name__ == "__main__":
    main()
