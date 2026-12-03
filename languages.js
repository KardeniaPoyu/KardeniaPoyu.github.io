(() => {
  const translations = {
    en: { label: "EN" },
    zh: {
      label: "中文",
      menu: "菜单",
      theme: "深色模式",
      avatar: "Apoyu 的插画头像",
      skip: "跳到正文",
      about: "关于我",
      research: "研究",
      projects: "项目",
      writing: "文章",
      intro: "我在北京做 AI 智能体开发。最近我在用小语言模型做实验，看看工具一次返回好几个值时，模型能不能找对字段。",
      bio: "我在中央民族大学读信息与计算科学，2026 年毕业。",
      personal: "平时也做游戏、写曲子。",
      email: "邮箱",
      blog: "博客",
      cv: "简历",
      olTitle: "Olmicro 怎么读工具返回的结果？",
      olDesc: "我把两种颜色的字段名对调了一下。正确答案变了，训练早期的模型却还是选了第一个颜色。",
      note: "研究笔记",
      code: "代码",
      iovTitle: "用语言模型预测车辆轨迹",
      iovDesc: "在中国科学院自动化研究所做研究助理时，我用 GRPO 微调语言模型，研究它能否预测车辆轨迹。",
      proceedings: "会议论文集",
      copy: "复制",
      globex: "帮用户查找商品、处理跨境订单的购物助手。",
      trace: "检查智能体训练数据，找出工具返回值缺失、调用重复和奖励冲突等问题。",
      thesis: "中央民族大学本科毕业论文 LaTeX 模板。",
      allPosts: "博客归档",
      more: "全部仓库",
      graduate: "毕业后的第一份工作是做 AI 智能体",
      visa: "购物 AI 为什么挑错了电视？",
      harness: "关于智能体运行框架和开放强化学习环境的一点笔记",
      updated: "更新于 2026 年 12 月",
    },
    ja: {
      label: "日本語",
      menu: "メニュー",
      theme: "ダークモード",
      avatar: "Apoyuのプロフィールイラスト",
      skip: "本文へ移動",
      about: "自己紹介",
      research: "研究",
      projects: "プロジェクト",
      writing: "記事",
      intro: "北京でAIエージェントを開発しています。最近は、ツールが複数の値を返したときに、小規模言語モデルが読むべき項目を見分けられるか試しています。",
      bio: "中央民族大学で情報と計算科学を専攻し、2026年に卒業しました。",
      personal: "ゲームを作ったり、曲を書いたりもしています。",
      email: "メール",
      blog: "ブログ",
      cv: "履歴書",
      olTitle: "Olmicroはツールの出力をどう読むのか",
      olDesc: "2つの色につけた項目名を入れ替えてみました。正解が変わっても、学習初期のモデルは先頭の色を選び続けました。",
      note: "研究ノート",
      code: "コード",
      iovTitle: "言語モデルで車両の移動を予測する",
      iovDesc: "中国科学院自動化研究所の研究助手として、車両の移動予測に向けてGRPOで言語モデルを微調整する手法を研究しました。",
      proceedings: "会議論文集",
      copy: "コピー",
      globex: "商品検索や越境ECの注文処理を手伝う買い物アシスタント。",
      trace: "エージェントの学習データから、ツールの応答漏れや呼び出しの重複、報酬の矛盾を検出します。",
      thesis: "中央民族大学の卒業論文用LaTeXテンプレート。",
      allPosts: "過去の記事",
      more: "全リポジトリ",
      graduate: "新卒でAIエージェントの開発に携わって",
      visa: "買い物AIはなぜテレビを選び間違えたのか",
      harness: "エージェントの実行基盤とオープンな強化学習環境についてのメモ",
      updated: "2026年12月更新",
    },
  };

  const requested = new URLSearchParams(location.search).get("lang");
  const lang = Object.hasOwn(translations, requested) ? requested : "en";
  const strings = translations[lang];
  document.documentElement.lang = lang;
  if (lang !== "en") {
    document.querySelector("#menu").setAttribute("aria-label", strings.menu);
    document.querySelector("#theme").setAttribute("aria-label", strings.theme);
    document.querySelector("#avatar").alt = strings.avatar;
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
