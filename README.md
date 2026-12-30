# TurtleMimic

**Play, slow, pause, and rewind with one whole-body humanoid policy**

Kapalik Khanal, Fan Wu, Biswash Khatiwada, Stephen Afrifa, Ramesh Bahadur Bist\*

Department of Biological and Agricultural Engineering, North Carolina State University, Raleigh, NC 27695, USA<br>
\*Corresponding author: rbbist@ncsu.edu

[Project page with videos](https://bae-air-lab.github.io/turtlemimic/) · Paper (soon)

**[Try the live robot in your browser](https://bae-air-lab.github.io/turtlemimic/#try)**

![One policy, one tempo knob](docs/media/knob.gif)

Humanoid robots can imitate a wide range of human motion, but they usually play it at the speed at which it was recorded.
TurtleMimic is a whole-body policy for the Unitree G1 that plays, slows, pauses, and rewinds motion on command like a video player.
The robot moves up to 8 times slower, stops in the middle of a step, and goes back the same way.
The tempo can change at any moment, for recorded motion and for walking by joystick.

**Why slow motion is hard.** Gravity does not slow down with the motion. In a normal step, momentum carries the body through while it passes beside the supporting foot.
In a slow step, the body has to stay above this foot. A robot that simply plays a recorded walk more slowly loses its balance and starts to shuffle.

**What TurtleMimic does.** Recorded motion is reconstructed for every tempo: the body moves a few centimeters toward the supporting foot, so that each step stays balanced.
One policy learns to follow the recorded and the reconstructed motion, in about three hours on a single GPU. A pause in the middle of a step is only the limit of slow motion.

A step is *clean* if the lifted foot stays in the air and the supporting foot stays in place.

## Results on the real robot

The policy was trained only in simulation and then ran on a Unitree G1 without any further training.

[![The real robot at normal speed and 2x, 4x and 8x slower, side by side in real time](docs/media/real_four_speeds.jpg)](https://bae-air-lab.github.io/turtlemimic/#robot)

<!-- robot -->
Clean steps under joystick control, compared with a policy that was trained in the same way but without slow motion:

|  | **TurtleMimic** | No slow motion |
|---|---:|---:|
| Normal speed | 100% (1,066 of 1,066) | 98% (211 of 216) |
| 2x slower | 100% (174 of 174) | 3 of 3 |
| 4x slower | 98% (294 of 301) | 81% (126 of 155) |
| 8x slower | 97% (72 of 74) | 57% (37 of 65) |

The real robot has no contact sensors, so contact is estimated from the joint angles and motor torques.

- **Pause:** The robot was paused 49 times in the middle of a step. It continued after every pause, and 40 of these pauses passed without a tap or a hop, compared with 16 of 22 for the other policy.
- **Rewind:** The robot walked back along its path in all 20 rewinds. After joystick walks, 28 of 29 steps were clean. Recorded walks were harder to rewind, with 27 of 41 clean steps.
- **Falls:** The robot never fell in these tests, which add up to 105 minutes on its feet.
<!-- end of robot -->

## Results in simulation

<!-- results -->
Clean steps (%) on 71 walks that were not used in the training of TurtleMimic, and on a second set of 144 walks that no earlier step of the study had used:

|  | SONIC | GMT | No slow motion | Only slowed | **TurtleMimic** |
|---|---:|---:|---:|---:|---:|
| Normal speed | 89.7 | 81.7 | **94.8** | **94.8** | 94.6 |
| 2x slower | 64.3 | 45.5 | 79.1 | 84.9 | **99.3** |
| 4x slower | 19.2 | 13.6 | 86.3 | 91.8 | **99.7** |
| 8x slower | 2.4 | 0.8 | 84.2 | 90.4 | **98.8** |
| Rewind, 4x slower | 11.9 | 11.8 | 77.9 | 87.6 | **99.0** |
| 4x slower, recording only slowed | 1.9 | 0.8 | 8.2 | **53.2** | 9.5 |
| 4x slower, second set of walks | 10.3 | 9.6 | 89.3 | 93.2 | **97.6** |
| 8x slower, second set of walks | 1.9 | 0.8 | 82.5 | 89.0 | **96.7** |

Stops in the middle of a step in which the robot stands on one foot, in the same place, until the end (%):

|  | SONIC | GMT | No slow motion | Only slowed | **TurtleMimic** |
|---|---:|---:|---:|---:|---:|
| One minute, after walking 4x slower | 0.0 | 0.0 | 82.4 | 96.1 | **98.0** |
| 5 s, at a random moment of a walk at normal speed | 0.0 | 0.0 | 75.6 | 87.7 | **96.6** |
| 5 s, in unseen motions of all kinds | 0.0 | 0.0 | 67.6 | 86.5 | **97.3** |

At normal speed, all controllers follow the recording itself, and in the other rows the same reconstructed motion, except where the recording is only slowed. The tests run in MuJoCo, the training in MuJoCo Warp.
SONIC and GMT are released policies that were made for a G1 with more joints. *No slow motion* and *Only slowed* are trained like TurtleMimic, but without slow motion or with clips that are only played more slowly. The values of these three policies are means over three training runs.
<!-- end of results -->

## Code

The code and the trained policy will be released here when the paper is published.
Until then, the live robot on the project page can be tried in the browser. Its files (`docs/try/`) have no license for any other use yet.

## Credits

- **[Motion Data by Bones Studio](https://bones.studio/).** Training data includes Motion Data by Bones Studio. Use of the underlying dataset is subject to
  the BONES Motion Capture Dataset License Agreement. The data are not part of this repository.
- Test walks: LAFAN1 by Ubisoft La Forge, retargeted to the G1 by Unitree. Not part of this repository.
- The training builds on [BlinkMimic](https://github.com/fuyichen0725/blinkmimic) by Fuyi Chen. Robot model by [Unitree](https://github.com/unitreerobotics/unitree_mujoco).
- SONIC is a policy by NVIDIA, and GMT is a policy by Chen et al. Both were tested as released.

This work was supported by North Carolina State University's College of Agriculture and Life Sciences and the Department of Biological and Agricultural Engineering.

## Cite

    @misc{turtlemimic,
      title   = {TurtleMimic: Play, Slow, Pause, and Rewind with One Whole-Body Humanoid Policy},
      author  = {Kapalik Khanal and Fan Wu and Biswash Khatiwada and Stephen Afrifa and Ramesh Bahadur Bist},
      note    = {Project page, https://bae-air-lab.github.io/turtlemimic/},
      year    = {2026}
    }
