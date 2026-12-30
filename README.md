# Awesome Latent Action World Models

[浏览论文网站](https://tianjoker.github.io/awesome-latent-action-world-models/) · [GitHub Stars 榜单](https://tianjoker.github.io/awesome-latent-action-world-models/#/leaderboard) · [推荐论文](https://github.com/Tianjoker/awesome-latent-action-world-models/issues/new)

论文库每日更新Code World Models与空间重建与推理两个专题。三个潜动作专题保留已收录论文与原文导读，暂停更新。

[Code World Models主库](https://tianjoker.github.io/awesome-latent-action-world-models/#/topic/code) 收录由程序维护世界状态并驱动生成式画面的方法。审稿时先找出程序记录的对象与规则，再核实动作或时间如何改变它们，最后追踪生成模型怎样根据执行结果出图。专项评测须检验生成画面是否遵守程序状态，例如物体离开视野后再次出现，位置和外观能否延续。

[CWM相关工作](https://tianjoker.github.io/awesome-latent-action-world-models/#/topic/related) 单独保留纯仿真、游戏开发评测等邻近研究。可从研究专题下拉菜单打开，原链接与收藏继续可用。默认列表、收件箱和榜单只展示主库。

选题参考[代码世界模型目录](https://github.com/kj-chen666/Awesome-Code-World-Models)，交叉核对[可执行世界模型书目](https://github.com/yifliu3/awesome-code-world-models)和[另一份专题索引](https://github.com/FreedomIntelligence/Awesome-Code-World-Model)，以作者公开稿判断。

[空间重建与推理专题](https://tianjoker.github.io/awesome-latent-action-world-models/#/topic/spatial) 从2026年8月1日回查公开视频与多视图研究。「联合方法」从视觉观测建立或提取几何信息，并在同一系统中用它回答空间问题，包括联合训练和外部几何工具两种做法。「单环节方法」聚焦几何重建或空间推理中的一项能力。「专项评测」提供检验这些能力的任务与评分规则，同一篇方法论文也可附此标签。逐篇说明模型能看到哪些帧、如何保存几何信息，以及实验如何检验空间理解。

## 在论文库里选读

[公开首页](https://tianjoker.github.io/awesome-latent-action-world-models/) 打开双栏论文库。左栏按原题和研究问题扫读，也可以搜索作者或机构。选中论文后，右栏在题目下列出作者与署名单位。署名下先读核心方法，了解作者怎样处理输入、哪些步骤决定输出。随后的研究背景从作者引言开头的场景与已有做法讲起，后文沿该篇引言的论证顺序展开。点「读原文引言」可对照原段。读完方法可以继续看相关工作和原文实验。往下可查看训练过程、推理条件和完整实验分析。[打开DexLaWAM笔记](https://tianjoker.github.io/awesome-latent-action-world-models/#/paper/2612.00916)

收件箱从首次访问时的最近一批收录开始。还可以按研究专题筛选，或切回全部论文。

点「留待精读」保存想细看的论文，点「处理完，下一篇」从收件箱移走当前条目，保存的论文仍可在精读清单里找到。收件箱按收录时间累积，隔几天访问也能接着读。较早的工作可以从「全部论文」查找。

个人阅读记录保存在当前浏览器。换设备或清除浏览数据前，可从阅读台设置导出备份，在另一浏览器中恢复。使用 `/` 聚焦搜索，`j` 和 `k` 切换论文，`s` 切换留待精读。

<!-- papers:start -->

### 潜动作世界模型（41）

- 2026-12-17 · [See as I Move, Move as I See: World Modeling with Human Motion](<https://arxiv.org/abs/2612.28024>) · [Project](<https://lgai-research.github.io/SeeMo/>)
- 2026-12-12 · [Hierarchical Reinforcement Learning with Temporally-extended Latent Action World Models](<https://arxiv.org/abs/2612.20272>) · [Code](<https://github.com/DanHrmti/TeLAWM>)
- 2026-12-10 · [Learning Latent Skills for Hierarchical World Models](<https://arxiv.org/abs/2612.16244>)
- 2026-12-09 · [Self-Supervised Camera-Controllable World Models with Latent Transform Attention](<https://arxiv.org/abs/2612.15909>) · [Code](<https://github.com/joon-stack/LTA>) · [Project](<https://joon-stack.github.io/LTA/>)
- 2026-12-08 · [MoBridge: Learning Transferable Latent Actions for Cross-Embodiment World Modeling](<https://arxiv.org/abs/2612.13011>) · [Code](<https://github.com/sagileo/MoBridge>) · [Project](<https://sagileo.github.io/MoBridge/>)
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

### 潜动作表示学习（42）

- 2026-12-22 · [Mira-Action: Canonical Visual Action Maps for Robotic World Models](<https://arxiv.org/abs/2612.36781>) · [Code](<https://github.com/ZeyuanHe/Mira-action>) · [Project](<https://vast-eden.ai/?p=mira-action>)
- 2026-12-21 · [Boosting Compositional Generalization in VLAs with World Understanding from JEPA](<https://arxiv.org/abs/2612.33834>)
- 2026-12-19 · [Ego-LAM: Learning Action-Grounded Latent Actions from Egocentric Human Videos for Robot Manipulation](<https://arxiv.org/abs/2612.32128>)
- 2026-12-17 · [Unsupervised Discovery of Kinematics-Regularized Action Abstractions for Robotic Manipulation](<https://arxiv.org/abs/2612.28315>) · [Project](<https://xiaolanliu.github.io/Discovery-of-Action-Abstraction/>)
- 2026-12-10 · [LAXE: Learning a Unified Latent Action Space across Embodiments](<https://arxiv.org/abs/2612.17745>) · [Code](<https://github.com/facebookresearch/laxe>) · [Project](<https://facebookresearch.github.io/laxe/>)
- 2026-12-03 · [Decodable, Not Transferable: Latent Actions Across Worlds](<https://arxiv.org/abs/2612.06101>) · [Code](<https://github.com/Sland0r/decodable-not-transferable-across-worlds>) · [Project](<https://sland0r.github.io/decodable-not-transferable/>) · [OpenReview](<https://openreview.net/forum?id=xm1HUPnL4w>) · NeurIPS 2026 PTA Workshop 接收
- 2026-12-01 · [Residual Ordered Action Tokenization](<https://arxiv.org/abs/2612.00919>) · [Code](<https://github.com/intcomp/roat>)
- 2026-12-01 · [Pace Motion Your Way: Decoupling Content and Timing in Motion Tokenization](<https://arxiv.org/abs/2612.01596>) · [Project](<https://choiyh592.github.io/KATok/>)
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
- 2026-10-25 · [Scaling Dexterous Manipulation via Action Representation Pretraining](<https://arxiv.org/abs/2610.34453>) · [Project](<https://arpg-project.github.io/>)
- 2026-10-15 · [What Should Robot Policies Learn to Predict? Rethinking Supervision Targets in Vision-Language-Action Learning](<https://arxiv.org/abs/2610.21915>)
- 2026-10-07 · [TERRA: Learning Transportable Latent Actions through Temporal Effect Representation and Relational Alignment](<https://arxiv.org/abs/2610.09509>)
- 2026-10-03 · [ViDAL: A Visual Dynamics-Grounded Action Latent Space for Vision-Language-Action Models](<https://arxiv.org/abs/2610.08150>) · [OpenReview](<https://openreview.net/forum?id=BFHfRuzkh6>)
- 2026-10-03 · [DOLA: Latent Action Representation Learning from Delta Observations](<https://arxiv.org/abs/2612.06391>) · [Project](<https://dola-ssl.github.io/>) · [OpenReview](<https://openreview.net/forum?id=ae5C6HTb8Q>)
- 2026-10-03 · [CLASS: Clustered Latent Actions Separated from Body and Scene for Action Generation](<https://openreview.net/forum?id=dFxJh93AKz>) · 匿名投稿
- 2026-10-03 · [Joint Multi-View Latent Actions for Robust Vision-Language-Action Learning](<https://openreview.net/forum?id=gI40n3fdJ6>) · 匿名投稿
- 2026-10-03 · [Adaptive Long-Horizon Latent Action Model](<https://openreview.net/forum?id=5lMzKrlqSk>) · 已撤回投稿
- 2026-10-03 · [DivLAM: Latent Action Discovery in World Models through Demonstrator Diversity](<https://openreview.net/forum?id=Y5QfeiFBvu>) · 已撤回投稿
- 2026-10-03 · [LA-Control: A Control-Oriented Latent Action Model for Autonomous Driving](<https://openreview.net/forum?id=0DG07qsmPs>) · 已撤回投稿
- 2026-09-27 · [TT-VidT: Decoupling the Temporal Axis for Efficient Motion-Centric Video Pretraining](<https://arxiv.org/abs/2609.33419>) · [Code](<https://github.com/KohakuBlueleaf/TTVidT>) · [Project](<https://kohakublueleaf.github.io/TTVidT/>) · NeurIPS 2026 接收
- 2026-09-25 · [StaDy: Factorizing the World into Static and Dynamic via Likelihood Matching](<https://arxiv.org/abs/2612.07632>) · [Code](<https://github.com/CompVis/StaDy>) · [Project](<https://compvis.github.io/StaDy/>) · [OpenReview](<https://openreview.net/forum?id=qBH3DcGnNL>) · NeurIPS 2026 接收
- 2026-09-24 · [BeyondRetarget: Learning Executable Humanoid Motions Directly from Monocular Video](<https://arxiv.org/abs/2609.29850>)
- 2026-09-20 · [Algebraic Consistency Alone Does Not Certify Temporal Structure in Latent Action Models](<https://arxiv.org/abs/2609.23478>)
- 2026-09-18 · [GALA: Geometry-Aware Latent Action Modeling for Vision-Language-Action Model Pretraining across Embodiments](<https://arxiv.org/abs/2609.21948>) · [Code](<https://github.com/PuzhenYuan/GALA>) · [Project](<https://puzhenyuan.github.io/GALA-website/>)
- 2026-09-17 · [Improving Cross-embodiment Transfer in Latent Action Models with Action-Similarity Supervision](<https://arxiv.org/abs/2609.19846>)
- 2026-09-15 · [GeoLAM: Learning Geometry-Grounded Latent Actions from Unlabeled Human Videos](<https://arxiv.org/abs/2609.17099>)
- 2026-09-14 · [Reconstructing Is Not Acting: Action-Centric Latent Dynamics Modeling](<https://arxiv.org/abs/2609.15189>) · [Code](<https://github.com/DingjieFu/ACT-LAM>)
- 2026-09-14 · [MoVT: Video-Augmented Motion Tokenizer for Text-to-Motion Generation](<https://arxiv.org/abs/2609.14965>)
- 2026-08-20 · [What Matters for Latent Actions in Robot Learning](<https://arxiv.org/abs/2608.19613>) · [Code](<https://github.com/XizoB/What-Matters-for-Latent-Actions-in-Robot-Learning>)
- 2026-08-10 · [GDLAM: Group-Disentangled Latent Action Model for Highly Disentangled Embodied Pretraining](<https://arxiv.org/abs/2609.26118>)
- 2025-05-08 · [CLAM: Continuous Latent Action Models for Robot Learning from Unlabeled Demonstrations](<https://arxiv.org/abs/2505.04999>) · [Code](<https://github.com/clamrobot/clam>) · [Project](<https://clamrobot.github.io/>)
- 2025-02-01 · [Latent Action Learning Requires Supervision in the Presence of Distractors](<https://arxiv.org/abs/2502.00379>) · [Code](<https://github.com/dunnolab/laom>) · [Project](<https://laom.dunnolab.ai/>)

### 潜动作策略与控制（74）

- 2026-12-21 · [MirrorMan: Closing the Loop from Monocular Video to Real-Time Humanoid Imitation](<https://arxiv.org/abs/2612.34555>) · [Code](<https://github.com/YeeLou/MirrorMan>) · [Project](<https://yeelou.github.io/MirrorMan-web/>)
- 2026-12-16 · [EffectVLA: Grounding Action Representations through Effect Prediction](<https://arxiv.org/abs/2612.25986>)
- 2026-12-15 · [From States to Transitions: Revisiting Representation Alignment in World-Action Models](<https://arxiv.org/abs/2612.24271>)
- 2026-12-15 · [Learning Motion Priors for Robust Human-Like Path-Conditioned Humanoid Whole-Body Control](<https://arxiv.org/abs/2612.24638>)
- 2026-12-14 · [ScaleMore: Scaling Object Motion Representations for Robotic Manipulation](<https://arxiv.org/abs/2612.22658>) · [Project](<https://vlar-group.github.io/ScaleMore.html>)
- 2026-12-13 · [I-WAM: Data-Efficient In-Context Learning from Human Videos with Supervised Interaction Tokens](<https://arxiv.org/abs/2612.21000>) · [Code](<https://github.com/primorLee/I-WAM>) · [Project](<https://primorlee.github.io/I-WAM/>)
- 2026-12-11 · [A Generalist via Latent Actions for Real-World Robot Manipulation](<https://arxiv.org/abs/2612.18079>) · [Project](<https://lgai-research.github.io/GLA/>)
- 2026-12-11 · [Visual Thought Action Model: Grounding Video Foundation Models for Generalizable Robot Manipulation](<https://arxiv.org/abs/2612.19032>) · [Project](<https://visual-thought-action-model.github.io/>)
- 2026-12-10 · [MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos](<https://arxiv.org/abs/2612.16918>) · [Code](<https://github.com/Weiyu0726/MiDiVLA>) · [Project](<https://weiyu0726.github.io/midivla/>)
- 2026-12-10 · [Think Like Doctor Strange: Marginalizing over Imagined Futures in Latent World-Action Models](<https://arxiv.org/abs/2612.16972>)
- 2026-12-10 · [MIRACLE: A Benchmark for Robot Imitation from Actionless Demonstrations under Embodiment Shift](<https://arxiv.org/abs/2612.16936>) · [Code](<https://github.com/Alonso94/MIRACLE>)
- 2026-12-07 · [WE-Dream: Generalizable Humanoid World-Action Models with Latent-Action Pretraining and Routed Attention](<https://arxiv.org/abs/2612.10741>) · [Code](<https://github.com/YueWangWE/WE-Dream>) · [Project](<https://yuewangwe.github.io/WE-Dream/>)
- 2026-12-06 · [ConAct: Contact as Action for Multi-Fingered Robot Hand Policies from Human Videos](<https://arxiv.org/abs/2612.09925>) · [Project](<https://beomjun02.github.io/conact>)
- 2026-12-04 · [$Φ$-WAM: A Latent World Action Model Conditioned on Control-Relevant Transitions for Vision-Language Manipulation](<https://arxiv.org/abs/2612.06836>) · [Code](<https://github.com/xieshuaiyang02/Phi-WAM>) · [Project](<https://phi-wam.netlify.app/>)
- 2026-12-04 · [TempoLAM: Stable Event Content and Adaptive Temporal Alignment for Long-Horizon Manipulation](<https://arxiv.org/abs/2612.07906>)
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
- 2026-11-19 · [Learning to Move from and for Manipulation Policies: Spatializing Latent Action Representations for Goal-Pose-Free Mobile Manipulation](<https://arxiv.org/abs/2611.25366>) · [Code](<https://github.com/zsiyuan-eng/M4M>) · [Project](<https://zsiyuan-eng.github.io/M4M/>)
- 2026-11-18 · [DiWALI: Diffusion Policy Learning in World Models via Latent Action Inference from Human and Robot Play](<https://arxiv.org/abs/2611.24836>) · [Code](<https://github.com/robot-learning-freiburg/diwali>) · [Project](<https://diwali.cs.uni-freiburg.de/>)
- 2026-11-03 · [FloMo: 3D Scene Flow as a World Action Model Intermediate for Learning from Human Video](<https://arxiv.org/abs/2611.05062>)
- 2026-11-02 · [Gnomon4D: Learning Where and When to Focus for Geometric Motion-Grounded World-Action Modeling](<https://arxiv.org/abs/2611.02474>) · [Project](<https://droliven.github.io/Gnomon4D>)
- 2026-10-29 · [Amortizing Both Levels of Hierarchical JEPA Planning with Learned Macro-Action Proposals and Action Decoders](<https://arxiv.org/abs/2612.27272>)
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
- 2026-10-13 · [ILA: Interaction Latents as Actions for Contact-Rich Manipulation](<https://arxiv.org/abs/2610.18855>) · [Project](<https://mrsecant.github.io/ILA/>)
- 2026-10-09 · [LAPT-Scale: Scaling Embodied Policies with Latent Action Pre-Training on Human Videos](<https://arxiv.org/abs/2610.13732>)
- 2026-10-03 · [UniLAP: A Unified Latent Action Policy for Cross-Embodiment Manipulation](<https://arxiv.org/abs/2610.16969>) · [OpenReview](<https://openreview.net/forum?id=PaWTanwG91>)
- 2026-10-03 · [Latent Action Policies from Suboptimal Data](<https://arxiv.org/abs/2611.24482>) · [OpenReview](<https://openreview.net/forum?id=Xci7UXKyyc>)
- 2026-10-03 · [RoboAct-WorldVLA: Reinforcing Action Generation with a Latent Action-Understanding World Model](<https://arxiv.org/abs/2612.12818>) · [OpenReview](<https://openreview.net/forum?id=wxPDLIoEfR>) · OpenReview投稿已撤回 · arXiv公开稿
- 2026-10-03 · [LaRA-WM: Test-Time Latent Action Refinement for Robotic Manipulation in Dynamic Environments](<https://openreview.net/forum?id=iNlg4MIed8>) · 已撤回投稿
- 2026-10-03 · [SphLA: Spherical Latent Action Flow Matching for Humanoid Whole-Body Control](<https://openreview.net/forum?id=tlx2Fgld7U>) · 匿名投稿
- 2026-10-03 · [Close encounters: decentralized multi-agent policy learning for contact-rich embodied interaction](<https://arxiv.org/abs/2612.37736>) · [Code](<https://github.com/robincourant/close-encounters>) · [Project](<https://www.lix.polytechnique.fr/vista/projects/2026_closeencounters_courant/>) · [OpenReview](<https://openreview.net/forum?id=52bTJnvko2>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-02 · [World Action Learning via Interaction-Centric Spectral Latent Guidance](<https://arxiv.org/abs/2610.03607>) · [Code](<https://github.com/MIKUZ12/WING_code>) · [Project](<https://mikuz12.github.io/wing/>)
- 2026-10-02 · [Native Action-Prior Learning from Videos for World Action Models](<https://arxiv.org/abs/2610.03391>) · [Project](<https://zhaochongan.github.io/projects/NAVA-WAM/>) · [OpenReview](<https://openreview.net/forum?id=iXRlVykyko>) · OpenReview投稿已撤回 · arXiv公开稿
- 2026-10-01 · [ATI-VLA: Action-Centric Predictive Vision-Language-Action Models via Actionable Alignment Then Adaptive Injection](<https://arxiv.org/abs/2610.01741>)
- 2026-09-29 · [EgoAlign: Bridging the Human-Humanoid Gap for Long-Range Loco-Manipulation](<https://arxiv.org/abs/2609.38046>) · [Code](<https://github.com/LambdaHumanoid/EgoAlign>) · [Project](<https://lambdahumanoid.github.io/EgoAlign/>)
- 2026-09-23 · [Less Language, More Latents: Annotation-Efficient VLAs for Driving](<https://arxiv.org/abs/2609.27747>)
- 2026-09-16 · [UMI-Bridge: Action-Anchored Latent Alignment across Human and Robot Manipulation Data](<https://arxiv.org/abs/2609.18232>)
- 2026-09-14 · [WLA$^3$: World Latent Action Modeling for Semantics, Dynamics, and Kinematics](<https://arxiv.org/abs/2609.15870>) · [Project](<https://wla-3.github.io/>)
- 2026-09-12 · [GeomVLA: Unifying Scene, Motion, and Action in 3D](<https://arxiv.org/abs/2609.13812>)
- 2026-09-04 · [ELA: End-to-End Latent Action Policy Learning from Video Demonstrations](<https://arxiv.org/abs/2611.05571>) · [Project](<https://end2end-latent-action.github.io/>) · [OpenReview](<https://openreview.net/forum?id=iy5oCeLdEF>)
- 2026-09-04 · [Playing Soccer Like Humans Do: Learning Versatile and Agile Humanoid Soccer via Latent Motion Priors](<https://arxiv.org/abs/2611.06564>) · [Project](<https://soccerbot-humanoid.github.io/>) · [OpenReview](<https://openreview.net/forum?id=XnyoJXimAK>)
- 2026-09-04 · [Humanoid Badminton: Learning Dynamic Racket Skills from Limited Human Motion Data](<https://arxiv.org/abs/2609.31840>) · [Project](<https://sunlight02.github.io/humanoid-badminton/>) · [OpenReview](<https://openreview.net/forum?id=hFLtQusqPy>)
- 2026-08-30 · [AcrossWAM1.0:A Modular Latent World-Action Stack for Compact Robot Policies](<https://arxiv.org/abs/2608.29937>) · [OpenReview](<https://openreview.net/forum?id=4nBhL538uK>) · ICLR 2027初审拒稿 · arXiv公开稿
- 2026-08-25 · [Latent Action as Intention Enables Efficient Future Imagination for World Action Models](<https://arxiv.org/abs/2608.24882>) · [Code](<https://github.com/getterupper/LAWA>)
- 2026-08-23 · [LD4WAM: Learning Latent Dynamics from Human Videos for World Action Models](<https://arxiv.org/abs/2608.22403>)
- 2026-08-12 · [Foresight Without Seeing: Latent Futures for World Action Models](<https://arxiv.org/abs/2608.11605>)
- 2026-08-11 · [BooST: Bridging Semantics and Motions for Efficient Skill Transfer](<https://arxiv.org/abs/2608.10600>)
- 2026-08-07 · [GWM-VLA: Geometry-Aware Latent World Modeling for Vision-Language-Action Learning](<https://arxiv.org/abs/2608.07619>) · [OpenReview](<https://openreview.net/forum?id=Ira9Ki6nJG>) · ICLR 2027公开投稿 · arXiv公开稿
- 2026-08-06 · [JoyAI-RA 0.5: Scaling Robot Manipulation Learning via Dual Action Alignment](<https://arxiv.org/abs/2608.05674>) · [Project](<https://joyai-ra-05.github.io/>)
- 2025-12-10 · [Latent Action World Models for Control with Unlabeled Trajectories](<https://arxiv.org/abs/2512.10016>)
- 2024-12-05 · [Moto: Latent Motion Token as the Bridging Language for Learning Robot Manipulation from Videos](<https://arxiv.org/abs/2412.04445>) · [Code](<https://github.com/TencentARC/Moto>) · [Project](<https://chenyi99.github.io/moto/>)
- 2024-10-15 · [Latent Action Pretraining from Videos](<https://arxiv.org/abs/2410.11758>) · [Code](<https://github.com/LatentActionPretraining/LAPA>) · [Project](<https://latentactionpretraining.github.io/>)
- 2023-12-17 · [Learning to Act without Actions](<https://arxiv.org/abs/2312.10812>) · [Code](<https://github.com/schmidtdominik/LAPO>)
- 2018-05-21 · [Imitating Latent Policies from Observation](<https://arxiv.org/abs/1805.07914>) · [Code](<https://github.com/ashedwards/ILPO>)

### Code World Models（92）

- 2026-12-29 · [Compile, Don&#x27;t Render: Direct Code-to-Video Generation Without 3D Proxy](<https://arxiv.org/abs/2612.45812>)
- 2026-12-28 · [CodeWorld-Bench: Evaluating Code-to-Video Pipelines from Scene Construction to Video Synthesis](<https://arxiv.org/abs/2612.45348>) · [Code](<https://github.com/YiMu-VidGen/CodeWorld-Bench>) · [Project](<https://yimu-vidgen.github.io/CodeWorld-Bench/>)
- 2026-12-28 · [CodeVFX: Programmable Proxies for Controllable and Editable Visual Effects](<https://arxiv.org/abs/2612.44984>)
- 2026-12-28 · [Reelvolve: Recursively Self-Evolving Code-Video Agents](<https://arxiv.org/abs/2612.45391>) · [Code](<https://github.com/merrick-lei/reelvolve>) · [Project](<https://reelvolve.github.io/>)
- 2026-12-28 · [Evo4D: Agentic Evolution of Seen &amp; Unseen 4D Worlds for Video Generation](<https://arxiv.org/abs/2612.45392>) · [Project](<https://jzr99.github.io/Evo4D/>)
- 2026-12-26 · [Beyond Code or Pixels: Spatiotemporal Orchestration for Controllable Long-Form Video Generation](<https://arxiv.org/abs/2612.42579>)
- 2026-12-25 · [ProxyAnything: Scalable Video-to-Proxy Synthesis for Code World Models](<https://arxiv.org/abs/2612.42000>) · [Project](<https://wangpuyi.github.io/ProxyAnything-page/>)
- 2026-12-25 · [Code2World2Action: Code-Guided World Action Models](<https://arxiv.org/abs/2612.42338>) · [Code](<https://github.com/BWR-hhh/Coding-WAM>) · [Project](<https://bwr-hhh.github.io/Coding-WAM/>)
- 2026-12-24 · [World2Code: Rethinking the Role of Video Diffusion in Code World Models](<https://arxiv.org/abs/2612.41084>) · [Project](<https://kevinwang363.github.io/World2Code/>)
- 2026-12-24 · [MoRA-World: A World Robots Can Practice In](<https://arxiv.org/abs/2612.40964>) · [Code](<https://github.com/morphi-ai/MoRA-World>) · [Project](<https://morphi-ai.github.io/world-engine/>)
- 2026-12-24 · [WorldGPT: Geometry-Grounded Video Synthesis with Revisit Consistency and Input Fidelity](<https://arxiv.org/abs/2612.41293>)
- 2026-12-23 · [Video Editing is a Coding Problem: Editing Videos via 3D Scene Programs](<https://arxiv.org/abs/2612.39604>) · [Code](<https://github.com/nagara214/video-editing-as-coding>) · [Project](<https://nagara214.github.io/video-editing-as-coding/>)
- 2026-12-22 · [Code as Memory: Succinct World Modeling for Long-Horizon Video Generation](<https://arxiv.org/abs/2612.36366>)
- 2026-12-22 · [VoxWM: A Self-Evolving Voxel World Model](<https://arxiv.org/abs/2612.37697>)
- 2026-12-21 · [CoSiT: Construct, Simulate, and Transfer for Real-to-Sim-to-Real Robot Manipulation](<https://arxiv.org/abs/2612.34071>) · [Project](<https://cyw-3d.github.io/projects/CoSiT/>)
- 2026-12-16 · [AuraWorld: An Agent Harness for Self-Evolving Code to World](<https://arxiv.org/abs/2612.26709>) · [Code](<https://github.com/NoizAI/AuraWorld>) · [Project](<https://auraworld-project.github.io/>)
- 2026-12-16 · [WorldMax: Agentic Long Video Generation from a Code World](<https://arxiv.org/abs/2612.25832>) · [Code](<https://github.com/jankinf/WorldMax>)
- 2026-12-15 · [CSVR: Code as a World Simulator, Video Models as Real-Time Renderers](<https://arxiv.org/abs/2612.25010>) · [Code](<https://github.com/yisuanwang/CSVR>) · [Project](<https://yisuanwang.github.io/CSVR>)
- 2026-12-15 · [Film World Model: Films as Observations of Executable Worlds](<https://arxiv.org/abs/2612.24488>) · [Project](<https://filmworldmodel.github.io>)
- 2026-12-15 · [Agentic Programming of Articulated Motion for Video Authoring and Editing](<https://arxiv.org/abs/2612.25288>) · [Project](<https://maxwelljon.es/agentic-motion/>)
- 2026-12-14 · [Just-in-Time Worlds: An Agentic World Model That Grows Where You Go](<https://arxiv.org/abs/2612.22951>) · [Code](<https://github.com/TencentARC/JiT-World>) · [Project](<https://volcverse.github.io/JiT-World/>)
- 2026-12-14 · [HiDream Video: Advancing Physical and Causal Intelligence from Native Generation to Agentic, Programmable, and Interactive Worlds](<https://arxiv.org/abs/2612.22396>)
- 2026-12-13 · [EvolveWM: Sustaining Continuous World State Evolution in World Models](<https://arxiv.org/abs/2612.20739>) · [Project](<https://sanity2023.github.io/EvolveWM_Webpage/>)
- 2026-12-10 · [DriveVerse: Agentic Driving World Modeling for Generation, Simulation and Evaluation](<https://arxiv.org/abs/2612.17071>) · [Code](<https://github.com/young-tianyi/driveverse>) · [Project](<https://young-tianyi.github.io/driveverse/>)
- 2026-12-09 · [WorldScape 3.0: Reality-Grounded Agentic World Models for Open-Ended Interaction](<https://arxiv.org/abs/2612.15307>)
- 2026-12-08 · [WorldRehearsal: A Training-Free Agent System for Control and Memory in Video World Models](<https://arxiv.org/abs/2612.13168>) · [Code](<https://github.com/byb-eng/WorldRehearsal>) · [Project](<https://worldrehearsal.github.io/>)
- 2026-12-08 · [Program2Video: Visual Programs as a Unified Vocabulary for Controllable Video Generation](<https://arxiv.org/abs/2612.13678>) · [Project](<https://program2video.github.io/>)
- 2026-12-07 · [From Editable Task Rules to Robot Videos: A Spatiotemporal Code World Model](<https://arxiv.org/abs/2612.10326>) · [Code](<https://github.com/AricLau07/ST-CWM-A-Spatiotemporal-Code-World-Mode>) · [Project](<https://ariclau07.github.io/ST-CWM/>)
- 2026-12-07 · [Seoul Drive Model: Turning Real-World Streets into Programmable Driving Worlds](<https://arxiv.org/abs/2612.11222>) · [Project](<https://seoul-drive-model.github.io/>)
- 2026-12-06 · [Learning to Intervene: Execution-Grounded Policies for Counterfactual Traffic Video Editing](<https://arxiv.org/abs/2612.10094>)
- 2026-12-04 · [Code-As-Policy Towards Agentic Generative Intelligence](<https://arxiv.org/abs/2612.06940>)
- 2026-12-04 · [CodeV: Taming Video Generation via Agentic Coding](<https://arxiv.org/abs/2612.07890>) · [Code](<https://github.com/robingg1/CodeV>) · [Project](<https://codev-project.github.io/>)
- 2026-12-04 · [Being Before Seeing: Persistent Video Worlds on Geometric Scaffolds](<https://arxiv.org/abs/2612.07009>) · [Project](<https://yihua7.github.io/OnTo-website/>)
- 2026-12-03 · [Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming](<https://arxiv.org/abs/2612.05429>) · [Code](<https://github.com/shengshu-ai/Vidu-S3>) · [Project](<https://vidu.com/vidu-stream>)
- 2026-12-03 · [MemCWM: Memory for Revisits in Code World Models](<https://arxiv.org/abs/2612.06486>) · [Code](<https://github.com/leduy99/MemCWM>) · [Project](<https://leduy99.github.io/MemCWM/>)
- 2026-12-03 · [InterPlay: Bridging Physical Simulation and Flexible Video Generation](<https://arxiv.org/abs/2612.05419>) · [Project](<https://genintel.github.io/InterPlay/>)
- 2026-12-02 · [DriveBlox: Driving Video Generation from Code-Defined Blocks World with Instance-Level Memory](<https://arxiv.org/abs/2612.04169>) · [Project](<https://minseop-kwak.github.io/DriveBlox/>)
- 2026-12-02 · [CS:WM: A Coactive Code World Model for Multi-Agent Environments](<https://arxiv.org/abs/2612.08155>)
- 2026-12-02 · [Simulate, Render, Measure: A Video Generation Agent That Measures Its Own Physics](<https://arxiv.org/abs/2612.03471>) · [Code](<https://github.com/LiXin97/PhysVideo>) · [Project](<https://lixin.ai/PhysVideo/>)
- 2026-12-02 · [UnboundRun: Real-Time Endless Parkour Worlds with 3D Visibility-Guided Memory](<https://arxiv.org/abs/2612.02942>) · [Code](<https://github.com/YeyingLab/UnboundRun>) · [Project](<https://yeyinglab.github.io/UnboundRun/>)
- 2026-12-01 · [PrevisWorld: Benchmarking Agentic Video Creation through Multi-Level 3D Previsualization](<https://arxiv.org/abs/2612.02018>) · [Code](<https://github.com/PrevisWorld/PrevisWorld>) · [Project](<https://previsworld.github.io/>)
- 2026-12-01 · [FastCWM: Streaming Code World Models That Learn from Their Own Renders](<https://arxiv.org/abs/2612.01144>) · [Code](<https://github.com/TingtingLiao/streaming-code-world-model>)
- 2026-12-01 · [DominoPlanner: Making Physical Dynamics Programmable in Video Generation](<https://arxiv.org/abs/2612.02403>) · [Code](<https://github.com/inFaaa/DominoPlanner>) · [Project](<https://infaaa.github.io/DominoPlanner>)
- 2026-12-01 · [WorldLifter: Photorealistic, Controllable, and Physics-Grounded Scene Generation from a Single Image](<https://arxiv.org/abs/2612.00969>)
- 2026-11-30 · [Navigation Code World Model: Decoupling Semantic Path Planning from Visual Rendering](<https://arxiv.org/abs/2611.41729>) · [Code](<https://github.com/chenhongjin811/NavCWM-Code>) · [Project](<https://chenhongjin811.github.io/NavCWM/>)
- 2026-11-30 · [StateStream: Agentic World-State Reasoning and Control for Interactive Long Video Generation](<https://arxiv.org/abs/2611.40451>) · [Code](<https://github.com/Colezwhy/StateStream>) · [Project](<https://colezwhy.github.io/statestream-page/>)
- 2026-11-30 · [ClayBench: Evaluating Text-to-Clay-to-Video Generation](<https://arxiv.org/abs/2611.40848>) · [Project](<https://mrakas.github.io/claybench/>)
- 2026-11-30 · [Proxy2Policy: From a Single Image to Robot Policies via a Proxy Scene](<https://arxiv.org/abs/2612.00289>)
- 2026-11-29 · [CineCoder: Training Visual Coding Agents via Agentic RL for Consistent Multi-Shot Video Generation](<https://arxiv.org/abs/2611.39699>)
- 2026-11-27 · [VideoRSI: Verifiable Self-Improvement for Code-to-Video Generation](<https://arxiv.org/abs/2611.38151>) · [Code](<https://github.com/Steller-Chen/VideoRSI-code>) · [Project](<https://steller-chen.github.io/VideoRSI/>)
- 2026-11-27 · [Mundo: Towards Customizable World Models](<https://arxiv.org/abs/2611.37932>) · [Code](<https://github.com/Luo-Yihang/Mundo>) · [Project](<https://mundo-world-model.github.io/>)
- 2026-11-27 · [MemoRenderer: Code-Driven Generative World Rendering with Geometry-Aligned Memory](<https://arxiv.org/abs/2611.37359>) · [Project](<https://dantargaryen.github.io/memorenderer-project-page/>)
- 2026-11-26 · [MaLiang: Painting Playable Game Worlds from Numbers](<https://arxiv.org/abs/2611.35782>) · [Code](<https://github.com/YeyingLab/MaLiang>) · [Project](<https://yeyinglab.github.io/MaLiang/>)
- 2026-11-25 · [DemoFoundry: Toward Scalable Photorealistic Robot Data with Coding Agents and Generative Rendering](<https://arxiv.org/abs/2611.34671>) · [Code](<https://github.com/RobbinW/DemoFoundry>) · [Project](<https://robbinw.github.io/DemoFoundry-Web/>)
- 2026-11-25 · [Toward Social World Models: Emergent Stories and Playable Cinematic Worlds](<https://arxiv.org/abs/2611.35062>) · [Project](<https://research.zoooo.ai/Zoooo-WM>)
- 2026-11-24 · [A Mesh to Remember: Persistent Appearance for Interactive Video Worlds](<https://arxiv.org/abs/2611.32445>) · [Project](<https://research.nvidia.com/labs/sil/projects/m2r/>)
- 2026-11-24 · [PhysMend: Verification-Guided Program Refinement for Physics-Aware Video Generation](<https://arxiv.org/abs/2611.32821>)
- 2026-11-24 · [Simulator-as-Proxy World Model for Robot Manipulation](<https://arxiv.org/abs/2611.32786>) · [Code](<https://github.com/TingtingLiao/SimPWM>)
- 2026-11-24 · [PlayRender: Streaming Neural Rendering for Interactive Worlds](<https://arxiv.org/abs/2611.38025>)
- 2026-11-21 · [Eidetic Code World Model](<https://arxiv.org/abs/2611.28878>) · [Project](<https://gabrielinger.github.io/Eidetic-Code-World-Model/>)
- 2026-11-20 · [Zing-1.0: A Playable World System Built on Controllable Rendering](<https://arxiv.org/abs/2611.27336>)
- 2026-11-19 · [ContextRenderer: Dynamic-Context Video Generation for Interactive Game Worlds](<https://arxiv.org/abs/2611.25838>) · [Code](<https://github.com/Rainzor/ContextRenderer>) · [Project](<https://rainzor.github.io/contextrenderer/>)
- 2026-11-18 · [WorldRuler: Interactive World Modeling under Configurable Rules](<https://arxiv.org/abs/2611.24869>) · [Project](<https://alaya-lab.github.io/WorldRuler>)
- 2026-11-17 · [Code World Model 2.0: Towards Infinite Controllable Video Generation](<https://arxiv.org/abs/2611.22925>) · [Code](<https://github.com/inclusionAI/CodeWorldModel>)
- 2026-11-14 · [GameWM: Toward Next-Generation Video Games with Interaction-Centric World Models](<https://arxiv.org/abs/2611.19247>) · [Code](<https://github.com/hebing-sjtu/GameWM>) · [Project](<https://game-world-model.github.io/>)
- 2026-11-12 · [WorldDraft: If Code Builds the World, Can Video Models Just Render It?](<https://arxiv.org/abs/2611.16217>) · [Code](<https://github.com/KevinHuge/WorldDraft>) · [Project](<https://haroldchen19.github.io/WorldDraft-site/>)
- 2026-11-12 · [BWM-Forge: Agentic World Programming for Embodied Intelligence](<https://arxiv.org/abs/2611.16221>) · [Code](<https://github.com/Lcixs/BWM-Forge>) · [Project](<https://bwm-forge.github.io/>)
- 2026-11-11 · [CoCode-World: Shared 3D Proxy Representation for Multi-Player World Models](<https://arxiv.org/abs/2611.15602>) · [Project](<https://iapple233.github.io/CCW/>)
- 2026-11-06 · [Video-Coder: Reinforcing Agentic Coding for Video Generation](<https://arxiv.org/abs/2611.09894>) · [Code](<https://github.com/CYWang735/Video-Coder>)
- 2026-11-04 · [Interactive World Simulation with Cosmos for Physical AI](<https://arxiv.org/abs/2611.06627>) · [Code](<https://github.com/NVIDIA/cosmos-framework>) · [Project](<https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/>)
- 2026-10-29 · [Wizard: Manipulate Any World in Real Time via Agentic Control](<https://arxiv.org/abs/2610.40339>) · [Code](<https://github.com/YeyingLab/Wizard>) · [Project](<https://wyzardwu.github.io/wizard/>)
- 2026-10-29 · [Fight World Model: Customizable Combat through Visual Interaction Proxies](<https://arxiv.org/abs/2610.40607>) · [Project](<https://fight-world-model.github.io/>)
- 2026-10-26 · [BoxWorld: Let World Engines Control and Video Generators Render](<https://arxiv.org/abs/2610.36371>) · [Project](<https://boxworld-web.github.io>)
- 2026-10-20 · [Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds](<https://arxiv.org/abs/2610.27999>) · [Code](<https://github.com/SkyworkAI/Matrix-Game>) · [Project](<https://matrix-game-v4-0.github.io/page/>)
- 2026-10-19 · [State World Models: Execute the Rules, Generate the Pixels](<https://arxiv.org/abs/2610.26811>) · [Code](<https://github.com/Zhangyr2022/StateWorldModel>) · [Project](<https://ivg-yanranzhang.github.io/StateWorldModel/>)
- 2026-10-19 · [EdenLive: Real-Time Generative Rendering from Any Visual Reference](<https://arxiv.org/abs/2612.11880>) · [Code](<https://github.com/VAST-AI-Research/EdenLive>) · [Project](<https://vast-eden.ai/?p=edenlive>)
- 2026-10-15 · [Mallea: Building, Steering, and Memorizing Worlds with Coding Agent](<https://arxiv.org/abs/2610.21283>) · [Project](<https://lxycopper.github.io/Mallea>)
- 2026-10-14 · [Generative World Simulation with DAO and JING](<https://arxiv.org/abs/2610.19726>) · [Project](<https://xgenlabs.ai/research/generative-world-simulation>)
- 2026-10-13 · [From Pixels to Executable Physics: Behavior-Grounded World Models for Embodied Action Consequence Prediction](<https://arxiv.org/abs/2610.17630>)
- 2026-10-09 · [Code Video Model](<https://code-video-model.github.io/>) · [Code](<https://github.com/code-video-model/CodeVideoModel>)
- 2026-10-08 · [AgentGarten: Code Worlds for Evolving Agents](<https://arxiv.org/abs/2610.12374>) · [Code](<https://github.com/MirroS-Lab/AgentGarten>) · [Project](<https://mirros-lab.github.io/agent-garten>)
- 2026-10-08 · [StreamRender-H3: Interactive Coding Worlds with Real-time Streaming Diffusion Render](<https://arxiv.org/abs/2612.39090>) · [Code](<https://github.com/NVlabs/Sana>) · [Project](<https://nvlabs.github.io/Sana/Sol-Engine/StreamRender-H3/>)
- 2026-10-07 · [RoboRender: Robot-Oriented Video Generation for Visual Sim-to-Real Transfer](<https://arxiv.org/abs/2610.09254>) · [Code](<https://github.com/robo-render/RoboRender-Video-Model>) · [Project](<https://robo-render.github.io/>) · [OpenReview](<https://openreview.net/forum?id=xxVgTVAjnv>) · CoRL 2026 Workshop SimBench2Real · TAG 2026 Poster
- 2026-10-06 · [RenderBench: Benchmarking Render-to-Real Video Transfer with Editable Scene Reconstructions](<https://arxiv.org/abs/2610.08684>)
- 2026-10-03 · [World Before Pixels: Agentic Physical Simulation for Text-to-Video Synthesis](<https://arxiv.org/abs/2612.37228>) · [Project](<https://generative-physics.github.io/world-before-pixels/>) · [OpenReview](<https://openreview.net/forum?id=p9iUCwQasD>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-01 · [PROWBench: Do Video Models Render What the Program Specifies?](<https://arxiv.org/abs/2610.02205>) · [Code](<https://github.com/alaya-lab/PROWBench>)
- 2026-10-01 · [Oneira: From Open-Ended Generation to Open-World Interaction in Video World Models](<https://arxiv.org/abs/2610.01614>) · [Code](<https://github.com/Madaoer/Oneira>) · [Project](<https://madaoer.github.io/projects/oneira/>)
- 2026-09-22 · [GameDirector: Decoupling Gameplay Logic from Rendering for Player-Configurable Game World Models](<https://arxiv.org/abs/2609.25652>) · [Code](<https://github.com/Jimntu/GameDirector_code>) · [Project](<https://jimntu.github.io/gamedirector/>)
- 2026-09-22 · [Code Plans, Diffusion Renders: Open-Ended Generative World Modeling](<https://arxiv.org/abs/2609.26458>) · [Code](<https://github.com/BecauseImBatman0/CoDeR>) · [Project](<https://becauseimbatman0.github.io/CoDeR>) · [OpenReview](<https://openreview.net/forum?id=im5vpNvaeG>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-09-09 · [Programmable World Model](<https://arxiv.org/abs/2609.10540>) · [Project](<https://alaya-lab.github.io/pwm>)
- 2026-08-27 · [Magpie: Real-Time World Renderer for Interactive Games](<https://arxiv.org/abs/2608.27168>)
- 2026-08-26 · [Code World Model: Coding Agent as World Brain](<https://arxiv.org/abs/2608.25927>) · [Code](<https://github.com/buaacyw/code-world-model>) · [Project](<https://buaacyw.github.io/cwm/>)

### 空间重建与推理（337）

- 2026-12-28 · [CRISP-SLAM: Calibration-Free Rotation-Consistent Feed-Forward-Guided Monocular SLAM for Kilometer-Scale Driving](<https://arxiv.org/abs/2612.44390>)
- 2026-12-28 · [T3ssera: Generative Low-Poly Semantic Scene Reconstruction from Images](<https://arxiv.org/abs/2612.45052>) · [Project](<https://pfnet-research.github.io/t3ssera/>)
- 2026-12-28 · [VAMANA4D: Compact 4D Gaussian Splatting from Casual Videos](<https://arxiv.org/abs/2612.45341>) · [Project](<https://vamana4d.github.io/>)
- 2026-12-28 · [Help or Hinder? View Preselection in VLM-Based Zero-Shot 3D Grounding](<https://arxiv.org/abs/2612.44750>) · [Project](<https://github.com/WentingXu3o3/OTG>)
- 2026-12-27 · [Structure-Constrained Low-Rank Temporal Modeling for Efficient 4D Reconstruction](<https://arxiv.org/abs/2612.43412>) · [Code](<https://github.com/LEO690201/SCLR>) · [Project](<https://leo690201.github.io/SCLR>)
- 2026-12-27 · [Video Diffusion Models as Critics: Learning 3D Hand Reconstruction from Unlabeled Video](<https://arxiv.org/abs/2612.43640>) · [Code](<https://github.com/ZhexinLiang/CriticHand>) · [Project](<https://zhexinliang.github.io/CriticHand_page/>)
- 2026-12-27 · [Human-Scene Graph: Agentic Body-Aware Spatial Reasoning](<https://arxiv.org/abs/2612.43410>) · [Project](<https://mirapurkrabek.github.io/human-scene-graph/>)
- 2026-12-27 · [VILM: Voxel-Indexed Latent Memory for Video World Models](<https://arxiv.org/abs/2612.43557>)
- 2026-12-27 · [Use Multi-Eyes: Enhancing Video Large Language Models for Multi-View Collaborative Streaming Reasoning](<https://arxiv.org/abs/2612.43136>)
- 2026-12-26 · [STAGEs: Static-Temporal Adaptive Gaussian Estimation](<https://arxiv.org/abs/2612.42756>) · [Code](<https://github.com/inspatio/stages>) · [Project](<https://inspatio.github.io/stages/>)
- 2026-12-26 · [AnchorGen: Consistent 3D Vehicle Asset Generation from Sparse Roadside Observations](<https://arxiv.org/abs/2612.42853>)
- 2026-12-26 · [OrthoSpin-GS: Non-Coaxial Event-RGB 3D Reconstruction and Conditional Color Recovery under Fast Rotation](<https://arxiv.org/abs/2612.42952>)
- 2026-12-25 · [Gate3R: Confidence-Gated Prior Selection for Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.41763>)
- 2026-12-25 · [SLALOM: Streaming Localization And Long-term Object Mapping from Video](<https://arxiv.org/abs/2612.42257>) · [Project](<https://fischer-tom.github.io/projects/slalom/>)
- 2026-12-25 · [CLARiM: Closed-Loop Active Perception for Relational Grounding in Mobile Manipulation](<https://arxiv.org/abs/2612.42007>) · [Project](<https://nju3dv-humanoidgroup.github.io/CLARiM/>)
- 2026-12-25 · [Spatial-RSI: Recursive Harness Evolution for Agentic Spatial Reasoning](<https://arxiv.org/abs/2612.42406>) · [Code](<https://github.com/EllenYiGe/Spatial-RSI>) · [Project](<https://spatial-rsi.github.io/>)
- 2026-12-25 · [PACE: Proxy-Assisted Continuous Exploration for UAV Active Scene Reconstruction](<https://arxiv.org/abs/2612.41679>)
- 2026-12-25 · [ActMVS++: Online Monocular Active Reconstruction with Accurate Pose Estimation and Hierarchical Planning](<https://arxiv.org/abs/2612.41688>)
- 2026-12-25 · [Impact of Viewpoint Optimality and Localization Accuracy on UAV-based 3D Gaussian Splatting](<https://arxiv.org/abs/2612.42018>) · IEEE VTC2027-Spring 接收
- 2026-12-25 · [TerraWeld: Persistent 3D Worlds from Imperfect Generated Views](<https://arxiv.org/abs/2612.42213>) · [Project](<https://ealicesora.github.io/TerraWeld/>)
- 2026-12-24 · [One Native MLLM to Unify Streaming Spatial Reasoning and Reconstruction](<https://arxiv.org/abs/2612.41456>) · [Code](<https://github.com/H-EmbodVis/Uspace>) · [Project](<https://h-embodvis.github.io/Uspace/>)
- 2026-12-24 · [Seasoned Place: Benchmarking Spatial Understanding for Seasoned Robots](<https://arxiv.org/abs/2612.41439>)
- 2026-12-24 · [NeuROAM: A Dataset for Large-Scale, Heterogeneous, Multi-Robot SLAM with Real Communication Measurements](<https://arxiv.org/abs/2612.40204>) · [Code](<https://github.com/neufieldrobotics/NeuROAM>) · [Project](<https://neufieldrobotics.github.io/NeuROAM/>)
- 2026-12-24 · [PlanePruner: Plane-Guided Visual Token Compression for 3D Spatial Reasoning](<https://arxiv.org/abs/2612.40503>)
- 2026-12-24 · [Inner PieceS: Temporally Consistent Depth for Dynamic Regions via Piecewise-Rigid Motion Averaging](<https://arxiv.org/abs/2612.40637>) · [Project](<https://innerpieces.github.io/>)
- 2026-12-24 · [PanoDPG: Decoupled Pose and Geometry Estimation for High-Resolution Panoramic 3D Reconstruction](<https://arxiv.org/abs/2612.40650>)
- 2026-12-24 · [SIFT-4D: Learning Selective Transfer for Feed-forward 4D Reconstruction and Tracking in Real-world Videos](<https://arxiv.org/abs/2612.40950>) · [Code](<https://github.com/ZhengXunzhi/SIFT-4D>) · [Project](<https://zhengxunzhi.github.io/sift4d/>)
- 2026-12-24 · [AdaFF-SLAM: Dense Monocular SLAM with Adaptive Feed-forward Mapping](<https://arxiv.org/abs/2612.41073>)
- 2026-12-24 · [HyViGS-SLAM: Hybrid Gaussian Splatting SLAM with Classical Visual-Inertial Estimation and Geometric Foundation Model](<https://arxiv.org/abs/2612.41122>) · [Project](<https://geneta2580.github.io/HyViGS-SLAM.io/>)
- 2026-12-24 · [FORA: Allocating Gaussians Across Time for Feed-Forward Driving Scene Reconstruction](<https://arxiv.org/abs/2612.41130>)
- 2026-12-24 · [EpiFine: Learning a Metric Relative Pose Regressor from Unlabeled Image Pairs with Epipolar-Guided Multi-Constraint Supervision](<https://arxiv.org/abs/2612.40170>) · [Project](<https://sgk-000.github.io/epifine/>)
- 2026-12-24 · [MemAnchor: Memory-Anchored Denoising for Video World Models](<https://arxiv.org/abs/2612.40151>)
- 2026-12-24 · [GeoMo: Geometry Is Enough for Camera-Motion Recognition](<https://arxiv.org/abs/2612.41154>) · [Code](<https://github.com/Lam810/GeoMo>) · [Project](<https://lam810.github.io/papers/geomo/>)
- 2026-12-23 · [Seeing through the instrument: Online reconstruction of occluded 3D surgical scenes via tracking-guided multimodal inpainting](<https://arxiv.org/abs/2612.38309>)
- 2026-12-23 · [4DCVS: Feed-Forward 4D Reconstruction of High-Speed Scenes via Complementary Vision Sensors](<https://arxiv.org/abs/2612.38305>)
- 2026-12-23 · [GoForward: Geometry- and Observation-Grounded Feed-Forward 4D Gaussian Reconstruction for Autonomous Driving](<https://arxiv.org/abs/2612.38685>)
- 2026-12-23 · [SNAP4D: Dual Surface and Appearance Representation for Online 4D Non-rigid Reconstruction from an RGB-D Camera](<https://arxiv.org/abs/2612.38768>)
- 2026-12-23 · [VCSplat: Learning Geometry through View-Consistent Color Estimation for Feed-Forward 3D Gaussian Splatting](<https://arxiv.org/abs/2612.38456>) · [Project](<https://wwwjjn.github.io/VCSplat-project_page/>)
- 2026-12-23 · [Seeing Behind the Frames: Amortized Scene Completion from Sparse Posed Views with Depth-Distilled, Geometry-Prior Attention](<https://arxiv.org/abs/2612.39658>) · [Project](<https://github.com/SanjeevM2004/scene-views-that-matter>)
- 2026-12-23 · [ALBUM: Asset Localization By Unified Matching](<https://arxiv.org/abs/2612.39740>) · [Code](<https://github.com/Inception3D/ALBUM>) · [Project](<https://gaohchen.github.io/ALBUM/>)
- 2026-12-23 · [RoboGeo: Benchmarking Camera-Geometry Robustness in Multi-Camera BEV Perception](<https://arxiv.org/abs/2612.38470>) · [Code](<https://github.com/shdragron/RoboGeo>) · [Project](<https://robogeo2027.github.io/>) · WACV 2027 Evaluations & Datasets Track · arXiv公开稿
- 2026-12-23 · [WorldVerse: Any Views To Compose, One World To Traverse](<https://arxiv.org/abs/2612.39578>) · [Project](<https://world-verse.github.io/>)
- 2026-12-23 · [Re3D: Towards Agentic Spatial Reasoning via Recursive 3D-Guided Evolution from Videos](<https://arxiv.org/abs/2612.39166>)
- 2026-12-23 · [Active Spatial Reasoning Beyond Local Perception](<https://arxiv.org/abs/2612.38762>) · [Project](<https://github.com/jeffreylin122/Active-Spatial-Reasoning-Beyond-Local-Perception>)
- 2026-12-23 · [Memor: Scaling Flexible Memory Decoding for Spatial Intelligence](<https://arxiv.org/abs/2612.38632>) · [Code](<https://github.com/facebookresearch/memor>) · [Project](<https://facebookresearch.github.io/memor/index.html>)
- 2026-12-23 · [ZPressor++: Adaptive Bottleneck-Aware Compression for Scalable Feed-Forward NVS](<https://arxiv.org/abs/2612.38455>) · [Code](<https://github.com/ziplab/ZPressor>) · [Project](<https://lhmd.top/zpressorpp/>)
- 2026-12-23 · [COS-GS: Cross-View Open-Vocabulary Semantic Gaussian Splatting for UAV Scene Understanding](<https://arxiv.org/abs/2612.43200>)
- 2026-12-22 · [Neuro4D: Neuromorphic Event-Guided Feed-Forward Dense 4D Reconstruction from RGB Videos](<https://arxiv.org/abs/2612.36604>) · [Project](<https://github.com/dulangaweerakoon/Neuro4D>)
- 2026-12-22 · [RoamBench: What&#x27;s Next for VLMs in General Mobility Beyond Arrival?](<https://arxiv.org/abs/2612.36406>) · [Project](<https://zyt-aim.github.io/ZYT-RoamBench>)
- 2026-12-22 · [RayCode: Thinking with Rays for Zero-Shot Spatial Reasoning](<https://arxiv.org/abs/2612.37097>)
- 2026-12-22 · [Certified Evidence Reuse for 3D Scene Memory Under SLAM Pose Revisions](<https://arxiv.org/abs/2612.36775>)
- 2026-12-22 · [Open-World 4D Visual Grounding in Dynamic Point Cloud Sequences](<https://arxiv.org/abs/2612.36647>)
- 2026-12-22 · [Camsistency: Consistent Multi-Trajectory Video Re-Rendering via Training-Free Attention Routing](<https://arxiv.org/abs/2612.37715>) · [Project](<https://galfiebelman.github.io/camsistency/>)
- 2026-12-22 · [Navigate on the Fly: Efficient Graph-Based Visual Navigation in Complex Scenes from Monocular Video Without a Map](<https://arxiv.org/abs/2612.36778>) · [Project](<https://spacetime-vision-robotics-laboratory.github.io/navigate-on-the-fly/>)
- 2026-12-22 · [NavInOne: Joint Capability Learning for Sequential Multi-Object Navigation](<https://arxiv.org/abs/2612.37792>)
- 2026-12-22 · [DPG-MVS: Decoupled Plane-Graph Propagation for Aerial Multi-View Stereo](<https://arxiv.org/abs/2612.36711>)
- 2026-12-22 · [VGGT-Confluence: Frame Sinks as Bridges for Consistent Long-Sequence 3D Reconstruction](<https://arxiv.org/abs/2612.36944>)
- 2026-12-22 · [Robust3R: Degradation-Robust Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.37177>) · [Code](<https://github.com/PolyU-VCLab/Robust3R>) · [Project](<https://polyu-vclab.github.io/Robust3R/>)
- 2026-12-22 · [Keep-In-Touch (KIT): Preserving Task-Critical Contact in Humanoid Loco-Manipulation Using Generated Human Video](<https://arxiv.org/abs/2612.37691>) · [Project](<https://hojjunekim.github.io/kit>)
- 2026-12-22 · [Touch-AoE: Joint Tactile and Geometric Modeling of Egocentric Hand Manipulation](<https://arxiv.org/abs/2612.37032>) · [Code](<https://github.com/ant-research/Touch-AoE>) · [Project](<https://ant-research.github.io/Touch-AoE/>)
- 2026-12-22 · [SIRA: Visibility-Coupled Memory for Grounded Reasoning in Long-Term Indoor Video](<https://arxiv.org/abs/2612.37863>)
- 2026-12-22 · [What Lies Beyond Cross-View Correspondence? A Benchmark for Satellite-Ground Observation Aggregation and Urban Modeling](<https://arxiv.org/abs/2612.36947>)
- 2026-12-21 · [ReSegMap: Online Zero-Shot 3D Instance Segmentation with Continual Correction in Evolving Scenes](<https://arxiv.org/abs/2612.34265>)
- 2026-12-21 · [Atlas: Persistent Spatial Memory for Map-Grounded World Generation](<https://arxiv.org/abs/2612.35528>) · [Project](<https://odysseyml.github.io/atlas/>)
- 2026-12-21 · [StatefulSplats: From Pixels to Pose for 3D Gaussian Splatting Change Detection](<https://arxiv.org/abs/2612.35960>) · [Project](<https://peasant98.github.io/statefulsplats/>)
- 2026-12-21 · [GeoPrune: Task-Aware Training-Free Structured Head Pruning for Visual Geometry Transformers](<https://arxiv.org/abs/2612.33895>)
- 2026-12-21 · [The Geometry of Identity: Geometry-Anchored Instance Segmentation for Every Gaussian](<https://arxiv.org/abs/2612.33904>)
- 2026-12-21 · [PixWorld4D: Unified Video Generation and 4D Reconstruction through Gaussian Transport](<https://arxiv.org/abs/2612.34562>) · [Project](<https://jamchaos.github.io/PixWorld4D/>)
- 2026-12-21 · [CodecSplat: Exploiting Video-Coding References for Online Dynamic Gaussian Splatting](<https://arxiv.org/abs/2612.35100>)
- 2026-12-21 · [HistGeo-SLAM: Reliable Historical Geometry Fusion for Underwater Gaussian Splatting SLAM](<https://arxiv.org/abs/2612.34292>)
- 2026-12-21 · [RewriteSLAM: Rewriting Visual Memory for a Changing World](<https://arxiv.org/abs/2612.34614>)
- 2026-12-21 · [OrbitVLN: Circular Spatial Reasoning for Panoramic Vision-and-Language Navigation](<https://arxiv.org/abs/2612.34840>) · [Code](<https://github.com/AllenXinn/OrbitVLN>) · [Project](<https://allenxinn.github.io/OrbitVLN/>)
- 2026-12-20 · [SpecuSpace: A Controlled Benchmark for Spatial Reasoning with Mirror Reflections](<https://arxiv.org/abs/2612.33040>)
- 2026-12-20 · [On-Demand Feed-Forward 4D Gaussian Splatting](<https://arxiv.org/abs/2612.32778>)
- 2026-12-20 · [Collaborative Embodied Question Answering via Scene-Graph Augmented Memory Probing](<https://arxiv.org/abs/2612.33028>)
- 2026-12-20 · [ZIPP: Fast and Pixel-Precise Refinement of 3D Reconstructions](<https://arxiv.org/abs/2612.33552>) · [Code](<https://github.com/xth430/zipp>) · [Project](<https://xth430.github.io/zipp/>)
- 2026-12-20 · [WalkHazard: A Benchmark for Sidewalk Hazard Reconstruction from Consumer Phone Captures](<https://arxiv.org/abs/2612.33755>)
- 2026-12-20 · [MapMT: Boosting Label Efficiency of Vectorized HD Map Construction via Semi-Supervised Learning](<https://arxiv.org/abs/2612.33195>)
- 2026-12-20 · [MPGS-SLAM: Robust Metric Gaussian Splatting SLAM from a Single Plenoptic Camera](<https://arxiv.org/abs/2612.33696>)
- 2026-12-20 · [FrontierSpatial: Holistic Evaluation of Spatial Reasoning in Large Multimodal Models](<https://arxiv.org/abs/2612.33522>) · [Project](<https://azminewasi.github.io/research/frontierspatial/>)
- 2026-12-19 · [Relay3R: Rethinking Frame Participation in Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.32227>) · [Project](<https://relay-3r.github.io/Relay3R.io/>)
- 2026-12-19 · [AquaStream: Feedforward Streaming 3D Reconstruction in Underwater Environments](<https://arxiv.org/abs/2612.32275>)
- 2026-12-19 · [MiroHOI: From Multi-View Human-Object Interaction to Cross-Embodiment Robot Learning](<https://arxiv.org/abs/2612.32280>)
- 2026-12-19 · [HO4RT: Entity-Aware 4D Reconstruction of Egocentric Hand-Object Interactions](<https://arxiv.org/abs/2612.32264>)
- 2026-12-19 · [4DSplatTracker: Self-Supervised Image-Conditioned 4D Gaussian Splatting for Behavioral Tracking of Freely Moving Animals](<https://arxiv.org/abs/2612.31825>)
- 2026-12-18 · [WorldMirror 3: Scalable Feed-Forward 3D Reconstruction with Geometry-Aware Sparse Attention](<https://arxiv.org/abs/2612.30758>) · [Project](<https://wang-pengfei.github.io/WorldMirror3_page/>)
- 2026-12-18 · [Delta3R: Delta Memory for Streaming 3D Reconstruction](<https://arxiv.org/abs/2612.31363>) · [Project](<https://dekuliutesla.github.io/delta3r.github.io/>)
- 2026-12-18 · [C4RT: Complete 4D Reconstruction and Tracking, No Surface Left Behind](<https://arxiv.org/abs/2612.29812>) · [Project](<https://c4rt-project.github.io/>)
- 2026-12-18 · [DriveDiffuse: Iterative Multi-Camera Diffusion Feedback for Structured Driving Scene Reconstruction](<https://arxiv.org/abs/2612.30103>)
- 2026-12-18 · [LSM-VLM: Combining Long- and Short-Term Memory with a World Model for 3D Spatial Reasoning](<https://arxiv.org/abs/2612.30223>) · [Project](<https://lsm-vlm.github.io/demo/>)
- 2026-12-18 · [SpaceNeXt: Spatial Understanding Is All About Language-Geometry Consistency](<https://arxiv.org/abs/2612.30876>) · [Project](<https://spacenext-si.github.io/>)
- 2026-12-18 · [SpatialAfford: Unified Spatial Context Parsing for 3D Affordance Grounding](<https://arxiv.org/abs/2612.30950>)
- 2026-12-18 · [FLaME: Grounding Large Language Models for Embodied Reasoning of Spatial Processes](<https://arxiv.org/abs/2612.31692>)
- 2026-12-18 · [Onboard 3D Spatial Reasoning for Safe and Interactive Language-Guided UAV Planning](<https://arxiv.org/abs/2612.30970>)
- 2026-12-18 · [SampleVGGT: Breaking the Eviction Bias for Accurate and Efficient Long-Horizon Visual Geometry Streaming](<https://arxiv.org/abs/2612.29870>)
- 2026-12-18 · [Beyond Scene Geometry: Benchmarking and Enhancing Embodied Metric Reasoning](<https://arxiv.org/abs/2612.30012>) · [Code](<https://github.com/liuli350/AgentRel3D>)
- 2026-12-18 · [MiND-SLAM: A Microcontroller-deployable Neural Dense SLAM](<https://arxiv.org/abs/2612.30703>)
- 2026-12-17 · [CrossViewReasoner: Spatial Reasoning for Active Perception](<https://arxiv.org/abs/2612.28172>) · [Project](<https://github.com/ZhongyaoTuo/CrossViewReasoner>)
- 2026-12-17 · [Where Do Spatial Answers Come From? Tracing Utility Across the Visual Scene](<https://arxiv.org/abs/2612.28669>)
- 2026-12-17 · [Stop Going Back and Forth: Closed-Loop Global Spatial Memory for Lifelong Object Navigation](<https://arxiv.org/abs/2612.28129>)
- 2026-12-17 · [RigiTree: Pose-Free 4D Reconstruction of Dynamic Urban Scenes from a Moving Camera Rig](<https://arxiv.org/abs/2612.27727>)
- 2026-12-17 · [MoM: Metric World Mapping on Maps](<https://arxiv.org/abs/2612.28885>) · [Project](<https://nianticspatial.github.io/mom>)
- 2026-12-17 · [SkyVGGT:Joint Metric 3D Reconstruction from Aerial Images and Satellite Maps](<https://arxiv.org/abs/2612.28188>)
- 2026-12-17 · [High-Fidelity Dynamic 3D Reconstruction with Persistent Topology and Dense Correspondence](<https://arxiv.org/abs/2612.28722>)
- 2026-12-17 · [Privacy-Preserving Token Adaptation for Geometric Foundation Models](<https://arxiv.org/abs/2612.28099>)
- 2026-12-17 · [DetailTune4D: A Plug-in for Refining Local Detail in Dynamic Gaussian Models](<https://arxiv.org/abs/2612.27945>) · [Project](<https://lllianggg.github.io/detailtune4d-project/>)
- 2026-12-17 · [EndoChrono: Time-Anchored Gaussians for Sequential 4D Reconstruction From Endoscopic Video](<https://arxiv.org/abs/2612.29123>)
- 2026-12-17 · [InstantGS: Redesigning 3D Gaussian Splatting for Subsecond Training](<https://arxiv.org/abs/2612.29510>) · [Code](<https://github.com/jonggul2/InstantGS>) · [Project](<https://jonggul2.github.io/instantgs/>)
- 2026-12-17 · [PhysLift: Monocular 3D Tennis Trajectory Reconstruction with Event-Conditioned Physical Constraints](<https://arxiv.org/abs/2612.32768>)
- 2026-12-16 · [SceneCompiler: Build Less, See Better for Token-Efficient Spatial Reasoning over Videos](<https://arxiv.org/abs/2612.26210>) · [Project](<https://visionary-laboratory.github.io/SceneCompiler/>)
- 2026-12-16 · [StreamReason: Observer-Centric Streaming Reasoning over Persistent Spatial Memory](<https://arxiv.org/abs/2612.26331>)
- 2026-12-16 · [OpenVGL: Multi-view Pre-training Enables Efficient Visual Geometry Learning](<https://arxiv.org/abs/2612.27228>) · [Code](<https://github.com/alansong1322/OpenVGL>) · [Project](<https://open-vgl.github.io/>)
- 2026-12-16 · [MemFrontier: Unifying Memory and Exploration for Long-Term Robot Navigation](<https://arxiv.org/abs/2612.26544>) · [Code](<https://github.com/cvg/MemFrontier>) · [Project](<https://xanderyap.com/memfrontier/>)
- 2026-12-16 · [LORE: Streaming 3D Reconstruction with Local Recurrent Memory](<https://arxiv.org/abs/2612.26849>) · [Project](<https://embodiedvision.github.io/lore/>)
- 2026-12-16 · [Coop3rSLAM: Infrastructure-less Cooperative SLAM with Feed-forward 3D Reconstruction Priors](<https://arxiv.org/abs/2612.25705>)
- 2026-12-16 · [SSUP3R: Geometric 3D Vision That Surpasses Its Supervision](<https://arxiv.org/abs/2612.27153>)
- 2026-12-16 · [PanoWorld 2.0: Closing the Loop for Whole-House Reconstruction and Generation](<https://arxiv.org/abs/2612.26339>)
- 2026-12-16 · [MoWorld-1.5: A Reconstruction-Native World Model for Navigable 3D Worlds](<https://arxiv.org/abs/2612.27264>)
- 2026-12-16 · [MVSPro: Multi-View Stereo with Probability Volume Diffusion](<https://arxiv.org/abs/2612.25898>) · [Project](<https://github.com/RuiYang26/MVSPro>)
- 2026-12-16 · [NanoRelive: Interactive Video Replay in Real Time](<https://arxiv.org/abs/2612.27224>) · [Code](<https://github.com/fanegg/NanoRelive>) · [Project](<https://fanegg.github.io/nanorelive-page/>)
- 2026-12-16 · [InfraGen: Metric-Anchored and Morphology-Consistent Generative 3D Reconstruction of Roadside Infrastructure from Sparse Street-view Images](<https://arxiv.org/abs/2612.26194>)
- 2026-12-16 · [CoFields: Learning Continuous Co-Membership Fields for 3D Instance Segmentation](<https://arxiv.org/abs/2612.26390>)
- 2026-12-16 · [RASplat: Reliability-Aware Gaussian Splatting for Generalizable Human Novel View Synthesis](<https://arxiv.org/abs/2612.26485v2>) · 作者已于2026年12月28日撤回 · 以下为v1历史记录
- 2026-12-15 · [Fuse-to-Imagination: Geometrically Grounded Progressive Spatial Reasoning](<https://arxiv.org/abs/2612.23932>) · [Code](<https://github.com/LittttleRed/fuse-to-imagination-code>) · [Project](<https://littttlered.github.io/fuse-to-imagination/>)
- 2026-12-15 · [Construct3R: Constructivist Perception for Long-Sequence 3D Reconstruction](<https://arxiv.org/abs/2612.23658>)
- 2026-12-15 · [SIGHT-Bench: Diagnosing Reference-Frame Consistency and Global Spatial Reasoning in Multimodal Models](<https://arxiv.org/abs/2612.24114>) · [Code](<https://github.com/ICCOLab/SIGHT-Bench>)
- 2026-12-15 · [MapSplat: Feed-Forward Geometry Beyond Visible Surfaces](<https://arxiv.org/abs/2612.25145>)
- 2026-12-15 · [StepGauss: Reconstructing Evolving 3D Scenes from Egocentric Videos](<https://arxiv.org/abs/2612.24275>)
- 2026-12-15 · [PivotSplat: Geometrically Accurate Feed-Forward Gaussian Splatting from Dense Views](<https://arxiv.org/abs/2612.23577>)
- 2026-12-15 · [JODY: Joint Dynamic Actor Graph and Scene Reconstruction](<https://arxiv.org/abs/2612.24861>)
- 2026-12-15 · [On-the-Fly S3D: Online Open-Vocabulary Semantic 3D Reconstruction from UAV Imagery](<https://arxiv.org/abs/2612.24560>)
- 2026-12-15 · [Magnifier3R: A Feed-Forward 3R Framework for Ultra High-Resolution Aerial Imagery](<https://arxiv.org/abs/2612.24119>) · [Code](<https://github.com/louliyuan/Magnifier3R>) · [Project](<https://louliyuan.github.io/Magnifier3R/>)
- 2026-12-15 · [MoMo: Incremental Motion Modeling for Efficient Monocular 4D Gaussian Reconstruction](<https://arxiv.org/abs/2612.25425>) · [Code](<https://github.com/lulu-yunze/MoMo>) · [Project](<https://momo-4d.github.io/>)
- 2026-12-15 · [Learning Affinities, Optimizing Identities: Minimum Cost Multicut for 3D Object Mapping](<https://arxiv.org/abs/2612.23742>) · [Code](<https://github.com/ChenYutongTHU/3D-Object-Mapping-via-Minimum-Cost-Multicut>) · [Project](<https://multicut-3dobjmap.github.io/>)
- 2026-12-15 · [Reconstruct to Recognize: Geometric Pretraining as a Foundation for Visual Disambiguation](<https://arxiv.org/abs/2612.25124>) · [Project](<https://facebookresearch.github.io/r2r/>)
- 2026-12-15 · [CountRnG: Make Every Training Sample Count in Unified 3D Reconstruction](<https://arxiv.org/abs/2612.24299>) · [Code](<https://github.com/gallenszl/CountRnG>) · [Project](<https://countrng.github.io/>)
- 2026-12-15 · [Invers3R: Streaming Scene-scale Inverse Rendering](<https://arxiv.org/abs/2612.23760>)
- 2026-12-15 · [Rigid Positional Encoding for Multi-View Transformers](<https://arxiv.org/abs/2612.23668>) · [Code](<https://github.com/Previsior/RigidPE>)
- 2026-12-15 · [Learning to Understand Specified 3D Coordinate Systems for Spatial Reasoning and Action](<https://arxiv.org/abs/2612.24106>)
- 2026-12-15 · [Tour the World Using Internet Photos](<https://arxiv.org/abs/2612.25140>) · [Project](<https://tour-the-world.net/>)
- 2026-12-15 · [SemiColon: Learning Colonoscopy Geometry and Materials from Rendered Supervision](<https://arxiv.org/abs/2612.23533>)
- 2026-12-15 · [PokeBot: Physics-Ready Digital Twins from a Phone and a Poke](<https://arxiv.org/abs/2612.25144>) · [Code](<https://github.com/curryabalone/PokeBot-Code>) · [Project](<https://poke-it-bot.github.io/>)
- 2026-12-15 · [NavDATA: Dynamic-Aware Trajectory Augmentation from Action-Free RGB Videos for Navigation Learning](<https://arxiv.org/abs/2612.24029>) · [Project](<https://navdata.pages.dev/>)
- 2026-12-15 · [LargeGS: Efficient Gaussian Splatting Training for Large-Scale UAV Scene Reconstruction](<https://arxiv.org/abs/2612.23870>)
- 2026-12-14 · [VGGM-Nexus: Unified Visual Geometry-Grounded Model](<https://arxiv.org/abs/2612.22103>) · [Code](<https://github.com/sailor-z/vggm-nexus>) · [Project](<https://sailor-z.github.io/vggm-nexus/>)
- 2026-12-14 · [OS-Omni: Optimal Selection of Geometric Features for Unsupervised Omnidirectional Stereo Matching](<https://arxiv.org/abs/2612.21741>)
- 2026-12-14 · [GeoPilot: Pretrained Geometry Transformers as Endpoint Predictors for Iterative 3D Reconstruction](<https://arxiv.org/abs/2612.22227>)
- 2026-12-14 · [Beyond Observed Surfaces: Grounding Complete Object Geometry in 4D Scene Reconstruction](<https://arxiv.org/abs/2612.22443>) · [Code](<https://github.com/yanglei18/COG4D>) · [Project](<https://yanglei18.github.io/COG4D-project/>)
- 2026-12-14 · [GenMap: Scaling Feed-Forward 3D Reconstruction with Video Generative Priors](<https://arxiv.org/abs/2612.22925>) · [Code](<https://github.com/szqwu/GenMap>) · [Project](<https://gen-map.github.io/>)
- 2026-12-14 · [Surround: Camera-Controllable 360° Video Generation from Sparse Views via Persistent 3D Conditioning](<https://arxiv.org/abs/2612.22924>) · [Code](<https://github.com/facebookresearch/surround>) · [Project](<https://facebookresearch.github.io/surround/>)
- 2026-12-14 · [SensitiveSplat: Feed-Forward Controllable 3D Gaussian Splatting via Rendering Sensitivity and Self Distillation](<https://arxiv.org/abs/2612.21270>) · [Code](<https://github.com/BadrinathS/SensitiveSplat_Code>) · [Project](<https://badrinaths.github.io/SensitiveSplat/>)
- 2026-12-14 · [CHASER: Consistent Human-Anchored Metric Reconstruction of People, Scene and Camera with Motion Priors](<https://arxiv.org/abs/2612.23448>) · [Project](<https://mikeqzy.github.io/CHASER/>)
- 2026-12-14 · [Spatial learning for visually impaired students based on rapid 3D reconstruction](<https://arxiv.org/abs/2612.21798>) · [Project](<https://github.com/shiqi1717123/video-to-spatial-learning>)
- 2026-12-14 · [Human, Meta-Human, Humanoid: One Small Step Toward Scaling Whole-Body Dexterous Humanoid Data from Third-Person Videos](<https://arxiv.org/abs/2612.23185>) · [Code](<https://github.com/swjTheDad/HMH>) · [Project](<https://swjthedad.github.io/hmh/>)
- 2026-12-14 · [RoboWorld4D: A Coherent 4D World Model Toward Real-Time Scene Forecasting for Robotic Manipulation](<https://arxiv.org/abs/2612.23210>) · [Project](<https://cnlintum.github.io/RoboWorld4D/>)
- 2026-12-13 · [CogSpace: Unleashing Spatial Intelligence in MLLMs via Decoupled Cognitive Agent](<https://arxiv.org/abs/2612.20859>) · [Code](<https://github.com/fhfjsd1/CogSpace>)
- 2026-12-13 · [High-Speed Human Reconstruction with Events and Frames](<https://arxiv.org/abs/2612.20969>)
- 2026-12-13 · [VoxWeave: Watertight Mesh Reconstruction via Differentiable Parametric Surfaces](<https://arxiv.org/abs/2612.20533>)
- 2026-12-13 · [Nav-RUA: A Robot-Use Agent for Generalized Navigation Tasks](<https://arxiv.org/abs/2612.20497>) · [Code](<https://github.com/leilegelei1/nav-rua>)
- 2026-12-12 · [Smart Laziness Makes Efficient Spatial Intelligence: Exploring View Compensation for Spatial MLLMs](<https://arxiv.org/abs/2612.19776>)
- 2026-12-12 · [VERA-3D: When Should an Agent Revise Its 3D Object Memory?](<https://arxiv.org/abs/2612.19952>)
- 2026-12-12 · [EgoShift: Bounding the Action-Only Shortcut in Egocentric Spatial Updating for Vision-Language Models](<https://arxiv.org/abs/2612.20218>) · [Code](<https://github.com/UTSA-VIRLab/EgoShift>)
- 2026-12-12 · [MonoS6VO: Efficient Mamba-Based Monocular Visual Odometry for Forest Environments](<https://arxiv.org/abs/2612.20047>)
- 2026-12-12 · [AnyGSLoc: Primitive-Decoupled Visual Localization from Prebuilt Gaussian Scenes](<https://arxiv.org/abs/2612.19983>)
- 2026-12-11 · [From Tokens to Physical Evidence: Query-Aware Visual Compression for Efficient 3D-VLMs](<https://arxiv.org/abs/2612.18487>) · [Code](<https://github.com/qiaomu0516/Q3DPress>) · [Project](<https://qiaomu0516.github.io/Q3DPress/>)
- 2026-12-11 · [LiveSpace: Online Spatial Memory and Real-Time Reasoning for Streaming Spatial Intelligence](<https://arxiv.org/abs/2612.18693>) · [Project](<https://youngbeomyoo.github.io/LiveSpace/>)
- 2026-12-11 · [Dash3R: Learning and Evaluating In-the-wild Dashcam Odometry](<https://arxiv.org/abs/2612.18840>) · [Project](<https://dash3r-vo.github.io/>)
- 2026-12-11 · [VIREO: Visual-Inertial-based Reconstruction with Euclidean-Distance Optimization](<https://arxiv.org/abs/2612.19402>)
- 2026-12-11 · [Bri4Dge: Bridging Agent Reasoning with World Model Prediction through 4D Point Steering](<https://arxiv.org/abs/2612.19475>) · [Project](<https://lol-png.github.io/bri4dge/>)
- 2026-12-11 · [VGTT: Feed-Forward Visual Geometry Token Transmission for 6G Immersive Communication](<https://arxiv.org/abs/2612.18012>) · [Code](<https://github.com/qin-jingyun/VGTT>) · [Project](<https://qin-jingyun.github.io/VGTT/>)
- 2026-12-11 · [RISC-3D: Reconstructing Interactive 3D Scenes from Real-World Captures](<https://arxiv.org/abs/2612.18343>) · [Project](<https://mlpchenxl.github.io/risc-3d/>)
- 2026-12-11 · [TokCap: All-in-Tokens Real-Time World-Grounded Video Motion Capture](<https://arxiv.org/abs/2612.19271>) · [Code](<https://github.com/JunDong-dev/TokCap>) · [Project](<https://jundong-dev.github.io/TokCap-project-page/>)
- 2026-12-11 · [DF$^3$-3DGS: Learning from Cross-View Inconsistency for Distractor-free Feed-forward 3D Gaussian Splatting](<https://arxiv.org/abs/2612.32404>)
- 2026-12-10 · [Latent Attention Models: Self-Supervised Representation Learning for Geometry Foundation Models](<https://arxiv.org/abs/2612.15965>) · [Project](<https://latent-attention.github.io>)
- 2026-12-10 · [MirR3R: Enabling Mirror Reflection Understanding in Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.16139>) · [Project](<https://sa011.github.io/MirR3R/>)
- 2026-12-10 · [Film2World: Reconstructing Worlds from Edited Films through Semantic and Geometric Reasoning](<https://arxiv.org/abs/2612.16144>)
- 2026-12-10 · [Do VLMs See Space Beyond Their Own Viewpoint?](<https://arxiv.org/abs/2612.16701>)
- 2026-12-10 · [PersistentMem: Continual 3D Memory for Long-Horizon Video World Models](<https://arxiv.org/abs/2612.16990>)
- 2026-12-10 · [Dwell3R: Streaming 4D Human-Scene Reconstruction with Persistent Spatiotemporal Memory](<https://arxiv.org/abs/2612.17158>) · [Project](<https://pradyumnaym.github.io/dwell3r>)
- 2026-12-10 · [Thinking with Spatial Evidence: 3D-Grounded Evidence Learning for Video Spatial Understanding](<https://arxiv.org/abs/2612.17323>) · [Project](<https://insait-institute.github.io/EvidenceThinker/>)
- 2026-12-10 · [Feed-Forward Long Sequence Streaming 3D Gaussian Splatting with Token Memory Retrieval](<https://arxiv.org/abs/2612.17335>) · [Code](<https://github.com/cvlab-kaist/ReMemSplat>) · [Project](<https://cvlab-kaist.github.io/ReMemSplat>)
- 2026-12-10 · [MAGE: Metric Agentic Geometry Estimation using Accidental Rulers](<https://arxiv.org/abs/2612.17342>) · [Project](<https://guangzhaohe.com/mage>)
- 2026-12-10 · [Scenic: Real-Time Open-Set 3D Scene Graphs from Overhead UAVs](<https://arxiv.org/abs/2612.16950>) · [Project](<https://jhughes50.github.io/scenic/>)
- 2026-12-10 · [TimeResGS: Temporally Resamplable 4D Gaussian Splatting for Volumetric Video](<https://arxiv.org/abs/2612.16838>) · [Project](<https://qingqing-ucas.github.io/TimeResGS/>)
- 2026-12-10 · [GHOST: Geometric Human Out-of-sync Spatio-Temporal Reconstruction](<https://arxiv.org/abs/2612.17681>)
- 2026-12-09 · [RGB Anchors, Event Updates: High-Rate Streaming Metric Depth with Geometry Foundation Models](<https://arxiv.org/abs/2612.14208>)
- 2026-12-09 · [Follow the BEEP: Belief over Entities for Embodied Spatial Perception](<https://arxiv.org/abs/2612.14252>)
- 2026-12-09 · [LongTermSeg3D: Online Zero-Shot 3D Instance Segmentation with Long-Term Map Updating](<https://arxiv.org/abs/2612.14370>)
- 2026-12-09 · [ASAP-3R: Towards Training-Free Extreme Sparsity in Geometric Foundation Models](<https://arxiv.org/abs/2612.14391>) · [Code](<https://github.com/ry-lu/asap3r>) · [Project](<https://asap3r.github.io/>)
- 2026-12-09 · [SCALE: Correcting Scale Drift with Contamination-Agnostic Loop Closure in Geometric Foundation-Model SLAM](<https://arxiv.org/abs/2612.14392>)
- 2026-12-09 · [Pictorial Bias in Two-View Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.14400>)
- 2026-12-09 · [GazeMem: Gaze-Guided Object Memory for Long Egocentric Video Question Answering](<https://arxiv.org/abs/2612.14510>)
- 2026-12-09 · [Learning from Competing Memories for Egocentric 3D Object Tracking](<https://arxiv.org/abs/2612.14935>)
- 2026-12-09 · [Latent Geometry Compression for Spatially Intelligent Multimodal LLMs](<https://arxiv.org/abs/2612.15037>)
- 2026-12-09 · [Adaptive Spatial Reasoning with Evolving Visual Expert Selection](<https://arxiv.org/abs/2612.15172>) · [Project](<https://move-mllm.github.io/>)
- 2026-12-09 · [AgentReconArena: Benchmarking VLM Agents on 3D Reconstruction](<https://arxiv.org/abs/2612.15179>) · [Project](<https://agentreconarena.github.io/>)
- 2026-12-09 · [Aion: Unified 4D Reconstruction, Tracking, and Forecasting in Continuous Time](<https://arxiv.org/abs/2612.15409>) · [Project](<https://aion-4d.github.io>)
- 2026-12-09 · [DiFF3R: Distractor-Free Feed-Forward 3D Reconstruction via Cross-View Feature Completion](<https://arxiv.org/abs/2612.15485>) · [Project](<https://cvlab-kaist.github.io/DiFF3R>)
- 2026-12-09 · [MapLift: Multi-View Pointmap Prediction from Orthorectified Satellite Imagery](<https://arxiv.org/abs/2612.14409>) · [Project](<https://github.com/duetfinder/MapLift>)
- 2026-12-09 · [CROSSBOW: Efficient Cross-gated 4D Representation Refinement Built On Frozen Weights for High-Resolution Reconstruction](<https://arxiv.org/abs/2612.15486>) · [Project](<https://crossbow-paper.github.io/>)
- 2026-12-09 · [Mono4D: Lifting Single-Image 3D Gaussian Reconstruction to Coherent 4D Scenes from Monocular Videos](<https://arxiv.org/abs/2612.14568>) · [Project](<https://muses0229.github.io/mono4d>)
- 2026-12-08 · [GeoCompass: A Camera-Aware Geometric VLM for Spatial Perception and Reasoning](<https://arxiv.org/abs/2612.13697>)
- 2026-12-08 · [Looped Foundation Transformer for Video Geometry](<https://arxiv.org/abs/2612.12494>) · [Code](<https://github.com/HorizonRobotics/LoFT>) · [Project](<https://horizonrobotics.github.io/robot_lab/loft>)
- 2026-12-08 · [WildTrack3D: Metric 3D Tracking in the Wild](<https://arxiv.org/abs/2612.12963>) · [Code](<https://github.com/weikaih04/wildtrack3d>) · [Project](<https://weikaih04.github.io/wildtrack3d/>)
- 2026-12-08 · [Dr.Agent: Agentic Scene Reconstruction Using Differentiable Rendering](<https://arxiv.org/abs/2612.14084>) · [Project](<https://xupaya.github.io/dragent/>)
- 2026-12-08 · [RayMem: Ray-Indexed Memory for Consistent Video World Models](<https://arxiv.org/abs/2612.13043>)
- 2026-12-08 · [Journey Dataset: Connecting Scenes and Motion Along a 400km Walk](<https://arxiv.org/abs/2612.12714>)
- 2026-12-08 · [Atlas: Autoregressive View Synthesis from Reconstruction to Generation](<https://arxiv.org/abs/2612.12474>) · [Project](<https://worldlabs.ai/blog/atlas-paper>)
- 2026-12-07 · [TAP3R: Temporal Annealing of Pacing for Recurrent 3D Reconstruction](<https://arxiv.org/abs/2612.12180>) · [Code](<https://github.com/SGEthan/tap3r>) · [Project](<https://sgethan.github.io/research/tap3r>)
- 2026-12-07 · [Light Shouldn&#x27;t Distort Geometry in Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.10200>) · [Project](<https://kochanha.github.io/light-geometry/>)
- 2026-12-07 · [Structure-from-Motion by Looping a Feedforward Transformer](<https://arxiv.org/abs/2612.10865>) · [Code](<https://github.com/facebookresearch/loopmap>) · [Project](<https://facebookresearch.github.io/loopmap/>)
- 2026-12-07 · [FM-RAG Fusion: Globally Consistent Open-Vocabulary Hierarchical Spatial Memory for Online Robots](<https://arxiv.org/abs/2612.11304>)
- 2026-12-07 · [Decomposing Language Priors and Visual Contributions in 3DQA: Where Do Answers Come From?](<https://arxiv.org/abs/2612.11495>) · [Code](<https://github.com/Victorvv-1024/ATOM>)
- 2026-12-07 · [LoopViM: Looped Visual Memory Transformer](<https://arxiv.org/abs/2612.11715>) · [Code](<https://github.com/Inception3D/LoopViM>) · [Project](<https://rover-xingyu.github.io/LoopViM>)
- 2026-12-07 · [AGT: Amodal 4D Reconstruction from Obstructed Driving Videos](<https://arxiv.org/abs/2612.12136>) · [Code](<https://github.com/phai-lab/AGT>) · [Project](<https://agt4d.github.io/>)
- 2026-12-07 · [Surface-Structured Deformation Graphs for Dynamic 3D Gaussian Splatting in Colonoscopy](<https://arxiv.org/abs/2612.11546>) · [Code](<https://github.com/pairs-lab/colonGS>)
- 2026-12-07 · [SpaVLA: From Explicit 3D Spatial Understanding to Robotic Manipulation](<https://arxiv.org/abs/2612.11628>) · [Code](<https://github.com/blinleaf/SpaVLA>) · [Project](<https://blinleaf.github.io/spavla/>)
- 2026-12-07 · [PhysQuant: A Study of Quantitative Physical Understanding, Control, and Planning in Vision-Language-Action Models](<https://arxiv.org/abs/2612.11964>) · [Project](<https://uark-aicv.github.io/PhysQuant/>)
- 2026-12-07 · [CrossSeg3D: Segment 3D Instances Online across Embodiments via Nonlinear Spatiotemporal State Estimation](<https://arxiv.org/abs/2612.10305>) · [Project](<https://enzezhu2001.github.io/CrossSeg3D>)
- 2026-12-07 · [T-LRM: teporal-aware LRM for multi-view dynamic scene reconstruction](<https://arxiv.org/abs/2612.10215>)
- 2026-12-07 · [DMVA-GS: Depth-guided Generalizable 3D Gaussian Splatting with Multi-scale Voxel Attention Fusion](<https://arxiv.org/abs/2612.10864>) · [Code](<https://github.com/XTU-PR-LAB/DMVA-GS>)
- 2026-12-06 · [A Crop Is a Camera Change: Auditing Preprocessing-Induced Geometry Drift in Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.09540>)
- 2026-12-06 · [Catching and Repairing Parallax Blindness in Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.10095>)
- 2026-12-06 · [Self-Refining Scene Memory toward Open-World Robot Autonomy](<https://arxiv.org/abs/2612.09451>)
- 2026-12-06 · [ParS3R: Feed-Forward Part-Aware Hierarchical Semantic 3D Scene Reconstruction](<https://arxiv.org/abs/2612.09524>) · [Code](<https://github.com/uan021112/ParS3R>) · [Project](<https://uan021112.github.io/ParS3R/>)
- 2026-12-06 · [3D Consistency Tokens: Explicit Geometric Anchors for Feedforward 3D Gaussian Splatting](<https://arxiv.org/abs/2612.09874>)
- 2026-12-06 · [From Unified Scene Tokens to Adaptive Gaussians for Compact 3D Reconstruction and Understanding](<https://arxiv.org/abs/2612.09495>)
- 2026-12-06 · [EgoMax3D: Evidence-Guided Correction of High-Uncertainty Joints for Egocentric Full-Body 3D Reconstruction](<https://arxiv.org/abs/2612.09386>) · [Project](<https://dongludeeplearning.github.io/EgoMax3D.html>)
- 2026-12-06 · [Uncertainty-Aware 3D Reconstruction of Planetary Surfaces from Descent-Phase Imagery](<https://arxiv.org/abs/2612.09997>) · [Project](<https://meloniedealmeida.github.io/prob_3d_planets/>)
- 2026-12-06 · [Decoupling Spatial Memory in Navigation World Models](<https://arxiv.org/abs/2612.09794>) · [Code](<https://github.com/robotnav-bot/DS-NWM>)
- 2026-12-05 · [OVGGT++: Stable KV-Cache Retention for Constant-Cost Streaming Visual Geometry](<https://arxiv.org/abs/2612.08657>) · [Code](<https://github.com/VAISR/OVGGT-PP>) · [Project](<https://vaisr.github.io/projects/OVGGT-PP/>)
- 2026-12-04 · [SpatialMem: Object-Level 3D Memory Boosts Spatial Understanding from Monocular Videos](<https://arxiv.org/abs/2612.07511>)
- 2026-12-04 · [SMVP: Multi-View Visual Token Pruning for Accelerating Vision-Language Spatial Understanding](<https://arxiv.org/abs/2612.06846>) · [Project](<https://github.com/fanyunfeng-bit/SMVP>)
- 2026-12-03 · [Reason the Scene, Reconstruct the Space, Render the Unseen: TinkerCube for Spatial Intelligence](<https://arxiv.org/abs/2612.06016>)
- 2026-12-03 · [Ithaca: Geometry-Aware 3D Memory for Revisiting Generated Worlds](<https://arxiv.org/abs/2612.06631>)
- 2026-12-02 · [SpatialDarwin: Harness Evolution for Spatial Reasoning](<https://arxiv.org/abs/2612.04338>) · [Project](<https://spatialdarwin.github.io>)
- 2026-12-02 · [4Sight: Feed-Forward 4D Reconstruction in the Dark](<https://arxiv.org/abs/2612.04715>)
- 2026-12-02 · [VIStream: Visual-Inertial Fusion with Streaming 3D Model for Robust Tracking and Dense Reconstruction](<https://arxiv.org/abs/2612.04142>) · [Code](<https://github.com/RCL-Robotics/VIStream>) · [Project](<https://rcl-robotics.github.io/VIStream/>)
- 2026-12-02 · [PVGT: Pixel-Aware Visual Geometry Transformer for Feed-Forward 3D Reconstruction](<https://arxiv.org/abs/2612.03790>) · [Project](<https://github.com/YijingGuo-June/PVGT>)
- 2026-12-01 · [OnQue: Spatial Memory with Query-adaptive Agentic Graphs for Streaming 3D Visual Grounding](<https://arxiv.org/abs/2612.01380>) · [Project](<https://cau-vilab.github.io/OnQue/>)
- 2026-12-01 · [SpatialPaw: Delegating Spatial Reasoning for Fast, Lightweight Training-Free Agents](<https://arxiv.org/abs/2612.02447>) · [Code](<https://github.com/cvlab-kaist/SpatialPaw>) · [Project](<https://cvlab-kaist.github.io/SpatialPaw/>)
- 2026-12-01 · [Unified Multi-view Reconstruction and View Synthesis for Scalable Visual Geometry Learning](<https://arxiv.org/abs/2612.02440>) · [Code](<https://github.com/hzhupku/Uni3D>) · [Project](<https://uni3d-proj.github.io>)
- 2026-12-01 · [Singular Value Decomposition for Visual Geometry Model Compression](<https://arxiv.org/abs/2612.00946>)
- 2026-11-30 · [GeoRecall: Streaming Spatial Reasoning through Cross-Level Geometry and Historical Evidence Re-reading](<https://arxiv.org/abs/2611.40597>)
- 2026-11-30 · [GT-VLM: Learning to Reason and Act with Geometry Tokens](<https://arxiv.org/abs/2611.41145>)
- 2026-11-30 · [World As a Program: Programmable Spatial Reasoning for Multimodal LLMs](<https://arxiv.org/abs/2611.40532>) · [Project](<https://dreammr.github.io/WoRld-As-a-Program/>)
- 2026-11-30 · [Dynamics-Claw: Harnessing Streaming Video in the Physical 4D World](<https://arxiv.org/abs/2611.41695>) · [Project](<https://dynamics-claw.pages.dev/>)
- 2026-11-30 · [Anytime Spatio-Semantic 3D Grounding for Online Navigation](<https://arxiv.org/abs/2612.38041>) · [OpenReview](<https://openreview.net/forum?id=paRG7TZms6>) · CoRL 2026 Workshop SISREN · arXiv公开稿
- 2026-11-30 · [Where Have I Been? Benchmarking Trajectory-Level Spatial Reasoning in Egocentric Walkthroughs](<https://arxiv.org/abs/2611.40471>)
- 2026-11-30 · [StreamTAP3D: Streaming 3D Point Tracking with Hybrid Memory](<https://arxiv.org/abs/2611.41415>) · [Code](<https://github.com/Charlie839242/StreamTAP3D>) · [Project](<https://charlie839242.github.io/StreamTAP3D-page/>)
- 2026-11-29 · [Nav3R: Streaming Scene Reconstruction for Embodied Understanding and Navigation](<https://arxiv.org/abs/2611.39285>) · [Code](<https://github.com/AIGeeksGroup/Nav3R>) · [Project](<https://aigeeksgroup.github.io/Nav3R/>)
- 2026-11-29 · [CORA: Geometry- and Question-Aware Token Pruning for Multi-View 3D Reasoning in VLMs](<https://arxiv.org/abs/2611.39210>) · [Project](<https://nitishshukla86.github.io/CORA>)
- 2026-11-27 · [Structured 3D Scene Representations Improve VLM Spatial Reasoning](<https://arxiv.org/abs/2611.38360>)
- 2026-11-26 · [Reconsolidatable Streaming 3D Reconstruction](<https://arxiv.org/abs/2611.36099>) · [Code](<https://github.com/robbyant/lingbot-map-v2>) · [Project](<https://technology.robbyant.com/lingbot-map-v2>)
- 2026-11-25 · [Linear-Time Online Visual Geometry Transformer with Hybrid Architecture](<https://arxiv.org/abs/2611.33650>) · [Code](<https://github.com/UNITES-Lab/linear-vggt>)
- 2026-11-24 · [MoGe-4D: Efficient, Flexible, and Unified Dense 4D Reconstruction and Tracking](<https://arxiv.org/abs/2611.32198>) · [Project](<https://microsoft.github.io/MoGe-4D/>)
- 2026-11-22 · [Bridging Blind Spots With Words: Decentralized Multi-View Spatial Reasoning via Language-Constrained Communication](<https://arxiv.org/abs/2611.29112>)
- 2026-11-22 · [Continuous-time 4D Reconstruction via Event-guided Latent Feature Interpolation](<https://arxiv.org/abs/2611.29838>) · BMVC 2026
- 2026-11-21 · [S-Mind: Internalizing Multi-View Geometry for Spatial Intelligence](<https://arxiv.org/abs/2611.28649>) · [Code](<https://github.com/KANABOON1/S-Mind>) · [Project](<https://kanaboon1.github.io/S-Mind/>)
- 2026-11-21 · [STAC++: Plug-and-Play Adaptive Spatio-Temporal Aware Cache Compression for Streaming 3D Reconstruction](<https://arxiv.org/abs/2611.28793>)
- 2026-11-20 · [StereoVLM: Binocular Vision-Language Models for Metric 3D Spatial Reasoning](<https://arxiv.org/abs/2611.27915>)
- 2026-11-20 · [QuantStream3D: Geometry-Aligned Low-Bit KV Cache Quantization for Streaming Visual Geometry Transformers](<https://arxiv.org/abs/2611.27901>) · [Code](<https://github.com/ZunhaiSu/QuantStream3D>)
- 2026-11-19 · [Thinking in Streams: Proactive Spatial Reasoning with Vision-Language Models](<https://arxiv.org/abs/2611.25865>)
- 2026-11-18 · [Stable3R: Streaming 3D Reconstruction with Stable Geometric References](<https://arxiv.org/abs/2611.41722>) · [Code](<https://github.com/venite-xjc/Stable3R>) · [Project](<https://venite-xjc.github.io/Stable3R-page/>) · [OpenReview](<https://openreview.net/forum?id=A2C5edhRjI>) · NeurIPS 2026 Poster · arXiv公开稿
- 2026-11-18 · [ReMiC: Representation-Driven Token Pruning for 3D VLMs via Minimax Hierarchical Clustering](<https://arxiv.org/abs/2611.28124>) · [Code](<https://github.com/yrbkf/ReMiC>)
- 2026-11-16 · [A Robust SLAM System Enhanced for Degenerate Motion Scenarios via Semantic Filtering and Bayesian Motion Consistency](<https://arxiv.org/abs/2612.39860>)
- 2026-11-15 · [Pros4D: Modeling Evolving 4D Worlds in Latent Space for Dynamic Spatial Reasoning](<https://arxiv.org/abs/2611.19803>) · [Project](<https://pros4d.github.io/>)
- 2026-11-11 · [SpaceMCP: Vision Language Model Spatial Reasoning via Model Context Protocol](<https://arxiv.org/abs/2611.15680>)
- 2026-11-09 · [HIST3R: Decomposing and Rectifying State Updates with History for Streaming 3D Reconstruction](<https://arxiv.org/abs/2611.12011>) · [Project](<https://kennethyangg.github.io/HIST3R>)
- 2026-11-09 · [DyGS-Dataset: A High-Fidelity and Temporal-stable Dynamic 3DGS Dataset](<https://arxiv.org/abs/2612.37418>) · [Project](<https://huggingface.co/datasets/LeeXiangNO1/DyNativeGaussian_sequence>) · ACM Multimedia 2026
- 2026-11-06 · [BEV3SR: Evidence-Aware 3D Spatial Reasoning from Video](<https://arxiv.org/abs/2611.09816>)
- 2026-11-05 · [XM4D: 4D Reconstruction through Certifiable Geometric Optimization](<https://arxiv.org/abs/2611.07902>) · [Code](<https://github.com/ComputationalRobotics/XM4D-release>) · [Project](<https://computationalrobotics.seas.harvard.edu/XM4D/>)
- 2026-11-05 · [MetricTrail: Revisiting the Power of Metric Depth and Local Optimization for Long-Sequence Streaming 3D Reconstruction](<https://arxiv.org/abs/2611.07555>) · [Code](<https://github.com/nv-tlabs/vipe>) · [Project](<https://research.nvidia.com/labs/sil/projects/metrictrail/>)
- 2026-11-03 · [Mamba3R: Fixed-Capacity Selective State Memory for Long-Sequence 3D Reconstruction](<https://arxiv.org/abs/2611.04221>)
- 2026-11-01 · [Reconstruction as Spatial Evaluation: Diagnosing Cross-View Spatial Intelligence in Large Vision-Language Models](<https://arxiv.org/abs/2611.02026>)
- 2026-10-31 · [SceneBound: How Much Should a Streaming 3D Reconstruction Model Remember?](<https://arxiv.org/abs/2611.00756>)
- 2026-10-26 · [Learning and Reasoning with Geometry: How Generation Helps Spatial Understanding](<https://arxiv.org/abs/2610.36022>) · [Code](<https://github.com/hku-sail/GeoUG>) · [Project](<https://yangr116.github.io/geoug-project-page/>)
- 2026-10-24 · [GeoLift: Grounding Video Spatial Reasoning in Explicit 3D Maps](<https://arxiv.org/abs/2610.33558>)
- 2026-10-22 · [Stream4D: Streaming 4D Reconstruction with Training-free Motion Decoupling via Causal KV-Cache Attention](<https://arxiv.org/abs/2610.31320>) · ACM MM 2026 接收
- 2026-10-21 · [Think-Capture: Active 3D Geometry Acquisition for Spatial Reasoning in Vision-Language Models](<https://arxiv.org/abs/2610.29232>) · [Code](<https://github.com/819346675/Think-Capture>)
- 2026-10-20 · [Causal Spatiotemporal State Evolution for Monocular 4D Reconstruction](<https://arxiv.org/abs/2610.27594>)
- 2026-10-18 · [ReDT: Resolution-Decoupled Visual Geometry Transformer](<https://arxiv.org/abs/2610.25517>)
- 2026-10-15 · [DK-VLM: Geometry as Position for Spatial Reasoning in Vision-Language Models](<https://arxiv.org/abs/2610.22356>) · [Code](<https://github.com/sumuru789/DK-VLM>) · [Project](<https://sumuru789.github.io/DK-VLM-website/>)
- 2026-10-15 · [Thinking from Above: Efficient Spatial Reasoning with Bird&#x27;s-Eye-View Visual Tokens](<https://arxiv.org/abs/2610.22700>)
- 2026-10-14 · [Industrial-Grade Visual Odometry: Tightly Coupled Encoder Fusion in cuVSLAM](<https://arxiv.org/abs/2612.25196>)
- 2026-10-12 · [UniMetric: Universal Metric Scale Recovery for Visual Geometry Foundation Models](<https://arxiv.org/abs/2610.16945>) · [Code](<https://github.com/yanglei18/UniMetric>)
- 2026-10-09 · [GeoGR: Spatial-Semantic Token Compression and Group Routing for Efficient 3D VLMs](<https://arxiv.org/abs/2610.13035>) · [Code](<https://github.com/EIT-NLP/GeoGR>)
- 2026-10-08 · [Slot3R: Set-Associative Spatial Memory for Streaming 3D Reconstruction](<https://arxiv.org/abs/2610.12282>) · [Code](<https://github.com/Westlake-AGI-Lab/Slot3R>) · [Project](<https://ashleyxyz.github.io/Slot-3R/>)
- 2026-10-08 · [PointVGGT: Zero-Shot Multiview RGB-D Point Cloud Registration with Visual Geometry Foundation Priors](<https://arxiv.org/abs/2610.11612>) · [Project](<https://github.com/Jiang-HB/PointVGGT>)
- 2026-10-07 · [DynStream: Online Streaming 4D Gaussian Reconstruction of Dynamic Worlds from Unposed Video](<https://arxiv.org/abs/2610.09720>)
- 2026-10-06 · [SpaTime: Streaming Vision-Language Models for Spatio-temporal Reasoning](<https://arxiv.org/abs/2610.08713>)
- 2026-10-03 · [LR-Bench: Diagnosing and Mitigating Left-Right Confusion in MLLMs for Human-Centric Spatial Understanding](<https://arxiv.org/abs/2612.30357>) · [OpenReview](<https://openreview.net/forum?id=ZAAw3xpEYj>) · OpenReview公开投稿 · arXiv公开稿
- 2026-10-03 · [EvUBody: Resolving Kinematic Ambiguity in Event-Assisted Joint Upper-Body and Hand Reconstruction](<https://arxiv.org/abs/2612.33069>) · [Code](<https://github.com/xplin13/EvUBody>) · [Project](<https://xplin13.github.io/EvUBody/>) · [OpenReview](<https://openreview.net/forum?id=2YtEGorbS3>) · OpenReview公开投稿 · arXiv公开稿
- 2026-10-03 · [Mind the Space: Benchmarking Spatial State Evolution in Video World Models](<https://arxiv.org/abs/2612.32905>) · [Code](<https://github.com/XinyunLiu123/MTS-Bench>) · [Project](<https://mts-bench.github.io/>) · [OpenReview](<https://openreview.net/forum?id=Kff8gFq3Ea>) · OpenReview公开投稿 · arXiv公开稿
- 2026-10-03 · [SampleSplat: Efficient Feed-Forward 3D Gaussian Splatting via Scene-Aware Spatial Sampling](<https://arxiv.org/abs/2612.34595>) · [OpenReview](<https://openreview.net/forum?id=gAbzu4hIqM>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [DMap: Efficient Dense Matching and Bundle Adjustment for Accurate 3D Reconstruction](<https://arxiv.org/abs/2612.35478>) · [Code](<https://github.com/cvg/dmap>) · [OpenReview](<https://openreview.net/forum?id=iikGG5Se3J>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [Can Learning to Answer Spatial Questions Improve Novel-View Generation?](<https://arxiv.org/abs/2610.20610>) · [Project](<https://cvlab-kaist.github.io/Ask4NV/>) · [OpenReview](<https://openreview.net/forum?id=n5xqtaBt3j>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [Learning a Spatial Memory Codec for Video World Models](<https://arxiv.org/abs/2612.36761>) · [Project](<https://aslyansky-m.github.io/spatial-memory-codec/>) · [OpenReview](<https://openreview.net/forum?id=C68dkCRT6J>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [Feed-forward Novel View Synthesis using Latent Representations for In-the-Wild Images](<https://arxiv.org/abs/2612.29443>) · [OpenReview](<https://openreview.net/forum?id=5dWjXQoyPp>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [GRACE: Generalizable Camera-Agnostic Ray Encoding for 3D Reconstruction](<https://arxiv.org/abs/2612.38240>) · [OpenReview](<https://openreview.net/forum?id=O7JmoH92hs>) · 早期投稿GLARE已从ICLR 2027撤回 · 当前为GRACE公开预印本
- 2026-10-03 · [CARE3R: Contact-Aware Feed-Forward 3D Reconstruction for Surgical Endoscopy](<https://arxiv.org/abs/2612.37408>) · [Code](<https://github.com/BeileiCui/CARE3R>) · [Project](<https://beileicui.github.io/CARE3R/>) · [OpenReview](<https://openreview.net/forum?id=dFKWjI4rsa>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [Matched, but Where? Query-Conditioned Point Prediction for 3DGS-based Visual Localization](<https://arxiv.org/abs/2612.37525>) · [Code](<https://github.com/ZizhuoLi/ReCoLoc>) · [Project](<https://zizhuoli.github.io/ReCoLoc/>) · [OpenReview](<https://openreview.net/forum?id=XSoAH3GPyx>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [SyncTAP: Tracking Any Point from Unsynchronized Multi-View Videos](<https://arxiv.org/abs/2612.36259>) · [Project](<https://kaist-viclab.github.io/synctap-site/>) · [OpenReview](<https://openreview.net/forum?id=rB5EnFgmGI>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [GeoReader: Learning Latent Geometry for Spatial Reasoning in Vision-Language Models](<https://arxiv.org/abs/2610.18694>) · [Code](<https://github.com/iris0329/GeoReader>) · [Project](<https://iris0329.github.io/georeader-homepage/>) · [OpenReview](<https://openreview.net/forum?id=IAZxLqJCLZ>) · ICLR 2027公开投稿
- 2026-10-03 · [DeSpatial: The devil of Agentic Spatial Reasoning Lies in 3D Itself](<https://arxiv.org/abs/2610.20990>) · [OpenReview](<https://openreview.net/forum?id=9xO8N2Gto8>) · ICLR 2027公开投稿
- 2026-10-03 · [ReTAC: Residual Test-Time Agentic Computation for Video Spatial Reasoning](<https://arxiv.org/abs/2610.16315>) · [Project](<https://yike-wu.github.io/ReTAC/>) · [OpenReview](<https://openreview.net/forum?id=2IvtfALGe1>) · ICLR 2027投稿已撤回，arXiv版本公开
- 2026-10-03 · [Seek-and-View Reasoning for Multi-View Spatial Understanding](<https://arxiv.org/abs/2610.11810>) · [Project](<https://seekandview2026.github.io/>) · [OpenReview](<https://openreview.net/forum?id=h0PK0nlkuc>) · OpenReview投稿已撤回 · arXiv公开稿
- 2026-10-03 · [S2Tok: Streaming 3D Gaussian Reconstruction with Persistent Spatial Tokens](<https://arxiv.org/abs/2610.08978>) · [Code](<https://github.com/Applied-Intuition-Open-Source/S2Tok>) · [Project](<https://s2tok.github.io/>) · [OpenReview](<https://openreview.net/forum?id=h2AYyJY7cs>) · OpenReview公开投稿 · arXiv公开稿
- 2026-10-03 · [BEHAVIOR-Spatial Benchmark: Evaluating Spatial Understanding for Robotics](<https://arxiv.org/abs/2610.34051>) · [Code](<https://github.com/arielchen07/BEHAVIOR-Spatial-benchmark>) · [OpenReview](<https://openreview.net/forum?id=Kr9yL2i3YQ>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [CoMO4D: Temporally Consistent Multi-Object 4D Generation from a Single Monocular Video](<https://arxiv.org/abs/2612.41988>) · [OpenReview](<https://openreview.net/forum?id=sfkTQ77SdU>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [HandCrafter: Monocular 3D Hand Motion Reconstruction with Multi-View Video Diffusion Priors](<https://arxiv.org/abs/2612.45443>) · [Project](<https://handcrafter-project.github.io/>) · [OpenReview](<https://openreview.net/forum?id=hBpdqcsLMz>)
- 2026-10-03 · [MindView: Benchmarking Generative Multi-View Spatial Intelligence](<https://arxiv.org/abs/2610.28622>) · [Code](<https://github.com/Yanbo-23/MindView>) · [Project](<https://yanbo-23.github.io/MindView/>) · [OpenReview](<https://openreview.net/forum?id=egN29LQsiE>)
- 2026-10-01 · [RelationVGGT: Visual Geometry Transformers for 3D Spatial Relation Segmentation](<https://arxiv.org/abs/2610.00970>) · [Code](<https://github.com/minsu1206/RelationVGGT>) · [Project](<https://relationvggt.github.io/>) · [OpenReview](<https://openreview.net/forum?id=sV4QSsSN7r>) · NeurIPS 2026 Poster · arXiv公开稿
- 2026-10-01 · [From Reasoning Failures to Composable Video Spatial Intelligence](<https://arxiv.org/abs/2610.01999>)
- 2026-09-30 · [KilometerVision: A New Frontier for Large-Scale Spatial Intelligence in VLMs](<https://arxiv.org/abs/2609.39588>) · [Project](<https://perception-test-challenge.github.io/kilometervision.html>)
- 2026-09-29 · [Imagine3D-LLM: Teaching MLLMs to Imagine 3D Scenes Before Answering](<https://arxiv.org/abs/2609.38177>) · [Project](<https://cvlab-kaist.github.io/Imagine3D-LLM/>) · [OpenReview](<https://openreview.net/forum?id=masWIidGAx>)
- 2026-09-29 · [ORMA: Optimization-based Monocular 4D Reconstruction of Articulated Animals](<https://arxiv.org/abs/2609.37986>) · [OpenReview](<https://openreview.net/forum?id=NuaRNsUfMl>) · ICLR 2027投稿已撤回，arXiv版本公开
- 2026-09-29 · [S4VY: Segment Anything in Feed-Forward 4D Visual Geometry](<https://arxiv.org/abs/2609.36875>) · [Code](<https://github.com/Evergreen0929/S4VY>) · [Project](<https://evergreen0929.github.io/projects/s4vy.html>)
- 2026-09-28 · [Geometric Encoding for Spatial Reasoning in Vision-Language Models](<https://arxiv.org/abs/2609.34148>)
- 2026-09-28 · [Long Time No See: Benchmarking VLMs for Out-of-Sight Spatiotemporal Reasoning in Egocentric Videos](<https://arxiv.org/abs/2609.34630>) · [Code](<https://github.com/Beyond3D-bench/vlm-evaluation>) · [Project](<https://beyond3d-bench.github.io/website/>)
- 2026-09-28 · [VCN-Bench: A Video-Contextualized Navigation Benchmark for Spatial Reasoning over Prior Visual Experience](<https://arxiv.org/abs/2609.34687>) · [Code](<https://github.com/siqiZ805/VCN-Bench>)
- 2026-09-27 · [SpatialSpeak: QA-Native Reconstruction with Local and Global Context for Spatial Chain-of-Thought Reasoning](<https://arxiv.org/abs/2609.33616>) · [Project](<https://yangcaoai.github.io/SpatialSpeak/>)
- 2026-09-27 · [VGGT-Diff: Visual Geometry Meets Diffusion for Sparse-View Novel View Synthesis](<https://arxiv.org/abs/2609.33253>) · [Code](<https://github.com/chenkangjie1123/VGGT-Diff>)
- 2026-09-21 · [AnalogDepth: Multi-view Geometry from FPV drones under Analog Video Transmission](<https://arxiv.org/abs/2609.24312>)
- 2026-09-20 · [RegVGGT: Sustainable Visual Geometry Grounding for Streaming via Regulated Memory](<https://arxiv.org/abs/2609.23286>) · [Code](<https://github.com/amao996/RegVGGT>)
- 2026-09-20 · [VGGT-Prime: Compute-Adaptive Mixture-of-Heads for Efficient Visual Geometry Transformers](<https://arxiv.org/abs/2609.23733>)
- 2026-09-15 · [G3AR: Graph-Guided Neural Visual Geometry for Scalable Multi-Sequence Aerial Registration](<https://arxiv.org/abs/2609.16603>)
- 2026-09-08 · [Point4D: Long-range 4D Motion Reconstruction](<https://arxiv.org/abs/2609.09145>) · [Code](<https://github.com/point-4d/Point4D>) · [Project](<https://point-4d.github.io>)
- 2026-09-07 · [MV-STRIDE: Enabling MLLMs to Master Multi-View Spatial Reasoning via Hierarchical Capability Modeling](<https://arxiv.org/abs/2609.07258>) · [Code](<https://github.com/co1dspring/MV-STRIDE>) · [Project](<https://co1dspring.github.io/MV-STRIDE/>)
- 2026-09-03 · [Puffin-World: Scaling a Unified Multimodal Model with Native 3D World States](<https://arxiv.org/abs/2609.04196>) · [Code](<https://github.com/KangLiao929/Puffin>) · [Project](<https://kangliao929.github.io/projects/puffin-world/>)
- 2026-08-27 · [Revisiting Local Context for Long-Horizon Streaming 3D Reconstruction](<https://arxiv.org/abs/2608.27529>) · [Code](<https://github.com/amap-cvlab/ABot-Recon>) · [Project](<https://amap-cvlab.github.io/ABot-Recon-html/>)
- 2026-08-13 · [EgoMonth: A Month-Level Egocentric Video Benchmark for Long-Term Spatiotemporal Memory](<https://arxiv.org/abs/2608.13113>)
- 2026-08-13 · [CoverPrune: Coverage-Driven Token Pruning for 3D VLMs via Optimal Transport](<https://arxiv.org/abs/2608.13226>) · [Code](<https://github.com/Brucess/CoverPrune>)
- 2026-08-11 · [Multi-View Relational Distillation for Spatial Reasoning with Vision-Language Models](<https://arxiv.org/abs/2608.10864>) · [Code](<https://github.com/kietngt00/MVRD>) · [OpenReview](<https://openreview.net/forum?id=VZx7BlptSD>) · NeurIPS 2026 Poster · arXiv公开稿
- 2026-08-06 · [GST-Bench: Can VLMs Develop Global Spatial Awareness from Video?](<https://arxiv.org/abs/2608.05747>) · [Code](<https://github.com/qwerirwq/GST-Bench>) · [Project](<https://qwerirwq.github.io/GST-Bench/>)
- 2026-08-04 · [Qwen-3D: A Generalist 3D Vision-Language Model for Spatial Understanding](<https://arxiv.org/abs/2608.02980>) · [Code](<https://github.com/ll220/qwen3d>) · [Project](<https://qwen-3d.github.io/>)
- 2026-08-02 · [3DZip: Spatial-Aware Feature Diversity-Guided Token Compression for 3D Question Answering](<https://arxiv.org/abs/2608.01185>) · [Code](<https://github.com/cvsp-lab/3DZip>) · [Project](<https://cvsp-lab.github.io/3DZip/>) · ECCV 2026

### CWM相关工作（94）

- 2026-12-23 · [Litchi: A Multiscale Agentic Simulator for Physical AI](<https://arxiv.org/pdf/2612.38163v1>) · [Project](<https://litchibot.com/world>) · 团队白皮书 · arXiv公开稿
- 2026-12-21 · [LLScenes: A Dataset of High-Fidelity 3D Scenes Modeled Agentically from Real-World Scans](<https://arxiv.org/abs/2612.34577>)
- 2026-12-21 · [From Imagining Questions to Imagining Tools: Building Executable World Models for Simulation Question Answering](<https://arxiv.org/abs/2612.35255>) · [Code](<https://github.com/kauroy1994/imagine-tools>) · [Project](<https://kauroy1994.github.io/imagine-tools/>)
- 2026-12-20 · [ScenePress: Fast, Low-Cost, Simulation-Ready Indoor Worlds from Lightweight LLMs](<https://arxiv.org/abs/2612.33100>)
- 2026-12-20 · [FrontierAnimation: Benchmarking the Limits of Coding Agents on Complex 2D and 3D Animation Tasks](<https://arxiv.org/abs/2612.33372>)
- 2026-12-18 · [ExecWorld: Sim-Ready World Modeling from Embodied Videos via Task-Execution Feedback](<https://arxiv.org/abs/2612.31059>) · [Project](<https://execworld.github.io/>)
- 2026-12-17 · [DriveMirror: Benchmarking Executable Driving Scene Construction from Video and Language](<https://arxiv.org/abs/2612.29442>) · [Code](<https://github.com/H-EmbodVis/DriveMirror>) · [Project](<https://h-embodvis.github.io/DriveMirror/>)
- 2026-12-17 · [GameEvoBench: Evaluating Multimodal Coding Agents under Evolving Game Requirements](<https://arxiv.org/abs/2612.28293>) · [Project](<https://zhouthic13.github.io/GameEvoBench-website/>)
- 2026-12-17 · [Do LLMs Need a Domain? Learning Action Models for Generalized Planning](<https://arxiv.org/abs/2612.28069>)
- 2026-12-17 · [Ego2Robot: Generating Object-Centric Robot Demonstrations from Egocentric Videos with Astra](<https://arxiv.org/abs/2612.28251>) · [Code](<https://github.com/spencerjlsun/ego2robot-sim>) · [Project](<https://spencerjlsun.github.io/ego2robot-sim/>)
- 2026-12-16 · [3DSceneBench: Can Coding Agents Build Functional and Versatile 3D Worlds?](<https://arxiv.org/abs/2612.25847>) · [Code](<https://github.com/PranaLabs/3DSceneBench>) · [Project](<https://pranalabs.github.io/3DSceneBench/>)
- 2026-12-15 · [Design2Real: Programmable Indoor Walkthrough Video Generation from Floor Plans](<https://arxiv.org/abs/2612.24569>) · [Code](<https://github.com/Westlake-AGI-Lab/Design2Real>) · [Project](<https://chenxi-song.github.io/design2real/>)
- 2026-12-15 · [From Manuals to Worlds: Synthesizing Executable Enterprise Environments for LLM Agents](<https://arxiv.org/abs/2612.23819>)
- 2026-12-14 · [4DCodeArena: Benchmarking Coding Agents for Executable 4D World Modeling](<https://arxiv.org/abs/2612.22564>)
- 2026-12-14 · [MARCS: Multi-Agent Reasoning for CARLA Simulations of Autonomous Driving from the Waymo Open Motion Dataset](<https://arxiv.org/abs/2612.22690>)
- 2026-12-14 · [Code-as-VAE: Executable Program Latents for Video Reconstruction](<https://arxiv.org/abs/2612.22347>) · [Code](<https://github.com/yhz5613813/Code-as-VAE>)
- 2026-12-13 · [ArtiLogic: Manual-Grounded Generation of 3D Appliances with Physically Executable Logic](<https://arxiv.org/abs/2612.20635>) · [Project](<https://jz-wu.github.io/artilogic/>)
- 2026-12-13 · [CoReGen: Coupled Planning and Hierarchical Revision for Physically Interactive Building-Scale Scene Generation](<https://arxiv.org/abs/2612.21056>)
- 2026-12-12 · [CAESR-Bench: Benchmarking Coding Agents for Executable Scene Replication](<https://arxiv.org/abs/2612.19738>) · [Code](<https://github.com/lzhangbj/CAESR-Bench>) · [Project](<https://caesr-bench.github.io>)
- 2026-12-12 · [BlenderArena: A Professional-Pipeline Benchmark for 3D Agents](<https://arxiv.org/abs/2612.19785>) · [Code](<https://github.com/SeeleAI/BlenderArena>)
- 2026-12-10 · [PhysCoder: Monocular Video-to-Simulation via Agentic Algorithm Discovery](<https://arxiv.org/abs/2612.16566>) · [Code](<https://github.com/davidfox-66/PhysCoder>) · [Project](<https://davidfox-66.github.io/PhysCoder>)
- 2026-12-09 · [MetaEnv: Scaling World Complexity in Tool Environment Synthesis](<https://arxiv.org/abs/2612.17495>)
- 2026-12-08 · [SimNet++: From Real Captures to Physically Interactive Worlds](<https://arxiv.org/abs/2612.13621>) · [Project](<https://kaldir.vc.cit.tum.de/simnetpp>)
- 2026-12-08 · [Twin-in-the-Loop: Digital Twins as Persistent Shared State for Multi-Agent Video World Models](<https://arxiv.org/abs/2612.13701>) · [Project](<https://twin-in-the-loop.github.io/>)
- 2026-12-07 · [RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation](<https://arxiv.org/abs/2612.10470>) · [Code](<https://github.com/Adonis-galaxy/RoboCodeVerse>) · [Project](<https://adonis-galaxy.github.io/RoboCodeVerse/>)
- 2026-12-07 · [SceneFabric: Compiling Language into Executable Dynamic Scenes](<https://arxiv.org/abs/2612.11115>)
- 2026-12-07 · [ProxyEditor: Learning Task-Agnostic Video Editing via Edit-Local Executable 3D Proxies](<https://arxiv.org/abs/2612.10888>) · [Code](<https://github.com/Yuanhong-Zheng/proxyeditor>) · [Project](<https://yuanhong-zheng.github.io/proxyeditor/>)
- 2026-12-07 · [WorldRender: A Multi-Modal and Multi-Fidelity Dataset for Proxy-Conditioned World Modeling](<https://arxiv.org/abs/2612.11702>) · [Code](<https://github.com/TencentARC/WorldRender>) · [Project](<https://luocfprime.github.io/WorldRender/>)
- 2026-12-07 · [Programmatic Discovery of Physical Dynamics](<https://arxiv.org/abs/2612.11280>) · [Code](<https://github.com/SakanaAI/AutoSim>)
- 2026-12-07 · [WorldBind: Explicit Correspondence Makes 4D Composition Easy](<https://arxiv.org/abs/2612.11686>) · [Project](<https://worldbind.github.io/>)
- 2026-12-07 · [LynnReal-Omni 2.0: Scaling Agentic Multimodal Video Models with a Director LLM for 1080p Film Production and World Interaction](<https://arxiv.org/abs/2612.11071>) · [Code](<https://github.com/LynnReal-AI/LynnReal>)
- 2026-12-07 · [Mathes: Multi-Agent Tool Harness Framework with Evolving Strategies for Agentic Single-view 3D Reconstruction](<https://arxiv.org/abs/2612.10899>) · [Code](<https://github.com/adamcwan/mathes>) · [Project](<https://adamcwan.github.io/mathes-page/>)
- 2026-12-07 · [UniGameBench: Unified Benchmark for Diverse Game Generation with Fine-Grained Vision-Grounded Verification](<https://arxiv.org/abs/2612.10323>)
- 2026-12-06 · [Learning First-Order Symbolic Visual World Models for Multi-Skill Robot Manipulation](<https://arxiv.org/abs/2612.09464>)
- 2026-12-05 · [GameRecon: Benchmarking and Advancing Interactive World Reconstruction through Recursive Self-Improvement](<https://arxiv.org/abs/2612.08539>) · [Project](<https://github.com/learnmorezhan/GameRecon>)
- 2026-12-05 · [Harness4D: Closed-Loop 4D Perception, Physical Verification, and Interaction-Specific Refinement for Agentic Monocular Real2Sim](<https://arxiv.org/abs/2612.08678>) · [Code](<https://github.com/zcychar/Harness4D>)
- 2026-12-04 · [EleNav: Sim-to-Real Social Navigation in Dynamic Elevator Scenes with a Code World Model](<https://arxiv.org/abs/2612.07016>) · [Project](<https://li-yitong.github.io/EleNav/>)
- 2026-12-01 · [RoboSimReady: Can Coding Agents Construct Simulation from Real Observation for Robot Interaction?](<https://arxiv.org/abs/2612.00957>) · [Code](<https://github.com/RoboSimReady/code>) · [Project](<https://robosimready.github.io>)
- 2026-12-01 · [Loop2Scenic: A Self-Refining Agentic Framework with Closed-Loop Visual Feedback for Multimodal Safety-Critical Driving Scenario Generation](<https://arxiv.org/abs/2612.02878>) · [Project](<https://tum-avs.github.io/Loop2Scenic/>)
- 2026-11-30 · [Code2RSI: Towards Recursive Self-Improvement for Real-to-Sim Code World Models](<https://arxiv.org/abs/2611.40749>) · [Code](<https://github.com/AIGeeksGroup/Code2RSI>) · [Project](<https://aigeeksgroup.github.io/Code2RSI/>)
- 2026-11-30 · [GameRecreationBench: Can Multimodal Coding Agents Recreate Games through Interactive Play?](<https://arxiv.org/abs/2611.41733>) · [Code](<https://github.com/GameRecreationBench/GameRecreationBench>) · [Project](<https://GameRecreationBench.github.io>)
- 2026-11-30 · [RIFT: How Faithfully Can Agents Reconstruct Interactive Worlds?](<https://arxiv.org/abs/2611.41314>) · [Code](<https://github.com/JunhaoWu7/RIFT>) · [Project](<https://rift-team.github.io>)
- 2026-11-30 · [Ref-Renderer: Beyond Geometric Proxies for Appearance-Aware Video Worlds](<https://arxiv.org/abs/2611.41277>) · [Project](<https://aawangas.github.io/ref-renderer/>)
- 2026-11-28 · [AAAWorld: How Far Are We From Generating AAA Games With a Single Prompt?](<https://arxiv.org/abs/2611.38800>) · [Code](<https://github.com/InfRec-Cardinal/AAAWorld>) · [Project](<https://bench.cardinal-agi.com/aaaworld>)
- 2026-11-27 · [Predictive Code Worlds: Write the World First, Then Predict It, for Robot Code Agents](<https://arxiv.org/abs/2611.36808>)
- 2026-11-26 · [VideoCoS: When Do Executable World States Help Video Reasoning and Generation?](<https://arxiv.org/abs/2611.35375>) · [Code](<https://github.com/Yui010206/VideoCoS-code>) · [Project](<https://videocos.github.io/>)
- 2026-11-26 · [From Watching to Playing: Auto-Playing Video Games with a Self-Constructed Code World Model](<https://arxiv.org/abs/2611.35702>)
- 2026-11-26 · [EnRealWorld: 4D World Creation as Agentic Engineering](<https://arxiv.org/abs/2611.36327>) · [Code](<https://github.com/ZihanGuo1024/EnRealWorld>) · [Project](<https://zihanguo1024.github.io/EnRealWorld/>)
- 2026-11-26 · [ReWorldBench: Evaluating Code-Based Reconstruction and Editing of Realistic 3D Scenes](<https://arxiv.org/abs/2611.36206>)
- 2026-11-26 · [PlayCompass: Recursive Self-Improvement for Game Generation with Visually Grounded Evolving Rubrics](<https://arxiv.org/abs/2611.36378>) · [Code](<https://github.com/fuxiangzhai/PlayCompass>) · [Project](<https://fuxiangzhai.github.io/PlayCompass/>)
- 2026-11-25 · [ProxyGenBench: Benchmarking Proxy-Guided Video Generation](<https://arxiv.org/abs/2611.34457>) · [Code](<https://github.com/2kxx/ProxyGenBench>) · [Project](<https://2kxx.github.io/ProxyGenBench/>)
- 2026-11-25 · [Neural Rendering Compiler: Generative Video Models as Programmable Renderers](<https://arxiv.org/abs/2611.34680>) · [Project](<https://openraiser.github.io/NeurCo>)
- 2026-11-25 · [WorldInteract: Controllable Streaming Video Generation for Multi-Material Interactions](<https://arxiv.org/abs/2611.34730>)
- 2026-11-25 · [Rehearse in 3D, Render in 2D: Physically Consistent and Editable Robot World Models](<https://arxiv.org/abs/2611.34288>) · [Project](<https://metaengine-world.github.io/RehearsalWorld/>)
- 2026-11-24 · [CodeWAM: A Code World Action Model for End-to-End Autonomous Driving](<https://arxiv.org/abs/2611.32483>)
- 2026-11-24 · [Playfulness as Feedback for Agentic Game Development](<https://arxiv.org/abs/2611.33457>) · [Code](<https://github.com/showlab/Play2Evolve>) · [Project](<https://showlab.github.io/Play2Evolve/>)
- 2026-11-23 · [CineAct: Interaction-State Agents for Playable, Branching Film Generation](<https://arxiv.org/abs/2611.30613>)
- 2026-11-20 · [SceneRuler: Measuring Physical Quantities in Video via Minimal Sufficient Reconstruction](<https://arxiv.org/abs/2611.26994>)
- 2026-11-19 · [SceneAnything: Agentic Reconstruction of Large-Scale Mesh Scenes from a Single Video](<https://arxiv.org/abs/2611.25340>)
- 2026-11-18 · [3D GameDev Arena: Benchmarking Coding Agents That Plan, Build, and Playtest extreme Long-Horizon Browser Games](<https://arxiv.org/abs/2611.24073>) · [Project](<https://baibizhe.github.io/gamearena/>)
- 2026-11-13 · [OCTAVE: A Capability-Resolved Benchmark for End-to-End HTML5 Game Generation](<https://arxiv.org/abs/2611.17681>) · [Code](<https://github.com/rezona-ai/octave-bench>)
- 2026-11-11 · [VibePrevisBench: Evaluating Agentic Coding for 4D Scene Generation in Blender](<https://arxiv.org/abs/2611.15789>) · [Code](<https://github.com/vibeprevisbench/vibeprevisbench>) · [Project](<https://vibeprevisbench.github.io/>)
- 2026-11-08 · [Spatial Harness: Grounding Spatial Reasoning in Executable World States with Physics Engines](<https://arxiv.org/abs/2611.11344>) · [Code](<https://github.com/tmlr-group/Spatial-Harness>)
- 2026-11-06 · [Frontier3DBench: Benchmarking Coding Agents for 3D Creation across Objects, Scenes, and Interactive Open Worlds](<https://arxiv.org/abs/2611.09017>) · [Code](<https://github.com/Einsia/Frontier3D>) · [Project](<https://lab.einsia.ai/frontier3dbench>)
- 2026-10-29 · [Algebraic World Model: From Exploration to Proofs](<https://arxiv.org/abs/2610.40503>) · [Project](<https://ephemeral6.github.io/awm-site/>)
- 2026-10-28 · [Cinematize from Unreal: Agentic Choreography for Controllable World Simulation](<https://arxiv.org/abs/2610.38468>)
- 2026-10-26 · [PhysEvolve: Verifier-grounded Self-evolution for Physical Reasoning with Executable Worlds](<https://arxiv.org/abs/2610.34921>) · [Code](<https://github.com/yelonhu/PhysEvolve>) · [Project](<https://yelonhu.github.io/physevolve-page/>)
- 2026-10-24 · [Build, Don&#x27;t Play: Self-Improving LLM Research Agents Develop a Hearthstone Battlegrounds AI That Rivals Top Players](<https://arxiv.org/abs/2610.33845>)
- 2026-10-23 · [Tempo-Zero: Recursive Self-Play in Executable Worlds for Video Reasoning](<https://arxiv.org/abs/2610.32433>) · [Code](<https://github.com/Alchemist-Jo/tempo-zero-code>) · [Project](<https://alchemist-jo.github.io/tempo-zero/>)
- 2026-10-22 · [AnyGameRenderer: Entity-Consistent Generative Rendering Across Games and an Entity-Level Benchmark](<https://arxiv.org/abs/2610.31466>) · [Code](<https://github.com/AlayaLab/AnyGameRenderer>) · [Project](<https://alaya-lab.github.io/AnyGameRenderer/>)
- 2026-10-22 · [WorldMirror: Agentic Real-to-Sim Generation of Interactive Worlds from In-the-Wild Robot Demonstrations](<https://arxiv.org/abs/2610.31834>) · [Project](<https://worldmirror-page.github.io/>)
- 2026-10-20 · [SolarRenderer: Few-Step Generative Reference Rendering](<https://arxiv.org/abs/2610.28630>) · [Code](<https://github.com/Enderfga/SolarRenderer>) · [Project](<https://enderfga.cn/SolarRenderer>)
- 2026-10-13 · [A Declared World Model: Language Models Write the Rules of the Scene They are Shown](<https://www.preprints.org/manuscript/202610.1139/v1>)
- 2026-10-13 · [Write Once, Plan Many: Building Reusable Visual Planning Systems from One Scene](<https://arxiv.org/abs/2610.19234>)
- 2026-10-13 · [Code2Worlds-2: Physically Plausible Agent Harness for Embodied World Simulation](<https://arxiv.org/abs/2610.17651>) · [Code](<https://github.com/AIGeeksGroup/Code2Worlds-2>) · [Project](<https://aigeeksgroup.github.io/Code2Worlds-2>)
- 2026-10-10 · [ExeWorldBench: Benchmarking Code-Based Executable 3D World Modeling](<https://arxiv.org/abs/2610.15166>) · [Project](<https://helen1p.github.io/ExeWorldBench/>)
- 2026-10-09 · [RoleWorld: Knowledge Transfer in World Modeling with Functional Role Abstractions](<https://arxiv.org/abs/2610.13172>)
- 2026-10-08 · [Memento 3: Model-Based Recursive Self-Improvement through Reflective Rulebooks](<https://arxiv.org/abs/2610.11794>)
- 2026-10-04 · [Code2Games: Enabling Coding Agents for Gaming World Generation](<https://arxiv.org/abs/2610.05033>) · [Code](<https://github.com/AIGeeksGroup/Code2Games>) · [Project](<https://aigeeksgroup.github.io/Code2Games>)
- 2026-10-03 · [Video2World: Benchmarking Coding Agents for Interactive World Modeling from Embodied Videos](<https://arxiv.org/abs/2610.04432>) · [Code](<https://github.com/AetherLabsAI/Video2World>)
- 2026-10-03 · [VibeArena: Self-Evolving Executable Worlds for Embodied Agents](<https://arxiv.org/abs/2612.32424>) · [OpenReview](<https://openreview.net/forum?id=64gLvkbg9D>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [GRACE-Bench: Can Coding Agents Make Game Systems Work Together?](<https://arxiv.org/abs/2612.34164>) · [Project](<https://huggingface.co/datasets/skylenage-ai/GraceBench>) · [OpenReview](<https://openreview.net/forum?id=KjHrTL5pzx>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-03 · [GameCrafter: An Agentic Framework for Multi-Gameplay Game World Generation](<https://arxiv.org/abs/2612.31544>) · [OpenReview](<https://openreview.net/forum?id=4tTlL9JPPy>) · ICLR 2027 投稿已撤回 · arXiv公开稿
- 2026-10-03 · [BlenderWorld: Benchmarking Visual Agents for 3D Creation from Real-World References](<https://arxiv.org/abs/2610.23986>) · [Code](<https://github.com/QwenLM/BlenderWorld>) · [Project](<https://blenderworld.github.io/>) · [OpenReview](<https://openreview.net/forum?id=Nim9ZlB2Tu>) · ICLR 2027 公开投稿 · arXiv公开稿
- 2026-10-01 · [World Editing: Intervening on Executable Worlds at Increasing Depth](<https://arxiv.org/abs/2610.02331>)
- 2026-09-30 · [Schema: Discovering Unknown Environments via Agentic Program Induction](<https://arxiv.org/abs/2609.39140>) · [Project](<https://schema-harness.github.io/>)
- 2026-09-30 · [Kepler: Auditable World Models for ARC-AGI-3](<https://arxiv.org/abs/2610.00834>)
- 2026-09-28 · [EMPIRIC: Experiment-Driven Learning of Residual World Models for Robot Planning](<https://arxiv.org/abs/2609.35047>) · [Project](<https://yichao-liang.github.io/empiric>)
- 2026-09-10 · [Recursive Code World Models: Building Complex Worlds through Recursive Scene Programs](<https://arxiv.org/abs/2609.11499>) · [Code](<https://github.com/ZhiqiLi-CG/RecursiveCWM_code>) · [Project](<https://zhiqili-cg.github.io/RecursiveCWM>)
- 2026-08-27 · [Code as Worlds: Agentic Discovery of Executable World Representations for Physical Reasoning](<https://arxiv.org/abs/2608.27549>) · [Code](<https://github.com/mirros-lab/code-as-world>) · [Project](<https://mirros-lab.github.io/code-as-world/>)
- 2026-08-14 · [Twin: Playing an Unknown Game with a Test-Time Digital Twin](<https://arxiv.org/abs/2608.14490>)
- 2026-08-07 · [Scenix: Sparse-View 3D Scene Reconstruction via Executable Scene Programs](<https://arxiv.org/abs/2608.07012>)
- 2026-08-06 · [AppDeltaWorld: Transition-Grounded Delta Code World Model for Mobile GUI Agents](<https://arxiv.org/abs/2608.05891>)
- 2026-08-05 · [PhysMind: From Video to Executable Worlds for Training-Free Physical Reasoning](<https://arxiv.org/abs/2608.04575>) · [Code](<https://github.com/PIER-Lab/PhysMind>) · [Project](<https://physmind.github.io/>) · AAAI 2027录用

<!-- papers:end -->

## 推荐论文

欢迎通过Issue提供论文原文，说明程序怎样控制生成画面，或模型如何从视频或多视图重建空间、回答空间问题。有官方代码或项目页也可以附上。可以通过PR补充 [论文清单](data/papers.json) 和 [署名单位](data/affiliations.json)。每篇指定一个专题，模型类型与研究标签可以有多个。arXiv题录保留无版本号的编号，公开的OpenReview独立稿以论坛编号标识。

## 更新方式

榜单按论文官方代码仓库的GitHub Stars降序排列。多篇论文共用一个仓库时合计为一行。每轮只为活跃专题从GitHub读取星数，潜动作独有仓库沿用最后快照。遇到限流时保留上次成功读取的星数和日期，首次取数失败的仓库显示待获取。

arXiv请求超时后会重试一次，遇到HTTP 403则停止本轮请求。检索延期时保留原论文目录及上次成功检索时间，继续刷新星数。下一次到期检查会补查遗漏的时段。

GitHub Actions计划每天北京时间09:15检索论文。当天已成功检索时，定时任务会跳过采集和发布。任务按arXiv题名与摘要检索程序状态驱动生成渲染的工作。Semantic Scholar补充CWM代表论文的后续引用，限流后保留进度供后续重试。可选的仓库Secret `S2_API_KEY` 用于提高该来源的请求配额。

空间重建与推理每天单独检索，时间从上次成功检索前7天起算。检索将视频或多视图等观测条件与空间推理或几何重建任务配对，结果进入 [待核对清单](data/candidates.json)，标记为 `review_topic=spatial`。同时命中两个专题的候选优先进入空间队列。按原文核对首次公开日期与实验后，再将符合条件的论文和导读一同发布。

近期论文从2026年8月1日起回溯，另保留此前收录的经典工作。日期使用arXiv首版或已核实的OpenReview公开日期，同一篇论文取较早者。若会议官网有更早且可核实的公开记录，在 `published_source` 保存对应页面，后续arXiv修订沿用首次公开日期。公开投稿保留相应状态，撤回会议投稿也单独标注。匿名稿显示作者单位尚未公开，具名论文暂缺机构证据时显示待核实。单位可以引自论文首页、结构化作者栏或作者项目页的署名，致谢和资助单位不计入。

CWM新稿标记为 `review_topic=code`，与空间专题一样先进入 [待核对清单](data/candidates.json)。复核时回到论文原文，确认符合条件的工作再补入正式清单。贡献者也可按既有字段编辑清单并提交PR。确认无关的候选可将 `status` 设为 `dismissed`。仅更新 `code` 和 `spatial` 的修订版，保留人工整理的方法说明与官方链接。网页的最近检索时间记录arXiv主源成功时间。

2026年12月1日完成首次回溯，检索了arXiv和OpenReview的公开记录，并用Crossref出版记录核对重名与早期版本。潜动作历史条目保持原样，旧队列中未标明活跃专题的候选暂停按编号复查。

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

每天北京时间09:15云端采集题录，10:15的原文复核任务仅为CWM主库和空间专题整理新增导读并从历史队列回填。运行 `python3 scripts/briefs.py queue` 查看缺件与待复核的arXiv版本。按 `data/papers.json` 中稳定ID把核实后的条目加入 `data/briefs.json`。缺少全文依据时保留题录。更新已有导读前对照论文版本，保留读者收藏与笔记使用的ID。

每篇笔记的 `question` 用于左栏扫读。逐段阅读该版本完整Introduction，将章节锚点或PDF起始页写入 `introduction_source`。在 `introduction` 写至少三个相互承接的中文段落。第一段交代引言开场的任务背景，以及读者理解它所需的已有做法。沿作者实际的论证顺序讲清哪个现象或不足引出了本文的问题，作者为什么采纳这一思路。段数随论文的论证而定。后一段承接前一段留下的疑问。若作者先肯定已有方法，就讲清它解决了哪一步，再用原文的任务或例子解释剩下的困难。若是评测论文，就交代作者为什么需要这组对照。开头保留理解问题所需的背景，性能数字随实验条件放在实验段。引言暂缺时留待核实。另在 `claim` 写一句有证据的研究发现。量化结果要带上任务或对照条件，区分整套方法相对基线的收益与单独组件的消融结果。只有定性证据时写具体观察。将最能支撑判断的实验列在 `experiments` 开头，把最能帮助理解本文差异的工作列在 `related` 开头。精读建议指向能核对判断的章节、图或表。

`study.problem` 写明具体任务与现有方法的困难，`training` 沿一个样本说明监督来自哪里、模型学什么，`protocol` 写实验用的数据、基线及指标，`interpretation` 说明实验支持哪条结论，并指出一种具体的局限。根据论文补充 `hypothesis`、`inference` 与 `follow_up`，交代方法假设、部署时的输入和一个可检验的追问。区分作者的观察与编辑推断，关键数字回查相应版本的原表。

研究簇定位至少对照两篇最接近的工作，给出关系和出处。只把同一协议下的数值绘成一组。能找到有解释力的作者实验图时，附图像地址、图号和具体看点。修订或移除图源前检查正式页面。运行 `python3 -B scripts/briefs.py check` 后提交。发布流程会校验记录结构和图表依赖，实验结论由原文复核者负责。

导读中的全文入口在浏览器内连续显示PDF。可滚动至实验页并保存页码笔记；同一浏览器再次打开同一文件可恢复位置。官方PDF无法跨站读取时可打开官方来源或选择已有PDF，本机文件在浏览器内处理。页面使用随站分发的Mozilla PDF.js 5.6.205，所用运行文件与相应许可证在 `vendor/pdfjs-5.6.205.tar.gz` 内。
