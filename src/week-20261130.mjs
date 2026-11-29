const seuratSource = 'https://archive.artic.edu/seurat/seurat_themes.html';
const seuratFile = 'https://commons.wikimedia.org/wiki/File:Georges_Seurat_-_A_Sunday_on_La_Grande_Jatte_--_1884_-_Google_Art_Project.jpg';
const homerSource = 'https://www.metmuseum.org/art/collection/search/11140';
const seurat = '/assets/artworks/seurat-grande-jatte-whole.jpg';
const homer = '/assets/daily/12-whole.jpg';
const seuratAlt = '강변 공원에서 휴일을 보내는 사람들. 그림의 네 변을 가느다란 색점 띠가 둘러싼다.';
const homerAlt = '붉은 학교 건물 앞 풀밭에서 맨발 아이들이 손을 잡고 달린다. 왼쪽 두 아이는 대열에서 떨어져 있다.';
const seuratCredit = '조르주 쇠라, 〈그랑드 자트섬의 일요일 오후〉, 1884–86, 가장자리 1888/89. 시카고미술관, Helen Birch Bartlett Memorial Collection, 1926.224. 도판 Google Arts & Culture / Wikimedia Commons, Public Domain Mark 1.0.';

export const episode = {
  id: 'ep22',
  number: '22',
  artistKey: 'SEURAT',
  artist: '조르주 쇠라',
  movement: '신인상주의',
  published: '2026.11',
  publishedDate: '2026-11-30',
  minutes: 3,
  title: '이 그림 가장자리에도 점이 찍혀 있습니다',
  titleHtml: '이 그림 가장자리에도<br>점이 찍혀 있습니다',
  summary: '쇠라가 처음 공개한 뒤 더한 색점 띠를 따라, 강변 풍경의 네 면을 한 바퀴 돌아봅니다.',
  lede: '사람들과 양산을 보다가 그림의 맨 끝까지 눈을 옮겨보세요. 붉고 푸른 점이 섞인 가느다란 띠가 화면을 둘러싸고 있습니다. 쇠라는 그림을 처음 공개한 뒤 이 띠를 더했습니다.',
  seoDescription: '조르주 쇠라 〈그랑드 자트섬의 일요일 오후〉의 위쪽과 아래쪽에 남아 있는 색점 띠를 비교합니다.',
  ogDescription: '점묘화의 점은 화면 가운데에만 있지 않습니다. 쇠라가 나중에 그린 가장자리를 따라가 봅니다.',
  newsletterConversion: true,
  instagramPublished: false,
  instagramUrl: 'https://instagram.com/crackers.kr',
  image: { src: seurat, cardSrc: seurat, fit: 'contain', width: 1600, height: 1065, alt: seuratAlt, caption: seuratCredit },
  blocks: [
    { type: 'heading', text: '1886년 처음 전시된 그림' },
    { type: 'paragraph', html: '1886년 인상주의 전시에서 처음 공개된 그림입니다. 지금 보이는 색점 띠는 그 뒤인 1888년 또는 1889년에 더해졌습니다. 현재의 전체 도판에서 띠는 색칠된 화면의 일부입니다.' },
    { type: 'heading', text: '수풀 위의 붉고 푸른 점' },
    { type: 'figure', src: '/assets/artworks/seurat-grande-jatte-top.jpg', alt: '짙은 나뭇잎 위 가장자리에서 붉고 푸른 점이 섞여 줄을 이룬다.', caption: '위쪽 가장자리 · 작품 일부 · 시카고미술관 1926.224 · Google Arts & Culture / Wikimedia Commons', maxWidth: 720 },
    { type: 'paragraph', html: '붉은 양산 근처에서 위쪽 끝으로 올라가 보세요. 나뭇잎과 빈틈 사이에 점이 섞여 있는 풍경과, 화면 끝을 일정한 폭으로 둘러싼 점들이 만납니다.' },
    { type: 'heading', text: '잔디 아래까지 이어지는 띠' },
    { type: 'figure', src: '/assets/artworks/seurat-grande-jatte-bottom.jpg', alt: '짙은 잔디와 누운 사람의 몸 아래로 가느다란 색점의 띠가 이어진다.', caption: '아래쪽 가장자리 · 작품 일부 · 시카고미술관 1926.224 · Google Arts & Culture / Wikimedia Commons', maxWidth: 720 },
    { type: 'paragraph', html: '잔디 아래에서도 점들이 이어집니다. 이제 전체 도판으로 돌아가 네 면을 한 바퀴 돌려 보세요. 어느 지점에서 풍경의 색과 띠의 색이 가장 비슷해 보이나요?' },
  ],
  usebox: '위쪽 수풀과 아래쪽 잔디에서 색점 띠를 각각 찾은 뒤, 그림 전체로 돌아가세요.',
  sources: [seuratSource, 'https://www.artic.edu/artworks/27992/a-sunday-on-la-grande-jatte-1884', seuratFile],
};

export const daily = {
  id: 'daily12',
  number: '12',
  title: '아이들은 어디에서 손을 놓쳤을까요?',
  titleHtml: '아이들은 어디에서<br>손을 놓쳤을까요?',
  artist: '윈슬로 호머',
  work: '〈Snap the Whip〉, 1872',
  publishedDate: '2026-11-30',
  newsletterConversion: true,
  summary: '맞잡은 손을 따라가다 대열이 끊긴 자리를 찾아봅니다. 아이들의 맨발을 보면 달리는 방향도 보이기 시작해요.',
  image: { src: '/assets/daily/12-hands.jpg', alt: '하얀 소매와 검은 소매 사이에서 두 아이가 손을 맞잡고 있다.' },
  credit: '윈슬로 호머, 〈Snap the Whip〉, 1872. The Metropolitan Museum of Art, Gift of Christian A. Zabriskie, 1950 (50.41). Public Domain.',
  sourceNote: '메트로폴리탄 미술관이 소장한 50.41의 도판입니다. 부분 이미지는 이 도판에서 잘랐고 전체 도판은 작품 바깥 촬영 여백을 정리했습니다.',
  blocks: [
    { type: 'heading', text: '맞잡은 손에서 시작해요' },
    { type: 'figure', src: '/assets/daily/12-hands.jpg', alt: '하얀 소매와 어두운 소매 사이에서 두 아이가 손을 맞잡고 있다.', caption: '작품 일부 · 화면 가운데 · 메트로폴리탄 미술관 50.41', maxWidth: 710 },
    { type: 'paragraph', html: '맨발로 뛰는 아이들 가운데 하얀 소매와 어두운 소매가 만나는 곳을 보세요. 두 사람이 잡은 손에서 시작해 왼쪽으로 한 사람씩 따라가 봅니다.' },
    { type: 'heading', text: '왼쪽 끝에서 손이 풀려요' },
    { type: 'figure', src: '/assets/daily/12-gap.jpg', alt: '몸을 낮춘 아이와 손을 잡고 달리는 아이들 사이로 빈틈이 보인다.', caption: '작품 일부 · 화면 왼쪽 · 메트로폴리탄 미술관 50.41', maxWidth: 680 },
    { type: 'paragraph', html: '왼쪽에서는 달리는 아이들 사이에 풀이 보일 만큼 간격이 벌어집니다. 몸을 낮춘 아이와 그 뒤 아이의 팔이 각각 어디를 향하는지 보세요.' },
    { type: 'heading', text: '어느 발이 땅을 딛고 있나요?' },
    { type: 'figure', src: '/assets/daily/12-feet.jpg', alt: '풀에 닿을 듯한 맨발과 무릎을 굽혀 들어 올린 맨발이 보인다.', caption: '작품 일부 · 달리는 아이들의 발 · 메트로폴리탄 미술관 50.41', maxWidth: 750 },
    { type: 'paragraph', html: '발을 디딘 아이와 들어 올린 아이를 골라 보세요. 맞잡은 손만 봤을 때는 놓쳤던 몸의 방향이 보이나요?' },
    { type: 'heading', text: '그림 전체에서 달리는 방향 살피기' },
    { type: 'figure', src: homer, alt: homerAlt, caption: '원작 전체 · 윈슬로 호머, 〈Snap the Whip〉, 1872 · 메트로폴리탄 미술관 50.41', maxWidth: 850 },
    { type: 'paragraph', html: '붉은 학교와 풀밭이 들어오는 전체 화면으로 돌아갑니다. 처음 찾은 손과 풀려 버린 왼쪽 끝을 한눈에 보면, 대열이 어느 쪽으로 움직였을지 떠올려 볼 수 있어요.' },
  ],
  sources: [{ label: '메트로폴리탄 미술관 · 〈Snap the Whip〉과 공개 영역 도판', url: homerSource }],
};

export const weekly = {
  number: '021',
  label: '2026 · 11월 30일',
  published: '2026-11-30',
  headline: '그릇의 꽃잎, 머리 위 숲, 목소리에 반응하는 풍선',
  refreshLabel: '북촌의 도자에서 한남동의 공중 조각으로, 옛 서울역의 설치 작품까지 살펴봅니다.',
  note: '11월 30일–12월 6일 관람 기준. 12/5(토)는 세 곳, 12/6(일)은 CN갤러리와 문화역서울284에서 관람할 수 있습니다. 공식 안내 11/30 확인.',
  picks: [
    {
      tag: '그릇의 꽃잎',
      venue: 'CN갤러리 · 종로구 북촌로5길 56-7',
      title: '이성용 개인전 《화 花 Flower》',
      description: '꽃의 선과 면을 옮긴 ‘꽃결’ 식기를 위에서 한 번, 옆에서 한 번 보세요. 물결처럼 굽은 그릇 가장자리에서 어떤 꽃잎이 떠오르나요?',
      startDate: '2026-11-25', endDate: '2026-12-06',
      hours: '화–일 10:00–18:00 · 월요일 휴관',
      price: '무료 · 02-739-6406',
      image: { src: "/assets/exhibitions/weekly-021/cn-flower-poster.jpg", width: 1080, height: 1440, alt: "이성용 개인전 《화 花 Flower》 공식 포스터. 곡선이 있는 식기와 전시 일정이 보인다.", caption: "공식 포스터 · CN갤러리 / 문화포털" },
      url: 'https://culture.go.kr/portal/cltInfo/oneCltInfo/oneCltInfoView.do?menuNo=200010&pblprfrSn=409209',
    },
    {
      tag: '머리 위 숲',
      venue: '갤러리바톤 · 용산구 이태원로 223-9',
      title: '유이치 히라코 개인전 《POSTFOREST》',
      description: '크기와 형태가 다른 조각이 여러 높이에 걸려 있어요. 바닥 가까이 내려온 형태를 먼저 고른 뒤, 몇 걸음 옮겨 머리 위에서 다른 형태를 찾아보세요.',
      startDate: '2026-10-22', endDate: '2026-12-05',
      hours: '화–토 10:00–18:00 · 일·월 휴관',
      price: '관람료·개인 예약 별도 표기 없음 · 02-597-5701',
      image: { src: "/assets/exhibitions/weekly-021/postforest-poster.jpg", width: 1050, height: 1575, alt: "유이치 히라코 개인전 《POSTFOREST》 공식 포스터.", caption: "공식 포스터 · 갤러리바톤 / 문화체육관광부" },
      contextImage: { src: "/assets/exhibitions/weekly-021/postforest-installation.jpg", width: 1150, height: 863, alt: "흰 벽 앞 여러 높이에 나무, 집, 자동차를 닮은 조각이 매달려 있다.", caption: "〈Noland 02〉 설치 전경 · 갤러리바톤" },
      url: 'https://gallerybaton.com/exhibitions/130-yuichi-hirako-postforest/',
    },
    {
      tag: '목소리에 반응하는 풍선',
      venue: '문화역서울284 · 중구 통일로 1',
      title: '언폴드엑스 2026 《리얼리티 체크》',
      description: '예술감독이 소개한 입구 쪽 〈온 에어〉에서는 풍선이 관객의 목소리에 반응합니다. 어떤 변화가 생기는지 살펴보고, 참여 방식은 현장 안내를 따라 주세요.',
      startDate: '2026-11-26', endDate: '2026-12-09',
      hours: '매일 11:00–19:00 · 18:30 입장 마감',
      price: '무료 · 전시 문의 010-7164-8791',
      image: { src: "/assets/exhibitions/weekly-021/reality-check-poster.jpg", width: 603, height: 855, alt: "언폴드엑스 2026 《리얼리티 체크》 공식 포스터.", caption: "공식 포스터 · 서울문화재단" },
      contextImage: { src: "/assets/exhibitions/weekly-021/on-air-paris-2025.jpg", width: 1150, height: 767, alt: "어두운 전시 공간에서 관객이 조명과 풍선이 달린 장치 주변에 서 있다.", caption: "〈On Air〉 2025 파리 네모 비엔날레 설치 참고 사진 · 촬영 Quentin Chevrier", creditUrl: "https://petervanhaaften.net/works/onair/" },
      url: 'https://www.seoul284.org/program/view/category/319/state/5/menu/328?idx=379',
    },
  ],
};
