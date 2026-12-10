/**
 * Bilingual site content for Yimin Wang (@yimin0418).
 *
 * HOW TO CUSTOMIZE:
 * 1. Replace placeholder entries marked with `placeholder: true` as your papers,
 *    projects, notes, CV, and experiences mature.
 * 2. To add a real portrait photo, place an image (e.g. `assets/avatar.jpg`) in the
 *    repo and set `SITE_PROFILE.avatarUrl = "assets/avatar.jpg"`.
 * 3. To link your PDF resume, place `assets/cv.pdf` and set `SITE_PROFILE.cvUrl = "assets/cv.pdf"`.
 */

window.SITE_PROFILE = {
  email: "wyimin0418@gmail.com",
  githubHandle: "@yimin0418",
  githubUrl: "https://github.com/yimin0418",
  avatarUrl: "",     // Optional: e.g. "assets/avatar.jpg"
  monogram: "YW",
  cvUrl: "",         // Optional: e.g. "assets/cv.pdf"
  scholarUrl: "",    // Optional: e.g. "https://scholar.google.com/citations?user=..."
};

window.SITE_CONTENT = {
  en: {
    langCode: "en",
    pageTitle: "Yimin Wang — Homepage",
    skipToContent: "Skip to Main Content",
    sidebarLabel: "Section Navigation",
    tabbarLabel: "Main Sections",
    langGroupLabel: "Display Language",
    toggleSidebarLabel: "Toggle Sidebar",
    closeLabel: "Close",

    nav: {
      sectionsTitle: "Sections",
      linksTitle: "Links",
      overview: "Overview",
      research: "Research",
      notes: "Notes",
      profile: "Profile",
      email: "Email",
      github: "GitHub",
      cv: "Curriculum Vitae",
      cvSoon: "Soon",
    },

    hero: {
      name: "Yimin Wang",
      affiliation: "Computer Science Undergraduate · Shanghai University of Electric Power",
      bio: "I am a Computer Science undergraduate at Shanghai University of Electric Power. My research interests lie in Video Understanding and Recursive Self-Improvement—studying how multimodal systems perceive long-horizon temporal dynamics and continually refine their own reasoning.",
      status: "Open to research collaborations and discussions",
      interests: [
        "Video Understanding",
        "Recursive Self-Improvement",
        "Multimodal Reasoning",
      ],
      emailAction: "Email Me",
      copyEmailAction: "Copy Email",
      copiedEmailAction: "Email Copied",
      githubLink: "GitHub (@yimin0418)",
      cvLink: "Download CV (PDF)",
      cvPlaceholder: "CV (PDF · To Be Added)",
      scholarLink: "Google Scholar",
      scholarPlaceholder: "Google Scholar (To Be Added)",
    },

    updates: {
      header: "Recent Updates",
      items: [
        {
          date: "2026.12",
          text: "Launched this bilingual personal academic homepage; placeholders are ready to be filled as research outputs mature.",
          placeholder: true,
        },
        {
          date: "2026.10",
          text: "Placeholder — Ongoing reading and prototype experiments on long-horizon video temporal reasoning.",
          placeholder: true,
        },
        {
          date: "2026.06",
          text: "Placeholder — Reserve this row for an upcoming paper submission, open-source release, or research internship.",
          placeholder: true,
        },
      ],
    },

    research: {
      title: "Research & Projects",
      subtitle: "Structured templates ready for preprints, research prototypes, and open-source tools.",
      filterLabel: "Filter Research Area",
      filters: [
        { id: "all", label: "All" },
        { id: "video", label: "Video" },
        { id: "rsi", label: "Self-Improvement" },
      ],
      actions: {
        readAbstract: "Read Abstract",
        readOverview: "Read Overview",
        cite: "Copy BibTeX",
        code: "View Code",
        codePlaceholder: "Code (To Be Linked)",
      },
      items: [
        {
          id: "paper-video-placeholder",
          category: "video",
          diagram: "video",
          badge: "Template · Preprint",
          venue: "In Preparation · 2026",
          title: "Long-Horizon Temporal Grounding for Multimodal Video Reasoning",
          authorsHtml: "<strong>Yimin Wang</strong>, Collaborator Name (Placeholder)",
          summary: "Placeholder abstract slot for a Video Understanding paper: investigating how hierarchical memory and adaptive frame selection improve reasoning over hour-scale videos.",
          sheetType: "abstract",
          sheetTitle: "Abstract Preview",
          abstract: "This entry demonstrates how your upcoming paper or preprint will appear. Replace the title, author list, venue, and abstract in content.js once your draft is ready. For Video Understanding works, you can also swap the schematic SVG thumbnail for a teaser figure or muted preview clip.",
          highlights: [
            "Problem: Capturing causal dependencies across long, sparse video streams without blowing up context length.",
            "Method Slot: Summarize your core architecture, training recipe, or inference-time strategy in two concise bullets.",
            "Evaluation Slot: Highlight benchmark gains, efficiency metrics, or qualitative demos.",
          ],
          bibtex: `@article{wang2026placeholder_video,\n  title   = {Long-Horizon Temporal Grounding for Multimodal Video Reasoning},\n  author  = {Wang, Yimin and Collaborator, Name},\n  journal = {arXiv preprint arXiv:26XX.XXXXX (Placeholder)},\n  year    = {2026}\n}`,
          codeUrl: "",
        },
        {
          id: "project-rsi-placeholder",
          category: "rsi",
          diagram: "rsi",
          badge: "Template · Research Project",
          venue: "Exploration · 2026",
          title: "Verifier-Guided Iterative Refinement for Reasoning Agents",
          authorsHtml: "<strong>Yimin Wang</strong> · Independent Exploration (Placeholder)",
          summary: "Placeholder project slot for Recursive Self-Improvement: studying closed-loop critique, verification signals, and whether self-generated traces yield reliable capability gains.",
          sheetType: "abstract",
          sheetTitle: "Project Overview",
          abstract: "Use this template for an independent research prototype, reproduction study, or workshop paper in Recursive Self-Improvement. Link directly to your GitHub repository and concise experimental write-up so potential advisors can inspect your engineering rigor.",
          highlights: [
            "Loop Design: Generator → Structured Verifier → Critique & Refinement over multi-step tasks.",
            "Failure Analysis: Document reward hacking, verifier drift, and collapse modes you observed.",
            "Reproducibility: Include clean scripts, seed configurations, and lightweight evaluation traces.",
          ],
          bibtex: `@misc{wang2026placeholder_rsi,\n  title  = {Verifier-Guided Iterative Refinement for Reasoning Agents},\n  author = {Wang, Yimin},\n  year   = {2026},\n  note   = {Research Project Placeholder}\n}`,
          codeUrl: "",
        },
        {
          id: "tool-eval-placeholder",
          category: "video",
          diagram: "curve",
          badge: "Template · Open Source",
          venue: "GitHub · 2026",
          title: "Minimal Multimodal Benchmark & Trace Visualizer",
          authorsHtml: "<strong>Yimin Wang</strong> · Open-Source Utility (Placeholder)",
          summary: "Placeholder slot for an open-source codebase or reproduction repo—great for showcasing clean Python/PyTorch engineering before your first conference publication.",
          sheetType: "abstract",
          sheetTitle: "Project Overview",
          abstract: "Even before formal publications arrive, a clean, well-documented open-source implementation or evaluation toolkit carries strong signal for research internships and graduate applications.",
          highlights: [
            "Minimal dependencies and deterministic evaluation pipelines.",
            "Side-by-side error inspection across video frames and reasoning steps.",
            "Link directly to your public GitHub repository once published.",
          ],
          bibtex: "",
          codeUrl: "https://github.com/yimin0418",
        },
      ],
    },

    notes: {
      title: "Research Notes",
      subtitle: "Concise reading notes, experimental logs, and working ideas—click any row to preview.",
      badgeTemplate: "Template",
      items: [
        {
          id: "note-video-memory",
          date: "2026.12",
          tag: "Video Understanding",
          title: "Reading Notes: Representing Long-Horizon Temporal Structure in Video LLMs",
          summary: "Placeholder essay comparing token compression, episodic memory banks, and active frame-seeking agents.",
          body: [
            "This reader sheet shows how long-form research notes can open cleanly without leaving the page or cluttering the main index.",
            "Replace this placeholder in content.js with your own paper takeaways, ablation plots, or links to full Markdown/Astro posts as your note collection grows.",
          ],
          outline: [
            "Why uniform frame sampling breaks on causal, multi-minute events",
            "Comparing spatial-temporal pooling vs. query-conditioned retrieval",
            "Open questions for combining video perception with test-time search",
          ],
        },
        {
          id: "note-rsi-verifiers",
          date: "2026.11",
          tag: "Recursive Self-Improvement",
          title: "When Does Self-Refinement Actually Improve Reasoning?",
          summary: "Placeholder note on verification asymmetry, synthetic data filtering, and self-improvement bottlenecks.",
          body: [
            "A central question in Recursive Self-Improvement is distinguishing genuine capability amplification from superficial style polish.",
            "Use this slot to share crisp synthesis notes, small-scale controlled experiments, and negative results worth remembering.",
          ],
          outline: [
            "Generator–verifier gap as a prerequisite for reliable self-improvement",
            "Mode collapse vs. exploration diversity across self-training iterations",
            "Lightweight toy benchmarks for testing recursive refinement ideas",
          ],
        },
        {
          id: "note-repro-log",
          date: "2026.10",
          tag: "Engineering",
          title: "Notes on Clean, Reproducible Experiment Tracking for Undergrad Research",
          summary: "Placeholder checklist covering config versioning, deterministic seeds, and transparent evaluation logs.",
          body: [
            "Strong engineering notes demonstrate how you think through practical bottlenecks—especially helpful when applying for summer research or RA roles.",
          ],
          outline: [
            "Keeping data splits, prompts, and evaluation scripts version-locked",
            "Writing minimal zero-bloat analysis scripts for error inspection",
            "Archiving failure cases alongside headline accuracy numbers",
          ],
        },
      ],
    },

    profile: {
      title: "Profile & Contact",
      subtitle: "Education, milestones, and direct channels.",
      educationHeader: "Education",
      education: [
        {
          institution: "Shanghai University of Electric Power",
          degree: "B.Eng. in Computer Science and Technology",
          period: "Present (Edit Years)",
          detail: "Focus: Video Understanding, Multimodal Systems, and Recursive Self-Improvement.",
        },
      ],
      experienceHeader: "Research & Honors (Placeholders)",
      experience: [
        {
          title: "Research Experience / Lab Internship",
          subtitle: "Placeholder — Add advisor, lab name, and concise contribution once available.",
          period: "Upcoming",
          placeholder: true,
        },
        {
          title: "Honors, Scholarships & Competitions",
          subtitle: "Placeholder — Add academic awards, ACM/AI competition results, or grants here.",
          period: "Upcoming",
          placeholder: true,
        },
      ],
      connectHeader: "Connect",
      connectEmailLabel: "Email",
      connectGithubLabel: "GitHub",
      connectCvLabel: "Curriculum Vitae (PDF)",
      connectCvStatusReady: "Download PDF",
      connectCvStatusSoon: "Placeholder · Add assets/cv.pdf",
      colophonLeft: "© 2026 Yimin Wang",
      colophonRight: "Follows system appearance · Built with zero external dependencies",
    },

    sheet: {
      copyBibtex: "Copy BibTeX",
      copiedBibtex: "BibTeX Copied",
      bibtexHeading: "BibTeX Citation",
      outlineHeading: "Key Points",
      placeholderNotice: "Editable placeholder template — customize in content.js.",
    },

    badgePlaceholder: "Template",
  },

  "zh-Hans": {
    langCode: "zh-Hans",
    pageTitle: "王溢敏 (Yimin Wang) — 个人主页",
    skipToContent: "跳至主要内容",
    sidebarLabel: "页面导航",
    tabbarLabel: "主导航",
    langGroupLabel: "显示语言",
    toggleSidebarLabel: "显示或隐藏侧边栏",
    closeLabel: "关闭",

    nav: {
      sectionsTitle: "导航",
      linksTitle: "常用链接",
      overview: "概览",
      research: "研究",
      notes: "笔记",
      profile: "履历",
      email: "电子邮箱",
      github: "GitHub",
      cv: "个人简历",
      cvSoon: "待补充",
    },

    hero: {
      name: "王溢敏",
      affiliation: "上海电力大学 · 计算机科学与技术本科生",
      bio: "我是上海电力大学计算机科学与技术专业在读本科生。我的研究兴趣集中在视频理解（Video Understanding）与递归自我改进（Recursive Self-Improvement）——探索多模态系统如何感知长时序动态，并在推理过程中持续自我反思与演化。",
      status: "欢迎科研交流、项目合作与学术探讨",
      interests: [
        "视频理解",
        "递归自我改进",
        "多模态推理",
      ],
      emailAction: "发送邮件",
      copyEmailAction: "复制邮箱",
      copiedEmailAction: "已复制邮箱",
      githubLink: "GitHub (@yimin0418)",
      cvLink: "下载简历 (PDF)",
      cvPlaceholder: "个人简历 (PDF · 待补充)",
      scholarLink: "Google Scholar",
      scholarPlaceholder: "Google Scholar (待补充)",
    },

    updates: {
      header: "最新动态",
      items: [
        {
          date: "2026.12",
          text: "上线中英双语个人学术主页；当前已预留规范的论文、项目与笔记占位结构，后续随研究推进持续更新。",
          placeholder: true,
        },
        {
          date: "2026.10",
          text: "占位示例 —— 开展长时序视频推理方向的文献精读与轻量原型实验。",
          placeholder: true,
        },
        {
          date: "2026.06",
          text: "占位示例 —— 可用于记录后续论文投稿、开源项目发布或科研实习进展。",
          placeholder: true,
        },
      ],
    },

    research: {
      title: "研究与项目",
      subtitle: "已为预印本论文、科研原型与开源工具预留结构化展示模板，后续在 content.js 中直接替换即可。",
      filterLabel: "筛选研究方向",
      filters: [
        { id: "all", label: "全部" },
        { id: "video", label: "视频理解" },
        { id: "rsi", label: "自我改进" },
      ],
      actions: {
        readAbstract: "查看摘要",
        readOverview: "查看详情",
        cite: "引用 BibTeX",
        code: "查看代码",
        codePlaceholder: "代码仓库（待关联）",
      },
      items: [
        {
          id: "paper-video-placeholder",
          category: "video",
          diagram: "video",
          badge: "占位模板 · 预印本",
          venue: "筹备中 · 2026",
          title: "面向长时序多模态视频推理的层次化时间定位",
          authorsHtml: "<strong>王溢敏 (Yimin Wang)</strong>，合作者姓名（占位）",
          summary: "视频理解方向的论文占位卡片：用于展示长视频时序建模、自适应帧采样与多模态推理相关工作；后续可替换为真实标题、作者、会议与方法示意图。",
          sheetType: "abstract",
          sheetTitle: "摘要预览",
          abstract: "该条目用于展示未来论文或 arXiv 预印本的完整呈现方式。论文定稿后，只需在 content.js 中替换标题、作者列表、发表状态与摘要即可；视频理解类工作还可将左侧示意图替换为方法框架图或静音循环预览视频。",
          highlights: [
            "核心问题：如何在不显著膨胀上下文长度的前提下，捕捉长视频中的跨时段因果依赖。",
            "方法占位：用 1–2 句话精炼概括核心架构、训练策略或推理时检索机制。",
            "实验占位：突出主流长视频基准上的指标提升、效率优势与定性案例。",
          ],
          bibtex: `@article{wang2026placeholder_video,\n  title   = {Long-Horizon Temporal Grounding for Multimodal Video Reasoning},\n  author  = {Wang, Yimin and Collaborator, Name},\n  journal = {arXiv preprint arXiv:26XX.XXXXX (Placeholder)},\n  year    = {2026}\n}`,
          codeUrl: "",
        },
        {
          id: "project-rsi-placeholder",
          category: "rsi",
          diagram: "rsi",
          badge: "占位模板 · 研究项目",
          venue: "探索中 · 2026",
          title: "基于验证器引导的推理智能体迭代自我改进",
          authorsHtml: "<strong>王溢敏 (Yimin Wang)</strong> · 独立研究探索（占位）",
          summary: "递归自我改进方向的项目占位卡片：用于展示「生成—验证—反思迭代」闭环实验、验证信号分析与可复现评测轨迹。",
          sheetType: "abstract",
          sheetTitle: "项目概览",
          abstract: "该模板适合放置递归自我改进方向的独立原型实验、复现研究或 Workshop 工作。直接附上清晰的 GitHub 代码仓库与简明实验报告，有助于潜在导师直观了解你的研究思考与工程能力。",
          highlights: [
            "闭环设计：Generator → 结构化 Verifier → 多轮反思修正的实验框架。",
            "失效分析：记录实验中观察到的验证器漂移、模式坍缩等真实瓶颈。",
            "可复现性：整理干净的运行脚本、随机种子配置与典型推理轨迹样本。",
          ],
          bibtex: `@misc{wang2026placeholder_rsi,\n  title  = {Verifier-Guided Iterative Refinement for Reasoning Agents},\n  author = {Wang, Yimin},\n  year   = {2026},\n  note   = {Research Project Placeholder}\n}`,
          codeUrl: "",
        },
        {
          id: "tool-eval-placeholder",
          category: "video",
          diagram: "curve",
          badge: "占位模板 · 开源工具",
          venue: "GitHub · 2026",
          title: "轻量级多模态基准评测与推理轨迹可视化工具",
          authorsHtml: "<strong>王溢敏 (Yimin Wang)</strong> · 开源工程项目（占位）",
          summary: "开源工程与复现仓库的占位模板：在正式论文发表前，高质量的评测脚本、复现代码与可视化工具同样极具说服力。",
          sheetType: "abstract",
          sheetTitle: "项目概览",
          abstract: "本科阶段在论文成果尚未正式上线时，干净、文档齐全的开源复现仓库或评测工具往往是申请暑研、科研实习最直接的能力证明。",
          highlights: [
            "低依赖、确定性的评测流水线，方便他人一键复现。",
            "支持对照查看视频关键帧与模型多步推理轨迹，快速定位错误来源。",
            "发布后直接关联至对应的公开 GitHub 仓库。",
          ],
          bibtex: "",
          codeUrl: "https://github.com/yimin0418",
        },
      ],
    },

    notes: {
      title: "研究笔记",
      subtitle: "精炼的文献精读、实验观察与工作随笔——点击任意条目可在浮层中阅读。",
      badgeTemplate: "占位示例",
      items: [
        {
          id: "note-video-memory",
          date: "2026.12",
          tag: "视频理解",
          title: "文献精读：视频大模型中的长时序结构表征与记忆机制",
          summary: "占位文章：对比 Token 压缩、情景记忆库与主动寻帧智能体在长视频理解中的权衡。",
          body: [
            "这个阅读浮层展示了研究笔记的交互方式：访客在列表页快速浏览标题与标签，点击后即可沉浸式阅读提纲与全文，保持主页主视图干净克制。",
            "后续你可以在 content.js 中直接替换为真实的论文笔记，或在笔记篇幅增多时扩展为独立 Markdown 页面。",
          ],
          outline: [
            "为何均匀抽帧难以应对跨分钟级的因果推理任务",
            "时空池化压缩与查询条件检索两类路线的效率与精度权衡",
            "将视频感知与测试时搜索结合的若干开放问题",
          ],
        },
        {
          id: "note-rsi-verifiers",
          date: "2026.11",
          tag: "递归自我改进",
          title: "思考随笔：自我反思何以带来真实的推理能力提升？",
          summary: "占位文章：讨论生成与验证的非对称性、合成数据筛选及迭代退化瓶颈。",
          body: [
            "递归自我改进中最核心的问题之一，是区分真正的推理能力增益与表面的措辞润色。",
            "这里非常适合沉淀你的小规模对照实验、批判性思考以及值得记录的负向结果。",
          ],
          outline: [
            "生成—验证差距（Generator–Verifier Gap）作为有效自我改进的前提",
            "多轮自训练中探索多样性与分布坍缩的平衡",
            "用于快速验证自我改进假设的轻量级评测环境设计",
          ],
        },
        {
          id: "note-repro-log",
          date: "2026.10",
          tag: "科研工程",
          title: "工程笔记：本科科研中的可复现实验管理清单",
          summary: "占位文章：围绕配置版本化、随机种子固定与错误案例归档整理的实践记录。",
          body: [
            "扎实、克制的工程笔记能清晰展现你的科研习惯与问题拆解方式，在联系导师或申请 RA 时非常加分。",
          ],
          outline: [
            "数据划分、提示词与评测脚本的严格版本锁定",
            "用极简、无冗余依赖的脚本快速做消融与误差分析",
            "在主指标之外同步归档典型失败案例",
          ],
        },
      ],
    },

    profile: {
      title: "履历与联系",
      subtitle: "教育背景、科研经历占位与直接联系方式。",
      educationHeader: "教育背景",
      education: [
        {
          institution: "上海电力大学",
          degree: "计算机科学与技术 · 工学学士（本科在读）",
          period: "在读（可填写起止年份）",
          detail: "关注方向：视频理解（Video Understanding）、多模态系统与递归自我改进（Recursive Self-Improvement）。",
        },
      ],
      experienceHeader: "科研经历与荣誉（占位）",
      experience: [
        {
          title: "科研助理 / 实验室实习经历",
          subtitle: "占位示例 —— 后续可补充所在课题组、导师姓名与核心研究工作。",
          period: "待补充",
          placeholder: true,
        },
        {
          title: "荣誉奖项、奖学金与竞赛",
          subtitle: "占位示例 —— 后续可补充奖学金、算法或人工智能竞赛获奖记录。",
          period: "待补充",
          placeholder: true,
        },
      ],
      connectHeader: "联系方式",
      connectEmailLabel: "电子邮箱",
      connectGithubLabel: "GitHub 主页",
      connectCvLabel: "个人简历（PDF）",
      connectCvStatusReady: "下载 PDF",
      connectCvStatusSoon: "占位 · 放入 assets/cv.pdf 后启用",
      colophonLeft: "© 2026 王溢敏 (Yimin Wang)",
      colophonRight: "自动跟随系统深浅色 · 零外部依赖静态构建",
    },

    sheet: {
      copyBibtex: "复制 BibTeX",
      copiedBibtex: "已复制 BibTeX",
      bibtexHeading: "BibTeX 引用",
      outlineHeading: "核心要点",
      placeholderNotice: "此条目为可编辑占位模板，可在 content.js 中直接替换为真实内容。",
    },

    badgePlaceholder: "占位",
  },
};
