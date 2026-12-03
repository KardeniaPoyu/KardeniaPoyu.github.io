(() => {
  const translations = {
    en: { label: "EN" },
    zh: {
      label: "中文",
      menu: "菜单",
      theme: "深色模式",
      example: "当前值变成蓝色，Olmicro 仍回答红色。",
      cars: "停满车辆的停车场",
      skip: "跳到正文",
      location: "中国北京",
      proceedings: "会议论文集目录",
      harness: "智能体运行框架与开放强化学习环境",
      graduate: "毕业后的第一份工作，开发 AI 智能体",
      visa: "购物 AI 为什么挑错了电视？",
      about: "关于我",
      research: "研究",
      projects: "项目",
      writing: "文章",
      experience: "经历",
      role: "AI 智能体工程师",
      intro: "我开发和评测大语言模型智能体，研究后训练如何影响工具使用。最近也在关注智能体运行框架和开放的强化学习环境。",
      bio: "我于 2026 年毕业于中央民族大学信息与计算科学专业。",
      personal: "工作之余，我做游戏，也作曲。",
      email: "邮箱",
      cv: "简历",
      selected: "研究精选",
      experiment: "个人实验",
      olmTitle: "Olmicro 会读懂工具返回值，还是只会按位置照抄？",
      olmDesc: "交换工具返回值的字段名后，Olmicro 早期检查点仍然选了第一个颜色。",
      article: "文章",
      code: "代码",
      copy: "复制",
      iovDesc: "我研究如何用 GRPO 微调语言模型，预测车辆的移动轨迹。",
      cas: "中国科学院自动化研究所",
      assistant: "研究助理",
      more: "更多 GitHub 项目",
      allPosts: "全部文章",
      globex: "面向跨境电商的多智能体工作流",
      trace: "检查训练轨迹中的工具调用错误、循环重试和奖励缺失。",
      blog: "博客",
      thesis: "中央民族大学本科毕业论文 LaTeX 模板。",
    },
    ja: {
      label: "日本語",
      menu: "メニュー",
      theme: "ダークモード",
      example: "現在の値を青に変えても、Olmicroは赤と答えました。",
      cars: "車が並ぶ駐車場",
      skip: "本文へ移動",
      location: "中国・北京",
      proceedings: "論文集の目次",
      harness: "エージェントの実行基盤とオープンな強化学習環境",
      graduate: "新卒でAIエージェントの開発に携わって",
      visa: "買い物AIはなぜテレビを選び間違えたのか",
      about: "自己紹介",
      research: "研究",
      projects: "プロジェクト",
      writing: "記事",
      experience: "経歴",
      role: "AIエージェントエンジニア",
      intro: "大規模言語モデルを使ったエージェントを開発・評価し、事後学習がツールの使い方に与える影響を調べています。最近はエージェントの実行基盤とオープンな強化学習環境にも関心があります。",
      bio: "2026年に中央民族大学の情報と計算科学専攻を卒業しました。",
      personal: "仕事の合間にゲームを作ったり、作曲したりしています。",
      email: "メール",
      cv: "履歴書",
      selected: "主な研究",
      experiment: "自主実験",
      olmTitle: "Olmicroはツールの出力を読むのか、位置だけで値を写すのか？",
      olmDesc: "ツール出力のフィールド名を入れ替えても、学習初期のモデルは先頭の色を選びました。",
      article: "記事",
      code: "コード",
      copy: "コピー",
      iovDesc: "車両の移動を予測するために、GRPOで言語モデルを微調整する手法を研究しました。",
      cas: "中国科学院自動化研究所",
      assistant: "研究助手",
      more: "GitHubでさらに見る",
      allPosts: "記事一覧",
      globex: "越境EC向けのマルチエージェントワークフロー",
      trace: "訓練データの実行履歴から、ツール呼び出しの失敗、再試行のループ、報酬の欠落を検出します。",
      blog: "ブログ",
      thesis: "中央民族大学の卒業論文用LaTeXテンプレート。",
    },
  };

  const requested = new URLSearchParams(location.search).get("lang");
  const lang = Object.hasOwn(translations, requested) ? requested : "en";
  const strings = translations[lang];
  document.documentElement.lang = lang;
  if (lang !== "en") {
    document.querySelector("#menu").setAttribute("aria-label", strings.menu);
    document.querySelector("#theme").setAttribute("aria-label", strings.theme);
    document.querySelector("#research .figure img").alt = strings.example;
    document.querySelector("#publications .figure img").alt = strings.cars;
  }

  for (const node of document.querySelectorAll("[data-i18n]")) {
    const key = node.dataset.i18n;
    if (strings[key]) node.textContent = strings[key];
  }
  for (const label of document.querySelectorAll("[data-current-lang]")) {
    label.textContent = strings.label;
  }

  const links = document.querySelectorAll("[data-locale]");
  for (const link of links) {
    if (link.dataset.locale === lang) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }

  function updateLinks() {
    const url = new URL(location.href);
    for (const link of links) {
      url.searchParams.set("lang", link.dataset.locale);
      link.href = url.href;
    }
  }
  updateLinks();
  window.addEventListener("hashchange", updateLinks);
})();
