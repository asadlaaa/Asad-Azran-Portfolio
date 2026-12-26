"""Render the same fluid with filtering matched to its normal-zoom display size."""
from pathlib import Path
import json
import math
import subprocess
import sys
import time
from render_fluid_video import render, np, Image
from PIL import ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT/'public'/'media'
TEMP = ROOT/'tmp'/'fluid-v3'
TEMP.mkdir(parents=True, exist_ok=True)
sys.path.insert(0, str(ROOT/'tmp'/'video-tools'))
import imageio_ffmpeg
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
SOURCE_W, SOURCE_H = 1800, 2700
WIDTH, HEIGHT, FPS, SECONDS = 1440, 2160, 30, 10

def master(phase, alpha=False):
    # Strips keep the offline renderer's peak memory modest. Overlap preserves
    # derivatives at the boundaries; resizing happens after assembling the image.
    result = np.empty((SOURCE_H, SOURCE_W, 4 if alpha else 3), dtype=np.uint8)
    for start in range(0, SOURCE_H, 360):
        end = min(start+360, SOURCE_H)
        top, bottom = max(0,start-2), min(SOURCE_H,end+2)
        strip = render(SOURCE_W, SOURCE_H, phase, alpha=alpha,
                       antialias=True, detail_scale=SOURCE_W/900, rows=(top,bottom))
        result[start:end] = strip[start-top:end-top]
    return Image.fromarray(result).resize((WIDTH,HEIGHT),Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(.24))

def main():
    preview = master(0)
    preview.save(TEMP/'reference.png')
    preview.save(OUT/'ink-flow-poster-v3.webp',lossless=True,method=6)
    master(0,alpha=True).save(OUT/'ink-flow-still-v3.webp',lossless=True,method=6)
    if '--preview' in sys.argv:
        print('Preview ready',flush=True)
        return
    dest = OUT/'ink-flow-desktop-v3.mp4'
    proc = subprocess.Popen([FFMPEG,'-hide_banner','-loglevel','error','-y',
        '-f','rawvideo','-pix_fmt','rgb24','-s',f'{WIDTH}x{HEIGHT}','-r',str(FPS),'-i','-',
        '-an','-c:v','libx264','-preset','slow','-crf','15','-maxrate','8M','-bufsize','16M',
        '-profile:v','high','-level:v','5.0','-pix_fmt','yuv420p','-movflags','+faststart',
        '-threads','1',str(dest)],stdin=subprocess.PIPE)
    started = time.monotonic()
    try:
        for frame in range(FPS*SECONDS):
            proc.stdin.write((preview if frame==0 else master(2*math.pi*frame/(FPS*SECONDS))).tobytes())
            if frame%30==0:
                print(f'Filtered master: {frame}/{FPS*SECONDS}; {time.monotonic()-started:.0f}s',flush=True)
    finally:
        proc.stdin.close()
    if proc.wait()!=0:
        raise RuntimeError('Master encoding failed')
    mobile = OUT/'ink-flow-mobile-v3.mp4'
    subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y','-i',str(dest),'-an',
        '-vf','scale=960:1440:flags=lanczos','-filter_threads','1','-c:v','libx264',
        '-preset','slow','-crf','17','-maxrate','4M','-bufsize','8M','-profile:v','high',
        '-level:v','4.0','-pix_fmt','yuv420p','-movflags','+faststart','-threads','1',str(mobile)],check=True)
    for file in [dest,mobile]:
        subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-threads','1','-i',str(file),'-f','null','-'],check=True)
    subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y','-threads','1',
        '-i',str(dest),'-frames:v','1',str(TEMP/'decoded.png')],check=True)
    frames = TEMP/'frames'
    frames.mkdir(exist_ok=True)
    # The Canvas comparison reads these exact decoded pixels, so the designs match.
    subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y','-threads','1','-i',str(dest),
        '-frames:v','60','-threads','1',str(frames/'frame-%03d.png')],check=True)
    reference=np.asarray(preview).astype(np.float32)
    decoded=np.asarray(Image.open(TEMP/'decoded.png')).astype(np.float32)
    mse=float(np.mean((reference-decoded)**2))
    metadata={'width':WIDTH,'height':HEIGHT,'fps':FPS,'seconds':SECONDS,
        'source':[SOURCE_W,SOURCE_H],'normal_zoom_detail_target':[900,1350],
        'desktop_bytes':dest.stat().st_size,'mobile_bytes':mobile.stat().st_size,
        'psnr_db':round(10*math.log10(255**2/max(mse,1e-10)),2),
        'validation':'Both videos fully decoded without errors',
        'loop':'Same fluid equations and 10-second periodic movement as v2',
        'antialias':'Display-scale derivative filtering, Lanczos supersampling, 0.24px finish'}
    (OUT/'ink-flow-info-v3.json').write_text(json.dumps(metadata,indent=2))
    print(json.dumps(metadata),flush=True)

if __name__=='__main__':
    main()
