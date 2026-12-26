# TurtleMimic

**Play, slow, pause, and rewind with one whole-body humanoid policy**

Kapalik Khanal, Fan Wu, Biswash Khatiwada, Stephen Afrifa, Ramesh Bahadur Bist\*

Department of Biological and Agricultural Engineering, North Carolina State University, Raleigh, NC 27695, USA<br>
\*Corresponding author: rbbist@ncsu.edu

[Project page with videos](https://bae-air-lab.github.io/turtlemimic/) · [Paper](docs/media/turtlemimic.pdf) · arXiv (soon)

**[Try the live robot in your browser](https://bae-air-lab.github.io/turtlemimic/#try)**

![One policy, one tempo knob](docs/media/knob.gif)

Humanoid robots can now imitate a wide range of human motion, but only at the speed at which it was recorded. TurtleMimic is one
whole-body policy for the Unitree G1 with a *tempo knob*, like the controls of a video player: it plays a motion, slows it down up to
8 times, stops in the middle of a step, and runs it backwards. The knob can be turned at any moment, for recorded motions and for walking by joystick.
All results so far are from simulation.

## Code

We will release the code and the trained policy here when the paper is published.
Until then, the live robot on the project page is there to be tried in the browser. Its files (`docs/try/`) have no licence for any other use yet.

## Results

<!-- results -->
Clean steps on 71 walks that no training of ours has used (%). A step is clean if the lifted foot never touches the floor and the standing foot stays in its place:

|  | SONIC | GMT | Ours, trained without slow motion | Ours, trained on clips that are only played slower | **TurtleMimic** |
|---|---:|---:|---:|---:|---:|
| Normal speed | 89.7 | 81.7 | **93.2** | 91.6 | 92.9 |
| 2x slower | 64.3 | 45.5 | 88.7 | 93.1 | **99.4** |
| 4x slower | 19.2 | 13.6 | 80.9 | 93.7 | **99.4** |
| 8x slower | 2.4 | 0.8 | 77.6 | 88.1 | **96.6** |
| Backwards, 4x slower | 11.9 | 11.8 | 60.0 | 82.4 | **98.9** |
| 4x slower, recording only played slower | 1.9 | 0.8 | 3.0 | **19.9** | 3.5 |

Stops in the middle of a step in which the robot stands still on one foot from beginning to end (%):

|  | SONIC | GMT | Ours, trained without slow motion | Ours, trained on clips that are only played slower | **TurtleMimic** |
|---|---:|---:|---:|---:|---:|
| one minute, after 4x slow motion | 0.0 | 0.0 | 68.2 | 97.0 | **100.0** |
| 5 s, at a random moment of a walk at normal speed | 0.0 | 0.0 | 40.9 | 81.0 | **94.2** |
| 5 s, in unseen motions of all kinds | 0.0 | 0.0 | 67.6 | 86.5 | **94.6** |

All references are rebuilt by our tempo retargeting, except in the last row of the first table. Tests in MuJoCo on the CPU, a second simulator that the training does not use. SONIC and GMT are the released policies.
<!-- end of results -->

## Credits

- **[Motion Data by Bones Studio](https://bones.studio/).** Training data includes Motion Data by Bones Studio. Use of the underlying dataset is subject to
  the BONES Motion Capture Dataset License Agreement. The data are not part of this repository.
- Test walks: LAFAN1 by Ubisoft La Forge, retargeted to the G1 by Unitree. Not part of this repository.
- The training builds on [BlinkMimic](https://github.com/fuyichen0725/blinkmimic) by Fuyi Chen. Robot model by [Unitree](https://github.com/unitreerobotics/unitree_mujoco).
- SONIC is a policy by NVIDIA, GMT is a policy by Chen et al.; we tested both as released.

This work was supported by North Carolina State University's College of Agriculture and Life Sciences and the Department of Biological and Agricultural Engineering.

## Cite

    @article{turtlemimic,
      title   = {TurtleMimic: Play, Slow, Pause, and Rewind with One Whole-Body Humanoid Policy},
      author  = {Kapalik Khanal and Fan Wu and Biswash Khatiwada and Stephen Afrifa and Ramesh Bahadur Bist},
      journal = {arXiv preprint},
      year    = {2026}
    }
