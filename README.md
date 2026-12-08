# Awesome Latent Action World Models

[浏览论文网站](https://tianjoker.github.io/awesome-latent-action-world-models/) · [GitHub Stars 榜单](https://tianjoker.github.io/awesome-latent-action-world-models/#/leaderboard) · [推荐论文](https://github.com/Tianjoker/awesome-latent-action-world-models/issues/new)

从一段视频中学到的动作，能否让另一幕场景重现同样的运动？这里按论文主要回答的问题分三个专题，每篇只列一次。**潜动作世界模型** 关注用动作预测未来画面或状态。**潜动作表示学习** 关注动作如何学出来、保留了哪些运动信息。**潜动作策略与控制** 关注机器人如何利用这些表示做规划或选动作。

## 在论文库里选读

[公开首页](https://tianjoker.github.io/awesome-latent-action-world-models/) 打开双栏论文库。左栏按原题和研究问题扫读，也可以搜索作者或机构。选中论文后，右栏在题目下列出作者与署名单位。署名下的研究背景从作者引言开头的场景与已有做法讲起，后文沿该篇引言的论证顺序展开。点「读原文引言」可对照原段。读完方法可以继续看相关工作和原文实验。往下可查看训练过程、推理条件和完整实验分析。[打开DexLaWAM笔记](https://tianjoker.github.io/awesome-latent-action-world-models/#/paper/2612.00916)

收件箱从首次访问时的最近一批收录开始。还可以按研究专题筛选，或切回全部论文。

点「留待精读」保存想细看的论文，点「处理完，下一篇」从收件箱移走当前条目，保存的论文仍可在精读清单里找到。收件箱按收录时间累积，隔几天访问也能接着读。较早的工作可以从「全部论文」查找。

个人阅读记录保存在当前浏览器。换设备或清除浏览数据前，可从阅读台设置导出备份，在另一浏览器中恢复。使用 `/` 聚焦搜索，`j` 和 `k` 切换论文，`s` 切换留待精读。

<!-- papers:start -->

### 潜动作世界模型（36）

- 2026-11-25 · [Co-World Model for Human-Video-to-Robot Transfer via Co-Constructed Shared Latent Dynamics](<https://arxiv.org/abs/2611.34302>)
- 2026-11-23 · [World Models as Native Latent Action Models](<https://arxiv.org/abs/2611.30898>) · [Project](<https://pawteam-eai.github.io/native-lam/>)
- 2026-11-21 · [WorldWeave: Rethinking Embodied Navigation through Cross-Task World Modeling](<https://arxiv.org/abs/2611.28553>)
- 2026-11-20 · [Mind World Models: Joint Learning of Motor EEG Representations and Action-Conditioned World Dynamics](<https://arxiv.org/abs/2611.27029>)
- 2026-11-19 · [One Prior, Two Dynamics: Repurposing Video Diffusion Transformers for Self-Supervised Latent Action Learning](<https://arxiv.org/abs/2611.26617>) · [Code](<https://github.com/showlab/O2LaF>) · [Project](<https://showlab.github.io/o2laf/>)
- 2026-11-15 · [Latent World Modeling for Point-Cloud Video Pretraining](<https://arxiv.org/abs/2611.20090>) · [Code](<https://github.com/InitalZ/PointWM>)
- 2026-11-10 · [OnlyAct: Extracting Action Representations from Foundation Models for World Models](<https://arxiv.org/abs/2611.14420>) · [Code](<https://github.com/runjiali-rl/onlyact>) · [Project](<https://runjiali-rl.github.io/onlyact/>)
- 2026-11-03 · [SurgTransfer: Multi-Step Latent Action Modeling for Action Transfer in Surgical World Model](<https://arxiv.org/abs/2611.05443>) · [Code](<https://github.com/bhattarailab/Surgical-Vision-World-Model>)
- 2026-11-02 · [INTERACT: Learning Interaction-Aware World Dynamics from Driving Videos for Autonomous Driving](<https://arxiv.org/abs/2611.02526>)
- 2026-10-29 · [Regional Anchor Routing for Multi-Object Motion Transfer](<https://arxiv.org/abs/2610.39478>)
- 2026-10-27 · [RynnWorld-Latent: A Cross-Embodiment World Model Conditioned on Universal Latent Actions](<https://arxiv.org/abs/2610.36791>) · [Code](<https://github.com/alibaba-damo-academy/RynnWorld-Latent>) · [Project](<https://alibaba-damo-academy.github.io/RynnWorld-Latent.github.io/>)
- 2026-10-27 · [Self-Supervised Latent Action-Conditioned World Modeling for Time Series](<https://arxiv.org/abs/2610.37963>)
- 2026-10-23 · [DynaSlots: Slot-Centric 3D Dynamics Pretraining for Robot Manipulation](<https://arxiv.org/abs/2610.32330>) · [Code](<https://github.com/zhucezhanghao12345-source/DynaSlots-Anonymous>) · [Project](<https://zhucezhanghao12345-source.github.io/DynaSlots-Anonymous/>)
- 2026-10-22 · [Skeleton-Grounded Latent Action Model for Robot World Models](<https://arxiv.org/abs/2610.31474>)
- 2026-10-20 · [Quantum-JEPA: Quantum Born Priors for Latent-Action JEPA World Models](<https://arxiv.org/abs/2610.27921>)
- 2026-10-18 · [ViMoLa: Discrete Motion Tokens for Language-Guided Video Generation](<https://arxiv.org/abs/2610.25595>)
- 2026-10-14 · [OneLA: Learning Many Worlds from Latent Actions](<https://arxiv.org/abs/2610.20160>) · [Project](<https://fantasy-amap.github.io/OneLA/>)
- 2026-10-14 · [SonoWorld: Towards Interactive Pose-Controllable Ultrasound World Models](<https://arxiv.org/abs/2610.19327>)
- 2026-10-07 · [Beyond Masks and Trajectories: Flow-Guided Latent Action Injection for Stable Surgical Video Generation](<https://arxiv.org/abs/2610.09800>)
- 2026-10-07 · [Cross-Embodiment Robot Foundation World Models with Latent Actions](<https://arxiv.org/abs/2610.10846>) · [Code](<https://github.com/qingh097/Latent_action_world_model>) · [Project](<https://lacwm.github.io/>)
- 2026-10-03 · [OpenNWM: A Generalist Navigation World Model with Latent Action Pretraining](<https://arxiv.org/abs/2611.01844>) · [Code](<https://github.com/OpenSpace-Lab/OpenNWM>) · [Project](<https://openspace-lab.github.io/OpenNWM/>) · [OpenReview](<https://openreview.net/forum?id=4tCVBxWBY4>)
- 2026-10-03 · [DreamX: Video Diffusion Model is a Universal Latent Action Learner](<https://arxiv.org/abs/2611.05377>) · [Project](<https://cvlab-kaist.github.io/DreamX/>) · [OpenReview](<https://openreview.net/forum?id=7DH2mj6meg>)
- 2026-10-03 · [FOCWM: Factorized Object-Centric World Model for Latent-Action Dynamics](<https://openreview.net/forum?id=zfaD5BrWmv>) · 匿名投稿
- 2026-10-03 · [SpatialLAM: Latent Actions Need Spatial Structure](<https://openreview.net/forum?id=hLTtjANO5B>) · 匿名投稿
- 2026-10-03 · [CARVE: Learning Latent Actions under Cross-View Visual Heterogeneity](<https://openreview.net/forum?id=1bjuVsKVni>) · 匿名投稿
- 2026-09-24 · [Action Forcing: Training World Models on Unsupervised Video by Recovering Underlying Egomotion Bases](<https://arxiv.org/abs/2609.30595>)
- 2026-08-27 · [CLAP: Cross-Embodiment Video World Models are Zero-Shot Physical Simulators](<https://arxiv.org/abs/2608.27406>) · [Code](<https://github.com/omni-CLAP/clap>) · [Project](<https://omni-clap.github.io>)
- 2026-08-06 · [LAWM-3D: Learning 3D-Aware Latent Actions from Human Videos for Generalizable Robot World Models](<https://arxiv.org/abs/2608.05706>)
- 2026-02-18 · [Factored Latent Action World Models](<https://arxiv.org/abs/2602.16229>) · [Code](<https://github.com/wangzizhao/flam>) · [Project](<https://wangzizhao.github.io/flam/>)
- 2026-02-10 · [Olaf-World: Orienting Latent Actions for Video World Modeling](<https://arxiv.org/abs/2602.10104>) · [Code](<https://github.com/showlab/Olaf-World>) · [Project](<https://showlab.github.io/Olaf-World/>)
- 2026-02-06 · [DreamDojo: A Generalist Robot World Model from Large-Scale Human Videos](<https://arxiv.org/abs/2602.06949>) · [Code](<https://github.com/NVIDIA/DreamDojo>) · [Project](<https://dreamdojo-world.github.io/>)
- 2026-01-08 · [Learning Latent Action World Models In The Wild](<https://arxiv.org/abs/2601.05230>)
- 2025-03-24 · [AdaWorld: Learning Adaptable World Models with Latent Actions](<https://arxiv.org/abs/2503.18938>) · [Code](<https://github.com/Little-Podi/AdaWorld>) · [Project](<https://adaptable-world-model.github.io/>)
- 2024-02-23 · [Genie: Generative Interactive Environments](<https://arxiv.org/abs/2402.15391>) · [Project](<https://sites.google.com/view/genie-2024/>)
- 2022-03-03 · [Playable Environments: Video Manipulation in Space and Time](<https://arxiv.org/abs/2203.01914>) · [Code](<https://github.com/willi-menapace/PlayableEnvironments>) · [Project](<https://willi-menapace.github.io/playable-environments-website/>)
- 2021-01-28 · [Playable Video Generation](<https://arxiv.org/abs/2101.12195>) · [Code](<https://github.com/willi-menapace/PlayableVideoGeneration>) · [Project](<https://willi-menapace.github.io/playable-video-generation-website/>)

### 潜动作表示学习（32）

- 2026-12-03 · [Decodable, Not Transferable: Latent Actions Across Worlds](<https://arxiv.org/abs/2612.06101>) · [Code](<https://github.com/Sland0r/decodable-not-transferable-across-worlds>) · [Project](<https://sland0r.github.io/decodable-not-transferable/>) · [OpenReview](<https://openreview.net/forum?id=xm1HUPnL4w>) · NeurIPS 2026 PTA Workshop 接收
- 2026-11-26 · [MotionMEM: Self-Supervised Motion Tokens as Memory for Vision-Language-Action Policies](<https://arxiv.org/abs/2611.36715>) · [Project](<https://hongzefu.github.io/motionmem>)
- 2026-11-24 · [Relation Before Action: Explicit Relation Modeling for Latent Action Pretraining](<https://arxiv.org/abs/2611.32226>)
- 2026-11-24 · [Learning Agent States for Latent Action Modeling](<https://arxiv.org/abs/2611.32017>) · [Code](<https://github.com/Mid-Push/Agent-State-LAM>)
- 2026-11-20 · [EgoLAM: Learning Latent Actions from Hand and Head Motion](<https://arxiv.org/abs/2611.27290>) · [Code](<https://github.com/Dzyy123/EgoLAM>) · [Project](<https://dzyy123.github.io/EgoLAM-Pages/>)
- 2026-11-17 · [ReLAP: Latent Action Pretraining through Recurrent Video Prediction in JEPA Space](<https://arxiv.org/abs/2611.22077>)
- 2026-11-13 · [Beyond Prediction Gain: LASR as a Metric for Action-Grounded Latents in World Models](<https://arxiv.org/abs/2611.17775>)
- 2026-11-12 · [SALA: Semantically Aligned Latent Actions Enable Dual-Axis Scaling of Embodied Foundation Models](<https://arxiv.org/abs/2611.17110>) · [Project](<https://sala-vla.github.io/>)
- 2026-11-08 · [Brain-Aligned Latent Actions: Imposing Premotor Cortex Geometry on a Robot&#x27;s Action Vocabulary](<https://arxiv.org/abs/2611.11674>)
- 2026-11-07 · [Action Transfer Across Character Body Plans in Latent-Action World Models: An Empirical Study of Animated Characters](<https://arxiv.org/abs/2611.10523>)
- 2026-11-03 · [IGRD: Intent-Guided Representation Disentanglement for Human-to-Robot Manipulation Transfer](<https://arxiv.org/abs/2611.04522>)
- 2026-11-02 · [3D Motion Priors for Data-Efficient and View-Robust Latent Action Learning](<https://openreview.net/forum?id=PqygDMdaMX>) · CoRL TAG 2026海报
- 2026-10-15 · [What Should Robot Policies Learn to Predict? Rethinking Supervision Targets in Vision-Language-Action Learning](<https://arxiv.org/abs/2610.21915>)
- 2026-10-07 · [TERRA: Learning Transportable Latent Actions through Temporal Effect Representation and Relational Alignment](<https://arxiv.org/abs/2610.09509>)
- 2026-10-03 · [ViDAL: A Visual Dynamics-Grounded Action Latent Space for Vision-Language-Action Models](<https://arxiv.org/abs/2610.08150>) · [OpenReview](<https://openreview.net/forum?id=BFHfRuzkh6>)
- 2026-10-03 · [DOLA: Latent Action Representation Learning from Delta Observations](<https://arxiv.org/abs/2612.06391>) · [Project](<https://dola-ssl.github.io/>) · [OpenReview](<https://openreview.net/forum?id=ae5C6HTb8Q>)
- 2026-10-03 · [CLASS: Clustered Latent Actions Separated from Body and Scene for Action Generation](<https://openreview.net/forum?id=dFxJh93AKz>) · 匿名投稿
- 2026-10-03 · [Joint Multi-View Latent Actions for Robust Vision-Language-Action Learning](<https://openreview.net/forum?id=gI40n3fdJ6>) · 匿名投稿
- 2026-10-03 · [Adaptive Long-Horizon Latent Action Model](<https://openreview.net/forum?id=5lMzKrlqSk>) · 已撤回投稿
- 2026-10-03 · [DivLAM: Latent Action Discovery in World Models through Demonstrator Diversity](<https://openreview.net/forum?id=Y5QfeiFBvu>) · 已撤回投稿
- 2026-10-03 · [LA-Control: A Control-Oriented Latent Action Model for Autonomous Driving](<https://openreview.net/forum?id=0DG07qsmPs>) · 已撤回投稿
- 2026-09-25 · [StaDy: Factorizing the World into Static and Dynamic via Likelihood Matching](<https://arxiv.org/abs/2612.07632>) · [Code](<https://github.com/CompVis/StaDy>) · [Project](<https://compvis.github.io/StaDy/>) · [OpenReview](<https://openreview.net/forum?id=qBH3DcGnNL>) · NeurIPS 2026 接收
- 2026-09-24 · [BeyondRetarget: Learning Executable Humanoid Motions Directly from Monocular Video](<https://arxiv.org/abs/2609.29850>)
- 2026-09-20 · [Algebraic Consistency Alone Does Not Certify Temporal Structure in Latent Action Models](<https://arxiv.org/abs/2609.23478>)
- 2026-09-18 · [GALA: Geometry-Aware Latent Action Modeling for Vision-Language-Action Model Pretraining across Embodiments](<https://arxiv.org/abs/2609.21948>) · [Code](<https://github.com/PuzhenYuan/GALA>) · [Project](<https://puzhenyuan.github.io/GALA-website/>)
- 2026-09-17 · [Improving Cross-embodiment Transfer in Latent Action Models with Action-Similarity Supervision](<https://arxiv.org/abs/2609.19846>)
- 2026-09-15 · [GeoLAM: Learning Geometry-Grounded Latent Actions from Unlabeled Human Videos](<https://arxiv.org/abs/2609.17099>)
- 2026-09-14 · [Reconstructing Is Not Acting: Action-Centric Latent Dynamics Modeling](<https://arxiv.org/abs/2609.15189>) · [Project](<https://github.com/DingjieFu/ACT-LAM>)
- 2026-08-20 · [What Matters for Latent Actions in Robot Learning](<https://arxiv.org/abs/2608.19613>) · [Code](<https://github.com/XizoB/What-Matters-for-Latent-Actions-in-Robot-Learning>)
- 2026-08-10 · [GDLAM: Group-Disentangled Latent Action Model for Highly Disentangled Embodied Pretraining](<https://arxiv.org/abs/2609.26118>)
- 2025-05-08 · [CLAM: Continuous Latent Action Models for Robot Learning from Unlabeled Demonstrations](<https://arxiv.org/abs/2505.04999>) · [Code](<https://github.com/clamrobot/clam>) · [Project](<https://clamrobot.github.io/>)
- 2025-02-01 · [Latent Action Learning Requires Supervision in the Presence of Distractors](<https://arxiv.org/abs/2502.00379>) · [Code](<https://github.com/dunnolab/laom>) · [Project](<https://laom.dunnolab.ai/>)

### 潜动作策略与控制（53）

- 2026-12-04 · [Φ-WAM: A Latent World Action Model Conditioned on Control-Relevant Transitions for Vision-Language Manipulation](<https://arxiv.org/abs/2612.06836>)
- 2026-12-02 · [MemE-WAM: Memory-Efficient World Action Models with Multiscale Context and Latent Transition Supervision](<https://arxiv.org/abs/2612.03426>) · [Project](<https://thu-wangmx.github.io/MemE-WAM/>)
- 2026-12-01 · [Kairos3.2: Steerability-Centric Scaling of World-Action Pretraining for Reliable Embodied Agents](<https://arxiv.org/abs/2612.00978>) · [Project](<https://huggingface.co/collections/kairos-agi/kairos32>)
- 2026-12-01 · [DexLaWAM: Geometry-Grounded Latent World Action Model for Dexterous Manipulation](<https://arxiv.org/abs/2612.00916>)
- 2026-11-30 · [FreeAct: Demonstration-Free Robot Adaptation via Action-Grounded Generated Videos](<https://arxiv.org/abs/2611.40406>) · [Code](<https://github.com/Mo-ZheHan/FreeAct>) · [Project](<https://freeact.pages.dev>)
- 2026-11-25 · [FreshVLA: Frequency-Regularized Time Scale Hierarchical Latent Actions for Vision-Language-Action Models](<https://arxiv.org/abs/2611.33635>) · [Project](<https://freshvla.github.io/>)
- 2026-11-25 · [ELMO: Emergent Representations In Imitation Learning Via Dynamic Hierarchical Action Chunking](<https://arxiv.org/abs/2611.34741>) · [Project](<https://uoft-isl.github.io/elmo.github.io/>)
- 2026-11-24 · [LeanWAM: Learning Latent World Action Models from Frozen Video Models](<https://arxiv.org/abs/2611.31740>) · [Project](<https://shaolonl-16.github.io/leanwam/>)
- 2026-11-23 · [DexLatentWorld: 3D Cross-Embodiment Latent Action World Models for Zero-Shot Robotic Manipulation](<https://arxiv.org/abs/2611.30907>) · [Code](<https://github.com/VinayMohan0409/DexLatentWorld>) · [Project](<https://vinaymohan0409.github.io/DexLatentWorld/>)
- 2026-11-22 · [What Should World Models Plan Over? Learning Geometry-Aligned Representations of Body Motion](<https://arxiv.org/abs/2611.29759>)
- 2026-11-21 · [NAT: Scaling Causal Neural Action Tokenizers Across Embodiments](<https://arxiv.org/abs/2611.28873>)
- 2026-11-20 · [Ego4Gen: Generating Geometry-Grounded Motion Tokens as a World-Action Interface](<https://arxiv.org/abs/2611.27513>)
- 2026-11-18 · [DiWALI: Diffusion Policy Learning in World Models via Latent Action Inference from Human and Robot Play](<https://arxiv.org/abs/2611.24836>) · [Code](<https://github.com/robot-learning-freiburg/diwali>) · [Project](<https://diwali.cs.uni-freiburg.de/>)
- 2026-11-03 · [FloMo: 3D Scene Flow as a World Action Model Intermediate for Learning from Human Video](<https://arxiv.org/abs/2611.05062>)
- 2026-10-27 · [ThinkWorld: World Imagination Reinforces Chain-of-Dynamics Reasoning](<https://arxiv.org/abs/2610.37666>)
- 2026-10-27 · [Whole-Body Humanoid Control via Stochastic Motion Tokenization](<https://arxiv.org/abs/2610.36452>)
- 2026-10-25 · [RynnVLA-Latent: Scaling Robotic Manipulation Foundation Models with 3D-Grounded Latent Actions](<https://arxiv.org/abs/2610.34356>) · [Code](<https://github.com/alibaba-damo-academy/RynnVLA-Latent>) · [Project](<https://alibaba-damo-academy.github.io/RynnVLA-Latent.github.io/>)
- 2026-10-25 · [HuGe: Scaling Humanoid Generalist Vision-Language-Action Models with Egocentric Experience](<https://arxiv.org/abs/2610.34186>)
- 2026-10-24 · [EXE: Egocentric Cross-Embodiment Pretraining via Factorized Latent Actions for VLA Models](<https://arxiv.org/abs/2610.33685>)
- 2026-10-21 · [SP-HLM: Sparse-Pose-Driven Motion Generation and Whole-Body Control for Humanoid Loco-Manipulation](<https://arxiv.org/abs/2610.30044>) · [Project](<https://sp-hlm.github.io/>)
- 2026-10-20 · [Multi-View Latent Action Pretraining for Cross-Embodiment Robot Learning from Videos](<https://arxiv.org/abs/2610.27794>) · [Project](<https://learnsyslab.github.io/multiview_latent_action_pretraining/>)
- 2026-10-19 · [A latent control model for realistic rodent motion](<https://arxiv.org/abs/2610.27279>)
- 2026-10-15 · [LTM: Latent Transition Based In-Context Memory for Vision-Language-Action Models](<https://arxiv.org/abs/2610.21362>)
- 2026-10-15 · [TS-WAM: Temporal Latent Actions and World-Action Coupling for Vision-Language Robot Control](<https://arxiv.org/abs/2610.21922>)
- 2026-10-14 · [VITAL: Visually Grounded Action Tokens for One-Step Driving Planning](<https://arxiv.org/abs/2610.20604>) · [Code](<https://github.com/worldbench/VITAL>) · [Project](<https://worldbench.github.io/vital>)
- 2026-10-14 · [EgoJEPA: Beyond Retargeting for Dexterous Manipulation from Egocentric Videos](<https://arxiv.org/abs/2610.20904>)
- 2026-10-13 · [Interaction Latents as Actions for Contact-Rich Manipulation](<https://arxiv.org/abs/2610.18855>) · [Project](<https://mrsecant.github.io/ILA/>)
- 2026-10-09 · [LAPT-Scale: Scaling Embodied Policies with Latent Action Pre-Training on Human Videos](<https://arxiv.org/abs/2610.13732>)
- 2026-10-03 · [UniLAP: A Unified Latent Action Policy for Cross-Embodiment Manipulation](<https://arxiv.org/abs/2610.16969>) · [OpenReview](<https://openreview.net/forum?id=PaWTanwG91>)
- 2026-10-03 · [Latent Action Policies from Suboptimal Data](<https://arxiv.org/abs/2611.24482>) · [OpenReview](<https://openreview.net/forum?id=Xci7UXKyyc>)
- 2026-10-03 · [RoboAct-WorldVLA: Reinforcing Action Generation with a Latent Action-Understanding World Model](<https://openreview.net/forum?id=wxPDLIoEfR>) · 已撤回投稿
- 2026-10-03 · [LaRA-WM: Test-Time Latent Action Refinement for Robotic Manipulation in Dynamic Environments](<https://openreview.net/forum?id=iNlg4MIed8>) · 已撤回投稿
- 2026-10-03 · [SphLA: Spherical Latent Action Flow Matching for Humanoid Whole-Body Control](<https://openreview.net/forum?id=tlx2Fgld7U>) · 匿名投稿
- 2026-10-02 · [World Action Learning via Interaction-Centric Spectral Latent Guidance](<https://arxiv.org/abs/2610.03607>) · [Code](<https://github.com/MIKUZ12/WING_code>) · [Project](<https://mikuz12.github.io/wing/>)
- 2026-10-01 · [ATI-VLA: Action-Centric Predictive Vision-Language-Action Models via Actionable Alignment Then Adaptive Injection](<https://arxiv.org/abs/2610.01741>)
- 2026-09-29 · [EgoAlign: Bridging the Human-Humanoid Gap for Long-Range Loco-Manipulation](<https://arxiv.org/abs/2609.38046>) · [Code](<https://github.com/LambdaHumanoid/EgoAlign>) · [Project](<https://lambdahumanoid.github.io/EgoAlign/>)
- 2026-09-23 · [Less Language, More Latents: Annotation-Efficient VLAs for Driving](<https://arxiv.org/abs/2609.27747>)
- 2026-09-16 · [UMI-Bridge: Action-Anchored Latent Alignment across Human and Robot Manipulation Data](<https://arxiv.org/abs/2609.18232>)
- 2026-09-14 · [WLA$^3$: World Latent Action Modeling for Semantics, Dynamics, and Kinematics](<https://arxiv.org/abs/2609.15870>) · [Project](<https://wla-3.github.io/>)
- 2026-09-12 · [GeomVLA: Unifying Scene, Motion, and Action in 3D](<https://arxiv.org/abs/2609.13812>)
- 2026-09-04 · [ELA: End-to-End Latent Action Policy Learning from Video Demonstrations](<https://arxiv.org/abs/2611.05571>) · [Project](<https://end2end-latent-action.github.io/>) · [OpenReview](<https://openreview.net/forum?id=iy5oCeLdEF>)
- 2026-09-04 · [Playing Soccer Like Humans Do: Learning Versatile and Agile Humanoid Soccer via Latent Motion Priors](<https://arxiv.org/abs/2611.06564>) · [Project](<https://soccerbot-humanoid.github.io/>) · [OpenReview](<https://openreview.net/forum?id=XnyoJXimAK>)
- 2026-09-04 · [Humanoid Badminton: Learning Dynamic Racket Skills from Limited Human Motion Data](<https://arxiv.org/abs/2609.31840>) · [Project](<https://sunlight02.github.io/humanoid-badminton/>) · [OpenReview](<https://openreview.net/forum?id=hFLtQusqPy>)
- 2026-08-25 · [Latent Action as Intention Enables Efficient Future Imagination for World Action Models](<https://arxiv.org/abs/2608.24882>)
- 2026-08-23 · [LD4WAM: Learning Latent Dynamics from Human Videos for World Action Models](<https://arxiv.org/abs/2608.22403>)
- 2026-08-12 · [Foresight Without Seeing: Latent Futures for World Action Models](<https://arxiv.org/abs/2608.11605>)
- 2026-08-11 · [BooST: Bridging Semantics and Motions for Efficient Skill Transfer](<https://arxiv.org/abs/2608.10600>)
- 2026-08-06 · [JoyAI-RA 0.5: Scaling Robot Manipulation Learning via Dual Action Alignment](<https://arxiv.org/abs/2608.05674>) · [Project](<https://joyai-ra-05.github.io/>)
- 2025-12-10 · [Latent Action World Models for Control with Unlabeled Trajectories](<https://arxiv.org/abs/2512.10016>)
- 2024-12-05 · [Moto: Latent Motion Token as the Bridging Language for Learning Robot Manipulation from Videos](<https://arxiv.org/abs/2412.04445>) · [Code](<https://github.com/TencentARC/Moto>) · [Project](<https://chenyi99.github.io/moto/>)
- 2024-10-15 · [Latent Action Pretraining from Videos](<https://arxiv.org/abs/2410.11758>) · [Code](<https://github.com/LatentActionPretraining/LAPA>) · [Project](<https://latentactionpretraining.github.io/>)
- 2023-12-17 · [Learning to Act without Actions](<https://arxiv.org/abs/2312.10812>) · [Code](<https://github.com/schmidtdominik/LAPO>)
- 2018-05-21 · [Imitating Latent Policies from Observation](<https://arxiv.org/abs/1805.07914>) · [Code](<https://github.com/ashedwards/ILPO>)

<!-- papers:end -->

## 推荐论文

欢迎通过Issue提供论文原文，写一句话说明动作从哪里学来、后续模型用它做什么。有官方代码或项目页也可以附上。可以通过PR补充 [论文清单](data/papers.json) 和 [署名单位](data/affiliations.json)。每篇指定一个专题，模型类型与研究标签可以有多个。arXiv题录保留无版本号的编号，公开的OpenReview独立稿以论坛编号标识。

## 更新方式

榜单按论文官方代码仓库的GitHub Stars降序排列。多篇论文共用一个仓库时合计为一行。每轮更新从GitHub读取星数并记录时间。遇到限流时保留上次成功读取的星数和日期，首次取数失败的仓库显示待获取。

arXiv请求超时后会重试一次，遇到HTTP 403则停止本轮请求。检索延期时保留原论文目录及上次成功检索时间，继续刷新星数。下一次到期检查会补查遗漏的时段。

GitHub Actions计划每天北京时间09:15检索论文。当天已成功检索时，定时任务会跳过采集和发布。任务读取arXiv的标题和摘要，用动作推断与未来预测等表述搜寻名称不同的工作。Semantic Scholar补充代表论文的后续引用，限流后保留进度供后续重试。可选的仓库Secret `S2_API_KEY` 用于提高该来源的请求配额。

近期论文从2026年8月1日起回溯，另保留此前收录的经典工作。日期使用arXiv首版或已核实的OpenReview公开日期，同一篇论文取较早者。若会议官网有更早且可核实的公开记录，在 `published_source` 保存对应页面，后续arXiv修订沿用首次公开日期。公开投稿保留相应状态，撤回会议投稿也单独标注。匿名稿显示作者单位尚未公开，具名论文暂缺机构证据时显示待核实。单位可以引自论文首页、结构化作者栏或作者项目页的署名，致谢和资助单位不计入。

脚本从arXiv摘要识别作者如何从观测学习动作，以及后续模型如何使用这些动作。两者均有依据时才自动收录。只有DOI的引用条目和方法尚待核实的论文进入 [待核对清单](data/candidates.json)。复核时回到论文原文，确认符合条件的工作再补入正式清单。贡献者也可按既有字段编辑清单并提交PR。确认无关的候选可将 `status` 设为 `dismissed`。arXiv修订版沿用已有条目，保留人工整理的方法说明与官方链接。网页的最近检索时间记录arXiv主源成功时间。

2026年12月1日完成首次回溯，检索了arXiv和OpenReview的公开记录，并用Crossref出版记录核对重名与早期版本。检索词包含latent action及motion code、inverse dynamics等不同表述，收录时按正文判断动作表示的来源和用途。每日复核会补查新稿和此前漏收的论文。

## 本地使用

需要Git和Python 3.9或更高版本，采集脚本只用标准库。

```sh
git clone https://github.com/Tianjoker/awesome-latent-action-world-models.git
cd awesome-latent-action-world-models
tar -xzf vendor/pdfjs-5.6.205.tar.gz -C assets
python3 -m http.server 8000 --bind 127.0.0.1
```

在浏览器打开 [本地预览](http://127.0.0.1:8000)。从仓库目录执行以下命令可立即采集或在编辑清单后重建README。

```sh
python3 scripts/collect.py update
python3 -B scripts/affiliations.py
python3 -B scripts/stars.py
python3 scripts/collect.py render
```

在线维护使用仓库的 [更新与发布工作流](https://github.com/Tianjoker/awesome-latent-action-world-models/actions/workflows/catalogue.yml)。手动选择Run workflow可立刻运行一次。网站和README使用同一份论文清单。

### 导读日更与历史回填

右栏的 **作者原文** 可展开英文摘要和作者陈述贡献的原句。每部分都附出处。每日采集从原文回填新增论文，待核对项保留论文链接。维护者在装有 `lxml` 的Python环境运行 `python3 scripts/originals.py update` 更新 `data/originals.json`，随后运行 `python3 scripts/originals.py check`。

阅读时点工具栏的 **问AI**，或选中正文后点 **问这段**。在API设置中填写支持浏览器跨域的HTTPS Chat Completions接口地址、模型名和自己的Key，可使用服务商的API基础路径或完整请求地址。发送前可展开查看材料；回答中的编号链接可回到对应出处。每篇论文独立保留本次打开期间的对话。刷新或关闭页面后，需重新输入Key。

每天北京时间09:15云端采集题录，10:15的原文复核任务整理新增导读并从历史队列继续回填。运行 `python3 scripts/briefs.py queue` 查看缺件与待复核的arXiv版本。按 `data/papers.json` 中稳定ID把核实后的条目加入 `data/briefs.json`。缺少全文依据时保留题录。更新已有导读前对照论文版本，保留读者收藏与笔记使用的ID。

每篇笔记的 `question` 用于左栏扫读。逐段阅读该版本完整Introduction，将章节锚点或PDF起始页写入 `introduction_source`。在 `introduction` 写至少三个相互承接的中文段落。第一段交代引言开场的任务背景，以及读者理解它所需的已有做法。沿作者实际的论证顺序讲清哪个现象或不足引出了本文的问题，作者为什么采纳这一思路。段数随论文的论证而定。后一段承接前一段留下的疑问。若作者先肯定已有方法，就讲清它解决了哪一步，再用原文的任务或例子解释剩下的困难。若是评测论文，就交代作者为什么需要这组对照。开头保留理解问题所需的背景，性能数字随实验条件放在实验段。引言暂缺时留待核实。另在 `claim` 写一句有证据的研究发现。量化结果要带上任务或对照条件，区分整套方法相对基线的收益与单独组件的消融结果。只有定性证据时写具体观察。将最能支撑判断的实验列在 `experiments` 开头，把最能帮助理解本文差异的工作列在 `related` 开头。精读建议指向能核对判断的章节、图或表。

`study.problem` 写明具体任务与现有方法的困难，`training` 沿一个样本说明监督来自哪里、模型学什么，`protocol` 写实验用的数据、基线及指标，`interpretation` 说明实验支持哪条结论，并指出一种具体的局限。根据论文补充 `hypothesis`、`inference` 与 `follow_up`，交代方法假设、部署时的输入和一个可检验的追问。区分作者的观察与编辑推断，关键数字回查相应版本的原表。

研究簇定位至少对照两篇最接近的工作，给出关系和出处。只把同一协议下的数值绘成一组。能找到有解释力的作者实验图时，附图像地址、图号和具体看点。修订或移除图源前检查正式页面。运行 `python3 -B scripts/briefs.py check` 后提交。发布流程会校验记录结构和图表依赖，实验结论由原文复核者负责。

导读中的全文入口在浏览器内连续显示PDF。可滚动至实验页并保存页码笔记；同一浏览器再次打开同一文件可恢复位置。官方PDF无法跨站读取时可打开官方来源或选择已有PDF，本机文件在浏览器内处理。页面使用随站分发的Mozilla PDF.js 5.6.205，所用运行文件与相应许可证在 `vendor/pdfjs-5.6.205.tar.gz` 内。
