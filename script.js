const CARDS = [
  {
    id: 0, name: "바보", en: "The Fool", sym: "🃏",
    c1: "#667eea", c2: "#764ba2",
    up: {
      kw: ["새로운 시작", "순수함", "모험", "자유"],
      msg: "새로운 여정이 시작됩니다. 두려움 없이 앞으로 나아가세요. 순수한 마음으로 미지의 세계에 발을 내딛을 때입니다. 당신의 직감을 믿고 한 발짝 내딛으세요."
    },
    rv: {
      kw: ["경솔함", "무모함", "혼란", "방황"],
      msg: "섣부른 판단을 조심하세요. 충분한 준비 없이 행동하면 실수할 수 있습니다. 잠시 멈추고 신중하게 생각해보세요."
    }
  },
  {
    id: 1, name: "마법사", en: "The Magician", sym: "🔮",
    c1: "#f7971e", c2: "#ffd200",
    up: {
      kw: ["의지력", "창조", "능력", "집중"],
      msg: "당신에게는 목표를 이룰 모든 도구가 있습니다. 집중력과 강한 의지로 원하는 것을 현실로 만들 수 있는 시기입니다. 지금이 행동할 때입니다."
    },
    rv: {
      kw: ["조작", "속임수", "재능 낭비", "방향 상실"],
      msg: "재능이 제대로 발휘되지 못하고 있습니다. 스스로를 속이거나 잘못된 방향으로 에너지를 쓰고 있지는 않은지 돌아보세요."
    }
  },
  {
    id: 2, name: "여사제", en: "The High Priestess", sym: "🌙",
    c1: "#2c3e50", c2: "#4ca1af",
    up: {
      kw: ["직관", "내면의 지혜", "신비", "잠재력"],
      msg: "내면의 목소리에 귀를 기울이세요. 직관이 당신을 올바른 길로 안내할 것입니다. 아직 드러나지 않은 진실이 있습니다. 조용히 기다리며 스스로를 들여다보세요."
    },
    rv: {
      kw: ["비밀", "억압된 감정", "혼란", "표면적 사고"],
      msg: "내면의 지혜를 무시하고 있습니다. 감정을 억누르지 말고 솔직하게 자신과 마주하세요."
    }
  },
  {
    id: 3, name: "여황제", en: "The Empress", sym: "🌸",
    c1: "#56ab2f", c2: "#a8e063",
    up: {
      kw: ["풍요", "창조", "모성", "자연"],
      msg: "풍요롭고 창조적인 에너지가 넘치는 시기입니다. 사랑과 돌봄으로 주변을 가꾸세요. 새로운 것이 탄생할 조짐이 있습니다. 자연과 가까이하면 힘을 얻을 것입니다."
    },
    rv: {
      kw: ["과보호", "의존", "창조력 차단", "불균형"],
      msg: "지나친 의존이나 과보호가 성장을 방해하고 있습니다. 균형을 찾고 스스로 설 수 있는 힘을 기르세요."
    }
  },
  {
    id: 4, name: "황제", en: "The Emperor", sym: "👑",
    c1: "#c94b4b", c2: "#4b134f",
    up: {
      kw: ["권위", "안정", "구조", "리더십"],
      msg: "강력한 리더십과 체계적인 접근이 필요한 시기입니다. 질서와 규칙을 세우고 책임감 있게 행동하세요. 당신 안의 지도자를 깨울 때입니다."
    },
    rv: {
      kw: ["독재", "경직성", "통제욕", "권위 남용"],
      msg: "지나친 통제나 경직된 사고가 문제를 일으키고 있습니다. 유연성을 발휘하고 타인의 의견을 존중하세요."
    }
  },
  {
    id: 5, name: "교황", en: "The Hierophant", sym: "🏛️",
    c1: "#8360c3", c2: "#2ebf91",
    up: {
      kw: ["전통", "가르침", "신앙", "제도"],
      msg: "전통과 관습 안에서 지혜를 찾으세요. 믿을 수 있는 스승이나 멘토의 조언이 도움이 될 것입니다. 공동체 안에서 답을 구해보세요."
    },
    rv: {
      kw: ["반항", "독단", "비관습", "규칙 거부"],
      msg: "기존의 틀을 벗어날 때가 왔을 수도 있습니다. 단, 무조건적인 반항보다는 신중한 판단이 필요합니다."
    }
  },
  {
    id: 6, name: "연인", en: "The Lovers", sym: "💞",
    c1: "#f953c6", c2: "#b91d73",
    up: {
      kw: ["사랑", "선택", "조화", "파트너십"],
      msg: "중요한 선택의 기로에 서 있습니다. 마음의 소리를 따르세요. 진정한 사랑과 조화로운 관계가 기다리고 있습니다. 가치관에 맞는 길을 선택하세요."
    },
    rv: {
      kw: ["불화", "갈등", "잘못된 선택", "불균형"],
      msg: "관계에서 불균형이나 갈등이 생길 수 있습니다. 자신의 가치관을 돌아보고 진심으로 원하는 것이 무엇인지 생각해보세요."
    }
  },
  {
    id: 7, name: "전차", en: "The Chariot", sym: "⚡",
    c1: "#4facfe", c2: "#00f2fe",
    up: {
      kw: ["승리", "의지", "통제", "결단"],
      msg: "강한 의지력으로 장애물을 극복할 수 있습니다. 목표를 향해 흔들림 없이 나아가면 승리가 기다리고 있습니다. 내면의 갈등을 다스리고 앞으로 달려가세요."
    },
    rv: {
      kw: ["통제 상실", "방향 상실", "공격성", "패배"],
      msg: "방향을 잃고 에너지가 분산되고 있습니다. 내면의 충돌을 해결하고 목표를 다시 설정할 필요가 있습니다."
    }
  },
  {
    id: 8, name: "힘", en: "Strength", sym: "🦁",
    c1: "#ff8008", c2: "#ffc837",
    up: {
      kw: ["용기", "인내", "내면의 힘", "자제력"],
      msg: "부드러운 힘으로 어려움을 극복할 수 있습니다. 강압보다는 인내와 사랑으로 상황을 다스리세요. 당신 안에는 충분한 힘이 있습니다."
    },
    rv: {
      kw: ["자기 의심", "나약함", "두려움", "통제 부재"],
      msg: "내면의 두려움이 당신을 막고 있습니다. 자신을 믿고 내면의 용기를 발휘할 때입니다."
    }
  },
  {
    id: 9, name: "은둔자", en: "The Hermit", sym: "🕯️",
    c1: "#485563", c2: "#29323c",
    up: {
      kw: ["고독", "내면 탐구", "지혜", "명상"],
      msg: "혼자만의 시간이 필요합니다. 내면을 들여다보고 진정한 자아를 발견하는 시간을 가지세요. 외로움이 아닌, 성장을 위한 고독입니다."
    },
    rv: {
      kw: ["고립", "외로움", "사회적 단절", "내성"],
      msg: "지나친 고립이 당신을 힘들게 하고 있습니다. 세상과 연결되고 도움을 구하는 것을 두려워하지 마세요."
    }
  },
  {
    id: 10, name: "운명의 수레바퀴", en: "Wheel of Fortune", sym: "☸️",
    c1: "#f7971e", c2: "#ffd200",
    up: {
      kw: ["변화", "행운", "전환점", "운명"],
      msg: "삶의 큰 전환점이 찾아왔습니다. 변화를 받아들이세요. 운명의 바퀴가 당신에게 유리한 방향으로 돌아가고 있습니다. 흐름에 몸을 맡기세요."
    },
    rv: {
      kw: ["불운", "저항", "하락", "통제 불능"],
      msg: "변화에 저항하고 있어 운이 막혀 있습니다. 흐름에 순응하고 상황을 받아들이는 지혜가 필요합니다."
    }
  },
  {
    id: 11, name: "정의", en: "Justice", sym: "⚖️",
    c1: "#1a1a2e", c2: "#16213e",
    up: {
      kw: ["공정함", "진실", "균형", "책임"],
      msg: "공정한 결과가 기다리고 있습니다. 진실이 밝혀지고 올바른 판단이 내려질 것입니다. 정직함을 유지하고 자신의 행동에 책임을 지세요."
    },
    rv: {
      kw: ["불공정", "부정직", "편견", "결과 회피"],
      msg: "불공정한 상황이나 결과를 마주할 수 있습니다. 자신의 행동에 책임을 지고 진실을 직면하세요."
    }
  },
  {
    id: 12, name: "매달린 사람", en: "The Hanged Man", sym: "🌀",
    c1: "#1a2a6c", c2: "#b21f1f",
    up: {
      kw: ["희생", "대기", "새로운 관점", "수용"],
      msg: "잠시 멈추고 다른 각도로 바라볼 시간입니다. 포기가 아닌 지혜로운 기다림이 새로운 통찰을 가져다 줄 것입니다. 놓아주면 얻게 됩니다."
    },
    rv: {
      kw: ["지연", "저항", "희생 거부", "정체"],
      msg: "필요한 변화를 거부하며 정체되어 있습니다. 내려놓을 것은 내려놓고 새로운 가능성에 열린 마음을 가지세요."
    }
  },
  {
    id: 13, name: "죽음", en: "Death", sym: "🌑",
    c1: "#232526", c2: "#414345",
    up: {
      kw: ["변환", "끝과 시작", "전환", "해방"],
      msg: "한 단계가 끝나고 새로운 시작이 찾아옵니다. 두려워하지 마세요. 이 변화는 당신에게 필요한 성장의 과정입니다. 낡은 것을 놓아주어야 새것이 옵니다."
    },
    rv: {
      kw: ["저항", "집착", "정체", "변화 거부"],
      msg: "끝내야 할 것을 붙잡고 있습니다. 과거를 놓아주고 변화를 받아들여야 앞으로 나아갈 수 있습니다."
    }
  },
  {
    id: 14, name: "절제", en: "Temperance", sym: "🌊",
    c1: "#43b89c", c2: "#3a7bd5",
    up: {
      kw: ["균형", "절제", "조화", "인내"],
      msg: "균형과 조화가 당신에게 필요합니다. 서두르지 말고 천천히, 꾸준하게 나아가세요. 중용의 길이 최선입니다. 흐름을 믿으세요."
    },
    rv: {
      kw: ["과잉", "불균형", "충동", "조급함"],
      msg: "지나침이 문제를 만들고 있습니다. 극단적인 행동을 피하고 균형을 찾아야 할 때입니다."
    }
  },
  {
    id: 15, name: "악마", en: "The Devil", sym: "⛓️",
    c1: "#2c0000", c2: "#8b0000",
    up: {
      kw: ["속박", "물질주의", "중독", "그림자"],
      msg: "무언가에 묶여 있는 느낌이 드십니까? 자신을 속박하는 것이 무엇인지 직면해야 합니다. 사실 그 사슬은 생각보다 약합니다. 해방은 자신에게 있습니다."
    },
    rv: {
      kw: ["해방", "자유", "각성", "극복"],
      msg: "속박에서 벗어나는 힘이 생기고 있습니다. 부정적인 패턴을 인식하고 변화할 준비가 되었습니다."
    }
  },
  {
    id: 16, name: "탑", en: "The Tower", sym: "🌩️",
    c1: "#373b44", c2: "#4286f4",
    up: {
      kw: ["갑작스러운 변화", "혼돈", "각성", "붕괴"],
      msg: "갑작스러운 변화나 충격이 올 수 있습니다. 비록 힘들지만 이 혼돈은 더 나은 것을 위한 정리입니다. 오래된 구조물이 무너져야 새로운 것이 세워집니다."
    },
    rv: {
      kw: ["재앙 방지", "변화 저항", "두려움", "내적 혼란"],
      msg: "피할 수 없는 변화를 미루고 있습니다. 내면의 혼란을 직면하고 자발적인 변화를 선택하세요."
    }
  },
  {
    id: 17, name: "별", en: "The Star", sym: "✨",
    c1: "#0f2027", c2: "#2196f3",
    up: {
      kw: ["희망", "영감", "치유", "낙관"],
      msg: "어둠이 지나고 희망의 빛이 비치고 있습니다. 꿈을 포기하지 마세요. 치유와 새로운 가능성이 기다립니다. 우주가 당신을 응원하고 있습니다."
    },
    rv: {
      kw: ["절망", "희망 상실", "비관", "자기 불신"],
      msg: "희망을 잃어가고 있습니다. 자신을 너무 가혹하게 대하지 마세요. 작은 것에서부터 희망을 찾아보세요."
    }
  },
  {
    id: 18, name: "달", en: "The Moon", sym: "🌕",
    c1: "#0f0c29", c2: "#302b63",
    up: {
      kw: ["착각", "두려움", "무의식", "불확실"],
      msg: "불확실함과 두려움이 있는 시기입니다. 보이는 것이 전부가 아닐 수 있습니다. 직관을 믿되 조심스럽게 나아가세요. 꿈이 메시지를 담고 있을 수 있습니다."
    },
    rv: {
      kw: ["혼란 해소", "진실 발견", "두려움 극복", "명확성"],
      msg: "안개가 걷히고 진실이 드러나기 시작합니다. 두려움에서 벗어나 상황을 명확하게 볼 수 있게 됩니다."
    }
  },
  {
    id: 19, name: "태양", en: "The Sun", sym: "☀️",
    c1: "#f7971e", c2: "#ffd200",
    up: {
      kw: ["기쁨", "성공", "에너지", "낙관"],
      msg: "밝고 긍정적인 에너지가 가득한 시기입니다. 성공과 행복이 찾아오고 있습니다. 자신감을 가지고 앞으로 나아가세요. 모든 것이 잘 될 것입니다."
    },
    rv: {
      kw: ["일시적 우울", "과도한 낙관", "자만", "에너지 저하"],
      msg: "일시적인 어둠이 있을 수 있습니다. 하지만 태양은 다시 뜹니다. 겸손함을 유지하며 긍정적인 마음을 잃지 마세요."
    }
  },
  {
    id: 20, name: "심판", en: "Judgement", sym: "📯",
    c1: "#bdc3c7", c2: "#ffffff",
    up: {
      kw: ["재탄생", "각성", "반성", "용서"],
      msg: "중요한 깨달음의 순간이 찾아왔습니다. 과거를 돌아보고 용서하세요. 자신과 타인을 모두 용서할 때 새로운 차원으로의 상승이 시작됩니다."
    },
    rv: {
      kw: ["자기 비판", "후회", "각성 거부", "정체"],
      msg: "지나친 자기 비판이나 후회가 발목을 잡고 있습니다. 과거를 용서하고 앞으로 나아갈 용기를 내세요."
    }
  },
  {
    id: 21, name: "세계", en: "The World", sym: "🌍",
    c1: "#11998e", c2: "#38ef7d",
    up: {
      kw: ["완성", "통합", "성취", "여행"],
      msg: "하나의 사이클이 완성되었습니다. 목표를 이루고 풍요로운 결실을 맺는 시기입니다. 세상 전체가 당신 편입니다. 이제 다음 여정을 꿈꿀 시간입니다."
    },
    rv: {
      kw: ["미완성", "지연", "단축", "통합 부재"],
      msg: "아직 마무리되지 않은 일이 있습니다. 조급해하지 말고 마지막 단계를 차분하게 완성하세요."
    }
  }
];

const POSITIONS_3 = ["과거", "현재", "미래"];

let spreadCount = 3;
let drawnCards = [];
let flippedCount = 0;

/* ── DOM refs ── */
const questionInput = document.getElementById('question-input');
const drawBtn       = document.getElementById('draw-btn');
const spreadBtns    = document.querySelectorAll('.spread-btn');
const cardsSection  = document.getElementById('cards-section');
const cardsContainer= document.getElementById('cards-container');
const readingSection= document.getElementById('reading-section');
const readingsEl    = document.getElementById('readings-container');
const resetSection  = document.getElementById('reset-section');
const resetBtn      = document.getElementById('reset-btn');

/* ── Stars ── */
(function createStars() {
  const bg = document.querySelector('.stars-bg');
  for (let i = 0; i < 180; i++) {
    const s = document.createElement('div');
    const size = Math.random() * 2 + 0.5;
    s.style.cssText = [
      'position:absolute',
      `left:${Math.random() * 100}%`,
      `top:${Math.random() * 100}%`,
      `width:${size}px`,
      `height:${size}px`,
      'background:white',
      'border-radius:50%',
      `opacity:${Math.random() * 0.6 + 0.2}`,
      `animation:twinkle ${(Math.random() * 2 + 1).toFixed(1)}s ${Math.random() < 0.5 ? 'alternate' : 'alternate-reverse'} infinite`,
      `animation-delay:${(Math.random() * 3).toFixed(1)}s`
    ].join(';');
    bg.appendChild(s);
  }
})();

/* ── Spread selector ── */
spreadBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    spreadBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    spreadCount = parseInt(btn.dataset.count);
  });
});

/* ── Draw ── */
drawBtn.addEventListener('click', () => {
  const shuffled = [...CARDS].sort(() => Math.random() - 0.5);
  drawnCards = shuffled.slice(0, spreadCount).map(c => ({
    ...c,
    reversed: Math.random() < 0.3
  }));
  renderCards();
});

function renderCards() {
  flippedCount = 0;
  cardsContainer.innerHTML = '';
  readingsEl.innerHTML = '';

  cardsSection.classList.remove('hidden');
  readingSection.classList.add('hidden');
  resetSection.classList.add('hidden');

  drawnCards.forEach((card, i) => {
    const posLabel = spreadCount === 3 ? POSITIONS_3[i] : '오늘의 카드';
    const slot = document.createElement('div');
    slot.className = 'card-slot';
    slot.style.animationDelay = `${i * 0.15}s`;

    slot.innerHTML = `
      <div class="position-label">${posLabel}</div>
      <div class="card" data-i="${i}">
        <div class="card-inner">
          <div class="card-back">
            <div class="card-back-inner">
              <div class="card-back-symbol">✦</div>
            </div>
          </div>
          <div class="card-front ${card.reversed ? 'reversed' : ''}">
            <div class="card-art" style="background:linear-gradient(135deg,${card.c1},${card.c2})">
              <span class="card-art-symbol">${card.sym}</span>
            </div>
            <div class="card-meta">
              <div class="card-name-kr">${card.name}</div>
              <div class="card-name-en">${card.en}</div>
              <div class="card-dir">${card.reversed ? '🔻 역방향' : '🔺 정방향'}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="click-hint">탭하여 공개</div>
    `;

    cardsContainer.appendChild(slot);

    slot.querySelector('.card').addEventListener('click', function () {
      if (this.classList.contains('flipped')) return;
      this.classList.add('flipped');
      slot.querySelector('.click-hint').style.visibility = 'hidden';
      flippedCount++;
      setTimeout(() => appendReading(card, posLabel, flippedCount - 1), 500);
    });
  });

  setTimeout(() => cardsSection.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
}

function appendReading(card, pos, idx) {
  readingSection.classList.remove('hidden');

  const dir = card.reversed ? card.rv : card.up;
  const el  = document.createElement('div');
  el.className = 'reading-card';
  el.style.animationDelay = `${idx * 0.1}s`;

  el.innerHTML = `
    <div class="reading-head" style="background:linear-gradient(135deg,${card.c1}22,${card.c2}22);border-left:3px solid ${card.c1}">
      <span class="reading-icon">${card.sym}</span>
      <div class="reading-head-text">
        <h3>${pos} — ${card.name}</h3>
        <span class="sub">${card.en} &nbsp;·&nbsp; ${card.reversed ? '역방향' : '정방향'}</span>
      </div>
    </div>
    <div class="reading-keywords">
      ${dir.kw.map(k => `<span class="kw">${k}</span>`).join('')}
    </div>
    <p class="reading-meaning">${dir.msg}</p>
  `;

  readingsEl.appendChild(el);

  if (flippedCount === drawnCards.length) {
    resetSection.classList.remove('hidden');
    setTimeout(() => readingSection.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  }
}

/* ── Reset ── */
resetBtn.addEventListener('click', () => {
  cardsSection.classList.add('hidden');
  readingSection.classList.add('hidden');
  resetSection.classList.add('hidden');
  questionInput.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
