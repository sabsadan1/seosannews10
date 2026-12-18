(function () {
  const data = window.MAGAZINE;
  const articleContent = window.MAGAZINE_CONTENT;
  const navRoot = document.querySelector("#top-nav");
  const introRoot = document.querySelector(".intro");
  const storiesRoot = document.querySelector("#stories");
  const listRoot = document.querySelector("#story-list");
  // 기관 이야기는 팝업이 아니라 새 페이지(#story-…)로 보여 줌
  const storyPage = document.querySelector("#story-page");
  const dialogContent = document.querySelector("#dialog-content");
  const storyNav = document.querySelector("#story-nav");
  const goToStory = (id) => { location.hash = `story-${id}`; };
  const assetBase = "../002_자료/001_최종 원고/";

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
  // "images/…"로 시작하면 웹진 폴더 안에 새로 만든 사진(예: 다시 붙인 꿈방3)
  const imageUrl = (directory, filename) =>
    encodeURI(filename.startsWith("images/") ? filename : `${assetBase}${directory}/${filename}`);
  // 사진에서 보일 부분: story.focus = { 사진번호(0부터): "가로% 세로%" }. 세로 0%면 사진 맨 위가 보임(얼굴이 잘릴 때)
  // story.focus[index]: 사진 위치("50% 25%"), 또는 "contain"이면 사진 전체를 줄여 넣고 남는 곳은 흰색
  const focusStyle = (story, index) => {
    const value = story.focus && story.focus[index];
    if (value == null) return "";
    if (value === "contain") return ` style="object-fit: contain; background: #fff"`;
    return ` style="object-position: ${escapeHtml(value)}"`;
  };
  const stories = data.categories.flatMap((category, categoryIndex) =>
    category.stories.map((story, storyIndex) => ({
      ...story,
      category,
      storyIndex,
      id: `${category.id}-${storyIndex + 1}`,
      directory: story.folder || category.folder
    }))
  );

  const colorStyle = (category) => category && category.color
    ? `style="--cat: ${escapeHtml(category.color)}; --cat-ink: ${escapeHtml(category.ink || "#17180f")}"`
    : "";

  // 작년 사업 메인의 퍼즐 조각: 옆 조각과 맞물리도록 왼쪽은 홈, 오른쪽은 돌기.
  const PUZZLE_TINTS = [62, 44, 30];
  function puzzlePath(left, right, top, bottom) {
    return [
      "M0,0",
      top ? "L38,0 C33,-20 67,-20 62,0" : "",
      "L100,0",
      right ? "L100,25 C120,20 120,50 100,45" : "",
      "L100,70",
      bottom ? "L62,70 C67,90 33,90 38,70" : "",
      "L0,70",
      left ? "L0,45 C20,50 20,20 0,25" : "",
      "Z"
    ].join(" ");
  }
  // 사업 메인 그림(2026 디자인)이 있으면 퍼즐 대신 그 그림을 보여 주고, 조각 위에 누르는 영역을 얹음
  function renderMain(category, categoryStories) {
    const main = category.main;
    // 휴대폰에서는 퍼즐 조각 부분만 크게: 조각들을 감싸는 범위(여백 조금)를 잘라 보여 줌
    const xs = main.pieces.map((box) => box[0]), xe = main.pieces.map((box) => box[0] + box[2]);
    const ys = main.pieces.map((box) => box[1]), ye = main.pieces.map((box) => box[1] + box[3]);
    const cx = Math.max(0, Math.min(...xs) - 50), cw = Math.min(main.width, Math.max(...xe) + 50) - cx;
    const cy = Math.max(0, Math.min(...ys) - 30), ch = Math.min(main.height, Math.max(...ye) + 30) - cy;
    const zoom = `--cw: ${cw}; --ch: ${ch}; --zw: ${(main.width / cw).toFixed(4)}; --zx: ${(cx / cw).toFixed(4)}; --zy: ${(cy / ch).toFixed(4)}`;
    return `
      <figure class="category-main" style="${zoom}">
        <div class="category-main-view">
        <img src="${escapeHtml(main.image)}" width="${main.width}" height="${main.height}"
          alt="${escapeHtml(category.title)} 기관: ${escapeHtml(categoryStories.map((story) => story.title).join(", "))}">
        <svg class="category-main-hotspots" viewBox="0 0 ${main.width} ${main.height}" role="group" aria-label="기관 바로 가기">
          ${categoryStories.map((story, index) => {
            const box = main.pieces[story.storyIndex];
            if (!box) return "";
            return `
              <a class="main-piece" href="#story-${escapeHtml(story.id)}" data-story="${escapeHtml(story.id)}"
                aria-label="${escapeHtml(story.title)} 이야기 열기">
                <title>${escapeHtml(story.title)}</title>
                <rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" rx="12"></rect>
              </a>`;
          }).join("")}
        </svg>
        </div>
      </figure>
    `;
  }

  function renderPuzzle(categoryStories) {
    const count = categoryStories.length;
    return `
      <div class="puzzle-row" role="group" aria-label="기관 바로 가기">
        ${categoryStories.map((story, index) => `
          <button class="puzzle-piece" type="button" data-story="${escapeHtml(story.id)}"
            style="--mix: ${PUZZLE_TINTS[index % PUZZLE_TINTS.length]}%"
            aria-label="${escapeHtml(story.title)} 이야기 열기">
            <svg viewBox="-1 -17 118 105" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="${puzzlePath(index > 0, index < count - 1, index % 2 === 0, index % 2 === 1)}"></path>
            </svg>
            <span>${escapeHtml(story.short || story.title)}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  // 원고 본문: 보통은 기사 id로, 한 원고를 여러 꼭지로 나눈 경우는 content + range로 찾음
  const paragraphsOf = (story) => {
    if (story.content) {
      const all = articleContent[story.content] || [];
      return story.range ? all.slice(story.range[0], story.range[1]) : all;
    }
    return articleContent[story.id] || [];
  };

  let selectedCategory = "";

  // 맨 위 메뉴: 사업 이름(데이터 순서대로). 누르면 그 사업 소식 화면으로 갑니다.
  function renderNav() {
    navRoot.innerHTML = data.categories.map((category) => `
      <a href="#${escapeHtml(category.id)}" data-category="${escapeHtml(category.id)}" ${colorStyle(category)}>
        ${escapeHtml(category.title)}
      </a>
    `).join("");
  }

  // 사업 소개 문단: data의 intro가 있으면 그것을, 없으면 원고에서 첫 기관 제목 줄 앞에 있는 문단을 씀
  // (예: 우리동네배움터 원고는 "① 갈산무지개교실" 앞에 사업 소개가 있음)
  function categoryIntro(category) {
    if (category.intro) return [].concat(category.intro);
    for (const story of stories) {
      if (story.category.id !== category.id || story.category.layout === "feature") continue;
      const lead = splitArticle(story, paragraphsOf(story)).lead;
      if (lead.length) return lead;
    }
    return [];
  }

  // introBelow: 소개글을 메인 그림(퍼즐) 아래에 한 줄씩
  function introHtml(category) {
    const below = category.introBelow ? " is-below" : "";
    const lines = categoryIntro(category).map((text) => `<p class="category-intro${below}">${escapeHtml(text)}</p>`).join("");
    return below && lines ? `<div class="category-intro-box">${lines}</div>` : lines;
  }

  function renderStories() {
    const matches = stories.filter((story) => story.category.id === selectedCategory);
    const visibleCategories = data.categories.filter((category) =>
      matches.some((story) => story.category.id === category.id)
    );

    listRoot.innerHTML = visibleCategories.map((category) => {
      const categoryStories = matches.filter((story) => story.category.id === category.id);
      return `
        <section class="category-section" ${colorStyle(category)} aria-labelledby="heading-${escapeHtml(category.id)}">
          <div class="category-heading${category.main ? " sr-only" : ""}">
            <h3 id="heading-${escapeHtml(category.id)}">${escapeHtml(category.title)}</h3>
            <p>${escapeHtml(category.subtitle)}</p>
          </div>
          ${category.introBelow ? "" : introHtml(category)}
          ${category.main ? renderMain(category, categoryStories) : renderPuzzle(categoryStories)}
          ${category.introBelow ? introHtml(category) : ""}
          ${categoryStories.map((story) => {
            const image = story.images[0];
            const number = String(story.storyIndex + 1).padStart(2, "0");
            return `
              <a class="story-row" href="#story-${escapeHtml(story.id)}" data-story="${escapeHtml(story.id)}">
                <span class="story-number" aria-hidden="true">${number}</span>
                <span class="story-thumb">
                  <img src="${escapeHtml(imageUrl(story.directory, image))}"
                    alt="${escapeHtml(story.title)}" loading="lazy">
                </span>
                <span class="story-copy">
                  <span class="story-meta">${escapeHtml(category.title)} · 2026</span>
                  <span class="story-copy-inner">
                  <span class="story-title">${escapeHtml(story.title)}</span>
                  <span class="story-description">${escapeHtml(story.summary)}</span>
                  </span>
                </span>
                <span class="story-open" aria-hidden="true">↗</span>
              </a>
            `;
          }).join("")}
        </section>
      `;
    }).join("");

    listRoot.querySelectorAll(".main-piece").forEach((piece) => {
      piece.addEventListener("click", (event) => {
        event.preventDefault();
        goToStory(piece.dataset.story);
      });
    });
    listRoot.querySelectorAll(".puzzle-piece").forEach((piece) => {
      piece.addEventListener("click", () => goToStory(piece.dataset.story));
    });
  }

  // 원고 앞부분의 정보 항목(작년 소개 페이지의 정보표)을 읽어 냄. 원고 파일은 바꾸지 않음.
  const INFO_LABELS = [
    { test: /^운영\s*주체\s*\/\s*대표$/, label: "운영주체 / 대표" },
    { test: /^주\s*소$/, label: "주소" },
    { test: /^협력\s*학교/, label: "협력학교 및 기관" },
    { test: /^참여\s*학생$/, label: "참여 학생" },
    { test: /^운영\s*주제$/, label: "운영 주제" }
  ];
  const infoLabelOf = (text) => {
    const found = INFO_LABELS.find((item) => item.test.test(text.trim()));
    return found ? found.label : null;
  };
  const TITLE_LINE = /^(?:[①-⑳]|\d+\.)\s*/;

  function splitArticle(story, paragraphs) {
    let lines = paragraphs.slice();
    const lead = [];
    let tagline = "";
    // 기관 제목 줄(예: "① 갈산무지개교실 | 부제", "1. 꿈새움 ...")은 머리 띠로 옮김
    const titleIndex = lines.slice(0, 6).findIndex((text) => TITLE_LINE.test(text) && text.length < 70);
    if (titleIndex >= 0 && (titleIndex === 0 || lines.slice(titleIndex + 1, titleIndex + 3).some(infoLabelOf))) {
      const squash = (text) => String(text).replace(/\s+/g, "");
      lines.slice(0, titleIndex).forEach((text) => {
        if (squash(text) !== squash(story.category.title) && squash(text) !== squash(story.category.subtitle)) {
          lead.push(text);
        }
      });
      const titleLine = lines[titleIndex];
      if (titleLine.includes("|")) tagline = titleLine.split("|").slice(1).join("|").trim();
      lines = lines.slice(titleIndex + 1);
    }
    const info = [];
    while (lines.length && infoLabelOf(lines[0])) {
      const label = infoLabelOf(lines.shift());
      const value = lines.length && !infoLabelOf(lines[0]) ? lines.shift() : "";
      if (value) info.push({ label, value });
    }
    // "2026년" + "주요활동" 두 줄은 왼쪽 세로 띠 제목으로 사용
    let sideLabel = ["2026년", "이야기"];
    if (/^2026년$/.test(lines[0] || "") && /^주요\s*활동$/.test(lines[1] || "")) {
      sideLabel = ["2026년", "주요활동"];
      lines = lines.slice(2);
    }
    return { lead, tagline, info, sideLabel, body: lines };
  }

  // 기사형(layout: "feature") 사업: 작년 page06처럼 여러 꼭지를 한 페이지에 이어 실음.
  // 각 꼭지는 원고의 range 구간이며, 첫 줄은 꼭지 이름, 둘째 줄은 기사 제목으로 씀.
  function featureBlocks(lines) {
    const blocks = [];
    lines.forEach((text) => {
      const last = blocks[blocks.length - 1];
      if (/^★\s*/.test(text)) {
        const [name, ...rest] = text.replace(/^★\s*/, "").split("|");
        const [topic, ...desc] = rest.join("|").split(/\s+[–-]\s+/);
        const card = { name: name.trim(), topic: (topic || "").trim(), desc: desc.join(" – ").trim() };
        if (last && last.type === "programs") last.items.push(card);
        else blocks.push({ type: "programs", items: [card] });
      } else if (/^[①-⑳]\s*/.test(text)) {
        const [head, ...desc] = text.replace(/^[①-⑳]\s*/, "").split(/\s+[–-]\s+/);
        const step = { head: head.trim(), desc: desc.join(" – ").trim() };
        if (last && last.type === "steps") last.items.push(step);
        else blocks.push({ type: "steps", items: [step] });
      } else if (/^[“"]/.test(text) && text.length < 90) {
        if (last && last.type === "talk") last.items.push(text);
        else blocks.push({ type: "talk", items: [text] });
      } else if (text.length < 40 && !/[.!?。”"]$/.test(text)) {
        blocks.push({ type: "heading", text });
      } else {
        blocks.push({ type: "para", text });
      }
    });
    return blocks;
  }

  function renderFeatureBlock(block) {
    switch (block.type) {
      case "programs":
        return `<div class="feature-programs">${block.items.map((item) => `
          <div class="feature-program">
            <p class="feature-program-name">${escapeHtml(item.name)}</p>
            <p class="feature-program-topic">${escapeHtml(item.topic)}</p>
            <p>${escapeHtml(item.desc)}</p>
          </div>`).join("")}</div>`;
      case "steps":
        return `<ol class="feature-steps">${block.items.map((item) => `
          <li><strong>${escapeHtml(item.head)}</strong>${item.desc ? `<span>${escapeHtml(item.desc)}</span>` : ""}</li>`).join("")}</ol>`;
      case "talk":
        return block.items.length === 1
          ? `<blockquote class="feature-quote">${escapeHtml(block.items[0])}</blockquote>`
          : `<div class="feature-talk">${block.items.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}</div>`;
      case "heading":
        return `<h4 class="feature-subhead">${escapeHtml(block.text)}</h4>`;
      default:
        return `<p class="feature-para">${escapeHtml(block.text)}</p>`;
    }
  }

  function renderFeaturePhoto(story, filename, index, lead) {
    const caption = story.captions && story.captions[story.images.indexOf(filename)];
    return `
      <figure class="feature-photo${lead ? " is-lead" : ""}">
        <img src="${escapeHtml(imageUrl(story.directory, filename))}"
          alt="${escapeHtml(caption || `${story.title} 사진 ${index + 1}`)}" loading="lazy">
        ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}
      </figure>
    `;
  }

  function openFeature(story) {
    const category = story.category;
    // 꼭지마다 따로 페이지(#story-stars-1, -2, -3): 지금 고른 꼭지만 그리고, 위 띠의 꼭지 단추는 다른 꼭지 페이지로 가는 링크
    const chapters = stories.filter((item) => item.category.id === category.id);
    const chapterHtml = [story].map((chapter) => {
      const chapterIndex = chapter.storyIndex;
      const lines = paragraphsOf(chapter);
      const kicker = (lines[0] || chapter.short || "").replace(/^\d+\.\s*/, "");
      const headline = lines[1] || chapter.title;
      const blocks = featureBlocks(lines.slice(2));
      const [leadImage, ...restImages] = chapter.images;
      // 남은 사진은 본문 블록 사이에 고르게 끼움
      const slots = new Map();
      restImages.forEach((filename, index) => {
        const at = Math.min(blocks.length - 1, Math.floor(((index + 1) * blocks.length) / (restImages.length + 1)));
        if (!slots.has(at)) slots.set(at, []);
        slots.get(at).push(filename);
      });
      let photoIndex = 1;
      const body = blocks.map((block, index) => {
        const photos = slots.get(index) || [];
        const photoHtml = photos.length
          ? `<div class="feature-photo-row count-${photos.length}">${photos.map((filename) => renderFeaturePhoto(chapter, filename, photoIndex++, false)).join("")}</div>`
          : "";
        return renderFeatureBlock(block) + photoHtml;
      }).join("");
      return `
        <section class="feature-chapter" id="chapter-${escapeHtml(chapter.id)}" aria-labelledby="chapter-title-${escapeHtml(chapter.id)}">
          <p class="feature-kicker"><span>${String(chapterIndex + 1).padStart(2, "0")}</span>${escapeHtml(kicker)}</p>
          <h3 class="feature-headline" id="chapter-title-${escapeHtml(chapter.id)}">${escapeHtml(headline)}</h3>
          ${leadImage ? renderFeaturePhoto(chapter, leadImage, 0, true) : ""}
          <div class="feature-body">${body}</div>
        </section>
      `;
    }).join("");
    const next = chapters[story.storyIndex + 1];
    const prev = chapters[story.storyIndex - 1];
    const pager = (item, label, dir) => item ? `
      <a class="feature-pager-link is-${dir}" href="#story-${escapeHtml(item.id)}">
        <small>${label}</small><span>${String(item.storyIndex + 1).padStart(2, "0")}</span>${escapeHtml(item.short || item.title)}
      </a>` : "<span></span>";

    dialogContent.innerHTML = `
      <article class="dialog-article feature" ${colorStyle(category)}>
        <header class="feature-hero">
          <p class="feature-hero-meta">${escapeHtml(category.title)} · 2026 · 서산행복교육지구 특화사업</p>
          <h2 id="dialog-title">${escapeHtml(category.featureTitle || category.title)}</h2>
          <p class="feature-hero-sub">${escapeHtml(category.subtitle)}</p>
          <nav class="feature-nav" aria-label="꼭지 바로 가기">
            ${chapters.map((chapter, index) => `
              <a href="#story-${escapeHtml(chapter.id)}" ${chapter.id === story.id ? 'aria-current="page"' : ""}>
                <span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(chapter.short || chapter.title)}
              </a>`).join("")}
          </nav>
        </header>
        ${chapterHtml}
        <nav class="feature-pager" aria-label="이전·다음 꼭지">${pager(prev, "이전 꼭지", "prev")}${pager(next, "다음 꼭지", "next")}</nav>
      </article>
    `;
  }

  // 디자인 틀(category.frames) 위에 원고를 얹은 기관 소개 페이지. 원고 파일은 바꾸지 않음.
  function openFramed(story) {
    const lines = paragraphsOf(story).map((text) => String(text).trim()).filter(Boolean);
    const squash = (text) => text.replace(/\s+/g, "");
    // 정보 항목: 이름 줄 다음 줄이 값. 값이 비어 다음 줄이 또 이름이면 빈칸(예: 옥동 주소)
    let infoEnd = -1;
    const valueAfter = (test) => {
      const index = lines.findIndex((text) => test.test(squash(text)));
      if (index < 0) return "";
      const next = lines[index + 1] || "";
      const hasValue = next && !infoLabelOf(next);
      infoEnd = Math.max(infoEnd, index + (hasValue ? 1 : 0));
      return hasValue ? next : "";
    };
    const owner = valueAfter(/^운영주체\/?대표$/);
    const address = valueAfter(/^주소$/);
    // 정보표 셋째 줄: 보통 협력학교, 사업에 따라 다른 항목(상상마을교실은 참여 학생) — category.thirdInfo
    const thirdLabel = story.category.thirdInfo || "협력학교 및 협력기관단체";
    const partners = valueAfter(story.category.thirdInfo ? new RegExp(`^${squash(thirdLabel)}$`) : /^협력학교/);
    // 본문: 정보 항목 다음부터. 틀 왼쪽에 "2026년 주요활동"이 있으니 맨 앞의 "2026년", "주요활동" 줄은 뺌
    let bodyStart = infoEnd + 1;
    while (bodyStart < lines.length && /^(2026년|주요활동|2026년주요활동)$/.test(squash(lines[bodyStart]))) bodyStart += 1;
    const activities = lines.slice(bodyStart);
    // 기관 제목 줄의 부제(① 갈산무지개교실 | 동네 한가운데서 …)
    const titleLine = lines.find((text) => TITLE_LINE.test(text) && text.includes("|"));
    const tagline = titleLine ? titleLine.split("|").slice(1).join("|").trim() : "";
    // 줄 종류: 세부 항목(- 로 시작), 표어(따옴표로 시작), 소제목(짧은 이름만 있는 줄, 또는 아래에 세부 항목이 오는 번호 줄), 그 밖은 항목
    // 번호 줄(2. 정규프로그램) 아래에 번호 없는 설명 줄이 이어지면, 번호 줄은 소제목·설명 줄은 세부 항목(들여쓰기, 회색 점)
    const isSub = (text) => /^[-–·•○]/.test(text);
    const isNumbered = (text) => /^\d+\.\s*/.test(text);
    // 표어는 큰따옴표로 시작하는 줄. 작은따옴표(‘꿈길’ 등록 …)는 사업 이름을 감싼 것이라 표어가 아님
    const isQuote = (text) => /^["“]/.test(text);
    const isSection = (text) => /운영\s*현황$/.test(text) && text.length <= 40;   // ‘○○ 교실’ 운영 현황
    const isName = (text) => text.length <= 14 && /^(\d{4}년\s*)?[가-힣\s]+$/.test(text);   // 숫자는 맨 앞 "2026년"만 허용
    const plainNext = (index) => {
      const next = activities[index + 1];
      return next && !isNumbered(next) && !isQuote(next) && !isName(next);
    };
    let underHead = false;
    const kindsSoFar = [];
    const kinds = activities.map((text, index) => kindsSoFar[index] = (() => {
      if (isSub(text)) return "sub";
      if (isQuote(text)) { underHead = false; return "quote"; }
      if (isName(text) || isSection(text)) { underHead = "major"; return "head major"; }   // 운영개요·주요활동·기대효과 같은 큰 제목
      // 큰 제목 바로 아래의 긴 설명 글(배움터 소개 등)은 점 없이 문단으로
      // "대상: 중학생"처럼 "이름: 내용" 꼴은 항목이라 문단으로 바꾸지 않음
      // category.listOnly: 원고가 모두 항목형(상상마을교실)이면 긴 줄도 문단으로 바꾸지 않음
      if (!story.category.listOnly && underHead === "major" && text.length > 60 && !/^[^:：]{1,25}[:：]\s/.test(text) && (index === 0 || /major|para/.test(kindsSoFar[index - 1] || ""))) return "para";
      if (isNumbered(text)) {
        underHead = plainNext(index) && !/^\d+\.\s*\d/.test(text);
        return underHead ? "head" : "";
      }
      return underHead ? "sub" : "";
    })());
    // 번호 줄 가운데 하나라도 소제목이면, 같은 목록의 다른 번호 줄(1. 참여학생: 146명 등)도 소제목으로 맞춤
    if (kinds.some((kind, index) => kind === "head" && isNumbered(activities[index]))) {
      activities.forEach((text, index) => {
        if (isNumbered(text) && !/^\d+\.\s*\d/.test(text)) kinds[index] = "head";
      });
    }
    const kindOf = (text, index) => kinds[index];
    const pct = (value, total) => `${(value / total * 100).toFixed(3)}%`;
    const number = String(story.storyIndex + 1).padStart(2, "0");
    const captions = story.captions || [];
    const photos = story.images.slice(0, 4);

    const render = (frame) => {
      const bottomH = frame.h - frame.bottom;
      const rowStyle = ([a, b]) => `top: ${pct(a, frame.top)}; height: ${pct(b - a, frame.top)}`;
      dialogContent.innerHTML = `
        <article class="intro-card" ${colorStyle(story.category)}>
          <div class="ic-top" style="aspect-ratio: ${frame.w} / ${frame.top}; background-image: url('${escapeHtml(frame.src)}')">
            <p class="ic-number" aria-hidden="true" style="top: ${pct(46.3, frame.top)}">${number}</p>
            <h2 class="ic-title" id="dialog-title" style="top: ${pct(37.8, frame.top)}">${escapeHtml(story.title)}</h2>
            <p class="ic-category" style="top: ${pct(114.3, frame.top)}">${escapeHtml(story.category.title)} · ${escapeHtml(tagline || "2026")}</p>
            <dl class="sr-only"><dt>운영주체 / 대표</dt><dd>${escapeHtml(owner)}</dd><dt>주소</dt><dd>${escapeHtml(address)}</dd><dt>${escapeHtml(thirdLabel)}</dt><dd>${escapeHtml(partners)}</dd></dl>
            <p class="ic-value" aria-hidden="true" style="${rowStyle(frame.rows[0])}">${escapeHtml(owner)}</p>
            <p class="ic-value" aria-hidden="true" style="${rowStyle(frame.rows[1])}">${escapeHtml(address)}</p>
            <p class="ic-value ic-partners" aria-hidden="true" style="${rowStyle(frame.rows[2])}">${escapeHtml(partners)}</p>
          </div>
          <dl class="ic-info" aria-hidden="true">
            <dt>운영주체 / 대표</dt><dd>${escapeHtml(owner) || "-"}</dd>
            <dt>주소</dt><dd>${escapeHtml(address) || "-"}</dd>
            <dt>${escapeHtml(thirdLabel)}</dt><dd>${escapeHtml(partners) || "-"}</dd>
          </dl>
          <div class="ic-middle${story.category.noSide ? " no-side" : ""}">
            ${story.category.noSide ? "" : `<p class="ic-side"><small>2026년</small>주요활동</p>`}
            <ul class="ic-activities">
              ${activities.map((text, index) => {
                const kind = kindOf(text, index);
                // "1. 1학년: …"처럼 번호 뒤에 또 숫자가 오면 앞 번호(1.)는 빼고 보여 줌
                const shown = kind === "sub" ? text.replace(/^[-–·•○]\s*/, "") : text.replace(/^\d+\.\s*(?=\d)/, "");
                return `<li class="${kind}">${escapeHtml(shown)}</li>`;
              }).join("")}
            </ul>
          </div>
          <div class="ic-bottom" style="aspect-ratio: ${frame.w} / ${bottomH}; background-image: url('${escapeHtml(frame.src)}'); --frame: url('${escapeHtml(frame.src)}'); --foot-ar: ${frame.w} / ${frame.h - frame.strip}">
            <div class="ic-photos" style="top: ${pct(46.7, bottomH)}; height: ${pct((frame.blueH || 483) - 63, bottomH)}; grid-template-columns: repeat(${photos.length}, 1fr)">
              ${photos.map((filename, index) => `
                <figure>
                  <img src="${escapeHtml(imageUrl(story.directory, filename))}" alt="${escapeHtml(captions[index] || story.title)}" loading="lazy"${focusStyle(story, story.images.indexOf(filename))}>
                  ${captions[index] ? `<figcaption>${escapeHtml(captions[index])}</figcaption>` : ""}
                </figure>`).join("")}
            </div>
            <p class="ic-foot" style="top: ${pct(frame.strip - frame.bottom + 13.35, bottomH)}; height: ${pct(66.6, bottomH)}">서산행복교육지구 소식지 도담도담 · VOL.10</p>
          </div>
        </article>
      `;
    };

    // 첫 틀로 그려 보고, 협력학교 칸 글이 두 줄 이상이 되면 다음 틀(협력학교 칸이 높은 틀)로 다시 그림
    const frames = story.category.frames;
    const paint = (frame) => {
      render(frame);
      const card = dialogContent.querySelector(".intro-card");
      if (card && frame.bg) card.style.background = frame.bg;
    };
    paint(frames[0]);
    const partnersEl = dialogContent.querySelector(".ic-partners");
    if (frames[1] && partnersEl) {
      const range = document.createRange();
      range.selectNodeContents(partnersEl);
      const lineHeight = parseFloat(getComputedStyle(partnersEl).lineHeight);
      if (range.getBoundingClientRect().height > lineHeight * 1.5) paint(frames[1]);
    }
  }

  // 기사형 기관 페이지(category.article, 체험지원마을교사): 작년 마을교사소개001처럼
  // 리본 띠에 이름, 테두리 칸에 기사(문단 첫 글자에 색), 아래에 활동사진 틀(네 귀퉁이 + 가운데 세로 칸).
  // 틀 안 위치는 004_2026디자인/마을교사소개_사진.svg 좌표(1874.13 × 989.76)를 %로 바꾼 것.
  const PHOTO_W = 1874.13;
  const PHOTO_H = 989.76;
  const PHOTO_SLOTS = [
    [14.25, 10.75, 590, 471.25],     // 왼쪽 위
    [1272.34, 10.75, 590, 471.25],   // 오른쪽 위
    [14.25, 506.05, 590, 471.25],    // 왼쪽 아래
    [1272.34, 506.05, 590, 471.25]   // 오른쪽 아래
  ];
  const PHOTO_CENTER = [626.87 + 22, 262, 618.4 - 44, 697];   // 가운데 분홍 칸, "활동사진" 글자 아래
  function openArticle(story) {
    const frame = story.category.article;
    let lines = paragraphsOf(story).map((text) => String(text).trim()).filter(Boolean);
    // "3. 환경통합 체험지원단(생태환경)"처럼 원고 맨 앞의 번호 붙은 기관 이름 줄은 리본 이름과 겹치므로 뺌
    if (lines.length && /^\d+\.\s*/.test(lines[0]) && lines[0].length < 40) lines = lines.slice(1);
    const [headline = "", subline = "", ...body] = lines;
    const isSubhead = (text) => text.length < 30 && !/[.!?。”"’']$/.test(text);
    // 문단 첫 글자(앞 따옴표 포함)에 사업 색: 작년 소식지 문단 머리 글자처럼
    const paragraph = (text) => {
      const match = text.match(/^([‘“"'(]*\S)([\s\S]*)$/u);
      return match
        ? `<p><span class="tc-initial">${escapeHtml(match[1])}</span>${escapeHtml(match[2])}</p>`
        : `<p>${escapeHtml(text)}</p>`;
    };
    const captions = story.captions || [];
    const centerIndex = Math.min(story.center || 0, story.images.length - 1);
    const corners = story.images.filter((_, index) => index !== centerIndex).slice(0, 4);
    const box = ([x, y, w, h], inset) => `left: ${((x + inset) / PHOTO_W * 100).toFixed(3)}%; top: ${((y + inset) / PHOTO_H * 100).toFixed(3)}%; width: ${((w - inset * 2) / PHOTO_W * 100).toFixed(3)}%; height: ${((h - inset * 2) / PHOTO_H * 100).toFixed(3)}%`;
    const figure = (filename, style, extra = "") => {
      const index = story.images.indexOf(filename);
      const caption = captions[index] || `${story.title} 사진 ${index + 1}`;
      return `
        <figure class="tc-photo${extra}" style="${style}" tabindex="0">
          <img src="${escapeHtml(imageUrl(story.directory, filename))}" alt="${escapeHtml(caption)}" loading="lazy"${focusStyle(story, index)}>
          ${captions[index] ? `<figcaption>${escapeHtml(captions[index])}</figcaption>` : ""}
        </figure>`;
    };

    dialogContent.innerHTML = `
      <article class="teacher-card" ${colorStyle(story.category)}>
        <header class="tc-head">
          <img class="tc-ribbon" src="${escapeHtml(frame.ribbon)}" alt="" aria-hidden="true">
          <h2 class="tc-title" id="dialog-title">${escapeHtml(story.title)}</h2>
        </header>
        <div class="tc-body">
          <p class="tc-meta">${escapeHtml(story.category.title)} · 2026</p>
          ${headline ? `<h3 class="tc-headline">${escapeHtml(headline)}</h3>` : ""}
          ${subline ? `<p class="tc-subline">${escapeHtml(subline)}</p>` : ""}
          <div class="tc-text">
            ${body.map((text) => isSubhead(text) ? `<h4 class="tc-subhead">${escapeHtml(text)}</h4>` : paragraph(text)).join("")}
          </div>
        </div>
        <section class="tc-photos" aria-label="활동 사진" style="background-image: url('${escapeHtml(frame.photos)}')">
          <p class="tc-photos-title" aria-hidden="true">활동사진</p>
          ${corners.map((filename, index) => figure(filename, box(PHOTO_SLOTS[index], 18))).join("")}
          ${story.images[centerIndex] ? figure(story.images[centerIndex], box(PHOTO_CENTER, 0), " is-center") : ""}
        </section>
      </article>
    `;
  }

  // 잡지 기사형 페이지(story.editorial, 마을기반교육과정 자율학교 시안): 흑백 바탕에
  // 위 = 대표 사진 + 큰 제목, 가운데 = 좁은 본문 단, 왼쪽 여백 = 프로그램 이름(굵은 큰 글씨), 사진은 본문보다 넓게.
  // 원고 줄 읽기: 긴 줄은 문단, 짧은 줄이 이어지면 프로그램 이름(줄바꿈 그대로), "(…)" 줄은 이름 아래 작은 꼬리표.
  // 첫 문단(이름 앞)은 머리글(리드).
  function editorialSections(lines) {
    const TASK = /^〈?\s*과제\s*(\d+)\s*〉?$/;
    if (lines.some((text) => TASK.test(text))) return taskSections(lines, TASK);
    const lead = [];
    const sections = [];
    let name = [];
    let tag = [];
    let inTag = false;
    lines.forEach((text) => {
      if (inTag || /^\(/.test(text)) {
        tag.push(text);
        inTag = !/\)$/.test(text);
      } else if (text.length < 30 && !/[.!?。]$/.test(text)) {
        if (tag.length) { name = []; tag = []; }   // 꼬리표 뒤에 다시 짧은 줄이면 새 이름
        name.push(text);
      } else if (name.length) {
        sections.push(newSection({ name: name.slice(), tag: tag.join(" "), paragraphs: [text] }));
        name = []; tag = [];
      } else if (sections.length) {
        sections[sections.length - 1].paragraphs.push(text);
      } else {
        lead.push(text);
      }
    });
    return { lead, sections };
  }
  const newSection = (fields) => ({ name: [], tag: "", focus: [], bullets: [], activities: [], paragraphs: [], rows: [], ...fields });

  // 과제형 원고(대산초·부석중): "〈과제 1〉" / "과제 1" 줄로 나눔.
  //   과제 줄 다음 짧은 줄 = 과제 이름(줄바꿈 그대로), "중점영역" 다음 줄들 = 중점영역, "내용"·"●" 줄 = 점 목록,
  //   점 목록 뒤 짧은 줄 = 주요 활동(대산초). "운영주제" 다음 줄 = 운영 주제.
  //   "운영성과…"부터는 성과 꼭지: "1학년: …" 줄과 긴 성과 문단을 차례로 짝지음. 끝의 짧은 줄(사진 설명 반복)은 뺌.
  function taskSections(lines, TASK) {
    const sections = [];
    let theme = "";
    let current = null;
    let mode = "";
    lines.forEach((text) => {
      const task = text.match(TASK);
      if (task) {
        current = newSection({ tag: `과제 ${task[1]}` });
        sections.push(current);
        mode = "name";
        return;
      }
      if (/^운영\s*주제$/.test(text)) { mode = "theme"; return; }
      if (mode === "theme") { theme = text; mode = ""; return; }
      if (/^운영\s*성과/.test(text) && !(current && current.results)) {
        current = newSection({ name: ["운영 성과"], tag: "성과", results: true });
        sections.push(current);
        return;
      }
      if (!current) return;
      if (current.results) {
        if (/^(운영\s*성과|추진과제별\s*운영\s*성과|추진과제|성과)$/.test(text)) return;
        if (/^\d학년\s*[:：]/.test(text)) { current.rows.push({ head: text, text: "" }); return; }
        if (text.length >= 60) {
          const row = current.rows.find((item) => !item.text);
          if (row) row.text = text; else current.paragraphs.push(text);
        }
        return;
      }
      if (text === "중점영역") { mode = "focus"; return; }
      if (text === "내용") { mode = "list"; return; }
      if (/^[●•◾]/.test(text)) { current.bullets.push(text.replace(/^[●•◾]\s*/, "")); mode = "list"; return; }
      if (mode === "name" && text.length < 30) { current.name.push(text); return; }
      if (mode === "focus") { current.focus.push(text); return; }
      if (mode === "list" && text.length < 30) { current.activities.push(text); return; }
      current.paragraphs.push(text);
    });
    return { lead: [], sections, theme };
  }

  function openEditorial(story) {
    const ed = story.editorial;
    const lines = paragraphsOf(story).map((text) => String(text).trim()).filter(Boolean);
    const { lead, sections } = editorialSections(lines);
    const captions = story.captions || [];
    const small = new Set(ed.small || []);
    const photo = (index, extra = "") => {
      const filename = story.images[index];
      if (!filename) return "";
      const caption = captions[index] || "";
      return `
        <figure class="ed-photo${extra}">
          <img src="${escapeHtml(imageUrl(story.directory, filename))}" alt="${escapeHtml(caption || story.title)}" loading="lazy"${focusStyle(story, index)}>
          ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}
        </figure>`;
    };
    // 넓은 사진: 한 장이면 크게, 여러 장이면 모아서 격자(4장 = 2×2, 5장 이상 = 3칸)
    const widePhotos = (indexes) => {
      if (!indexes.length) return "";
      if (indexes.length === 1) return photo(indexes[0], " is-wide");
      const columns = indexes.length === 2 || indexes.length === 4 ? 2 : 3;
      return `<div class="ed-gallery" style="--cols: ${columns}">${indexes.map((index) => photo(index, " is-tile")).join("")}</div>`;
    };
    const facts = (ed.facts || []).map(([label, value]) => `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`).join("");
    const sectionId = (index) => `ed-${story.id}-${index + 1}`;
    // 머리글이 없는 원고(과제형)는 과제 이름을 차례로 보여 줌
    const steps = sections.filter((section) => !section.results);
    const introHtml = lead.length
      ? lead.map((text) => `<p class="ed-lead">${escapeHtml(text)}</p>`).join("")
      : `<ol class="ed-steps">${steps.map((section) => `
          <li><small>${escapeHtml(section.tag)}</small>${escapeHtml(section.name.join(" "))}</li>`).join("")}
        </ol>`;

    dialogContent.innerHTML = `
      <article class="ed-card" ${colorStyle(story.category)}>
        <p class="ed-bar"><span>${escapeHtml(story.category.title)} · 2026</span><span>서산행복교육지구 소식지 도담도담 · Vol.10</span></p>
        <header class="ed-hero">
          ${ed.hero != null ? photo(ed.hero, " is-hero") : ""}
          <div class="ed-hero-copy">
            <p class="ed-kicker">${escapeHtml(story.title)}</p>
            <h2 class="ed-headline" id="dialog-title">${escapeHtml(ed.headline || story.title).replace(/\n/g, "<br>")}</h2>
            ${ed.byline ? `<p class="ed-byline">${escapeHtml(ed.byline)}</p>` : ""}
          </div>
        </header>
        <div class="ed-grid ed-intro">
          <aside class="ed-facts" aria-label="학교 정보">
            <dl>${facts}</dl>
            ${sections.length ? `
              <p class="ed-facts-label">${escapeHtml(ed.tocLabel || "주요 프로그램")}</p>
              <ol class="ed-toc">${sections.map((section, index) => `
                <li><a href="#${escapeHtml(sectionId(index))}" data-ed-target="${escapeHtml(sectionId(index))}">${escapeHtml(section.name.join(" "))}</a></li>`).join("")}
              </ol>` : ""}
          </aside>
          <div class="ed-text">${introHtml}</div>
        </div>
        ${sections.map((section, index) => {
          const photos = (ed.photos && ed.photos[index]) || [];
          const smallPhotos = photos.filter((photoIndex) => small.has(photoIndex));
          const bigPhotos = photos.filter((photoIndex) => !small.has(photoIndex));
          // 번호 자리: 과제형은 "과제 1", 그 밖에는 01·02…(꼬리표는 이름 아래)
          const isTask = /^(과제|성과)/.test(section.tag);
          return `
            <section class="ed-grid ed-section" id="${escapeHtml(sectionId(index))}" aria-labelledby="${escapeHtml(sectionId(index))}-name">
              <h3 class="ed-name" id="${escapeHtml(sectionId(index))}-name">
                <span class="ed-num">${escapeHtml(isTask ? section.tag : String(index + 1).padStart(2, "0"))}</span>
                ${section.name.map((part) => escapeHtml(part)).join(" <br>")}
                ${section.tag && !isTask ? `<small>${escapeHtml(section.tag.replace(/^\(|\)$/g, ""))}</small>` : ""}
              </h3>
              <div class="ed-text">
                ${smallPhotos.map((photoIndex) => photo(photoIndex, " is-small")).join("")}
                ${section.focus.length ? `<p class="ed-focus"><b>중점영역</b>${section.focus.map((text) => `<span>${escapeHtml(text)}</span>`).join("")}</p>` : ""}
                ${section.paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}
                ${section.bullets.length ? `<ul class="ed-list">${section.bullets.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>` : ""}
                ${section.activities.length ? `<p class="ed-focus is-activity"><b>주요 활동</b>${section.activities.map((text) => `<span>${escapeHtml(text)}</span>`).join("")}</p>` : ""}
                ${section.rows.map((row) => {
                  const [head, ...rest] = row.head.split(/[:：]/);
                  return `<div class="ed-row"><h4><span>${escapeHtml(head.trim())}</span>${escapeHtml(rest.join(":").trim())}</h4><p>${escapeHtml(row.text)}</p></div>`;
                }).join("")}
              </div>
              ${widePhotos(bigPhotos)}
            </section>`;
        }).join("")}
      </article>
    `;
    dialogContent.querySelectorAll("[data-ed-target]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const target = document.getElementById(link.dataset.edTarget);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function openStory(id) {
    const story = stories.find((item) => item.id === id);
    if (!story) return;
    if (story.editorial) {
      openEditorial(story);
      return;
    }
    if (story.category.layout === "feature") {
      openFeature(story);
      return;
    }
    if (story.category.article) {
      openArticle(story);
      return;
    }
    if (story.category.frames) {
      openFramed(story);
      return;
    }
    const paragraphs = paragraphsOf(story);
    if (!Array.isArray(paragraphs) || paragraphs.length === 0) {
      console.error(`원고 내용을 찾을 수 없습니다: ${story.id}`);
      return;
    }
    const article = splitArticle(story, paragraphs);

    const renderParagraph = (text) => {
      const safeText = escapeHtml(text);
      if (/^(●|•|★|[-–])\s*/.test(text)) {
        return `<p class="article-bullet">${safeText}</p>`;
      }
      if (
        text.length < 48 &&
        !/[.!?。]$/.test(text) &&
        /^(2026년|운영 목적|운영 주제|주요 활동|주요활동|주요 연계|기관 연계|지역사회|학교를 넘어|함께 배우고|더 좋은 수업|과제\s|〈과제|마을에서|우리마을|팔봉마을|세계자연유산|교과서 밖|한 사람의 마음|서클로 이어|배움터 소개|운영개요|사업 소개)/.test(text)
      ) {
        return `<h3 class="article-heading">${safeText}</h3>`;
      }
      return `<p>${safeText}</p>`;
    };
    const captionOf = (filename) => filename
      .replace(/\.[^.]+$/, "")
      .replace(/^[０-９0-9]+[_\s]*/, "")
      .replace(/_/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const photos = story.images.map((filename, index) => {
      const caption = (story.captions && story.captions[index]) || captionOf(filename);
      return `
        <figure class="profile-photo">
          <img src="${escapeHtml(imageUrl(story.directory, filename))}"
            alt="${escapeHtml(caption || `${story.title} 사진 ${index + 1}`)}" loading="lazy">
          <figcaption>${escapeHtml(caption)}</figcaption>
        </figure>
      `;
    }).join("");
    const number = String(story.storyIndex + 1).padStart(2, "0");
    const infoRows = article.info.map((row) => `
      <div class="profile-info-row">
        <dt>${escapeHtml(row.label)}</dt>
        <dd>${escapeHtml(row.value)}</dd>
      </div>
    `).join("");

    dialogContent.innerHTML = `
      <article class="dialog-article profile" ${colorStyle(story.category)}>
        <header class="profile-head">
          <span class="profile-number" aria-hidden="true">${number}</span>
          <div class="profile-title">
            <p class="profile-category">${escapeHtml(story.category.title)} · 2026</p>
            <h2 id="dialog-title">${escapeHtml(story.title)}</h2>
            <p class="profile-tagline">${escapeHtml(article.tagline || story.summary)}</p>
          </div>
        </header>
        ${infoRows ? `<dl class="profile-info">${infoRows}</dl>` : ""}
        <div class="profile-main">
          <p class="profile-side" aria-hidden="true">
            <span>${escapeHtml(article.sideLabel[0])}</span><span>${escapeHtml(article.sideLabel[1])}</span>
          </p>
          <div class="article-body">${article.body.map(renderParagraph).join("")}</div>
        </div>
        ${photos ? `<section class="profile-photos" aria-label="활동 사진">${photos}</section>` : ""}
        <div class="profile-foot" aria-hidden="true"></div>
      </article>
    `;
  }

  // 기관 페이지 위의 사업 띠: 사업 이름(누르면 목록) + 기관 번호 동그라미(마우스를 올리면 기관 이름, 누르면 그 기관)
  function renderStoryNav(story) {
    const category = story.category;
    const siblings = stories.filter((item) => item.category.id === category.id);
    storyNav.hidden = false;
    storyNav.innerHTML = `
      <div class="category-heading" ${colorStyle(category)}>
        <h3><a href="#${escapeHtml(category.id)}">${escapeHtml(category.title)}</a></h3>
        <p>${escapeHtml(category.subtitle || "")}</p>
        <ol class="story-nav-list">
          ${siblings.map((item) => `
            <li><a href="#story-${escapeHtml(item.id)}" data-title="${escapeHtml(item.title)}" aria-label="${escapeHtml(item.title)}"
              ${item.id === story.id ? 'aria-current="page"' : ""}>${String(item.storyIndex + 1).padStart(2, "0")}</a></li>
          `).join("")}
        </ol>
      </div>
    `;
  }

  // 화면 바꾸기: #village 같은 주소면 그 사업 소식, #story-… 면 그 기관 이야기 페이지, 그 밖에는 지도
  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const storyMatch = hash.match(/^story-(.+)$/);
    const story = storyMatch && stories.find((item) => item.id === storyMatch[1]);
    const category = story ? story.category : data.categories.find((item) => item.id === hash);
    const changed = (category ? category.id : "") !== selectedCategory;
    selectedCategory = category ? category.id : "";
    introRoot.hidden = Boolean(category);
    storiesRoot.hidden = !category || Boolean(story);
    storyPage.hidden = !story;
    navRoot.querySelectorAll("a").forEach((link) => {
      if (link.dataset.category === selectedCategory) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (category && changed) renderStories();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (story) {
      renderStoryNav(story);
      openStory(story.id);
    }
  }
  window.addEventListener("hashchange", route);

  function renderMapHotspots() {
    const mapRoot = document.querySelector("#map-hotspots");
    const hotspots = window.MAP_HOTSPOTS || [];
    if (!mapRoot) return;
    // map-svg.js(build_map.py로 만든 지도)가 있으면 그림 대신 SVG를 직접 넣어 풍선을 움직일 수 있게 합니다.
    const mapImage = mapRoot.parentElement.querySelector(".map-image");
    if (window.MAP_SVG && mapImage) {
      mapImage.insertAdjacentHTML("beforebegin", window.MAP_SVG);
      const art = mapImage.previousElementSibling;
      art.removeAttribute("aria-hidden");
      art.setAttribute("role", "img");
      art.setAttribute("aria-label", mapImage.alt);
      mapImage.remove();
      mapRoot.parentElement.querySelectorAll(".map-pin").forEach((pin, index) => {
        pin.style.setProperty("--pin-delay", `${(index % 5) * -0.18}s`);
      });
    }
    mapRoot.innerHTML = hotspots.map((spot) => {
      const [x, y, width, height] = spot.box;
      let label;
      let href;
      let dataAttr;
      if (spot.category) {
        const category = data.categories.find((item) => item.id === spot.category);
        if (!category) return "";
        label = `${category.title} 소식 모아 보기`;
        href = `#${escapeHtml(category.id)}`;
        dataAttr = `data-map-category="${escapeHtml(category.id)}"`;
      } else {
        const story = stories.find((item) => item.id === spot.story);
        if (!story) return "";
        label = `${story.title} 이야기 열기`;
        href = `#story-${escapeHtml(story.id)}`;
        dataAttr = `data-map-story="${escapeHtml(story.id)}"`;
      }
      const kind = spot.category ? "hotspot-category" : "hotspot-story";
      return `
        <a class="hotspot ${kind}" href="${href}" ${dataAttr} aria-label="${escapeHtml(label)}">
          <title>${escapeHtml(label)}</title>
          <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="6"></rect>
        </a>
      `;
    }).join("");

    // 사업 띠에 마우스를 올리거나 키보드로 고르면 그 사업 풍선만 보입니다.
    const stage = mapRoot.closest(".map-stage");
    const focusCategory = (id) => {
      if (id) stage.dataset.focus = id;
      else delete stage.dataset.focus;
      stage.querySelectorAll(".map-ribbon").forEach((ribbon) => {
        ribbon.classList.toggle("is-focus", ribbon.dataset.cat === id);
      });
    };
    const categoryOf = (target) => target.closest?.(".hotspot-category")?.dataset.mapCategory || "";
    mapRoot.addEventListener("pointerover", (event) => focusCategory(categoryOf(event.target)));
    mapRoot.addEventListener("pointerleave", () => focusCategory(""));
    mapRoot.addEventListener("focusin", (event) => focusCategory(categoryOf(event.target)));
    mapRoot.addEventListener("focusout", () => focusCategory(""));

    mapRoot.addEventListener("click", (event) => {
      const link = event.target.closest(".hotspot");
      if (!link) return;
      event.preventDefault();
      if (link.dataset.mapCategory) {
        location.hash = link.dataset.mapCategory;
      } else if (link.dataset.mapStory) {
        goToStory(link.dataset.mapStory);
      }
    });
  }

  renderNav();
  renderMapHotspots();
  route();
})();
