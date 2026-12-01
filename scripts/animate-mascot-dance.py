"""Encode canvas-rendered dance frames into a transparent GIF. Requires Pillow."""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / ".qa/dance-frames"
sequence = json.loads((source / "sequence.json").read_text())
sprites = [Image.open(source / f"{index:03}.png").convert("RGBA") for index in range(sequence["count"])]
assert sprites[0].tobytes() == sprites[-1].tobytes()

# Shared palette with index 0 reserved for transparency; no source-art changes.
palette_source = Image.new("RGB", (400 * 4, 400 * 4))
for index in range(16):
    sprite = sprites[round(index * (len(sprites) - 1) / 15)]
    palette_source.paste(sprite.convert("RGB"), ((index % 4) * 400, (index // 4) * 400))
palette = palette_source.quantize(colors=127, dither=Image.Dither.NONE)
colors = [0, 0, 0] + palette.getpalette()[:127 * 3]
colors += [0] * (768 - len(colors))
frames = []
for sprite in sprites:
    indexed = sprite.convert("RGB").quantize(palette=palette, dither=Image.Dither.NONE)
    pixels = bytes(color + 1 if alpha >= 128 else 0 for color, alpha in zip(indexed.tobytes(), sprite.getchannel("A").tobytes()))
    frame = Image.frombytes("P", sprite.size, pixels)
    frame.putpalette(colors)
    frames.append(frame)

destination = ROOT / "assets/book-mascot-dance.gif"
frames[0].save(destination, save_all=True, append_images=frames[1:], duration=sequence["duration"],
               loop=0, transparency=0, disposal=2, optimize=False)
with Image.open(destination) as animation:
    assert animation.info["loop"] == 0
    assert animation.info["transparency"] == 0
    first_frame = animation.convert("RGBA").tobytes()
    total_duration = 0
    for index in range(animation.n_frames):
        animation.seek(index)
        assert animation.disposal_method == 2
        total_duration += animation.info["duration"]
    assert total_duration == len(frames) * sequence["duration"]
    assert animation.convert("RGBA").tobytes() == first_frame
    print(f"Dance GIF: {animation.n_frames} frames, {total_duration / 1000:.2f}s infinite loop, {destination.stat().st_size:,} bytes.")
