---
layout: default
title: "Ishaan Mehta"
permalink: /
redirect_from:
  - /about/
  - /about.html
---
{%- assign surfelfoam = site.publications | where: "slug", "surfelfoam" | first -%}
<main id="main" tabindex="-1" markdown="1">
<section class="wrap hero" markdown="1">
<div class="hero-head" markdown="1">

# Ishaan Mehta, PhD
{: #ishaan-mehta-phd}

**Robotics and AI Researcher**<span class="sep"> · </span><span class="loc">Toronto, Canada</span>
{: .role}

</div>
<div class="portrait"><img src="/images/ishaan-mehta.jpg" width="520" height="650" alt="Portrait of Ishaan Mehta"></div>
<div class="hero-body" markdown="1">

My goal is to build robots and robot teams that work reliably in unfamiliar environments without site-specific calibration.
{: .goal}

<ul class="links">
<li><a href="/files/Ishaan_Mehta_Academic_CV.pdf">Academic CV</a></li>
<li><a href="/files/Ishaan_Mehta_Resume.pdf">Résumé</a></li>
<li><a href="{{ site.author.scholar }}">Google Scholar</a></li>
<li><a href="{{ site.author.github }}">GitHub</a></li>
<li><a href="{{ site.author.linkedin }}">LinkedIn</a></li>
<li><a href="mailto:{{ site.author.email }}">Email</a></li>
</ul>

## About me
{: #about-me}

I study how robots use what they see to decide what to do next. For a robotic arm, that might mean finding a better way to reach a set of objects after someone rearranges a workbench. For a team of mobile robots, it might mean building a shared map when each robot starts in a different room.

I combine robot learning, optimization and 3D perception to tackle these problems. I earned my PhD at [Toronto Metropolitan University (TMU)](https://www.torontomu.ca/), where I worked with [Dr. Sajad Saeedi](https://sajad-saeedi.ca/) and [Dr. Sharareh Taghipour](https://www.torontomu.ca/mechanical-industrial-mechatronics/people/faculty/sharareh-taghipour/) in the Robotics and Computer Vision Lab. Before that, I completed my master’s at the [University of Toronto Institute for Aerospace Studies (UTIAS)](https://www.utias.utoronto.ca/), where I worked with [Dr. Steven L. Waslander](https://www.trailab.utias.utoronto.ca/steven-waslander) in the [TRAIL Lab](https://www.trailab.utias.utoronto.ca/) on a vision system that helps drones land on moving platforms.

As a Machine Learning Associate at the [Vector Institute](https://vectorinstitute.ai/), I led the development of a simulation pipeline with Geomate that generates safety-critical traffic scenarios and automates stress tests for autonomous driving systems. I then joined Geomate as a research scientist to keep building tools for testing autonomous vehicles in simulated traffic.

**I’m exploring research scientist and research engineering roles in robotics and AI, as well as postdoctoral and faculty positions.** [Get in touch](mailto:{{ site.author.email }})

</div>
</section>

<section class="wrap" markdown="1">

## Research
{: #research}

<article class="row" markdown="1">

### Task sequencing in novel workspaces
{: #manipulation}

<figure>
<video class="frame" controls muted playsinline loop data-autoplay preload="none" width="1280" height="718" poster="/assets/media/rtsp-net-bridge.jpg" aria-label="Side-by-side simulation of a robot arm visiting 29 targets on both sides of a bridge-shaped obstacle, sequenced by RTSP-Net on the left and by the CTSP baseline on the right. Each panel traces the arm’s path and counts the targets visited and the path length in radians.">
<source src="/assets/media/rtsp-net-bridge.mp4" type="video/mp4">
<a href="/assets/media/rtsp-net-bridge.mp4">Download the video</a>
</video>
<figcaption>The same 29 targets in simulation, visited in a different order. RTSP-Net’s path is 56.4 rad. The CTSP baseline’s is 76.6 rad, 36% longer.</figcaption>
</figure>
<div class="row-body" markdown="1">

Up to **27% shorter paths**, found up to **43× faster** than the baseline.
{: .punch}

A target can be close to a robot’s gripper yet require a long detour around an obstacle. I developed **RTSP-Net** to use the geometry of the scene to choose both the order in which an arm visits targets and the joint configuration it uses at each one.

In simulation, RTSP-Net shortened paths by up to 27% in the kinds of environments it trained on, and by up to 19% in three new types of environments without retraining. With GPU acceleration, it selected configurations and generated a sequence for up to 500 targets in under a second, up to 43× faster than the baseline.

On a Franka arm visiting 30 targets, RTSP-Net cut execution time from 117 to 92 seconds in one setup and from 116 to 91 seconds in another, compared with the CTSP baseline.

[Preprint](https://arxiv.org/abs/2612.34494) · [Hardware demonstration](https://sites.google.com/view/rtsp-net/)
{: .link-row}

</div>
</article>

<article class="row" markdown="1">

### Mapping unfamiliar environments with one robot or a team
{: #mapping}

<figure>
<video class="frame" controls muted playsinline preload="none" width="960" height="540" poster="/assets/media/peersplat-alignment.jpg" aria-label="Two 3D point maps of the same office, one blue and one orange, each with a circular robot trajectory. The orange map rotates and shifts until both maps overlap.">
<source src="/assets/media/peersplat-alignment.mp4" type="video/mp4">
<a href="/assets/media/peersplat-alignment.mp4">Download the video</a>
</video>
<figcaption>PeerSplat: the robots begin in separate coordinate frames and estimate how their maps fit together.</figcaption>
</figure>
<div class="row-body" markdown="1">

My work on simultaneous localization and mapping (SLAM) explores how robots can build and share 3D maps from incomplete observations.

I contributed to **Pow3R-SLAM**, which uses a learned 3D reconstruction model to infer missing depth from camera images and available depth measurements while tracking the camera in real time. Across 24 benchmark sequences, it ran 1.6× faster than MASt3R-SLAM with 15% lower mean trajectory error.{% if surfelfoam %} In **SurfelFoam**, I worked on a representation that helps a planner distinguish observed free space from areas the robot has yet to explore.{% endif %}

I also co-led **PeerSplat**, which lets robots build a shared map even when they start without knowing their positions relative to one another. The robots estimate how their local maps align and merge their 3D Gaussian representations without exchanging camera images.

[Pow3R-SLAM preprint](https://arxiv.org/abs/2609.38054) · [Interactive maps](https://chriskolios.github.io/Pow3R-SLAM/) · [PeerSplat project](https://chriskolios.github.io/PeerSplat/) · [PeerSplat{% if surfelfoam %} and SurfelFoam{% endif %} (under review)](#manuscripts-under-review)
{: .link-row}

</div>
</article>

<article class="row" markdown="1">

### Coordinating robot teams under time and energy limits
{: #coordination}

<figure>
<a class="frame video-link" href="https://www.youtube.com/watch?v=_fRkirupQFU" data-youtube="_fRkirupQFU" data-title="Two robots disinfecting six tables with M³RS">
<img src="/assets/media/m3rs-two-robots.jpg" width="960" height="540" loading="lazy" alt="Two mobile manipulators in a lab, each holding a lamp unit over a different table. On-screen labels read: Robot 1 disinfects Table 1 in mode 3, Robot 2 disinfects Table 5 in mode 3.">
<span class="play">Play video</span>
</a>
<figcaption>Two robots share six tables, adjusting the service level at each table to meet the mission objective. The video plays at 5× speed on YouTube.</figcaption>
</figure>
<div class="row-body" markdown="1">

A service robot can spend longer on one task to improve the quality of its work, but that leaves less time for the next task. I developed **M³RS** to make this trade-off explicit. The planner assigns tasks to robots, chooses routes and selects a service level for each task while respecting deadlines and battery limits.

In synthetic case studies, M³RS improved on standard task allocation by 3–46% across mission metrics. A clustering-based column generation algorithm then cut computation time by 60% while matching or improving on the baseline solver’s solutions.

We also tested the approach on simulated and physical robots. In one demonstration, two robots divided the work of disinfecting six tables and adjusted the time spent at each one to meet the mission objective.

[Journal article](https://onlinelibrary.wiley.com/doi/10.1002/rob.70288) · [Simulation and hardware demonstrations](https://sites.google.com/view/g-robot/m3rs/)
{: .link-row}

</div>
</article>

<div class="outlook" markdown="1">

### What I want to tackle next
{: #next}

How can a robot move from one site to another with minimal human setup? I’m especially interested in three questions.

- **Efficient world representations.** What does a robot need to remember about its surroundings to plan effectively, and how compactly can it store and update that information?
- **Real-time reasoning and planning.** How can robots, such as robotic arms, plan both their tasks and their paths in real time? When the world changes, how can they decide whether to act, revise the plan or gather more information?
- **Coordination under limited communication.** How can robots decide what to share, when to send it and which teammates need it most?

For example, if one robot finds a blocked corridor, it could send a small map update just to the teammates planning to use that route. I want to test how well these decisions transfer across sites by measuring setup time, human interventions and task completion.

</div>
</section>

<section class="wrap" markdown="1">

## Publications
{: #publications}

[Published papers](#published-papers) · [Preprints](#preprints) · [Manuscripts under review](#manuscripts-under-review) · [Google Scholar]({{ site.author.scholar }})
{: .link-row}

### Published papers
{: #published-papers}

{% include publication-list.html status="published" %}

### Preprints
{: #preprints}

{% include publication-list.html status="preprint" %}

### Manuscripts under review
{: #manuscripts-under-review}

{% include publication-list.html status="review" %}

</section>

<section class="wrap" markdown="1">

## Experience
{: #experience}

<div class="entry" markdown="1">

**Geomate** · Research Scientist, Simulation
{: .entry-title}

May–December 2026 · Part-time
{: .entry-date}

I built a pipeline that combines vision-language models, diffusion models and driving policies to generate and validate traffic scenarios for repeatable tests of autonomous vehicles.

</div>
<div class="entry" markdown="1">

**Vector Institute** · Machine Learning Associate
{: .entry-title}

January–May 2026
{: .entry-date}

I led the development of a simulation pipeline with Geomate to generate safety-critical traffic scenarios and automate stress tests for autonomous driving systems.

</div>
<div class="entry" markdown="1">

**Toronto Metropolitan University** · Robotics and Computer Vision Lab
{: .entry-title}

Doctoral Researcher, 2022–2026<br>Research Assistant, 2020–2022
{: .entry-date}

I developed methods for manipulation planning and multi-robot scheduling, and co-led work on collaborative mapping. Earlier, I led a five-person team that built a [mobile manipulator for disinfection](https://sites.google.com/view/g-robot/g-robot). Through Lab2Market, I interviewed 50+ stakeholders about where and how the system could be used.

</div>
<div class="entry" markdown="1">

**Earlier work**
{: .entry-title}

2016–2020
{: .entry-date}

At the University of Toronto, I worked on vehicle control with AuToronto and deployed a vision system that helped quadrotors land on moving platforms during field trials. At IIT Delhi, I developed tools for teaching robot control and worked on a motion simulator for driver training.

</div>

### Education
{: #education}

<div class="entry" markdown="1">

**PhD**, Toronto Metropolitan University · Thesis: *Task Management for Service Robots*
{: .entry-title}

2026
{: .entry-date}

</div>
<div class="entry" markdown="1">

**MEng**, University of Toronto Institute for Aerospace Studies · Autonomous robotics
{: .entry-title}

2020
{: .entry-date}

</div>
<div class="entry" markdown="1">

**BE**, Thapar Institute of Engineering and Technology · Mechatronics
{: .entry-title}

2017
{: .entry-date}

</div>
</section>

<section class="wrap" markdown="1">

## Teaching and mentoring
{: #teaching-and-mentoring}

At Toronto Metropolitan University, I supported 300+ students as a teaching assistant in Mechatronics Systems Design, Vibrations and Programming for Mechatronics Engineering. In one lab I designed, students tested a computer vision model in simulation and then deployed it on an edge device.

I’ve mentored 10+ undergraduate and graduate students on research questions, experimental design and technical writing. Their projects have ranged from mapping with heterogeneous robot teams to reconstructing floor plans from Wi-Fi signals.

### Research service and recognition
{: #service}

I’ve reviewed manuscripts for IEEE Robotics and Automation Letters, Robotics and Autonomous Systems, ICRA, IROS and CASE. I also contributed to successful research proposals through NSERC, the Department of National Defence and Mitacs. My doctoral work was supported by the Queen Elizabeth II Graduate Scholarship and TMU’s Doctoral Research Award.

### Outside the lab
{: #outside-the-lab}

I volunteer with the Art of Living Foundation and SKY Campus Canada. During the pandemic, I organized daily online breathwork and meditation sessions.

</section>
</main>

<footer class="site-footer">
<div class="wrap" markdown="1">

## Contact
{: #contact}

I’d be glad to hear from research groups and teams working on robot learning, manipulation, 3D perception or multi-robot systems. I’m particularly interested in collaborations that put robots to the test in unfamiliar environments.

[{{ site.author.email }}](mailto:{{ site.author.email }})
{: .email}

[LinkedIn]({{ site.author.linkedin }}) · [GitHub]({{ site.author.github }}) · [ORCID]({{ site.author.orcid }}) · [Back to top](#ishaan-mehta-phd)
{: .link-row}

</div>
</footer>
