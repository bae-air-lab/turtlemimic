# TurtleMimic

**Play, slow, pause, and rewind with one whole-body humanoid policy**

Kapalik Khanal, Fan Wu, Biswash Khatiwada, Stephen Afrifa, Ramesh Bahadur Bist\*

Department of Biological and Agricultural Engineering, North Carolina State University, Raleigh, NC 27695, USA<br>
\*Corresponding author: rbbist@ncsu.edu

[Project page with videos](https://bae-air-lab.github.io/turtlemimic/) · Paper (soon)

**[Try the live robot in your browser](https://bae-air-lab.github.io/turtlemimic/#try)**

![One policy, one tempo knob](docs/media/knob.gif)

Humanoid robots can now imitate a wide range of human motion, but usually at or near the speed at which it was recorded. TurtleMimic is one
whole-body policy for the Unitree G1 with a *tempo knob*, like the controls of a video player: it plays a motion, slows it down up to
8 times, stops in the middle of a step, and runs it backwards. The knob can be turned at any moment, for recorded motions and for walking by joystick.
The project page also shows the real robot: walking at four speeds, pausing in the middle of a step, going backwards, and next to a policy that never trained on slow motion.

[![The real robot at normal speed and 2x, 4x and 8x slower, side by side in real time](docs/media/real_four_speeds.jpg)](https://bae-air-lab.github.io/turtlemimic/#robot)

The numbers below are from simulation.

## Code

We will release the code and the trained policy here when the paper is published.
Until then, the live robot on the project page is there to be tried in the browser. Its files (`docs/try/`) have no licence for any other use yet.

## Results

<!-- results -->
Clean steps on 71 walks that no training of ours has used (%). A step is clean if the lifted foot never touches the floor and the standing foot stays in its place:

|  | SONIC | GMT | Ours, trained without slow motion | Ours, trained on clips that are only played slower | **TurtleMimic** |
|---|---:|---:|---:|---:|---:|
| Normal speed | 89.7 | 81.7 | **92.8** | 91.7 | 92.3 |
| 2x slower | 64.3 | 45.5 | 83.7 | 91.5 | **99.6** |
| 4x slower | 19.2 | 13.6 | 75.5 | 92.1 | **99.5** |
| 8x slower | 2.4 | 0.8 | 68.5 | 89.4 | **96.5** |
| Backwards, 4x slower | 11.9 | 11.8 | 60.9 | 83.1 | **98.8** |
| 4x slower, recording only played slower | 1.9 | 0.8 | 3.6 | **22.1** | 4.0 |

Stops in the middle of a step in which the robot stands still on one foot from beginning to end (%):

|  | SONIC | GMT | Ours, trained without slow motion | Ours, trained on clips that are only played slower | **TurtleMimic** |
|---|---:|---:|---:|---:|---:|
| one minute, after 4x slow motion | 0.0 | 0.0 | 56.6 | 90.4 | **100.0** |
| 5 s, at a random moment of a walk at normal speed | 0.0 | 0.0 | 41.1 | 78.1 | **93.9** |
| 5 s, in unseen motions of all kinds | 0.0 | 0.0 | 57.7 | 84.7 | **93.7** |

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

    @misc{turtlemimic,
      title   = {TurtleMimic: Play, Slow, Pause, and Rewind with One Whole-Body Humanoid Policy},
      author  = {Kapalik Khanal and Fan Wu and Biswash Khatiwada and Stephen Afrifa and Ramesh Bahadur Bist},
      note    = {Project page, https://bae-air-lab.github.io/turtlemimic/},
      year    = {2026}
    }
