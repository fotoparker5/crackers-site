export { deepDives } from "./deep-dives.mjs";

import { episode as episode26, daily as daily16, weekly as weekly025 } from "./week-20261228.mjs";

import { episode as episode25, daily as daily15, weekly as weekly024 } from "./week-20261221.mjs";

import { episode as episode24, daily as daily14, weekly as weekly023 } from "./week-20261214.mjs";

import { episode as episode23, daily as daily13, weekly as weekly022 } from "./week-20261207.mjs";

import { episode as episode22, daily as daily12, weekly as weekly021 } from "./week-20261130.mjs";

import { episode as episode21, daily as daily11, weekly as weekly020, exhibitionNotice } from "./week-20261123.mjs";
import { episode as episode20, daily as daily10, weekly as weekly019 } from "./week-20261115.mjs";
import { episode as episode19, daily as daily09, weekly as weekly018 } from "./week-20261109.mjs";
import { episode as episode18, daily as daily08, weekly as weekly017 } from "./week-20261102.mjs";
import { episode as episode14, daily as daily04, weekly as weekly013 } from "./week-20261002.mjs";
import { episode as episode15, daily as daily05, weekly as weekly014 } from "./week-20261012.mjs";
import { episode as episode16, daily as daily06, weekly as weekly015 } from "./week-20261019.mjs";
import { episode as episode17, daily as daily07, weekly as weekly016 } from "./week-20261026.mjs";

export const site = {
  name: "CRACKERS",
  url: "https://crackers.kr",
  assetVersion: "20261127-final-wordmark",
  brandAssetVersion: "20261127-spacing",
  shareImagePath: "/assets/brand/crackers-link-preview-guide.png",
  title: "CRACKERS — 전시가 쉬워지는 온라인 매거진",
  description: "전시 1도 모르는 사람을 위한 전시 입문 가이드. 솔직한 후기와 3분 명화 해설.",
  ogDescription: "전시 1도 몰라도 됩니다. 솔직한 후기와 3분 명화 해설, 몰라도 안 쪽팔리게.",
  tagline: "전시가 쉬워지는 온라인 매거진",
  eyebrow: "전시 입문 가이드",
  newsletterUrl: "https://maily.so/crackers",
  newsletterIntro: {
    label: "CRACKERS LETTER",
    title: ["이번 주 전시를 고르는 기준,", "그림을 보는 작은 발견."],
    body: "전시 추천과 그림 속 이야기, 처음 볼 때 눈여겨볼 포인트를 전해드려요. 전부 이해하지 않아도 괜찮아요. 마음에 드는 전시 한 곳, 눈에 남는 장면 하나부터 시작해보세요.",
    schedule: "월 4회 발행",
    button: "CRACKERS LETTER 구독하기 →"
  },
  instagramUrl: "https://instagram.com/crackers.kr",
  threadsUrl: "https://threads.net/@crackers.kr",
  email: "hello@crackers.kr",
  featuredEpisodeId: "ep26",
  exhibitionNotice,
  homeAssetVersion: "20261214-archive-navigation",
  homeIssue: {
    edition: "12월 28일–1월 3일",
    coverDeck: "입을 가리고 눈만, 눈을 가리고 입만 보세요. ‘소가 운다’는 말이 두 번 다르게 들려요.",
    coverWork: "〈황소〉, 1950년대",
    coverCredit: "이중섭, 〈황소〉, 1950년대 · 국립현대미술관 소장, 관리번호 10000"
  },
  updatedLabel: "2026년 12월 · 12월 28일 업데이트"
};

export const episodes = [
  {
    id: "ep01",
    number: "01",
    artistKey: "MUNCH",
    artist: "에드바르 뭉크",
    movement: "표현주의",
    published: "2026.07",
    minutes: 3,
    title: "절규, 비명 지르는 그림 아닙니다",
    titleHtml: "절규, 비명 지르는<br>그림 아닙니다",
    summary: "귀를 막는 저 사람. 비명은 자연이 지르고 있었습니다.",
    lede: "저 사람은 소리를 지르는 게 아니라 귀를 막는 중입니다. 그럼 비명은 누가 지르고 있을까요. 이모지로만 알던 그림의 진짜 이야기.",
    seoDescription: "다들 〈절규〉가 비명 지르는 그림이라 생각한다. 틀렸다. 뭉크가 실제로 들었다는 '자연의 비명'과 핏빛 하늘의 비밀을 3분 만에 정리했다.",
    ogDescription: "뭉크가 실제로 들었다는 '자연의 비명'과 핏빛 하늘의 비밀. 3분 만에 아는 척 EP.01",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Scream.jpg?width=1000",
      cardSrc: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Scream.jpg?width=800",
      alt: "에드바르 뭉크, 절규",
      caption: "에드바르 뭉크, 〈절규〉(1893), 오슬로 국립미술관"
    },
    blocks: [
      { type: "paragraph", html: "전시장에서 〈절규〉 앞에 서면 다들 비슷해요. 잠깐 멈춰서 사진 찍고, \"이 사람 소리 지르는 거지?\" 하고 지나가요. 근데 이거… <strong>완전히 반대예요.</strong>" },
      { type: "heading", text: "저 사람, 귀를 막고 있는 거예요" },
      { type: "paragraph", html: "손 위치를 다시 보세요. 입이 아니라 <strong>귀</strong>에 있어요. 소리를 지르는 게 아니라, 어디선가 들려오는 소리를 막고 있는 거예요." },
      { type: "paragraph", html: "뭉크가 1892년 일기에 직접 남긴 말이 있어요. <strong>\"비명이 자연을 관통하는 것을 느꼈고, 내게 그 비명이 들리는 것 같았다.\"</strong> 친구들과 다리 위를 걷다가, 하늘이 핏빛으로 물들었을 때요." },
      { type: "pull", html: "비명을 지르는 건 사람이 아니라 자연이에요. 그림 속 사람은 그 소리가 너무 괴로워서 귀를 틀어막은 거고요." },
      { type: "heading", text: "핏빛 하늘도 그냥 그린 게 아니에요" },
      { type: "paragraph", html: "그림을 그리기 10년 전, 인도네시아 크라카타우 화산이 폭발하면서 화산재가 전 세계 하늘색을 몇 년간 바꿔놨다는 기록이 있어요. 노르웨이 하늘도 예외가 아니었고요." },
      { type: "paragraph", html: "게다가 뭉크가 살던 동네 근처엔 정신병원과 도살장이 있었어요. 밤마다 어디선가 <strong>진짜 비명</strong>이 들렸을 거라는 얘기예요." },
      { type: "paragraph", html: "그러니까 〈절규〉는 '무서운 표정 그림'이 아니라 <strong>소리에 대한 그림</strong>이에요. 다음에 이 그림 보면 표정 말고 손부터 보세요. 30초만 보고 나오지 말고요." }
    ],
    usebox: "누가 \"절규다~\" 하면 이렇게 받아보세요. <b>\"저거 비명 지르는 거 아니야, 귀 막고 있는 거야. 비명은 자연이 지르고 있고.\"</b> — 이 한마디면 끝!",
    instagramUrl: "https://www.instagram.com/p/DaiS3V3E5NT/"
  },
  {
    id: "ep02",
    number: "02",
    artistKey: "KLIMT",
    artist: "구스타프 클림트",
    movement: "황금시기",
    cardMovement: "빈 분리파",
    published: "2026.07",
    minutes: 3,
    title: "키스, 행복한 그림이라고 누가 그래요",
    titleHtml: "키스, 행복한 그림이라고<br>누가 그래요",
    summary: "두 사람이 서 있는 곳은 낭떠러지 끝. 로맨스가 아니라 벼랑 끝 이야기.",
    lede: "결혼식장에 가장 많이 걸리는 그림. 그런데 여자 발끝을 보면 이야기가 달라집니다.",
    seoDescription: "결혼식장에 제일 많이 걸리는 그림, 〈키스〉. 근데 여자 발끝을 보면 이야기가 달라진다. 벼랑 끝에서 벌어지는 균형 이야기, 3분 정리.",
    ogDescription: "여자 발끝을 보면 이야기가 달라진다. 3분 만에 아는 척 EP.02",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg?width=1000",
      cardSrc: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg?width=800",
      alt: "구스타프 클림트, 키스",
      caption: "구스타프 클림트, 〈키스〉(1907–1908), 벨베데레 미술관"
    },
    blocks: [
      { type: "paragraph", html: "결혼식장, 웨딩 사진, 카페 벽지. 〈키스〉만큼 사랑받는 명화도 드물어요. 금빛으로 감싸인 두 사람, 누가 봐도 '완벽한 사랑'이죠. 근데 자세히 보면… <strong>얘기가 좀 달라요.</strong>" },
      { type: "heading", text: "여자 발끝부터 보세요" },
      { type: "paragraph", html: "두 사람이 서 있는 자리는 꽃밭이 끝나고 <strong>벼랑이 시작되는 경계선</strong>이에요. 여자의 발가락은 그 끝에서 잔뜩 오그라들어 있어요. 편안한 자세가 아니라 불안한 자세예요." },
      { type: "paragraph", html: "남자는 여자의 얼굴을 감싸 쥐고 고개를 돌리게 했고, 여자의 눈은 감겨 있어요. 이걸 '황홀경'으로 읽을 수도 있지만, <strong>'주도권이 완전히 한쪽에 있는 장면'</strong>으로 읽을 수도 있어요." },
      { type: "pull", html: "〈키스〉는 '행복한 사랑 그림'이 아니라, 아슬아슬한 균형 위에서 벌어지는 장면이에요." },
      { type: "heading", text: "금박은 낭만이 아니라 이력이에요" },
      { type: "paragraph", html: "이 그림이 유독 화려한 이유도 있어요. 클림트의 아버지가 금세공사였고, 본인은 비잔틴 모자이크에 푹 빠져 있던 시기 — 이른바 <strong>'황금시기'</strong> — 에 이 그림을 그렸거든요. 금박은 낭만적 장식이 아니라, 그가 가장 잘 다루던 재료였을 뿐이에요." },
      { type: "paragraph", html: "다음에 이 그림 보면 발끝부터 보세요." }
    ],
    usebox: "누가 \"역시 키스는 로맨틱해\" 하면 이렇게 받아보세요. <b>\"여자 발끝 봐봐. 벼랑 끝에서 발가락 오그라들어 있어. 완벽한 사랑이 아니라 아슬아슬한 균형이야.\"</b> — 분위기 달라져요.",
    instagramUrl: "https://instagram.com/crackers.kr"
  },
  {
    id: "ep03",
    number: "03",
    artistKey: "VAN GOGH",
    artist: "빈센트 반 고흐",
    movement: "후기인상주의",
    published: "2026.07",
    minutes: 3,
    title: "별이 빛나는 밤, 어디서 그렸는지 아세요?",
    titleHtml: "별이 빛나는 밤,<br>어디서 그렸는지 아세요?",
    summary: "낭만적인 밤하늘이 아니라 정신병동 창문 밖 풍경입니다.",
    lede: "힐링 그림으로 알고 있었나요? 실제 밤하늘이 아니라 병실에서 기억을 더듬어 그린 풍경입니다.",
    seoDescription: "힐링 그림으로 유명한 〈별이 빛나는 밤〉. 사실은 정신병동 창살 너머로 기억을 더듬어 그린 그림이다. 고흐가 진짜 하고 싶었던 말, 3분 정리.",
    ogDescription: "정신병동 창살 너머로 기억을 더듬어 그린 그림. 3분 만에 아는 척 EP.03",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=1000",
      cardSrc: "https://commons.wikimedia.org/wiki/Special:FilePath/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg?width=800",
      alt: "빈센트 반 고흐, 별이 빛나는 밤",
      caption: "빈센트 반 고흐, 〈별이 빛나는 밤〉(1889), 뉴욕 현대미술관(MoMA)"
    },
    blocks: [
      { type: "paragraph", html: "〈별이 빛나는 밤〉 보고 힐링된다는 사람 많죠. 밤하늘 보면서 편안해지는 그림이라고요. 근데 이 그림… <strong>실제 밤하늘 보고 그린 게 아니에요.</strong>" },
      { type: "heading", text: "낮에, 정신병원 병실 안에서 그렸어요" },
      { type: "paragraph", html: "스스로 귀를 자른 뒤 생레미의 요양원(생폴드모솔)에 입원했을 때예요. 창문에는 쇠창살이 있었고, 고흐는 그 창살 너머로 보이던 풍경을 <strong>기억으로 다시 그렸어요.</strong>" },
      { type: "paragraph", html: "그림 속 마을은 그 창문에서 실제로 보이던 풍경도 아니에요. 예전에 살던 동네를 떠올리며 끼워 넣은 <strong>기억의 조각</strong>이에요." },
      { type: "pull", html: "'평화로운 밤 풍경'이 아니라, 창살 안에서 그려낸 절박한 기억이에요." },
      { type: "heading", text: "사이프러스 나무도 그냥 나무가 아니에요" },
      { type: "paragraph", html: "고흐에게 사이프러스는 무덤가에 서 있는 나무, <strong>죽음과 연결된 이미지</strong>였어요. 소용돌이치는 하늘도 실제 하늘이 아니라 — 동생 테오에게 \"종교가 필요해서 밤에 별을 보러 나간다\"고 썼던 — 그 절박한 마음에 더 가까워요." },
      { type: "paragraph", html: "다음에 이 그림 보면 별 말고 사이프러스 나무부터 보세요. 그게 고흐가 남긴 진짜 신호예요." }
    ],
    usebox: "누가 \"별이 빛나는 밤 너무 힐링돼\" 하면 이렇게 받아보세요. <b>\"저거 밤에 그린 거 아니야. 낮에 정신병원 병실에서 기억으로 그린 거야. 별 말고 사이프러스 나무 봐봐.\"</b> — 이 한마디면 끝!",
    instagramUrl: "https://instagram.com/crackers.kr"
  },
  {
    id: "ep04",
    number: "04",
    artistKey: "DA VINCI",
    artist: "레오나르도 다빈치",
    movement: "르네상스",
    published: "2026.07",
    minutes: 3,
    title: "모나리자를 스타로 만든 건 도난이었다",
    titleHtml: "모나리자를 스타로 만든 건<br>도난이었다",
    summary: "이미 유명했던 그림을 세계적인 대중 스타로 만든 결정적 사건.",
    lede: "처음부터 유명한 그림이긴 했습니다. 하지만 지금 같은 세계적인 스타가 된 데에는 1911년의 도난 사건이 컸습니다.",
    seoDescription: "모나리자는 처음부터 유명했지만, 1911년 루브르 도난 사건이 세계적인 대중 명성을 폭발시켰다. 사라진 2년과 범인 빈첸초 페루자의 이야기.",
    ogDescription: "모나리자의 세계적인 명성을 키운 1911년 루브르 도난 사건. 3분 만에 아는 척 EP.04",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_-_Mona_Lisa.jpg?width=1000",
      cardSrc: "https://commons.wikimedia.org/wiki/Special:FilePath/Leonardo_da_Vinci_-_Mona_Lisa.jpg?width=800",
      alt: "레오나르도 다빈치, 모나리자",
      caption: "레오나르도 다빈치, 〈모나리자〉(1503–1519), 루브르박물관"
    },
    blocks: [
      { type: "paragraph", html: "모나리자가 유명한 이유를 물으면 보통 신비로운 미소나 다빈치의 천재성을 이야기합니다. 틀린 말은 아니에요. 이 그림은 도난 전에도 이미 중요한 작품이었습니다. 하지만 <strong>지금처럼 모두가 아는 얼굴이 된 데에는 한 사건이 결정적이었어요.</strong>" },
      { type: "heading", text: "1911년 8월 21일, 그림이 사라졌습니다" },
      { type: "paragraph", html: "루브르가 문을 닫던 월요일, 박물관에서 일한 적이 있던 유리공 빈첸초 페루자가 모나리자를 들고 나갔습니다. 다음 날 빈 벽이 발견되자 사건은 전 세계 신문으로 퍼졌고, 사람들은 사라진 그림의 얼굴을 반복해서 보게 됐어요." },
      { type: "figure", src: "https://commons.wikimedia.org/wiki/Special:FilePath/Mona_Lisa_stolen-1911.jpg?width=1000", alt: "1911년 모나리자가 사라진 루브르 전시실의 빈자리", caption: "1911년, 모나리자가 도난당한 뒤의 루브르 전시실" },
      { type: "pull", html: "도난 사건은 이미 유명했던 작품을, 미술관 밖의 사람들까지 아는 세계적인 대중 스타로 바꿨습니다." },
      { type: "heading", text: "2년이 지나서야 다시 나타났습니다" },
      { type: "paragraph", html: "페루자는 그림을 이탈리아로 가져가 한 미술상에게 팔려고 했습니다. 미술상이 경찰에 알리면서 1913년 작품은 회수됐고, 이듬해 루브르로 돌아왔어요. 루브르 역시 이 사건 뒤 모나리자의 명성이 훨씬 커졌다고 설명합니다." },
      { type: "paragraph", html: "그러니 모나리자의 가치를 도난 사건 하나로만 설명할 수는 없습니다. 다만 <strong>예술적 명성과 대중적 유명세는 서로 다른 방식으로 만들어진다</strong>는 사실은 분명해요. 다음에 모나리자를 보면 미소만큼이나, 한때 이 그림이 걸려 있지 않았던 빈자리도 떠올려보세요." }
    ],
    usebox: "누가 \"모나리자는 왜 이렇게 유명해?\"라고 물으면 이렇게 말해보세요. <b>\"원래도 유명했지만, 1911년 도난 사건이 전 세계적인 스타로 만들었어.\"</b> — 과장 없이 이 정도가 정확합니다.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://www.louvre.fr/en/explore/the-palace/from-the-mona-lisa-to-the-wedding-feast-at-cana",
      "https://collections.louvre.fr/ark:/53355/cl010062370"
    ]
  },
  {
    id: "ep05",
    number: "05",
    artistKey: "VERMEER",
    artist: "요하네스 베르메르",
    movement: "네덜란드 황금시대",
    published: "2026.07",
    minutes: 3,
    title: "진주 귀걸이를 한 소녀, 그녀는 누구일까요?",
    titleHtml: "진주 귀걸이를 한 소녀,<br>그녀는 누구일까요?",
    summary: "실존 인물의 초상화가 아니라, 이름 없는 상상의 인물.",
    lede: "화가의 딸일까요, 하녀일까요. 정답부터 말하면 아무도 모릅니다. 이 그림은 특정 인물을 기록한 초상화가 아니라 ‘트로니’에 가깝습니다.",
    seoDescription: "베르메르의 〈진주 귀걸이를 한 소녀〉는 특정 인물의 초상화가 아니라 상상의 인물을 그린 트로니다. 모델의 정체와 진주의 비밀을 3분 만에 정리했다.",
    ogDescription: "그녀의 이름은 왜 남지 않았을까. 베르메르의 트로니와 진주의 비밀, 3분 만에 아는 척 EP.05",
    image: {
      src: "https://commons.wikimedia.org/wiki/Special:FilePath/1665_Girl_with_a_Pearl_EarringFXD.jpg?width=1000",
      cardSrc: "https://commons.wikimedia.org/wiki/Special:FilePath/1665_Girl_with_a_Pearl_EarringFXD.jpg?width=800",
      alt: "요하네스 베르메르, 진주 귀걸이를 한 소녀",
      caption: "요하네스 베르메르, 〈진주 귀걸이를 한 소녀〉(c. 1665), 모리츠하위스 미술관"
    },
    blocks: [
      { type: "paragraph", html: "그녀는 화가의 딸이었을까요. 집에서 일하던 하녀였을까요. 소설과 영화는 이 질문에 이야기를 붙였지만, 기록은 아무 답도 주지 않습니다. 오히려 작품의 형식부터 우리가 생각한 것과 조금 달라요." },
      { type: "heading", text: "초상화가 아니라 ‘트로니’였습니다" },
      { type: "paragraph", html: "〈진주 귀걸이를 한 소녀〉는 특정 인물의 얼굴을 닮게 기록하려고 그린 초상화가 아닙니다. 17세기 네덜란드에서 유행한 <strong>트로니(tronie)</strong>, 즉 표정과 의상, 빛을 탐구하는 인물 연구에 가까워요." },
      { type: "paragraph", html: "푸른 터번과 이국적인 옷차림도 실제 신분을 알려주는 단서라기보다, 특정한 성격과 분위기를 만들기 위한 장치였습니다." },
      { type: "pull", html: "이 그림에서 중요한 것은 ‘누구를 그렸는가’보다 ‘어떤 인물을 만들어냈는가’입니다." },
      { type: "heading", text: "그럼 실제 모델은 없었을까요?" },
      { type: "paragraph", html: "모리츠하위스는 그림을 위해 포즈를 취한 사람이 있었을 가능성은 높다고 설명합니다. 하지만 그 사람이 누구였는지는 알려지지 않았어요. 화가의 딸, 하녀, 후원자의 가족이라는 여러 추측이 있지만 이를 증명하는 기록은 없습니다." },
      { type: "paragraph", html: "이름도 이야기도 남아 있지 않기에 우리는 그녀의 시선과 살짝 열린 입술을 보며 각자의 이야기를 상상하게 됩니다. 정답이 없다는 사실이 이 그림을 더 오래 보게 만드는 셈이죠." },
      { type: "heading", text: "진주도 진짜였을까요?" },
      { type: "paragraph", html: "귀걸이는 실제 진주라고 보기엔 지나치게 큽니다. 유리로 만든 모조 진주였거나, 베르메르가 상상으로 더했을 가능성이 있어요. 자세히 보면 고리도 없고, 흰 물감 두 번의 붓질만으로 빛나는 구체처럼 보입니다." },
      { type: "paragraph", html: "다음에 이 그림을 보면 ‘그녀가 누구였을까’에서 멈추지 말고, 거의 아무 정보도 없는 얼굴이 어떻게 이렇게 많은 이야기를 만들었는지 오래 바라보세요." }
    ],
    usebox: "누가 “진주 귀걸이를 한 소녀의 모델이 누구야?”라고 물으면 이렇게 말해보세요. <b>“아무도 몰라. 애초에 특정 인물의 초상화가 아니라, 상상의 인물을 그린 트로니에 가까워.”</b> — 이 정도면 충분합니다.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/"
    ]
  },
  {
    id: "ep06",
    number: "06",
    artistKey: "MILLET",
    artist: "장 프랑수아 밀레",
    movement: "사실주의",
    published: "2026.08",
    minutes: 3,
    title: "만종, 감자 바구니 아래 무엇이 있었을까요?",
    titleHtml: "만종, 감자 바구니 아래<br>무엇이 있었을까요?",
    summary: "엑스레이로 확인된 것은 덧칠된 형태. 그것을 작은 관으로 본 건 달리였습니다.",
    lede: "평화롭게 기도하는 두 농부. 그런데 살바도르 달리는 이 장면을 ‘애도’로 읽었습니다. 확인된 사실과 달리의 해석을 나눠서 봅니다.",
    seoDescription: "밀레의 〈만종〉에서 엑스레이로 확인된 것은 감자 바구니 아래의 덧칠된 형태다. 이를 작은 관으로 해석한 살바도르 달리의 독해와 밀레가 직접 밝힌 작품의 기억을 3분 만에 정리했다.",
    ogDescription: "확인된 것은 덧칠된 형태, 작은 관은 달리의 해석. 밀레 〈만종〉의 두 가지 이야기, 3분 만에 아는 척 EP.06",
    image: {
      src: "/assets/artworks/angelus.jpg",
      cardSrc: "/assets/artworks/angelus.jpg",
      alt: "장 프랑수아 밀레, 만종",
      caption: "장 프랑수아 밀레, 〈만종〉(1857–1859), 오르세 미술관"
    },
    blocks: [
      { type: "paragraph", html: "해 질 무렵, 두 농부가 하루의 일을 멈추고 고개를 숙였습니다. 멀리서 들려오는 종소리에 맞춰 삼종기도를 올리는 장면이에요. 발밑에는 감자 바구니와 쇠스랑, 수확 도구가 놓여 있습니다." },
      { type: "heading", text: "달리는 이 장면을 기도가 아니라 ‘애도’로 봤습니다" },
      { type: "paragraph", html: "살바도르 달리는 〈만종〉에 강박적으로 매달렸습니다. 그는 두 사람이 죽은 아이 앞에 서 있으며, 감자 바구니 자리에는 원래 작은 관이 있었을 것이라고 해석했어요." },
      { type: "pull", html: "하지만 ‘작은 관’은 확인된 사실이 아니라 달리의 편집적·정신분석적 해석입니다." },
      { type: "heading", text: "엑스레이가 실제로 보여준 것은 무엇이었을까요?" },
      { type: "paragraph", html: "후대의 엑스레이 조사에서는 감자 바구니 아래 <strong>덧칠된 기하학적 형태</strong>가 확인됐습니다. 다만 그것이 아이의 관이었다는 증거는 없습니다. 발견된 것은 덧칠된 형태이고, 그것을 관으로 본 것은 달리였어요." },
      { type: "heading", text: "밀레가 남긴 이야기는 조금 달랐습니다" },
      { type: "paragraph", html: "밀레는 1865년 이 그림이 어린 시절의 기억에서 나왔다고 설명했습니다. 들판에서 교회 종이 울리면 할머니가 가족의 일을 멈추게 하고, 세상을 떠난 이들을 위해 삼종기도를 올리게 했다는 기억이었어요." },
      { type: "paragraph", html: "같은 그림도 누구의 기억과 시선으로 보느냐에 따라 전혀 다른 장면이 됩니다. 다음에 〈만종〉을 보면 감자 바구니부터 보세요. 그리고 ‘그 아래 무엇이 있었나’보다, <strong>왜 달리는 그곳에서 관을 보았을까</strong>를 함께 떠올려보세요." }
    ],
    usebox: "누가 “만종의 감자 바구니 아래 관이 있었다며?”라고 물으면 이렇게 말해보세요. <b>“엑스레이에서 덧칠된 형태는 나왔지만, 그게 관이라는 건 달리의 해석이야.”</b> — 사실과 해석은 여기서 나뉩니다.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://www.musee-orsay.fr/en/artworks/langelus-345",
      "https://www.museoreinasofia.es/en/collections/artwork/angelus-arquitectonico-de-millet-millets-architectonic-angelus/",
      "https://www.salvador-dali.org/en/dali-foundation/news/acquisition-of-drawings-manuscripts-and-photos-of-dali/"
    ]
  },
  {
    id: "ep07",
    number: "07",
    artistKey: "INGRES",
    artist: "장오귀스트도미니크 앵그르",
    movement: "신고전주의",
    published: "2026.08",
    minutes: 3,
    title: "그랑드 오달리스크, 왜 이렇게 길게 그렸을까요?",
    titleHtml: "그랑드 오달리스크,<br>왜 이렇게 길게 그렸을까요?",
    summary: "해부학을 틀린 게 아니라, 아름다움을 위해 의도적으로 늘인 몸.",
    lede: "길어진 등과 팔다리, 비틀린 골반. 앵그르는 정확한 인체보다 끊기지 않는 선과 이상적인 곡선을 선택했습니다.",
    seoDescription: "앵그르의 〈그랑드 오달리스크〉는 왜 실제 인체보다 길까. 1819년의 비평과 의도적인 해부학적 왜곡, 오리엔탈리즘의 시선을 3분 만에 정리했다.",
    ogDescription: "틀려서 생긴 몸이 아니라, 아름다움을 위해 의도적으로 바꾼 몸. 3분 만에 아는 척 EP.07",
    image: {
      src: "/assets/artworks/grande-odalisque.jpg",
      cardSrc: "/assets/artworks/grande-odalisque.jpg",
      fit: "contain",
      alt: "장오귀스트도미니크 앵그르, 그랑드 오달리스크",
      caption: "장오귀스트도미니크 앵그르, 〈그랑드 오달리스크〉(1814), 루브르박물관"
    },
    blocks: [
      { type: "paragraph", html: "매끄러운 등과 길게 이어지는 곡선이 먼저 보입니다. 하지만 실제 인체와 비교하면 몸통과 팔다리는 지나치게 길고, 골반과 다리의 연결도 자연스럽지 않아요. <strong>앵그르는 왜 이렇게 그렸을까요?</strong>" },
      { type: "heading", text: "비평가는 ‘척추뼈가 세 개 더 있다’고 비꼬았습니다" },
      { type: "paragraph", html: "1819년 살롱에서 작품이 공개되자 비평가들은 이 몸의 비율을 공격했습니다. ‘척추뼈가 세 개 더 있다’는 유명한 말도 이때 나왔어요." },
      { type: "paragraph", html: "정말 척추뼈가 더 있다는 의학적 판정은 아닙니다. 당시 사람들이 이 그림의 과장된 비율을 얼마나 낯설게 받아들였는지 보여주는 <strong>비평적 표현</strong>에 가깝습니다." },
      { type: "pull", html: "틀려서 생긴 몸이 아니라, 아름다움을 위해 의도적으로 바꾼 몸이었습니다." },
      { type: "heading", text: "정확한 몸보다 끊기지 않는 곡선" },
      { type: "paragraph", html: "앵그르가 놓치고 싶지 않았던 것은 정확한 해부학보다 선의 흐름과 이상적인 곡선이었습니다. 등을 더 길게 늘이고 골반과 다리의 연결을 비틀면서, 시선이 몸의 윤곽을 따라 끊김 없이 움직이게 만들었어요." },
      { type: "paragraph", html: "형태는 현실을 그대로 옮기는 과정에서만 만들어지지 않습니다. 무엇을 강조할지에 따라 늘어나고, 줄어들고, 때로는 실제 구조에서 멀어지기도 합니다." },
      { type: "heading", text: "누구의 시선이 만든 몸일까요?" },
      { type: "paragraph", html: "동시에 이 그림은 19세기 프랑스가 상상한 ‘동양’과 여성의 몸을 바라보는 시선 위에서 만들어졌습니다. 실제 오스만 하렘의 기록이라기보다, 낯설고 관능적인 공간을 원했던 서구의 상상이 반영된 이미지예요." },
      { type: "paragraph", html: "다음에 이 그림을 보면 아름다운 곡선에서 멈추지 말고, <strong>무엇이 늘어나고 무엇이 지워졌는지</strong>도 함께 보세요. 한 그림 안에서 아름다움과 불편함이 동시에 남아도 괜찮습니다." }
    ],
    usebox: "누가 ‘왜 이렇게 몸이 길어?’라고 묻는다면 이렇게 말해보세요. <b>‘해부학을 몰라서가 아니라, 정확한 몸보다 끊기지 않는 곡선을 선택한 거야.’</b> — 그리고 그 아름다움을 만든 시선까지 함께 보면 됩니다.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://collections.louvre.fr/en/ark:/53355/cl010065566",
      "https://collections.louvre.fr/en/ark:/53355/cl020113120",
      "https://www.metmuseum.org/audio-guide/6024",
      "https://smarthistory.org/painting-colonial-culture-ingress-la-grande-odalisque/"
    ]
  },
  {
    id: "ep08",
    number: "08",
    artistKey: "ARTEMISIA",
    artist: "아르테미시아 젠틸레스키",
    movement: "바로크",
    published: "2026.08",
    publishedDate: "2026-08-21",
    minutes: 3,
    title: "홀로페르네스의 목을 베는 유디트, 정말 화가의 복수였을까요?",
    titleHtml: "홀로페르네스의 목을 베는 유디트,<br>정말 화가의 복수였을까요?",
    summary: "확인된 삶의 사건과 ‘복수화’라는 후대의 해석은 다릅니다.",
    lede: "성폭력과 재판은 기록으로 남았습니다. 하지만 그림 속 유디트가 화가 자신이라는 증거는 없어요. 삶을 알되, 삶만으로 그림을 가두지 않는 방법.",
    seoDescription: "아르테미시아 젠틸레스키의 〈홀로페르네스의 목을 베는 유디트〉는 정말 개인적인 복수화였을까. 확인된 1611년의 성폭력과 1612년 재판, 후대의 해석, 두 여성의 협력을 3분 만에 정리했다.",
    ogDescription: "‘복수화’라는 유명한 해석과 확인된 사실은 다릅니다. 아르테미시아의 유디트를 읽는 또 하나의 방법, 3분 만에 아는 척 EP.08",
    image: {
      src: "/assets/artworks/judith-beheading-holofernes.jpg",
      cardSrc: "/assets/artworks/judith-beheading-holofernes.jpg",
      fit: "contain",
      alt: "아르테미시아 젠틸레스키, 홀로페르네스의 목을 베는 유디트",
      caption: "아르테미시아 젠틸레스키, 〈홀로페르네스의 목을 베는 유디트〉(c. 1620), 우피치미술관"
    },
    blocks: [
      { type: "paragraph", html: "흰 침대보 위로 피가 솟구칩니다. 유디트는 칼을 쥔 팔을 뻗고, 하녀 아브라는 홀로페르네스의 몸을 눌러요. 누군가는 이 그림을 보자마자 말합니다. <strong>‘화가가 자신에게 폭력을 가한 남자에게 복수한 그림’</strong>이라고요. 정말 그럴까요?" },
      { type: "heading", text: "먼저, 그림 속 사건부터 볼까요?" },
      { type: "paragraph", html: "유디트는 적군에게 포위된 베툴리아를 구하기 위해 홀로페르네스의 막사로 들어간 성서 속 인물입니다. 술에 취해 잠든 적장의 칼을 빼앗아 그의 목을 베고, 도시를 위기에서 구해요." },
      { type: "paragraph", html: "아르테미시아는 결말만 보여주지 않았습니다. 칼이 목을 누르는 순간, 두 여성이 몸을 기울여 힘을 모으는 가장 격렬한 한가운데를 골랐어요." },
      { type: "pull", html: "이 장면을 완성하는 힘은 유디트 한 사람에게서 나오지 않습니다. 두 여성의 팔과 시선이 한 지점으로 모입니다." },
      { type: "heading", text: "왜 ‘복수화’라는 설명이 따라붙었을까요?" },
      { type: "paragraph", html: "1611년, 아르테미시아는 화가 아고스티노 타시에게 성폭력을 당했습니다. 이듬해 열린 재판에서 직접 증언했고, 타시는 유죄 판결을 받았어요. 이 사건과 재판 기록은 실제로 남아 있습니다." },
      { type: "paragraph", html: "그래서 많은 사람은 유디트를 아르테미시아 자신으로, 죽어가는 홀로페르네스를 타시로 읽었습니다. 강렬한 그림과 화가의 삶이 겹쳐 보이기 때문이죠. 하지만 <strong>두 인물이 실제 두 사람을 그렸다고 입증하는 기록은 없습니다.</strong> 확인된 삶의 사건과 작품에 대한 후대의 해석은 여기서 나뉩니다." },
      { type: "figure", src: "/assets/artworks/caravaggio-judith.jpg", alt: "카라바조, 홀로페르네스의 목을 베는 유디트", caption: "카라바조, 〈홀로페르네스의 목을 베는 유디트〉(c. 1599), 바르베리니 국립고전회화관" },
      { type: "heading", text: "같은 장면을 그린 카라바조와 비교해보세요" },
      { type: "paragraph", html: "카라바조의 유디트는 상체를 뒤로 물린 채 칼을 뻗습니다. 반면 아르테미시아의 유디트와 하녀는 침대 위로 깊숙이 들어와 홀로페르네스를 함께 제압해요. 가까운 거리, 얽힌 팔, 무게가 실린 자세 때문에 장면의 힘이 훨씬 직접적으로 느껴집니다." },
      { type: "paragraph", html: "이 차이를 꼭 개인적인 복수 하나로만 설명할 필요는 없습니다. 아르테미시아는 피렌체 미술원에 들어간 첫 여성 화가였고, 로마·피렌체·나폴리와 유럽 궁정을 오가며 독립적인 경력을 만든 바로크 화가였습니다. 이 그림 역시 한 번의 상처만이 아니라, 성서의 서사와 카라바조의 영향, 그리고 인물의 행동을 설계한 화가의 선택이 함께 만든 작품이에요." },
      { type: "paragraph", html: "다음에 이 그림을 보면 피의 양만 세지 말고, 두 여성의 팔이 어디로 향하는지 보세요. 삶을 알면 그림은 달라 보입니다. 하지만 <strong>삶이 그림의 유일한 정답은 아닙니다.</strong>" }
    ],
    usebox: "누가 ‘아르테미시아가 가해자에게 복수하려고 그린 그림이래’라고 말하면 이렇게 답해보세요. <b>‘성폭력과 재판은 사실이지만, 유디트가 화가 자신이라는 증거는 없어. 복수화는 여러 해석 중 하나야.’</b> — 그리고 두 여성이 함께 쓰는 힘도 봐주세요.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://www.uffizi.it/en/artworks/judith-beheading-holofernes",
      "https://www.nationalgallery.org.uk/artists/artemisia-gentileschi",
      "https://resources.metmuseum.org/resources/metpublications/pdf/Becoming_Artemisia_The_Metropolitan_Museum_Journal_v_39_2004.pdf"
    ]
  },
  {
    id: "ep09",
    number: "09",
    artistKey: "DAVID",
    artist: "자크 루이 다비드",
    movement: "신고전주의",
    published: "2026.08",
    publishedDate: "2026-08-28",
    minutes: 3,
    title: "알프스를 넘는 나폴레옹, 사실 이 말을 타지 않았습니다",
    titleHtml: "알프스를 넘는 나폴레옹,<br>사실 이 말을 타지 않았습니다",
    summary: "험한 산길의 노새가 앞발을 든 군마로 바뀐 이유.",
    lede: "휘날리는 망토, 앞발을 든 말, 길을 가리키는 손. 우리가 기억하는 영웅의 모습은 현장 기록이 아니라 다비드가 설계한 이미지였습니다.",
    seoDescription: "자크 루이 다비드의 〈알프스를 넘는 나폴레옹〉에서 나폴레옹은 왜 군마를 탔을까. 실제 알프스 횡단의 노새, 다섯 버전, 바위에 새긴 이름을 3분 만에 정리했다.",
    ogDescription: "실제 알프스를 넘을 때 나폴레옹이 탄 것은 군마가 아니라 노새였습니다. 영웅의 이미지를 설계한 다비드, 3분 만에 아는 척 EP.09",
    image: {
      src: "/assets/artworks/napoleon-crossing-alps.jpg",
      cardSrc: "/assets/artworks/napoleon-crossing-alps.jpg",
      fit: "contain",
      alt: "자크 루이 다비드, 알프스를 넘는 나폴레옹",
      caption: "자크 루이 다비드, 〈알프스를 넘는 나폴레옹〉(1801), 베르사유궁전 소장본"
    },
    blocks: [
      { type: "paragraph", html: "앞발을 번쩍 든 말, 바람에 휘날리는 붉은 망토, 산 너머를 가리키는 손. 위험한 알프스도 이 사람 앞에서는 길을 내어줄 것 같습니다. 우리가 기억하는 나폴레옹의 얼굴은 대개 이런 모습이에요. 그런데 이 장면에는 큰 각색이 하나 있습니다." },
      { type: "pull", html: "나폴레옹은 실제 알프스 횡단 때 이 군마를 타지 않았습니다. 험한 산길에 더 안정적인 노새를 탄 것으로 전해집니다." },
      { type: "heading", text: "그럼 다비드는 왜 말을 바꿨을까요?" },
      { type: "paragraph", html: "1800년 5월, 나폴레옹이 이끈 프랑스군은 그랑 생베르나르 고개를 넘어 이탈리아로 향했습니다. 이 일을 기념하는 초상에서 다비드는 눈길을 조심스럽게 오르는 노새 대신, 앞발을 든 사나운 군마를 선택했어요." },
      { type: "paragraph", html: "말메종 박물관은 나폴레옹이 자신을 <strong>‘사나운 말 위에 침착하게’</strong> 보이도록 원했다고 전합니다. 불안정한 말과 흔들리는 망토가 거센 상황을 만들고, 그 한가운데에서 자세를 잃지 않는 나폴레옹은 더 강한 지도자로 보이죠." },
      { type: "heading", text: "처음부터 나폴레옹의 주문으로 시작된 그림은 아닙니다" },
      { type: "paragraph", html: "첫 그림은 스페인 국왕 카를로스 4세가 마드리드 왕궁의 ‘위대한 지휘관들의 방’에 걸기 위해 주문했습니다. 완성된 작품을 본 나폴레옹은 망토와 말의 색, 장구를 조금씩 달리한 반복본을 추가로 주문했고, 다비드는 같은 구도의 작품을 모두 다섯 점 남겼어요." },
      { type: "figure", src: "/assets/artworks/david-self-portrait.jpg", alt: "자크 루이 다비드 자화상", caption: "자크 루이 다비드, 〈자화상〉(1794), 루브르박물관" },
      { type: "heading", text: "바위에 새겨진 이름도 읽어보세요" },
      { type: "paragraph", html: "말의 발아래 바위에는 <strong>BONAPARTE, HANNIBAL, KAROLUS MAGNUS</strong>가 새겨져 있습니다. 한니발과 샤를마뉴는 앞서 알프스를 넘은 역사적 지휘관들이에요. 다비드는 나폴레옹의 이름을 그들 옆에 놓아, 이제 그 계보를 잇는 다음 영웅처럼 보이게 했습니다." },
      { type: "paragraph", html: "나폴레옹은 이 초상을 위해 직접 포즈를 취하지도 않았습니다. 다비드는 의상과 모델, 회화적 장치를 이용해 우리가 기억하게 될 한 사람의 이미지를 만들었어요. 이 그림은 실제 장면을 재현하는 기록이라기보다, 무엇을 사실처럼 믿게 만들 것인지 치밀하게 설계한 정치적 초상에 가깝습니다." },
      { type: "heading", text: "그림은 사실을 보여주기도 하지만" },
      { type: "paragraph", html: "때로는 사실보다 더 오래 남는 이미지를 만듭니다. 다음에 이 그림을 보면 나폴레옹의 손끝만 따라가지 말고, 말의 발아래 바위와 거기에 새겨진 이름부터 보세요. 그리고 물어보세요. <strong>내가 기억하는 나폴레옹은 실제 인물일까요, 다비드가 만든 이미지일까요?</strong>" }
    ],
    usebox: "누가 ‘나폴레옹이 저 말을 타고 알프스를 넘은 거야?’라고 묻는다면 이렇게 말해보세요. <b>‘실제로는 산길에 안정적인 노새를 탔대. 군마는 영웅처럼 보이게 만든 다비드의 선택이야.’</b> — 바위의 세 이름까지 찾으면 더 좋습니다.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://musees-nationaux-malmaison.fr/chateau-malmaison/collection/objet/le-premier-consul-franchissant-les-alpes-au-col-du-grand-saint-bernard",
      "https://www.napoleon.org/en/history-of-the-two-empires/paintings/bonaparte-crossing-the-great-st-bernard-pass/",
      "https://www.napoleon.org/en/magazine/places/great-saint-bernard-pass/"
    ]
  },
  {
    id: "ep10",
    number: "10",
    artistKey: "HOKUSAI",
    artist: "가쓰시카 호쿠사이",
    movement: "우키요에",
    published: "2026.09",
    publishedDate: "2026-09-04",
    minutes: 3,
    title: "〈큰 파도〉, 처음부터 여러 장 찍어 팔기 위해 만든 작품입니다",
    titleHtml: "〈큰 파도〉,<br>처음부터 여러 장 찍어 팔기 위해 만든 작품입니다",
    summary: "한 점의 유화가 아니라 종이에 찍혀 여러 사람에게 건너간 다색 목판화.",
    lede: "우리는 이 파도를 세상에 하나뿐인 명화처럼 기억합니다. 하지만 호쿠사이의 〈큰 파도〉는 같은 디자인을 여러 장 찍어 유통한 목판화였습니다.",
    seoDescription: "호쿠사이의 〈가나가와 해변의 높은 파도 아래〉는 한 점의 유화가 아니다. 다색 목판화와 여러 인쇄본, 당시의 대중적 유통을 3분 만에 정리했다.",
    ogDescription: "이 명화는 처음부터 여러 장 찍어 팔기 위해 만든 작품입니다. 유일성과 반복 사이에서 다시 보는 호쿠사이의 〈큰 파도〉, 3분 만에 아는 척 EP.10",
    image: {
      src: "/assets/artworks/great-wave-met-jp2569.jpg",
      cardSrc: "/assets/artworks/great-wave-met-jp2569.jpg",
      fit: "contain",
      alt: "가쓰시카 호쿠사이, 가나가와 해변의 높은 파도 아래",
      caption: "가쓰시카 호쿠사이, 〈가나가와 해변의 높은 파도 아래〉(약 1830–32), The Metropolitan Museum of Art, JP2569, Public Domain"
    },
    blocks: [
      { type: "paragraph", html: "거대한 파도가 손가락처럼 갈라진 포말을 뻗고, 배 세 척은 물결 사이에 놓여 있습니다. 멀리 보이는 후지산은 파도보다 훨씬 작아요. 너무 유명한 이미지라서 우리는 이 작품을 박물관에 단 한 점만 남은 거대한 회화처럼 떠올리기 쉽습니다." },
      { type: "pull", html: "하지만 〈큰 파도〉는 한 점의 유화가 아닙니다. 종이에 색을 여러 번 찍어 완성한 <strong>다색 목판화</strong>이며, 〈후지산 36경〉 연작에 속한 하나의 디자인입니다." },
      { type: "heading", text: "같은 〈큰 파도〉가 여러 미술관에 있습니다" },
      { type: "paragraph", html: "목판화는 그려진 한 장만 남기는 방식이 아닙니다. 같은 판으로 여러 장을 찍을 수 있기 때문에 하나의 디자인이 여러 사람에게 건너갈 수 있어요. 오늘날에도 메트로폴리탄미술관을 비롯한 여러 기관에 서로 다른 〈큰 파도〉 인쇄본이 남아 있습니다." },
      { type: "figure", src: "/assets/artworks/great-wave-met-jp10.jpg", alt: "메트로폴리탄미술관이 소장한 또 다른 큰 파도 인쇄본", caption: "같은 디자인의 다른 인쇄본, The Metropolitan Museum of Art, JP10, Public Domain" },
      { type: "heading", text: "같은 디자인인데 왜 조금씩 다르게 보일까요?" },
      { type: "paragraph", html: "두 인쇄본을 나란히 보면 하늘의 색, 파도 끝의 선, 종이의 상태가 미묘하게 다릅니다. 찍을 때의 상태와 판의 마모, 이후의 보존 환경이 각각 달랐기 때문이에요. 화면과 촬영 조건도 색에 영향을 줄 수 있으니, 어느 한 장을 ‘진짜 원본’이라고 서열화할 필요는 없습니다." },
      { type: "heading", text: "처음부터 한 사람만 소유하는 물건도 아니었습니다" },
      { type: "paragraph", html: "대영박물관은 에도 시대에 이런 판화를 <strong>국수 두 그릇 남짓한 가격</strong>으로 살 수 있었다고 설명합니다. 오늘날의 세계적인 아이콘이 처음에는 반복해서 찍히고 팔리며 사람들의 손을 거쳐 이동한 대중적인 이미지였던 셈이죠." },
      { type: "paragraph", html: "이 사실은 명화의 가치를 다른 방향에서 보게 합니다. 작품이 특별해지는 이유는 세상에 하나뿐이기 때문일까요? 아니면 같은 이미지가 반복해서 이동하고, 더 많은 사람의 기억 속에 살아남았기 때문일까요?" },
      { type: "paragraph", html: "다음에 〈큰 파도〉를 보면 파도의 크기만 보지 말고 종이 위에 남은 선과 색도 살펴보세요. 그리고 기억해두세요. <strong>이 파도의 힘은 유일성만이 아니라 반복과 이동에서도 만들어졌습니다.</strong>" }
    ],
    usebox: "누가 ‘이게 진짜 〈큰 파도〉야?’라고 묻는다면 이렇게 말해보세요. <b>‘한 점의 유화가 아니라 같은 디자인을 여러 장 찍은 목판화야. 그래서 여러 미술관에 서로 다른 인쇄본이 남아 있어.’</b> — 명화는 하나뿐이라서가 아니라 모두가 기억해서 특별할 수도 있습니다.",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://www.metmuseum.org/art/collection/search/39799",
      "https://www.metmuseum.org/art/collection/search/36491",
      "https://www.britishmuseum.org/collection/object/A_2008-3008-1",
      "https://www.britishmuseum.org/blog/great-wave-spot-difference",
      "https://www.britishmuseum.org/blog/historical-city-travel-guide-edo-tokyo-early-19th-century"
    ]
  },
  {
    id: "ep11",
    number: "11",
    artistKey: "VELÁZQUEZ",
    artist: "디에고 벨라스케스",
    movement: "바로크",
    published: "2026.09",
    publishedDate: "2026-09-11",
    minutes: 3,
    title: "〈시녀들〉, 왕과 왕비는 왜 거울 속에만 보일까요?",
    titleHtml: "〈시녀들〉,<br>왕과 왕비는 왜<br>거울 속에만 보일까요?",
    summary: "공주, 화가, 뒷면만 보이는 캔버스. 뒤쪽 거울까지 보고 나면 우리가 선 자리도 궁금해집니다.",
    lede: "가운데 공주가 있으니 공주를 그리는 장면 같죠. 그런데 왼쪽 화가는 우리 쪽을 보고, 뒤쪽 거울에는 왕과 왕비가 있습니다. 대체 누구를 그리는 중일까요?",
    seoDescription: "벨라스케스의 〈시녀들〉을 공주, 화가, 캔버스 뒷면, 거울 순서로 읽습니다. 거울 속 왕과 왕비의 정체와 열린 해석을 구분하는 3분 명화 이야기.",
    ogDescription: "왕과 왕비는 왜 거울 속에만 보일까요? 그림을 보는 우리의 자리까지 궁금해지는 벨라스케스 〈시녀들〉, 3분 만에 아는 척 EP.11",
    image: {
      src: "/assets/artworks/las-meninas.jpg",
      cardSrc: "/assets/artworks/las-meninas.jpg",
      fit: "contain",
      alt: "벨라스케스의 시녀들: 중앙의 마르가리타 공주, 왼쪽 화가, 뒤쪽 거울 속 왕과 왕비",
      caption: "디에고 벨라스케스, 〈시녀들〉(1656), 캔버스에 유채, 프라도미술관. 이미지: Wikimedia Commons / Public Domain Mark 1.0"
    },
    blocks: [
      { type: "paragraph", html: "방 안에 사람들이 모여 있습니다. 가장 먼저 눈에 들어오는 건 밝은 드레스를 입은 어린아이예요. <strong>마르가리타 공주</strong>입니다. 양옆에는 시녀들이 있고, 앞쪽에는 커다란 개가 누워 있어요. 여기까지만 보면 공주의 일상을 그린 궁정 그림처럼 보입니다." },
      { type: "heading", text: "그런데 화가는 누구를 보고 있을까요?" },
      { type: "paragraph", html: "왼쪽 끝으로 눈을 옮겨보세요. 붓과 팔레트를 든 남자가 큰 캔버스 앞에 서 있습니다. 이 그림을 그린 <strong>벨라스케스 자신</strong>이에요. 그는 캔버스가 아니라 그림 바깥, 우리가 서 있는 쪽을 바라보는 듯합니다. 모델을 살피다 잠깐 붓을 멈춘 순간 같죠." },
      { type: "paragraph", html: "그 앞의 캔버스는 커다랗지만 정작 무엇을 그리고 있는지는 보이지 않습니다. 우리에게 드러난 건 <strong>캔버스의 뒷면</strong>뿐이거든요. 공주를 그리는 중인지, 다른 누군가를 그리는 중인지 그림만 보고 확정하기 어렵습니다." },
      { type: "heading", text: "답을 찾으려면 뒤쪽 거울을 보세요" },
      { type: "figure", src: "/assets/artworks/las-meninas-mirror.jpg", alt: "시녀들 뒤쪽 거울에 비친 펠리페 4세와 마리아나 왕비의 얼굴 확대", caption: "〈시녀들〉 거울 부분 확대. 펠리페 4세와 마리아나 왕비가 보입니다. 이미지: Wikimedia Commons / Public Domain Mark 1.0" },
      { type: "paragraph", html: "방 뒤편, 액자들 사이에 유난히 밝은 사각형이 있습니다. 거울이에요. 그 안에 보이는 두 사람은 <strong>펠리페 4세와 마리아나 왕비</strong>입니다. 방 가운데에는 공주가 있는데, 왕과 왕비는 아주 작게, 거울 속에만 나타납니다." },
      { type: "pull", html: "거울 속 인물이 왕과 왕비라는 점과, 두 사람이 정확히 어디에 서 있다는 주장은 같은 이야기가 아닙니다." },
      { type: "paragraph", html: "왕과 왕비가 그림 앞쪽에 서 있고 벨라스케스가 두 사람을 그리는 중이라고 읽으면, 인물들이 우리 쪽을 바라보는 이유가 그럴듯하게 이어집니다. 하지만 이것은 <strong>그림을 읽는 한 가지 해석</strong>이에요. 거울이 무엇을 반사하는지, 보이지 않는 캔버스에 무엇이 그려져 있는지를 하나의 정답으로 닫을 필요는 없습니다." },
      { type: "heading", text: "마지막으로, 내가 선 자리를 생각해보세요" },
      { type: "paragraph", html: "다시 전체 그림으로 돌아가보세요. 처음에는 가운데 공주만 보였는데, 이제 화가의 시선과 캔버스 뒷면, 뒤쪽 거울이 서로 연결됩니다. 그림 바깥에도 누군가의 자리가 있을 것 같고, 마침 우리가 그 앞에 서 있습니다." },
      { type: "paragraph", html: "1656년에 그린 이 그림이 지금도 낯설고 재미있는 이유는, 보는 사람까지 장면 속으로 불러들이는 듯하기 때문 아닐까요. 다음에 〈시녀들〉을 만나면 인물 이름을 전부 외우기보다 이 순서만 기억해보세요. <strong>화가의 눈 → 캔버스 뒷면 → 거울.</strong> 우리가 그림을 보고 있는 걸까요, 그림 속 사람들이 우리 쪽을 보고 있는 걸까요?" }
    ],
    usebox: "누가 ‘벨라스케스가 누구를 그리는 중이야?’라고 묻는다면 이렇게 말해보세요. <b>‘캔버스는 뒷면만 보여서 확정하기 어려워. 뒤쪽 거울에는 왕과 왕비가 있어. 그걸 보고 나면 우리가 서 있는 자리도 궁금해져.’</b>",
    instagramUrl: "https://instagram.com/crackers.kr",
    sources: [
      "https://www.museodelprado.es/en/the-collection/art-work/the-family-of-felipe-iv-or-las-meninas/9fdc7800-9ade-48b0-ab8b-edee94ea877f",
      "https://www.museodelprado.es/recurso/las-ventanas-del-prado/f3739d63-212a-4cad-adaa-3719724d21e7",
      "https://commons.wikimedia.org/wiki/File:Las_Meninas,_by_Diego_Vel%C3%A1zquez,_from_Prado_in_Google_Earth.jpg"
    ]
  }
];

episodes.push({
  id: "ep12", number: "12", artistKey: "VAN EYCK", artist: "얀 반 에이크",
  movement: "북유럽 르네상스", published: "2026.09", publishedDate: "2026-09-19", minutes: 3,
  title: "침대가 있는 이 방은 왜 침실이 아닐까?",
  titleHtml: "침대가 있는 이 방은<br>왜 침실이 아닐까?",
  summary: "붉은 침대, 작은 오렌지, 풍성한 옷. 얼굴 밖의 물건들로 다시 보는 아르놀피니 부부의 초상.",
  lede: "두 사람 곁에 침대가 있으니 사적인 순간처럼 보입니다. 그런데 내셔널 갤러리는 이곳을 손님을 맞는 방으로 설명해요. 방 안의 물건부터 다시 볼까요?",
  seoDescription: "얀 반 에이크의 〈아르놀피니 부부의 초상〉. 침대와 오렌지, 옷을 따라 접견실과 부의 단서를 읽는 명화 에피소드 12.",
  image: {
    src: "/assets/artworks/arnolfini.jpg", cardSrc: "/assets/artworks/arnolfini.jpg", fit: "contain",
    alt: "얀 반 에이크의 아르놀피니 부부의 초상 전체. 두 인물 오른쪽에는 붉은 침대, 왼쪽에는 창과 과일이 있다",
    caption: "얀 반 에이크, 〈아르놀피니 부부의 초상〉(1434). The National Gallery, London, NG186. 이미지: The Yorck Project / Wikimedia Commons, Public Domain Mark 1.0."
  },
  blocks: [
    { type: "paragraph", html: "방 안에 두 사람이 서 있습니다. 한 사람은 손을 내밀고, 다른 사람은 그 위에 손을 얹었어요. 바로 옆에는 붉은 천이 드리워진 침대가 있습니다. 오늘의 감각으로 보면 부부의 방을 잠깐 들여다보는 장면 같죠. <strong>침대가 있으니 침실일 거라고 생각하기 쉽습니다.</strong>" },
    { type: "heading", text: "그런데 이곳은 손님을 맞는 방이래요" },
    { type: "figure", src: "/assets/artworks/arnolfini-bed.jpg", maxWidth: 500, alt: "아르놀피니 부부의 초상 부분. 인물 뒤의 붉은 침대와 천", caption: "작품 일부 · 붉은 침대와 주변 가구. 같은 원본에서 크롭했습니다." },
    { type: "paragraph", html: "작품을 소장한 <strong>런던 내셔널 갤러리의 해설</strong>은 이곳을 침실이 아니라 접견실로 설명합니다. 당시 부유한 집에서는 고급 침대를 손님을 맞는 방에 놓기도 했다는 거예요. 지금 우리가 생각하는 ‘침대의 자리’와는 다릅니다." },
    { type: "paragraph", html: "그러면 질문도 바뀝니다. ‘두 사람은 침실에서 무엇을 할까?’ 대신, ‘손님에게 보여주는 방에 무엇을 놓았을까?’ 하고 보는 거죠. 침대는 사적인 생활만 떠올리게 하는 가구가 아니라, 집주인의 부를 드러내는 물건으로도 읽힙니다." },
    { type: "heading", text: "작은 오렌지도 값비싼 물건이었어요" },
    { type: "figure", src: "/assets/artworks/arnolfini-oranges.jpg", maxWidth: 320, alt: "그림 왼쪽 창턱과 상자 위에 놓인 오렌지 부분", caption: "작품 일부 · 왼쪽 창턱과 상자 위의 오렌지." },
    { type: "paragraph", html: "그림 왼쪽을 보세요. 창턱과 그 아래 상자 위에 과일이 놓여 있습니다. 내셔널 갤러리는 이 <strong>오렌지가 당시 매우 비싼 과일</strong>이었다고 설명해요. 우리에게 익숙한 간식도 이 방에서는 다르게 보일 수 있습니다." },
    { type: "figure", src: "/assets/artworks/arnolfini-cloth.jpg", maxWidth: 260, alt: "여성의 풍성한 녹색 옷과 밝은 모피 장식 부분", caption: "작품 일부 · 풍성한 옷감과 모피 장식. 이미지의 색과 방향은 바꾸지 않았습니다." },
    { type: "paragraph", html: "이제 옷으로 눈을 옮겨보세요. 넉넉하게 늘어지는 천, 가장자리를 따라 붙은 모피 장식이 보입니다. 얼굴만 보고 지나갔다면 놓쳤을 단서들이에요. 침대와 과일, 옷을 함께 읽으면 두 사람의 초상은 얼굴 밖으로 이어집니다." },
    { type: "pull", html: "같은 물건도 시대에 따라 쓰임과 가치가 달라집니다. 얼굴 밖에도 사람을 읽는 단서가 있어요." },
    { type: "heading", text: "당신의 초상에는 무엇을 놓을까요?" },
    { type: "paragraph", html: "이 방의 물건들을 부와 지위를 보여주는 단서로 읽는 것은 그림에 다가가는 한 가지 방법입니다. 모든 물건의 뜻을 하나로 확정할 필요는 없어요. 전체 그림으로 돌아가, 처음에는 배경처럼 지나쳤던 것들을 한 번 더 보세요." },
    { type: "paragraph", html: "오늘 당신의 초상화를 그린다면 어떤 물건이 함께 놓일까요? 늘 들고 다니는 가방, 오래 쓴 컵, 책상 위의 책 한 권. 그 물건을 낯선 시대의 누군가가 본다면, 당신을 어떻게 읽을까요?" }
  ],
  usebox: "초상화를 보면 얼굴 다음에 <b>가구 → 작은 물건 → 옷</b>으로 시선을 옮겨보세요. ‘내게 익숙한 쓰임이 그때도 같았을까?’라는 질문 하나면 배경도 다시 보입니다.",
  instagramUrl: "https://instagram.com/crackers.kr", instagramPublished: false,
  sources: ["https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait", "https://commons.wikimedia.org/wiki/File:Jan_van_Eyck_001.jpg"]
});

episodes.push({
  id: "ep13", number: "13", artistKey: "REMBRANDT", artist: "렘브란트 판 레인",
  movement: "네덜란드 바로크", published: "2026.09", publishedDate: "2026-09-25", minutes: 3,
  title: "〈야경〉의 왼쪽, 사라진 세 사람",
  titleHtml: "〈야경〉의 왼쪽,<br>사라진 세 사람",
  summary: "벽에 맞추려고 잘랐던 명화. 17세기 모사본에 남은 세 사람과 달라진 구도를 봅니다.",
  lede: "우리가 아는 〈야경〉은 처음 그려진 크기 그대로가 아닙니다. 새로 걸 자리에 맞추며 잘라낸 왼쪽에는, 지금 보이지 않는 세 사람이 있었어요.",
  seoDescription: "렘브란트 〈야경〉은 1715년 시청으로 옮겨지며 가장자리가 잘렸다. 원작과 17세기 모사본을 비교하며 사라진 세 사람과 구도의 변화를 읽는 명화 에피소드 13.",
  image: { src: "/assets/artworks/night-watch.jpg", cardSrc: "/assets/artworks/night-watch.jpg", fit: "contain", alt: "렘브란트 야경의 현존 화면 전체. 검은 옷과 밝은 옷의 두 지휘관을 중심으로 민병대가 모여 있다", caption: "렘브란트 판 레인, 〈야경〉(1642). Rijksmuseum, Amsterdam, SK-C-5. 이미지: Wikimedia Commons, Public Domain Mark 1.0. 현존 원작 전체." },
  blocks: [
    { type: "paragraph", html: "앞으로 걸어 나오는 두 사람부터 눈에 들어옵니다. 그 뒤로 창과 깃발, 여러 얼굴이 겹쳐 있죠. 렘브란트의 〈야경〉입니다. 그런데 이 익숙한 화면을 완성 당시의 모습이라고 생각하면, 보이지 않는 사람들을 놓치게 됩니다." },
    { type: "heading", text: "그림을 옮기다가, 가장자리를 잘랐습니다" },
    { type: "paragraph", html: "렘브란트는 이 작품을 1642년에 완성했습니다. 이후 <strong>1715년 암스테르담 시청으로 옮길 때</strong> 문제가 생겼어요. 새로 걸 자리에 그림이 너무 컸습니다. 해결 방법은 그림의 가장자리를 잘라 크기를 줄이는 것이었습니다." },
    { type: "paragraph", html: "가장 크게 사라진 부분은 왼쪽입니다. 잘라낸 캔버스는 지금까지 발견되지 않았어요. 오늘 미술관에서 만나는 화면에는, 그때의 손실도 남아 있는 셈입니다." },
    { type: "heading", text: "사라진 모습은 다른 그림에 남았습니다" },
    { type: "figure", src: "/assets/artworks/night-watch-copy.jpg", alt: "헤리트 룬던스 귀속 야경 모사본 전체. 현존 원작보다 왼쪽 공간이 넓고 다리 위에 세 인물이 보인다", caption: "17세기 모사본 전체 · 헤리트 룬던스 귀속, 〈야경〉 모사본, 약 1642–55. National Gallery, London 소장·Rijksmuseum 대여, SK-C-1453. 이미지: The National Gallery Photographic Department / Wikimedia Commons, Public Domain Mark 1.0." },
    { type: "paragraph", html: "그렇다면 없어진 부분을 어떻게 알 수 있을까요? <strong>절단 전에 만들어진 17세기 모사본</strong>이 단서입니다. 헤리트 룬던스의 작품으로 추정되는 이 그림은 약 1642–55년에 제작됐습니다. 렘브란트 원작과는 다른 그림이지만, 잘리기 전 구도를 전해줍니다." },
    { type: "figure", src: "/assets/artworks/night-watch-copy-left.jpg", maxWidth: 700, alt: "야경 모사본의 왼쪽 부분. 다리 위에 두 민병대원과 아이가 있다", caption: "모사본 일부 · 현재 원작에서 사라진 왼쪽 다리 위의 두 민병대원과 아이. 같은 모사본의 부분 크롭이며 AI 복원 이미지가 아닙니다." },
    { type: "paragraph", html: "모사본 왼쪽을 보세요. 다리 위에 <strong>두 민병대원과 아이</strong>가 있습니다. 현재 원작에서는 볼 수 없는 세 사람입니다. 이들을 찾고 나면 인원수뿐 아니라, 사람들이 서고 움직이는 공간의 차이도 보이기 시작해요." },
    { type: "heading", text: "가장자리가 바뀌자, 중심도 달라졌습니다" },
    { type: "paragraph", html: "현재 원작과 모사본을 번갈아 보세요. 라이크스미술관은 절단 전 구도에서 두 지휘관이 화면 한가운데가 아니라 <strong>중앙보다 오른쪽에 놓여 있었다</strong>고 설명합니다. 왼쪽의 더 넓은 공간과 주변 인물까지 보이면 행렬의 움직임도 다르게 읽힙니다." },
    { type: "pull", html: "액자 안쪽만 달라진 게 아닙니다. 무엇이 중심으로 보이는지도 달라졌어요." },
    { type: "paragraph", html: "그렇다고 모사본이 사라진 원본의 붓질과 색을 모두 되돌려주는 것은 아닙니다. 구도를 확인할 단서와 잃어버린 원본 자체는 구분해야 해요. 여기서 보는 비교 이미지도 현대의 AI 재구성본이 아니라, 17세기에 그려진 모사본입니다." },
    { type: "heading", text: "완성된 그림일까요, 살아남은 부분일까요?" },
    { type: "paragraph", html: "그림 앞에서는 보통 화가가 무엇을 그렸는지 묻습니다. 이번에는 질문을 하나 더해볼까요. ‘이 작품은 어떤 과정을 거쳐 지금의 모습이 되었을까?’ 이동과 설치, 손실의 역사도 우리가 보는 화면에 영향을 줍니다." },
    { type: "paragraph", html: "다시 맨 위의 원작으로 돌아가 보세요. 이제 왼쪽 끝은 단순한 그림의 끝으로 보이나요? 한때 그 바깥에도 사람이 서 있었다는 사실을 떠올리면, 익숙한 명화가 조금 다른 장면으로 보일지 모릅니다." }
  ],
  usebox: "두 그림에서 <b>왼쪽 가장자리 → 두 지휘관의 위치 → 행렬이 움직일 공간</b>을 차례로 비교해보세요. 무엇이 사라졌는지 찾고 나면, 남은 화면도 다르게 보입니다.",
  instagramUrl: "https://instagram.com/crackers.kr", instagramPublished: false,
  sources: ["https://www.rijksmuseum.nl/en/collection/SK-C-5", "https://www.rijksmuseum.nl/en/collection/object/Copy-of-The-Night-Watch--262d52558e31de3e998f1d79cadc035f", "https://www.rijksmuseum.nl/en/press/press-releases/for-the-first-time-in-300-years-the-night-watch-is-complete-again", "https://commons.wikimedia.org/wiki/File:The_Night_Watch.jpg", "https://commons.wikimedia.org/wiki/File:Lundens_-_Nachtwache-Kopie.jpg"]
});

export const dailyEpisodes = [
  {
    id: "daily01", number: "01", title: "오늘 저녁은 감자입니다",
    titleHtml: "오늘 저녁은<br>감자입니다", artist: "빈센트 반 고흐", work: "〈감자 먹는 사람들〉, 1885", publishedDate: "2026-09-19",
    summary: "감자 한 접시, 커피, 그리고 식탁으로 모인 손들. 고흐가 그린 저녁을 가까이 봅니다.",
    image: { src: "/assets/daily/01-cover.jpg", alt: "등불 아래 감자 접시를 둘러싼 사람들과 식탁. 감자 먹는 사람들 일부" },
    credit: "빈센트 반 고흐, 〈감자 먹는 사람들〉(1885). Van Gogh Museum, Amsterdam (Vincent van Gogh Foundation), s0005V1962. 이미지: Wikimedia Commons / Van Gogh Museum 출처 파일, Public Domain Mark 1.0. 일부 장면은 확대·크롭했습니다.",
    blocks: [
      { type: "heading", text: "식탁 가운데, 감자 한 접시" },
      { type: "figure", src: "/assets/daily/01-potatoes.jpg", alt: "감자 접시와 그쪽으로 향하는 손들 확대", caption: "작품 일부 · 식탁 가운데의 접시" },
      { type: "paragraph", html: "고흐의 〈감자 먹는 사람들〉입니다. 우선 식탁 가운데부터 볼까요. 감자가 담긴 접시 쪽으로 여러 손이 모여 있어요." },
      { type: "heading", text: "옆에서는 커피를 따르고 있어요" },
      { type: "figure", src: "/assets/daily/01-coffee.jpg", alt: "오른쪽 인물이 주전자에서 잔으로 커피를 따르는 부분", caption: "작품 일부 · 오른쪽의 주전자와 잔" },
      { type: "paragraph", html: "접시 옆으로 눈을 옮기면 주전자와 잔이 보입니다. 감자만 보였던 식탁에 커피를 따르는 움직임이 더해집니다." },
      { type: "heading", text: "이 손으로 일하고, 이 손으로 먹습니다" },
      { type: "figure", src: "/assets/daily/01-hands.jpg", alt: "감자 접시 곁에 모인 굵은 손과 손가락 부분", caption: "작품 일부 · 식탁 위의 손" },
      { type: "paragraph", html: "반 고흐 미술관의 해설에 따르면, 고흐는 <strong>땅을 일군 손으로 식사하는 사람들의 모습</strong>을 담고 싶어 했어요. 손을 다시 보면 이 저녁 식탁에 하루의 일이 함께 놓인 듯합니다." },
      { type: "heading", text: "다시 보니, 어디에 눈이 가나요?" },
      { type: "figure", src: "/assets/daily/01-whole.jpg", alt: "고흐 감자 먹는 사람들 전체. 등불 아래 다섯 인물이 식탁에 모여 있다", caption: "원작 전체 · 빈센트 반 고흐, 〈감자 먹는 사람들〉, 1885" },
      { type: "paragraph", html: "감자, 커피, 손. 세 가지를 따라가고 나서 전체 그림으로 돌아왔습니다. 처음 보았을 때와 다른 곳에 눈이 가나요?" }
    ],
    sources: [
      { label: "반 고흐 미술관 · 작품 해설", url: "https://www.vangoghmuseum.nl/en/collection/s0005v1962" },
      { label: "반 고흐 미술관 · 감자 먹는 사람들 이야기", url: "https://www.vangoghmuseum.nl/en/art-and-stories/stories/all-stories/6-facts-you-need-to-know-about-van-goghs-potato-eaters" },
      { label: "작품 이미지 · Commons / PDM", url: "https://commons.wikimedia.org/wiki/File:De_aardappeleters_-_s0005V1962_-_Van_Gogh_Museum.jpg" }
    ]
  },
  {
    id: "daily02", number: "02", title: "발 씻는 동안, 다른 손은 어디에?",
    titleHtml: "발 씻는 동안,<br>다른 손은 어디에?", artist: "메리 카사트", work: "〈아이의 목욕〉, 1893", publishedDate: "2026-09-19",
    summary: "한 손은 발을 씻고, 다른 손은 몸을 받칩니다. 세숫대야에서 시작해 두 손을 따라가 봅니다.",
    image: { src: "/assets/daily/02-cover.jpg", alt: "카사트 아이의 목욕 일부. 아이의 발 아래 세숫대야와 허리의 손" },
    credit: "메리 카사트, 〈아이의 목욕〉(1893). The Art Institute of Chicago, Robert A. Waller Fund, 1910.2. 이미지: Wikimedia Commons / The Art Institute of Chicago 출처 파일, CC0. 일부 장면은 확대·크롭했습니다.",
    sourceNote: "The Art Institute of Chicago 공식 작품 해설(description, CC BY 4.0)을 참고해 한국어로 요약했습니다. 이미지의 CC0 표기와 해설의 이용조건은 별개입니다.",
    blocks: [
      { type: "heading", text: "한 손은 아이의 발을 씻고" },
      { type: "figure", src: "/assets/daily/02-basin.jpg", alt: "세숫대야에 담긴 아이의 발을 씻는 손 확대", caption: "작품 일부 · 세숫대야와 발을 씻는 손" },
      { type: "paragraph", html: "메리 카사트의 〈아이의 목욕〉을 세숫대야부터 봅니다. 아이의 발 곁에 손이 있어요. 발을 씻는 이 손을 보고 나면, 다른 손은 어디에 있는지 궁금해집니다." },
      { type: "heading", text: "다른 손은 몸을 받치고 있어요" },
      { type: "figure", src: "/assets/daily/02-support.jpg", alt: "아이의 허리를 감싸 몸을 받치는 손 확대", caption: "작품 일부 · 아이의 몸을 받치는 손" },
      { type: "paragraph", html: "조금 위로 올라가 보세요. 아이의 허리에 다른 손이 닿아 있습니다. 한 손이 씻는 동안, 다른 손은 몸을 받치고 있네요." },
      { type: "heading", text: "위에서 내려다본 두 사람의 목욕 시간" },
      { type: "figure", src: "/assets/daily/02-heads.jpg", alt: "아래를 향한 두 인물의 고개와 아이를 받치는 팔 부분", caption: "작품 일부 · 두 사람을 내려다보는 시점" },
      { type: "paragraph", html: "시카고 미술관의 해설은 이 그림의 <strong>위에서 내려다보는 시점</strong>을 짚습니다. 두 사람의 고개에서 손, 그리고 아래의 대야까지 눈으로 천천히 따라가 보세요." },
      { type: "heading", text: "두 손을 보고 나니, 어디에 눈이 가나요?" },
      { type: "figure", src: "/assets/daily/02-whole.jpg", maxWidth: 500, alt: "메리 카사트 아이의 목욕 전체. 아이를 무릎에 앉혀 발을 씻는 인물과 대야, 주전자", caption: "원작 전체 · 메리 카사트, 〈아이의 목욕〉, 1893" },
      { type: "paragraph", html: "씻는 손, 받치는 손. 두 손을 따라가고 전체 그림으로 돌아왔습니다. 이제는 어디에 눈이 가나요? 정답을 찾지 않아도 괜찮아요. 처음에 지나쳤던 것 하나를 발견하면 됩니다." }
    ],
    sources: [
      { label: "시카고 미술관 · 작품 정보", url: "https://www.artic.edu/artworks/111442/the-child-s-bath" },
      { label: "시카고 미술관 · 공식 해설 원문", url: "https://api.artic.edu/api/v1/artworks/111442" },
      { label: "해설 이용조건 · CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" },
      { label: "작품 이미지 · Commons / CC0", url: "https://commons.wikimedia.org/wiki/File:Mary_Cassatt_-_The_Child%27s_Bath_-_1910.2_-_Art_Institute_of_Chicago.jpg" }
    ]
  }
];

dailyEpisodes.push({
  id: "daily03", number: "03", title: "비눗방울이 커지는 동안, 누가 보고 있을까요?",
  titleHtml: "비눗방울이 커지는 동안,<br>누가 보고 있을까요?", artist: "장 시메옹 샤르댕", work: "〈비눗방울〉, 약 1733–34", publishedDate: "2026-09-25",
  summary: "비눗물 잔에서 가는 관 끝의 방울로, 그리고 지켜보는 아이에게로. 샤르댕의 조용한 놀이를 따라갑니다.",
  image: { src: "/assets/daily/03-cover.jpg", alt: "샤르댕 비눗방울 일부. 관으로 방울을 부는 인물과 난간 너머에서 보는 아이" },
  credit: "장 시메옹 샤르댕, 〈비눗방울〉(약 1733–34). The Metropolitan Museum of Art, Wentworth Fund, 1949, 49.24. 이미지: The Metropolitan Museum of Art, Public Domain / Open Access. 일부 장면은 확대·크롭했습니다.",
  sourceNote: "The Metropolitan Museum of Art 작품 해설을 참고해 한국어로 요약했습니다. 인물의 관계나 감정은 단정하지 않습니다.",
  blocks: [
    { type: "heading", text: "놀이의 시작은, 비눗물 한 잔" },
    { type: "figure", src: "/assets/daily/03-glass.jpg", alt: "난간 위에 놓인 비눗물이 든 유리잔과 손 부분", caption: "작품 일부 · 난간 위 유리잔과 손" },
    { type: "paragraph", html: "샤르댕의 〈비눗방울〉입니다. 우선 난간 위의 유리잔을 찾아보세요. 메트로폴리탄미술관은 이 잔에 비눗물이 담겨 있다고 설명합니다. 익숙한 놀이가 이 작은 잔에서 시작돼요." },
    { type: "heading", text: "가는 관 끝에, 커다란 방울" },
    { type: "figure", src: "/assets/daily/03-bubble.jpg", alt: "인물의 손이 든 가는 관과 그 끝에 달린 투명한 비눗방울", caption: "작품 일부 · 가는 관과 비눗방울" },
    { type: "paragraph", html: "잔에서 시선을 옮기면 가는 관과 그 끝의 방울이 보입니다. 투명해서 그냥 지나치기 쉬워요. 방울의 테두리를 천천히 따라가 보세요." },
    { type: "heading", text: "뒤에서는 누군가 보고 있어요" },
    { type: "figure", src: "/assets/daily/03-watcher.jpg", alt: "난간 너머에서 비눗방울 놀이를 지켜보는 아이의 얼굴", caption: "작품 일부 · 난간 너머의 아이" },
    { type: "paragraph", html: "혼자 하는 놀이처럼 보였나요? 조금 위로 눈을 옮기면 난간 너머 아이가 있습니다. 관으로 방울을 부는 사람, 그 모습을 지켜보는 아이. 두 인물을 함께 보면 장면이 조금 달라집니다." },
    { type: "heading", text: "이번에는 전체 그림으로 돌아가 볼까요?" },
    { type: "figure", src: "/assets/daily/03-whole.jpg", alt: "샤르댕 비눗방울 원작 전체. 난간 위 유리잔, 방울을 부는 인물과 지켜보는 아이", caption: "원작 전체 · 장 시메옹 샤르댕, 〈비눗방울〉, 약 1733–34" },
    { type: "paragraph", html: "유리잔, 관 끝의 방울, 지켜보는 아이. 이제 전체 그림에서 무엇이 먼저 눈에 들어오나요? 서로 어떤 사이인지 맞히기보다, 두 사람의 시선이 어디로 향하는지 따라가 보세요." }
  ],
  sources: [{ label: "메트로폴리탄미술관 · 작품 정보와 해설·Public Domain 이미지", url: "https://www.metmuseum.org/art/collection/search/435888" }, { label: "메트로폴리탄미술관 · Open Access", url: "https://www.metmuseum.org/about-the-met/policies-and-documents/open-access" }]
});

export const weeklyIssues = [
  {
    number: "012", label: "2026 · 9월 넷째 주", published: "2026-09-25",
    headline: "함께 전시를 본다면, 무엇을 이야기할까요?",
    note: "9월 26–27일 주말 관람 기준 · 아르코미술관과 서울대학교미술관은 9월 25일 추석 당일 휴관합니다. 정보 확인 9월 25일. 임시 운영·예약 변경은 방문 전 공식 안내를 확인해 주세요.",
    picks: [
      { tag: "LAST CHANCE · 9월 27일까지", venue: "아르코미술관 제1·2전시실", title: "《예술 학교: 우리가 서로의 학교가 될 때,》",
        description: "선생님이 없어도 서로 배우기 시작하면 학교가 될 수 있을까요? 누군가의 수업·도구·규칙이 다른 사람의 방법으로 바뀌는 장면을 찾아보세요. 전시를 나온 뒤, 최근 누구에게 무엇을 배웠는지 이야기해봐도 좋겠습니다.",
        startDate: "2026-08-07", endDate: "2026-09-27", hours: "9/26–27 11:00–19:00 · 9/25 추석 당일 휴관",
        price: "무료 · 일반 전시 별도 예약 안내 없음 · 9/27 14–17시 프로그램 별도 신청, 잔여석 확인",
        image: { src: "/assets/exhibitions/weekly-012/art-school.png", alt: "예술 학교 우리가 서로의 학교가 될 때 공식 전시 포스터", caption: "포스터 출처 · 아르코미술관" },
        url: "https://www.arko.or.kr/artcenter/board/view/506?bid=266&category=exhibition&cid=717549&dateLocation=now" },
      { tag: "NEW · 생활 속 무늬", venue: "서울공예박물관 전시1동 3층 기획전시실", title: "장응복 《에퀴녹스: 추분_춘분》",
        description: "무늬는 물건 위의 장식일까요, 우리가 공간을 사는 방식일까요? 같은 무늬가 직물·가구·종이·공간으로 옮겨갈 때 어떻게 달라지는지 비교해보세요. 각자 집에 가져가고 싶은 무늬 하나를 골라봐도 좋겠습니다.",
        startDate: "2026-09-22", endDate: "2027-03-07", hours: "9/26–27 10:00–21:00 · 추석 연휴 특별 운영, 이후 운영은 공식 안내 확인",
        price: "무료 · 전시 별도 예약 안내 없음 · 당일 운영은 방문 전 확인",
        image: { src: "/assets/exhibitions/weekly-012/equinox.jpg", alt: "장응복 에퀴녹스 추분 춘분 공식 전시 포스터", caption: "포스터 출처 · 서울공예박물관" },
        url: "https://craftmuseum.seoul.go.kr/exhibit/plan/view/194" },
      { tag: "BEGINNER PICK · 익숙한 이미지", venue: "서울대학교미술관 2–3층 전시실 1–4", title: "《일상의 이미지: 어떻게 말을 걸어오는가》",
        description: "매일 보던 캐릭터·광고·만화는 작품 안에서 어떻게 달라질까요? 내가 이미 아는 이미지 하나와 작품에서 달라진 점 하나를 나란히 찾아보세요. 같은 장면을 알아봐도 떠올리는 기억은 다를 수 있습니다.",
        startDate: "2026-09-11", endDate: "2026-11-22", hours: "화–일 10:00–18:00 · 월요일·9/25·10/15 휴관",
        price: "무료 · 일반 관람 별도 예약 안내 없음 · 당일 운영은 방문 전 확인",
        image: { src: "/assets/exhibitions/weekly-012/everyday-images.png", alt: "일상의 이미지 어떻게 말을 걸어오는가 공식 전시 포스터", caption: "포스터 출처 · 서울대학교미술관 / 서울대학교" },
        url: "https://www.snu.ac.kr/snunow/events?bbsidx=174821&md=v" }
    ]
  },
  {
    number: "011", label: "2026 · 9월 셋째 주", published: "2026-09-19",
    headline: "작업실, 흔들림, 기억에서 시작하는 서울 전시 3곳",
    picks: [
      {
        tag: "LAST CHANCE · 9월 19일 19시까지", venue: "금천예술공장",
        title: "《에코톤: 겹치는 파동, 확장하는 영역》",
        description: "작가의 작업실이 열립니다. 완성된 작품 옆의 메모와 실험 흔적을 따라가 보세요. 결과만 볼 때는 지나쳤던 질문이 보일지 모릅니다. 오픈스튜디오는 9월 19일까지이며, 일부 기획전시의 10월 일정과는 다릅니다.",
        startDate: "2026-09-17", endDate: "2026-09-19", hours: "9/17 16시 개막 · 9/18–19 13:00–19:00",
        price: "무료 · 일부 프로그램 사전예약 · 방문 전 참여 조건·잔여석 확인",
        image: { src: "/assets/exhibitions/weekly-011/ecotone.jpg", alt: "금천예술공장 에코톤 공식 포스터", caption: "포스터 출처 · 서울문화재단 / 서울문화포털" },
        url: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=159398&menuNo=200110"
      },
      {
        tag: "LAST CHANCE · 9월 20일까지", venue: "씨스퀘어",
        title: "안진선·임동현 《아주 얇은 막》",
        description: "흔들림과 진동을 두 작가는 어떻게 보여줄까요? 떨리는 물체와 소리에 잠시 머물러보세요. 멈춘 형태만 보던 눈에서 움직임을 기다리는 눈으로, 관람의 속도를 바꿔보는 전시입니다.",
        startDate: "2026-08-27", endDate: "2026-09-20", hours: "월–일 11:00–20:00",
        price: "무료 · 임시 휴관·예약·입장 조건은 관람 전 확인(02-560-0792)",
        image: { src: "/assets/exhibitions/weekly-011/membrane.jpg", alt: "안진선 임동현 아주 얇은 막 공식 포스터", caption: "포스터 출처 · 문화체육관광부 전시 안내" },
        url: "https://www.mcst.go.kr/site/s_culture/culture/cultureView.jsp?pSeq=74038"
      },
      {
        tag: "BEGINNER PICK · 일상의 기억", venue: "챔버 · 성북구 동소문로 26-6",
        title: "최혜련 《오늘 다시 사심을》",
        description: "할머니의 가정 예배와 농촌의 생활에서 시작한 기억이 설치와 소리로 이어집니다. 바느질의 반복과 노래를 따라가며 물어보세요. 내 감각에는 누구의 일상이 남아 있을까요?",
        startDate: "2026-09-10", endDate: "2026-09-27", hours: "12:00–19:00 · 전시 기간 휴관 없음",
        price: "무료 · 공식 페이지 예약 창구 안내 · 예약 필수 여부·운영 변동은 관람 전 확인",
        image: { src: "/assets/exhibitions/weekly-011/choi.png", alt: "최혜련 오늘 다시 사심을 공식 포스터", caption: "포스터 출처 · 서울시립미술관 전시 안내" },
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1579618"
      }
    ]
  },
  {
    number: "010",
    label: "2026 · 9월 둘째 주",
    published: "2026-09-11",
    headline: "깨진 조각, 경계, 캠퍼스에서 시작하는 서울 전시 3곳",
    picks: [
      {
        tag: "MUST SEE · 조각을 잇는 시선",
        venue: "세종미술관 1·2관",
        title: "이수경 《아직, 이제는, 여전히》",
        description: "깨진 도자기 조각이 금빛 이음새를 따라 새로운 형태로 이어집니다. 원래 모습으로 돌아가지 않아도 다시 아름다워질 수 있을까요? 조각 사이의 연결부터 살펴보세요.",
        startDate: "2026-09-04",
        endDate: "2026-09-27",
        hours: "10:00–18:30 · 입장 마감 18:00",
        price: "무료 · 휴관·예약 등 미확인 정보는 관람 전 공식 안내 확인",
        image: {
          src: "/assets/exhibitions/weekly-010/yeesookyung.png",
          alt: "이수경 아직, 이제는, 여전히 공식 홍보 이미지",
          caption: "이미지 출처 · 세종문화회관 / 호반문화재단"
        },
        url: "https://www.sejongpac.or.kr/portal/performance/performance/performTicket.do?menuNo=200320&performIdx=37607"
      },
      {
        tag: "LAST CHANCE · 9월 13일까지",
        venue: "대한민국역사박물관 3층 기획전시실",
        title: "《바람의 길목 DMZ》",
        description: "DMZ를 지도 위의 경계선만으로 보지 않고, 그 안팎의 삶과 자연을 함께 바라봅니다. 경계가 생긴 뒤에도 이어지는 것은 무엇일까요? 이번 주말 종료되는 전시입니다.",
        startDate: "2026-06-11",
        endDate: "2026-09-13",
        hours: "10:00–18:00 · 수·토 21:00까지 · 입장 마감 30분 전",
        price: "무료 · 휴관·예약 등 변동 정보는 관람 전 공식 안내 확인",
        image: {
          src: "/assets/exhibitions/weekly-010/dmz.png",
          alt: "바람의 길목 DMZ 공식 전시 포스터",
          caption: "포스터 출처 · 대한민국역사박물관"
        },
        url: "https://www.much.go.kr/MUCH/contents/M02010100000.do?exhCode=EXH_0000000258&page=1&schExhCategory=EXH01&schM=view&searchExhDivision=play"
      },
      {
        tag: "BEGINNER PICK · 일상에서 만나는 역사",
        venue: "서울생활사박물관 기획전시실",
        title: "《대학에서 우리는》",
        description: "대학 생활의 기록을 따라 강의실 밖 풍경과 청년들의 일상을 만납니다. 학교에서 보낸 시간을 떠올리며 물어보세요. 우리는 수업 밖에서 무엇을 배웠을까요?",
        startDate: "2026-05-15",
        endDate: "2026-09-27",
        hours: "화–일 09:00–18:00 · 입장 마감 17:30 · 월 휴관(공휴일 개관)",
        price: "무료 · 휴관·예약 등 변동 정보는 관람 전 공식 안내 확인",
        image: {
          src: "/assets/exhibitions/weekly-010/university.jpg",
          alt: "대학에서 우리는 공식 전시 포스터",
          caption: "포스터 출처 · 서울생활사박물관"
        },
        url: "https://museum.seoul.go.kr/sulm/board/NR_boardView.do?bbsCd=1002&seq=20260422163604668"
      }
    ]
  },
  {
    number: "009",
    label: "2026 · 9월 첫째 주",
    published: "2026-09-04",
    headline: "행사보다 질문부터 고르는 서울 전시 3곳",
    picks: [
      {
        tag: "MUST SEE · 몰입형 대나무 설치",
        venue: "프리즈 하우스 서울",
        title: "다나베 치쿤사이 4세 《INVISIBLE FOREST》",
        description: "약 7,000개의 쪼갠 대나무 조각이 공간을 가로지르는 망을 만듭니다. 터널의 모양보다 그 연결 속에서 내가 어디에 있는지 생각해보세요.",
        startDate: "2026-08-27",
        endDate: "2026-09-19",
        hours: "화–토 11:00–18:00 · 일·월 휴관",
        price: "관람료 무료 · 예약 불필요",
        image: {
          src: "/assets/exhibitions/weekly-009/invisible-forest.png",
          alt: "다나베 치쿤사이 4세 INVISIBLE FOREST 전시 전경"
        },
        url: "https://www.frieze.com/frieze-house-seoul/exhibition-yumekoubou-gallery-tanabe-chikuunsai-iv-2026"
      },
      {
        tag: "FREE / VALUE · 오윤 40주기",
        venue: "서울시립 미술아카이브 모음동 1·2층",
        title: "오윤 《오윤》",
        description: "판화·조각·드로잉과 아카이브를 따라가며 춤추고, 일하고, 소리치는 사람들의 몸을 봅니다. 여러 장 찍혀 퍼지는 판화가 된 이유도 생각해보세요.",
        startDate: "2026-08-27",
        endDate: "2027-02-14",
        hours: "화–금 10:00–20:00 · 주말·공휴일 계절별 운영 · 월 휴관",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-009/oyoon.jpg",
          alt: "오윤 전시 공식 포스터"
        },
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1576838"
      },
      {
        tag: "BEGINNER PICK · 움직임과 그림자",
        venue: "P21",
        title: "양정욱 《기도하는 사람들》",
        description: "작은 모터와 실, 나무 구조가 빛과 그림자, 움직임을 만듭니다. 뜻을 맞히기보다 움직임이 반복되는 속도와 그림자의 변화를 먼저 따라가보세요.",
        startDate: "2026-09-01",
        endDate: "2026-10-10",
        hours: "화–금 11:00–18:00 · 토 12:00–18:00 · 일·월 휴관",
        price: "관람료·예약 조건 방문 전 확인",
        image: {
          src: "/assets/exhibitions/weekly-009/people-in-prayer.jpg",
          alt: "양정욱 기도하는 사람들 전시 전경"
        },
        url: "https://ocula.com/art-galleries/p21/exhibitions/yang-jung-uk-people-in-prayer/"
      }
    ]
  },
  {
    number: "008",
    label: "2026 · 8월 넷째 주",
    published: "2026-08-28",
    headline: "막 문을 연 전시 2곳과 생활에서 시작하는 전시 1곳",
    picks: [
      {
        tag: "이번 주 개막 · 긴 호흡의 영상",
        venue: "두산아트센터 두산갤러리",
        title: "정여름 《복수》",
        description: "한 인물의 자서전에서 출발해 한국·베트남·러시아와 시베리아 횡단열차를 가로지릅니다. 대표 영상은 66분이니 70–90분의 여유를 두고 방문하세요.",
        startDate: "2026-08-26",
        endDate: "2026-10-17",
        hours: "화–토 11:00–19:00 · 일·월·추석 휴관",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-008/revenge.jpg",
          alt: "정여름 복수 전시 공식 이미지"
        },
        url: "https://m.doosanartcenter.com/ko/exhibit/1669?q.displayStatus=CURRENT"
      },
      {
        tag: "오늘 개막 · 첫 미술관 개인전",
        venue: "아트선재센터 아트홀 B1",
        title: "김무영 《Pig》",
        description: "‘Pig’는 돼지가 아니라 무대 장치를 지탱하는 평형추입니다. 작품뿐 아니라 무대와 객석, 보이는 장면을 떠받치는 구조를 함께 살펴보세요.",
        startDate: "2026-08-28",
        endDate: "2026-10-04",
        hours: "화–일 12:00–18:00 · 월 휴관",
        price: "성인 10,000원",
        image: {
          src: "/assets/exhibitions/weekly-008/pig.jpg",
          alt: "김무영 Pig 전시 공식 그래픽"
        },
        url: "https://artsonje.org/exhibition/muyeong-kim-pig-kr/"
      },
      {
        tag: "생활에서 시작하는 전시",
        venue: "국립중앙박물관 특별전시실 2",
        title: "《우리들의 밥상》",
        description: "개인 그릇과 공동 그릇, 식탁의 높이와 자리 배치를 보며 밥상이 만든 관계와 규칙을 살펴봅니다. 음식보다 먼저 누가 어디에 앉았는지 보세요.",
        startDate: "2026-07-01",
        endDate: "2026-10-25",
        hours: "월·화·목·금·일 17:30까지 · 수·토 21:00까지",
        price: "성인 5,000원",
        image: {
          src: "/assets/exhibitions/weekly-008/our-table.jpg",
          alt: "우리들의 밥상 전시 공식 포스터"
        },
        url: "https://www.museum.go.kr/MUSEUM/contents/M0202010000.do?exhiSpThemId=3529713&listType=gallery&menuId=current&schM=view"
      }
    ]
  },
  {
    number: "007",
    label: "2026 · 8월 셋째 주",
    published: "2026-08-21",
    headline: "마지막 주말의 거장전과 새로 열린 숨은 전시 2곳",
    picks: [
      {
        tag: "이번 주말이 마지막",
        venue: "세종문화회관 미술관",
        title: "《인상주의를 넘어: 르누아르·드가·고흐·마티스·피카소》",
        description: "르누아르에서 피카소까지 익숙한 이름을 한자리에서 만납니다. 전부 이해하려 하지 말고, 한 점 앞에서 오래 머물 작품을 찾아보세요.",
        startDate: "2026-05-28",
        endDate: "2026-08-23",
        hours: "10:00–19:00",
        price: "성인 23,000원",
        image: {
          src: "/assets/exhibitions/weekly-007/impressionism-beyond.jpg",
          alt: "인상주의를 넘어 르누아르 드가 고흐 마티스 피카소 전시 공식 포스터"
        },
        url: "https://www.mcst.go.kr/site/s_culture/culture/cultureView.jsp?pSeq=69962"
      },
      {
        tag: "새로 개막 · 숨은 전시",
        venue: "탈영역우정국 1층",
        title: "이지 리 《유영하는 레버넌트》",
        description: "암스테르담의 병원과 한강, 서울의 주거지를 오가며 도시의 기억과 세 여성의 삶과 죽음을 겹쳐 봅니다.",
        startDate: "2026-08-14",
        endDate: "2026-08-30",
        hours: "화–일 13:00–19:00 · 월 휴관",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-007/drifting-revenants.jpg",
          alt: "이지 리 유영하는 레버넌트 전시 공식 포스터"
        },
        url: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=158967&menuNo=200009"
      },
      {
        tag: "사진의 경계가 궁금하다면 · 무료",
        venue: "서리풀청년아트갤러리",
        title: "《Scene: 場과 面》",
        description: "박선영과 이진영은 장소의 기억을 종이, 탁본, 아카이브와 스크린샷에 펼칩니다. 지하보도 공간까지 작품처럼 바라보세요.",
        startDate: "2026-08-12",
        endDate: "2026-09-05",
        hours: "화–일 11:00–22:00 · 월·공휴일 휴관",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-007/scene-jang-myeon.jpg",
          alt: "Scene 장과 면 전시 공식 포스터"
        },
        url: "https://culture.seoul.go.kr/culture/culture/cultureEvent/view.do?cultcode=159007&menuNo=200009"
      }
    ]
  },
  {
    number: "006",
    label: "2026 · 8월 둘째 주",
    published: "2026-08-14",
    headline: "새로 열렸거나, 곧 닫히는 서울 전시 3곳",
    picks: [
      {
        tag: "다음 주말 종료 · 숨은 전시",
        venue: "LDK.DT, 한남동",
        title: "안상범 개인전 《블랙 박스》",
        description: "보이지 않는 인프라가 자연을 통제하는 방식과 그 안의 느린 붕괴를 영상과 사운드로 추적합니다. 곧 끝나는 작은 전시부터 챙겨보세요.",
        startDate: "2026-08-01",
        endDate: "2026-08-24",
        price: "관람정보 확인",
        image: {
          src: "/assets/exhibitions/weekly-006/black-box.jpg",
          alt: "안상범 개인전 블랙 박스 공식 포스터"
        },
        url: "https://sema.seoul.go.kr/kr/bbs/611333/getBbsDetail?bbsNo=1567392"
      },
      {
        tag: "이번 주 개막 · 무료",
        venue: "서울시립 북서울미술관",
        title: "《오인환 vs. 장서영: 휴먼 에러》",
        description: "완벽한 시스템보다 인간의 오류에서 창작의 가능성을 찾습니다. 영상·사진·설치 23점을 따라 두 작가의 서로 다른 답을 만나보세요.",
        startDate: "2026-08-13",
        endDate: "2026-10-25",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-006/human-error.jpg",
          alt: "오인환 대 장서영 휴먼 에러 전시 공식 포스터"
        },
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1563285"
      },
      {
        tag: "오래 보고 싶은 전시 · 무료",
        venue: "서울시립 남서울미술관",
        title: "《조숙진: 지나가는 자리》",
        description: "버려진 나무와 사물이 기억을 품은 존재로 다시 섭니다. 40여 년의 작업과 신작 100여 점을 오래된 벨기에 영사관 건물에서 만나보세요.",
        startDate: "2026-07-29",
        endDate: "2026-11-15",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-006/jo-sookjin.jpg",
          alt: "조숙진 지나가는 자리 전시 공식 이미지"
        },
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1556711"
      }
    ]
  },
  {
    number: "005",
    label: "2026 · 8월 첫째 주",
    published: "2026-08-07",
    headline: "이번 주말과 다음 주, 지금 챙겨볼 서울 전시 3곳",
    picks: [
      {
        tag: "다음 주 수요일 종료 · 무료",
        venue: "서울교육대학교 샘미술관",
        title: "《이불 안과 밖에서》",
        description: "불안을 없애야 할 감정으로 보지 않고, 함께 살아갈 자신만의 태도를 묻는 작은 전시입니다. 주말에는 문을 열지 않으니 다음 주 월–수에 방문하세요.",
        startDate: "2026-07-13",
        endDate: "2026-08-12",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-005/within-beyond.jpg",
          alt: "이불 안과 밖에서 전시 공식 포스터"
        },
        url: "https://m.snue.ac.kr/snue/na/ntt/selectNttInfo.do?bbsId=1082&mi=1309&nttSn=54260"
      },
      {
        tag: "다음 주 토요일 종료 · 무료",
        venue: "용산문화재단 1층 팝업홀",
        title: "《Nature in the City》",
        description: "버려진 화장품 공병이 빛의 모듈로 다시 태어나 초록빛 들판을 만듭니다. 지름 2m의 인공 태양과 함께 도시 속 자연을 새롭게 느껴보세요.",
        startDate: "2026-07-22",
        endDate: "2026-08-15",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-005/nature-city.jpg",
          alt: "Nature in the City 전시 공식 포스터"
        },
        url: "https://yongsanculture.or.kr/site/main/performance/EXHIBITION/view/219"
      },
      {
        tag: "새로 개막 · 약 100점",
        venue: "국립현대미술관 서울",
        title: "《올해의 작가상 2026》",
        description: "이해민선, 이정우, 전현선, 홍진훤. 네 작가가 서로 다른 매체로 지금의 세계에 질문을 던집니다. 가장 오래 머물게 되는 한 사람의 방부터 찾아보세요.",
        startDate: "2026-07-24",
        endDate: "2026-12-06",
        price: "관람료 2,000원",
        image: {
          src: "/assets/exhibitions/weekly-005/kap2026.jpg",
          alt: "올해의 작가상 2026 전시 공식 포스터"
        },
        url: "https://www.mmca.go.kr/exhibitions/exhibitionsDetail.do?exhFlag=2&exhId=202512310002018"
      }
    ]
  },
  {
    number: "004",
    label: "2026 · 7월 다섯째 주",
    published: "2026-07-31",
    headline: "놓치기 전에 볼 서울 전시 3곳",
    picks: [
      {
        tag: "이번 주말이 마지막 · 무료",
        venue: "서울공예박물관",
        title: "《색유만개: 권순형 기증특별전시》",
        description: "한국 현대도예의 선구자 권순형이 60여 년 동안 이어온 색과 유약의 실험. 아름다운 색채로 만든 추상과, 그 뒤의 집요한 작업 태도를 함께 봅니다.",
        startDate: "2026-05-12",
        endDate: "2026-08-02",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-004/saekyumangae.jpg",
          alt: "색유만개 권순형 기증특별전시 공식 포스터"
        },
        url: "https://craftmuseum.seoul.go.kr/exhibit/plan/view/185"
      },
      {
        tag: "작지만 오래 남는 전시 · 무료",
        venue: "서리풀청년아트갤러리",
        title: "《궤도: 축적된 시간의 교차》",
        description: "서로 다른 기억과 감각을 가진 청년작가들의 작업이 한 공간에서 교차합니다. 예술의전당 앞 지하보도에서 우연히 발견하는 전시라는 점도 매력적이에요.",
        startDate: "2026-07-23",
        endDate: "2026-08-07",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-004/orbit.jpg",
          alt: "궤도 축적된 시간의 교차 전시 공식 포스터"
        },
        url: "https://www.culture.go.kr/localperform/amateur/perform/view.do?menuNo=400013&pblprfrSn=2480"
      },
      {
        tag: "공간까지 함께 보고 싶다면 · 무료",
        venue: "문화역서울284",
        title: "《서울역 2026: 다시 뛰는 심장》",
        description: "옛 서울역 전관을 걸으며 철도의 과거와 미래, 이동과 기다림의 기억을 만납니다. 익숙한 장소와 큰 공간 덕분에 전시가 처음이어도 부담이 적어요.",
        startDate: "2026-06-11",
        endDate: "2026-08-17",
        price: "관람료 무료",
        image: {
          src: "/assets/exhibitions/weekly-004/seoul-station-2026.jpg",
          alt: "서울역 2026 다시 뛰는 심장 전시 공식 포스터"
        },
        url: "https://www.seoul284.org/program/view/category/319/state/2/menu/328?idx=372"
      }
    ]
  },
  {
    number: "003",
    label: "2026 · 7월 넷째 주",
    published: "2026-07-24",
    headline: "이번 주가 마지막인 서울 전시 3곳",
    picks: [
      {
        tag: "이번 주가 마지막 · 무료",
        venue: "서울시립 미술아카이브",
        title: "《알렉사에게》",
        description: "AI가 대신 답해주는 시대에, 우리는 정보를 어떻게 찾고 믿게 될까요. 영상·사진·설치·아카이브를 오가며 그 질문을 다시 꺼내는 전시.",
        startDate: "2026-03-26",
        endDate: "2026-07-26",
        price: "관람료 무료",
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1513028"
      },
      {
        tag: "새 미술관이 궁금하면 · 무료",
        venue: "서울시립 서서울미술관",
        title: "《서서울의 투명한 |청소년| 기계》",
        description: "청소년을 인간과 기계가 교차하는 인터페이스로 바라봅니다. 뉴미디어 작품과 참여형 공간을 함께 경험할 수 있는 개관 특별전.",
        startDate: "2026-05-14",
        endDate: "2026-07-26",
        price: "관람료 무료",
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1528398"
      },
      {
        tag: "공예가 낯설다면 · 무료",
        venue: "서울공예박물관",
        title: "《더 하이브리드》",
        description: "프랑스로 건너간 우리 공예품에서 전통과 근대, 동양과 서양이 섞인 흔적을 찾습니다. 회화 말고 다른 전시가 보고 싶을 때 좋은 선택.",
        startDate: "2026-04-28",
        endDate: "2026-07-26",
        price: "관람료 무료",
        url: "https://craftmuseum.seoul.go.kr/exhibit/plan/view/180"
      }
    ]
  },
  {
    number: "002",
    label: "2026 · 7월 셋째 주",
    published: "2026-07-17",
    headline: "이번 주 서울에서 갈 만한 전시 3곳",
    picks: [
      {
        tag: "이번 주 신규 · 무료",
        venue: "서울시립 사진미술관",
        title: "《마틴 파: We Are Martin Parr》",
        description: "관광엽서처럼 촌스럽고 웃긴 사진 500여 점. \"이게 예술이야?\" 싶은 순간, 그게 정확히 핵심이에요. 아시아 첫 회고전인데 심지어 공짜.",
        startDate: "2026-05-29",
        endDate: "2026-10-18",
        price: "관람료 무료",
        url: "https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1553791"
      },
      {
        tag: "센 거 좋아하면",
        venue: "예술의전당 한가람미술관",
        title: "《고야: 이성이 잠들 때, 괴물이 깨어난다》",
        description: "예쁜 그림에 질렸다면 여기. 판화 〈카프리초스〉 80점 국내 첫 공개. 제목부터 저희만큼 삐딱해서 마음에 들어요.",
        startDate: "2026-05-21",
        endDate: "2026-09-30",
        price: "성인 2만원",
        url: "https://www.sac.or.kr/site/main/show/show_view?SN=78392"
      },
      {
        tag: "미술관 무서운 사람용",
        venue: "예술의전당 한가람디자인미술관",
        title: "《페르난도 보테로: 형태의 미학》",
        description: "왜 다 통통하게 그렸냐고요? 그게 보테로예요. 유화·조각 112점, 아무 지식 없이 봐도 웃게 돼요. 8월 말이면 끝나니 서두르길.",
        startDate: "2026-04-29",
        endDate: "2026-08-30",
        price: "성인 2.3만원",
        url: "https://www.sac.or.kr/site/main/show/show_view?SN=76470"
      }
    ]
  },
  {
    number: "001",
    label: "2026 · 7월 둘째 주",
    published: "2026-07-10",
    headline: "이번 주 서울 전시 3곳",
    picks: [
      {
        tag: "진행 중",
        venue: "국립현대미술관 서울",
        title: "《이것은 개념미술이 (아니)다》",
        description: "'개념미술'에 벌써 뒤로가기 눌렀죠? 제목부터 '아니다'래요. 90년대 한국 미술의 삐딱한 배짱만 구경해도 충분해요.",
        startDate: "2026-04-24",
        endDate: "2026-10-11",
        price: "국립현대미술관 서울",
        url: "https://www.mmca.go.kr/exhibitions/progressList.do"
      },
      {
        tag: "진행 중",
        venue: "예술의전당 한가람미술관",
        title: "브라이언 와일드스미스 전",
        description: "그림책 작가 45년치를 한자리에. 미술관 처음이라 쫄린다면 여기부터. 색이 예뻐서 아무 생각 없이 봐도 본전은 뽑아요.",
        startDate: "2026-06-20",
        endDate: "2026-10-16",
        price: "한가람미술관",
        url: "https://www.sac.or.kr/site/main/program/schedule"
      },
      {
        tag: "마감",
        venue: "서울시립 북서울미술관",
        title: "《글짓, 쓰는 예술》",
        description: "시·가사·극본이 전부 '작품'이 됐던 전시. 아쉽게도 문 닫았어요. 다음엔 놓치지 마세요.",
        startDate: "2026-03-18",
        endDate: "2026-07-12",
        price: "무료",
        url: "https://sema.seoul.go.kr/kr/whatson/landing"
      }
    ]
  }
];

episodes.push(episode14);
dailyEpisodes.push(daily04);
weeklyIssues.unshift(weekly013);
episodes.push(episode15);
dailyEpisodes.push(daily05);
weeklyIssues.unshift(weekly014);
episodes.push(episode16);
dailyEpisodes.push(daily06);
weeklyIssues.unshift(weekly015);
episodes.push(episode17);
dailyEpisodes.push(daily07);
weeklyIssues.unshift(weekly016);

episodes.push(episode18);
dailyEpisodes.push(daily08);
weeklyIssues.unshift(weekly017);

episodes.push(episode19);
dailyEpisodes.push(daily09);
weeklyIssues.unshift(weekly018);

episodes.push(episode20);
dailyEpisodes.push(daily10);
weeklyIssues.unshift(weekly019);

episodes.push(episode21);
dailyEpisodes.push(daily11);
weeklyIssues.unshift(weekly020);

episodes.push(episode22);
dailyEpisodes.push(daily12);
weeklyIssues.unshift(weekly021);

episodes.push(episode23);
dailyEpisodes.push(daily13);
weeklyIssues.unshift(weekly022);

episodes.push(episode24);
dailyEpisodes.push(daily14);
weeklyIssues.unshift(weekly023);

episodes.push(episode25);
dailyEpisodes.push(daily15);
weeklyIssues.unshift(weekly024);

episodes.push(episode26);
dailyEpisodes.push(daily16);
weeklyIssues.unshift(weekly025);
