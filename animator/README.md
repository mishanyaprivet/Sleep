# Animator: движок для вертикальных анимационных роликов (TikTok / Shorts)

Ролики 1080×1920. Сцены рисуются кодом на canvas, озвучка делается в ElevenLabs, кадры рендерит Playwright, звук сводит ffmpeg.

## Как собирается ролик (папка эпизода `EP/`)
1. `EP/script.json` — список реплик `[спикер, текст, тег]`. Теги для eleven_v3: `[whispers]`, `[shouting]`, `[sarcastic]` и т.п.
   Голоса заданы в словаре `VOICE` в `tts.py`.
2. `K=1.12 GAP=0.3 python3 tts.py EP` записывает `segN.mp3`, `voice_fast.wav` и `timing.json` (тайминги слов).
   - `K` — ускорение речи, `GAP` — пауза между репликами.
   - Ответы API кешируются в `segN.json`, поэтому повторный запуск не тратит символы.
   - Ключ ElevenLabs подставляет прокси окружения (`xi-api-key: proxy-injected`). Сам ключ в коде не хранится.
3. Мат запикивается командой `python3 beep.py EP "^(блять|мать)"`. В субтитрах звёздочки ставит `yanpost2.part`.
4. `EP/new.part` содержит сцены: `SB[i]=(u,d,t,si)=>{...}` на каждую реплику, `CAM` (движение камеры) и `const MAPB=SB`.
   `EP/cfg.json` содержит метку, бейджи с годами, высоту субтитров (`capy`, сейчас 1250), регулярки для красных и жёлтых слов.
5. `EP/scenes.part` — склейка набора частей и `new.part` (см. шаблон в `template/`):
   `les1/scenes.part les1/decor.part les23.part yan.part yan2.part chars.part yan3.part yan4.part yan5.part yan6.part yan7.part dor.part dor2.part dor3.part dof.part EP/new.part`
6. `python3 build.py EP/cfg.json` собирает `EP/anim.html`. Затем перед `</script>` (после `window.render=render;`) дописываются части:
   `upgrade.part upgrade2.part captions3.part style_cine.part cine2.part yanpost2.part`.
7. Скопируй в EP файлы `template/{sfx.py,render.js,preview.js,err.js}` и напиши `EP/events.js` (звуковые события).
8. Проверка: `node err.js` (ошибки JS) и `node preview.js 3 10 20` (кадры `prev_*.jpg`).
9. Рендер: `bash mix.sh EP out.mp4`. Минута видео рендерится примерно 8–10 минут. Рендерить строго по одному эпизоду за раз.

## Персонажи (`chars.part`)
Функция `hero(x,y,scale,spec,state)` рисует персонажа: голова и тело с руками и жестами.
- `state.mode:'full'` — в полный рост.
- `gest`: `idle`, `point`, `smoke`, `hold`, `shrug`, `slam`, `raise`, `chin`, `cross`, `note`, `fist`.
- `expr`: `neutral`, `tired`, `angry`, `worried`, `scared`, `surprised`, `smirk`, `sad`, `cold`. Широких улыбок нет.
- `window.HS` задаёт размер головы: 1.0 — реализм, 1.45 — мультяшный стиль.

Стиль, который выбрал пользователь: «Кино» (`style_cine.part`, чёрные полосы и тёплый грейдинг), реалистичные модели, субтитры на y=1250 (выше зоны с ником и описанием в TikTok).

## Обложки
- `covers/cov.js <EPdir> draw.js out.png` — отрисовать кадр.
- `covers/text.py` (функция `make`) — заголовок с красным свечением и плашкой.

## Аватарка канала «короче говоря»
`avatar/draw.py` генерирует SVG, `avatar/shot.js` рендерит PNG. Готовые аватарки лежат в `avatar/avatar_*.png`.

## «Истории выживших» (актуальная сборка)
Ролик до 59 секунд, без фоновой музыки, начинается с «Что если…». Порядок:
1. `python3 tts.py EP` (озвучка), затем `EP/new.part`, `EP/cfg.json`, `EP/events.json`, `cp template/sfx.py EP/`.
2. `python3 mk.py EP` — сборка: `chars3.part` (модели), `surv.part` и `surv2.part` (локации), `upgrade2b.part` (дым).
3. Проверка: `node scan.js EP` (ошибки), `node pv.js EP 1 5 10` (лист кадров).
4. `(cd EP && python3 sfx.py)`, затем `bash fin.sh EP out.mp4` — рендер в 4 потока и сведение.

`surv_eps/s1..s3` используют локации, которых в `surv.part` пока нет (дверь машины, шлагбаум, ночной лес, стол с чаем и др.).
После каждого ролика исходники эпизода сразу коммитить и пушить: контейнер временный.
