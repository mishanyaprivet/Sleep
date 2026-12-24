# bash ../mix.sh out.mp4   (запускать из папки эпизода)
set -e
python3 ../build.py . >/dev/null && python3 ../amp.py && node ../render.cjs && python3 ../sfx.py && TOT=$(python3 -c "import json;print(json.load(open('events.json'))['total'])") && \
ffmpeg -v error -y -i video.mp4 -i voice_fast.wav -i bed.wav -i sfx.wav -filter_complex "[1:a]aresample=44100,apad,asplit=2[v][vsc];[2:a]volume=0.32[bed];[bed][vsc]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=250[bedd];[3:a]volume=0.7[fx];[v][bedd][fx]amix=inputs=3:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.79:level=disabled[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -t $TOT -movflags +faststart "$1" && echo "$1 done"
