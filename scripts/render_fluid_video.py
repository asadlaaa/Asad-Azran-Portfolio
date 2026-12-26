"""Pre-render a looping ink flow. No simulation runs in the website."""
from pathlib import Path
import argparse
import json
import math
import os
import subprocess
import sys
import time

os.environ.setdefault('OMP_NUM_THREADS', '1')
os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'media'
OUT.mkdir(parents=True, exist_ok=True)
PAPER = np.array([240, 238, 231], dtype=np.float32)

def smoothstep(value):
    a = np.clip(value, 0, 1)
    return a*a*(3-2*a)

def render(width, height, phase, alpha=False, antialias=False, detail_scale=1, rows=None):
    ys = np.linspace(-1.5, 1.5, height, dtype=np.float32)
    if rows is not None:
        ys = ys[rows[0]:rows[1]]
    x, y = np.meshgrid(np.linspace(-1, 1, width, dtype=np.float32),
                       ys)
    # Advect a broad pigment field around overlapping eddies, rather than tubes.
    u = x + .065*np.sin(2.1*y + .3*np.sin(phase))
    v = y + .055*np.cos(2.4*x + .3*np.cos(phase))
    for cx, cy, radius, direction, shift in [
        (-.5, -.95, 1.0, 1, 0),
        (.6, -.05, 1.1, -1, 1.7),
        (-.45, .88, 1.05, 1, 3.2),
    ]:
        cx += .045*math.sin(phase+shift)
        cy += .035*math.cos(phase+shift)
        dx, dy = u-cx, v-cy
        angle = direction*(4.2+.22*math.sin(phase+shift))*np.exp(-(dx*dx+dy*dy)/(radius*radius))
        sine, cosine = np.sin(angle), np.cos(angle)
        u, v = cx + cosine*dx-sine*dy, cy+sine*dx+cosine*dy
    pigment = np.sin(2.65*u+1.1*v) + .52*np.sin(3.8*v-1.3*u) + .23*np.cos(4.5*u+2*v)
    density = 1/(1+np.exp(-(pigment-.1)*4.2))
    strand_phase = 88*u+6*np.sin(2.4*v)+.6*math.sin(phase)
    fine_phase = 163*u-19*v
    def filtered_sine(field):
        if not antialias:
            return np.sin(field)
        dy, dx = np.gradient(field)
        # Suppress detail that is finer than the source pixels can resolve.
        footprint = np.maximum(np.abs(dx), np.abs(dy))*detail_scale
        attenuation = 1-smoothstep((footprint-math.pi*.5)/(math.pi*.5))
        return np.sin(field)*attenuation
    strands = .5+.5*filtered_sine(strand_phase)
    fine = .5+.5*filtered_sine(fine_phase)
    gloss = np.power(.5+.5*np.sin(9*u+3*v), 12)*density
    shade = 18+strands*25+fine*5+gloss*67
    ink = np.stack([shade*.96, shade*.98, shade],axis=-1)
    # Fully soft boundaries; the image has no cut-off strokes or rectangular seams.
    fade = smoothstep((1-np.abs(x))/.13)*smoothstep((1.5-np.abs(y))/.18)
    opacity = density*.88*fade
    if alpha:
        return np.concatenate([np.clip(ink,0,255).astype(np.uint8), (opacity[...,None]*255).astype(np.uint8)],axis=-1)
    return np.clip(PAPER*(1-opacity[...,None])+ink*opacity[...,None],0,255).astype(np.uint8)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--preview',action='store_true')
    args=parser.parse_args()
    if args.preview:
        Image.fromarray(render(480,720,0)).save(OUT/'ink-flow-preview.jpg',quality=92)
        print(OUT/'ink-flow-preview.jpg',flush=True)
        return
    sys.path.insert(0,str(ROOT/'tmp'/'video-tools'))
    import imageio_ffmpeg
    ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
    width,height,fps,seconds=720,1080,24,12
    count=fps*seconds
    command=[ffmpeg,'-hide_banner','-loglevel','error','-y',
             '-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24',
             '-s',f'{width}x{height}','-r',str(fps),'-i','-',
             '-an','-vf','gblur=sigma=0.45','-c:v','libx264','-preset','medium','-crf','24',
             '-pix_fmt','yuv420p','-profile:v','main','-movflags','+faststart',
             '-threads','1',str(OUT/'ink-flow-loop.mp4')]
    process=subprocess.Popen(command,stdin=subprocess.PIPE)
    started=time.monotonic()
    for frame in range(count):
        process.stdin.write(render(width,height,2*math.pi*frame/count).tobytes())
        if frame % 48 == 0:
            print(f'Rendered {frame}/{count} frames ({time.monotonic()-started:.0f}s)',flush=True)
    process.stdin.close()
    if process.wait() != 0:
        raise RuntimeError('Video encoding failed')
    Image.fromarray(render(1080,1620,0)).filter(ImageFilter.GaussianBlur(.3)).save(OUT/'ink-flow-poster.webp',quality=88)
    Image.fromarray(render(1440,2160,0,alpha=True)).filter(ImageFilter.GaussianBlur(.55)).resize((1080,1620),Image.Resampling.LANCZOS).save(OUT/'ink-flow-still.webp',quality=90)
    rng=np.random.default_rng(12)
    grain=rng.integers(75,180,(180,180),dtype=np.uint8)
    Image.fromarray(grain).save(OUT/'paper-grain.webp',quality=85)
    metadata={'width':width,'height':height,'fps':fps,'seconds':seconds,
              'frames':count,'bytes':(OUT/'ink-flow-loop.mp4').stat().st_size,
              'renderer':'Offline NumPy pigment advection; single-thread H.264 encoding',
              'loop':'Periodic sine/cosine parameters over one full cycle; endpoint not duplicated'}
    (OUT/'ink-flow-info.json').write_text(json.dumps(metadata,indent=2))
    print(json.dumps(metadata),flush=True)

if __name__=='__main__':
    main()
