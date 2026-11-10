// The examples are explanatory reconstructions, not a live CMS connection.
const examples = {
  auto: {
    title: '条件を決め、制作から公開まで任せる。',
    copy: 'Claude Codeが記事制作から自社開発の社内CMSへの公開まで自動実行。人は必要に応じて途中でチャット指示・停止・確認できる。',
    question: '人 › 読者・目的・条件を指定し、制作から公開まで任せる。',
    answer: 'Claude Code › 調査 → 構成 → 本文 → チェック → 社内CMSへ公開',
    result: '人 › 必要に応じて途中で指示・停止・確認。公開後は結果と反応を確認。',
  },
  coach: {
    title: '対話を挟み、進捗と方針をそろえる。',
    copy: '制作中に進捗確認と方針のすり合わせを段階的に組み込み、認識のずれと手戻りを抑える。どちらのモードも人が介入でき、判断を求めるタイミングが異なる。',
    question: 'AI › 読者は何に迷い、何を知りたいのでしょうか。',
    answer: '人 › 読者の前提と、変更する方針を見直す。',
    result: 'AI › 判断を構成・本文へ反映。段階ごとに人と進捗・方針を確認。',
  },
};

const previewButtons = document.querySelectorAll("[data-preview]");

function showExample(key) {
  const example = examples[key];
  if (!example) return;

  document.getElementById("preview-title").textContent = example.title;
  document.getElementById("preview-copy").textContent = example.copy;
  for (const field of ["question", "answer", "result"]) {
    document.getElementById(`terminal-${field}`).textContent = example[field];
  }
  previewButtons.forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.preview === key));
  });
}

previewButtons.forEach(button => {
  button.addEventListener("click", () => showExample(button.dataset.preview));
});

showExample("auto");
