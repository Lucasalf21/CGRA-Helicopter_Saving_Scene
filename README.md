# Helicopter Firefighting Scene

An interactive 3D firefighting scene built with WebGL and FEUP’s Computer Graphics Framework. Fly a helicopter from a rooftop helipad, fill its bucket at the lake, and drop water over forest fires.

**Team T02G08** · Lucas Alfonsi and Gonçalo Carvalho.

## Key Features

- **Helicopter controls** combine steering, acceleration, altitude changes, rotor animation, and an automatic return to the helipad.
- **Firefighting interaction** uses a bucket, water particles, and checks for fires below the helicopter to determine where water can be released.
- **Animated scene effects** use GLSL shaders for the lake, fire, and helipad. [Shaders](project/shaders/) · [Recorded demo](project-t02g08.mp4)

![Firefighting scene with forest fires, a lake, and a rooftop helipad](project/screenshots/cg-t03g08-project-8.png)

## Run locally

Use Python 3 and a WebGL-capable browser. Serve the repository root so the page can load the shared framework and assets.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/project/>. Click the scene before using the keyboard.

| Key | Action |
| --- | --- |
| W / S | Accelerate forward / reverse |
| A / D | Turn |
| P | Take off or climb after reaching the lake |
| L | Descend to fill the bucket over the lake. Away from the lake, return to the helipad |
| O | Drop water over an active fire |
| R | Return to the helipad |
