(() => {
  const translations = {
    en: { label: "EN" },
    zh: {
      label: "中文",
      menu: "菜单",
      theme: "深色模式",
      skyline: "暮色中的西雅图天际线和远处的雷尼尔山",
      ridges: "紫色天空下的层层山脊",
      skip: "跳到正文",
      about: "关于我",
      research: "研究",
      projects: "项目",
      writing: "文章",
      intro: "我在北京开发 AI 智能体。最近在研究小模型为什么选对了工具，却读错了结果。",
      bio: "我在中央民族大学读信息与计算科学，2026 年毕业。",
      personal: "平时写曲子，也做游戏。我是 Global Game Jam 作品《MaskForced》的主程。",
      email: "邮箱",
      blog: "博客",
      cv: "简历",
      olTitle: "Olmicro 看字段名吗？",
      olDesc: "我把“当前”和“上一次”两个字段名对调，保留原来的颜色顺序。正确答案从红色变成了蓝色，早期的 Olmicro 两次都选了红色。",
      note: "研究笔记",
      code: "代码",
      iovTitle: "车辆轨迹预测",
      iovDesc: "在中科院自动化所做研究助理时，我用 GRPO 微调语言模型，再把预测结果和传统方法做了对比。",
      proceedings: "会议论文集",
      copy: "复制",
      globex: "一个智能体帮你找商品，另一个负责处理订单。",
      trace: "检查哪些工具调用缺了返回结果，哪些样本同时出现在训练集和测试集里。",
      thesis: "中央民族大学本科毕业论文 LaTeX 模板。",
      allPosts: "博客归档",
      more: "全部仓库",
      graduate: "从做游戏到做 AI 智能体",
      visa: "购物 AI 为什么挑错了电视？",
      harness: "智能体运行框架与开放的强化学习环境",
      updated: "更新于 2026 年 12 月",
    },
    ja: {
      label: "日本語",
      menu: "メニュー",
      theme: "ダークモード",
      skyline: "夕暮れのシアトルの街並みとレーニア山",
      ridges: "紫の空に浮かぶ山並み",
      skip: "本文へ移動",
      about: "自己紹介",
      research: "研究",
      projects: "プロジェクト",
      writing: "記事",
      intro: "北京でAIエージェントを開発しています。最近は、小さな言語モデルが正しいツールを選べても、なぜ結果を読み違えるのかを調べています。",
      bio: "2026年に中央民族大学を卒業しました。",
      personal: "趣味は作曲とゲーム制作です。Global Game Jamでは『MaskForced』のメインプログラマーを務めました。",
      email: "メール",
      blog: "ブログ",
      cv: "履歴書",
      olTitle: "Olmicroは項目名を読んでいるか",
      olDesc: "色の順番はそのままに、「今回」と「前回」のラベルを入れ替えました。正解は赤から青に変わりましたが、学習初期のOlmicroはどちらも赤と答えました。",
      note: "研究ノート",
      code: "コード",
      iovTitle: "車両の走行経路の予測",
      iovDesc: "中国科学院自動化研究所で研究助手をしていた頃、GRPOで言語モデルを追加学習させ、車両の進路を予測する実験をしました。",
      proceedings: "会議論文集",
      copy: "コピー",
      globex: "商品を探すエージェントと注文を受け付けるエージェントが分担する買い物アプリです。",
      trace: "ツールの応答が抜けた記録や、訓練用とテスト用の両方に含まれるサンプルを見つけます。",
      thesis: "中央民族大学の卒業論文用LaTeXテンプレート。",
      allPosts: "過去の記事",
      more: "全リポジトリ",
      graduate: "ゲーム制作からAIエージェント開発へ",
      visa: "買い物AIはなぜテレビを選び間違えたのか",
      harness: "エージェントの実行基盤とオープンな強化学習環境",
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
    document.querySelector("#skyline").alt = strings.skyline;
    document.querySelector("#ridges").alt = strings.ridges;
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
