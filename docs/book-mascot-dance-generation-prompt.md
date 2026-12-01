# Запрос новых поз маскота

Встроенный imagegen; последний из двух запросов. Обе попытки завершились ошибками соединения, результата генерации нет. Итоговая GIF использует существующие изображения и сценарий движения из `scripts/render-mascot-dance.mjs`.

```text
Use case: identity-preserve.
Asset type: single production animation sprite sheet for a looping transparent GIF for a book-club website.
Input image 1 is the identity/reference of our original green pixel-art book mascot. Preserve this exact character: muted sage/forest green closed hardcover book, cream page edges, subtle gold rectangular cover ornament, two dark square eyes with ivory glints, happy smile, pink cheeks, short arms and stubby feet. Keep its chunky square pixel art, consistent colors and proportions.
Primary request: make a playful "happy dance after a good ending" animation as ONE sprite sheet with EXACTLY 16 equal SQUARE cells arranged 4 columns x 4 rows, read left-to-right then top-to-bottom. Use a 1024x1024 square canvas. Every cell must be exactly 256x256, NO gaps, NO grid lines, NO labels. Genuinely transparent background throughout.
Registration is critical: character is same scale in every cell, body about 140 pixels tall, centered x=128 within each cell, resting feet baseline y=218; reserve room above for jumping and sideways for arms. Nothing crosses cell boundaries. Front-facing camera stays fixed.
Frame sequence:
1 relaxed smiling neutral stance;
2 leans slightly left lifting right foot;
3 cheerful left dance step arms out;
4 returns center;
5 leans slightly right lifting left foot;
6 cheerful right dance step arms out;
7 center and bends knees, squashing just a little to prepare jump;
8 takes off with both arms raised;
9 rising jump, feet off floor;
10 top of jump with happy closed eyes and cream pages slightly fanned at top/right, no loose pages;
11 starts descending, arms still up;
12 lands, slightly squashed knees;
13 rebounds upright, pages settle;
14 one hand straightens the cover as if composing himself;
15 smiles innocently and relaxes arms;
16 same neutral pose as frame 1 for a seamless loop.
Clear expressive movement, charming and funny but no props, sparkles, motion lines, shadows, floor, scenery, text or watermark. Keep face and ornament stable. Entire sprite cutouts on transparent alpha, no checkerboard painted in.
```
