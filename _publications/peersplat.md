---
title: "PeerSplat: Decentralized Multi-Robot Gaussian Splatting SLAM via Rendering-Space Distillation and Unknown-Pose Alignment"
authors:
  - "Nillan Nimal"
  - "Ishaan Mehta"
  - "Mahboubeh Asadi"
  - "Christopher Kolios"
  - "Wenbin Li"
  - "Kourosh Zareinia"
  - "Sajad Saeedi"
equal:
  - "Nillan Nimal"
  - "Ishaan Mehta"
  - "Mahboubeh Asadi"
status: review
under_review_at: "npj Robotics"
order: 1
links:
  - label: "Project"
    url: "https://chriskolios.github.io/PeerSplat/"
permalink: /publication/peersplat
---

Multi-agent systems capable of jointly estimating motion and reconstructing dense 3D environments are key to the next generation of spatially intelligent robotics. However, most collaborative 3D Gaussian Splatting (3DGS) SLAM systems either send keyframes to a central server or assume that the initial relative poses of the agents are known. PeerSplat, a fully decentralized SLAM framework, is introduced. Agents start with unknown relative poses and communicate only peer to peer with camera images never shared. Each agent performs trajectory tracking with depth-based Generalized ICP (G-ICP) and maps the scene as a set of Gaussian submaps. For inter-agent pose alignment, two agents exchange bird’s-eye-view (BEV) images of their Gaussian maps. Correspondences between these maps are found through a learned feature matcher and the estimate is refined with G-ICP and cross-agent frame pairs. A decentralized pose graph and distributed dense bundle adjustment are employed to ensure trajectory consistency. For rendering-space distillation, each agent sends Gaussians that a respective peer needs to render its viewpoints. Every agent then trains its own merged map on its own frames in addition to these rendered views. Experiments on the synthetic Replica and real-world AriaMultiagent and 7-Scenes datasets show that PeerSplat, under unknown initial poses, is competitive with state-of-the-art centralized and decentralized baselines. On all three datasets, it achieves the highest PSNR among decentralized dense methods such as CoMA-SLAM, even though these are given the initial poses, and the most accurate rendered depth of all methods that report it. On Replica, its PSNR (41.19 dB) is second only to the centralized GRAND-SLAM, by 0.16 dB, and its ATE (0.15 cm) is the lowest among methods without known initial poses. On 7-Scenes, it achieves the highest PSNR (21.27 dB) and the lowest ATE (4.54 cm) of all methods, and on AriaMultiagent the lowest ATE (0.12 cm).
