const nga = 'https://www.nga.gov/artworks/46-annunciation';
const ngaStory = 'https://www.nga.gov/stories/articles/stories-and-symbols-jan-van-eycks-annunciation';
const cassatt = 'https://www.nga.gov/artworks/168826-letter';
const palace = 'https://gogung.go.kr/gogung/bbs/BMSR00002/view.do?boardId=7019&menuNo=800040';
const archive = 'https://16akaiv.com/exhibitions/according-to';
const paris = 'https://www.mmca.go.kr/exhibitions/exhibitionsDetail.do?exhFlag=2&exhId=202601120002030';
const seongbuk = 'https://www.sbartweek.com/exhibitions/special-exhibition/1';
const seongbukImages = 'https://www.sbartweek.com/media/images/';
const seongbukRelease = 'https://www.newswire.co.kr/newsRead.php?no=1044621';

const panelCredit = '얀 반 에이크, 〈수태고지〉, 약 1434–36. National Gallery of Art, Washington, Andrew W. Mellon Collection, 1937.1.39 · Public Domain.';
const letterCredit = '메리 카사트, 〈편지〉, 1890–91. National Gallery of Art, Washington, Corcoran Collection (Museum Purchase through a gift of Josephine Boardman Crane, 1956), 2014.136.198 · Public Domain.';

export const episode = {
  id: 'ep24',
  number: '24',
  artistKey: 'VAN EYCK',
  artist: '얀 반 에이크',
  movement: '북유럽 르네상스',
  published: '2026.12',
  publishedDate: '2026-12-14',
  minutes: 3,
  title: '왜 이 대답만 거꾸로 쓰였을까요?',
  titleHtml: '왜 이 대답만<br>거꾸로 쓰였을까요?',
  summary: '천사의 인사와 마리아의 대답이 같은 방향으로 적혀 있지 않아요. 두 사람 사이 금빛 글씨부터 봅니다.',
  lede: '높은 교회 안에서 천사 가브리엘과 마리아가 마주합니다. 왼쪽의 천사가 인사하고 오른쪽의 마리아가 답해요. 두 사람이 주고받은 말이 금빛 글자로 그림 속에 적혀 있습니다.',
  seoDescription: '얀 반 에이크 〈수태고지〉에서 천사의 인사와 거꾸로 놓인 마리아의 대답을 확대해 봅니다.',
  newsletterConversion: true,
  instagramPublished: false,
  instagramUrl: 'https://instagram.com/crackers.kr',
  image: { src: '/assets/artworks/van-eyck-annunciation.jpg', cardSrc: '/assets/artworks/van-eyck-annunciation-words.jpg', width: 834, height: 2200, fit: 'contain', alt: '높은 교회 안의 천사와 마리아. 두 사람 사이에 금빛 글씨가 놓여 있다.', caption: panelCredit },
  blocks: [
    { type: 'heading', text: '두 사람 사이, 두 줄의 글씨' },
    { type: 'figure', src: '/assets/artworks/van-eyck-annunciation-words.jpg', alt: '가브리엘 오른쪽의 인사와 마리아 쪽의 거꾸로 된 대답이 함께 보인다.', caption: '천사의 인사와 마리아의 대답 · 작품 일부 · NGA 1937.1.39', maxWidth: 770 },
    { type: 'paragraph', html: '천사 얼굴 옆의 금빛 글씨부터 보세요. 가브리엘이 인사를 건네고 마리아에게 아이를 낳을 것이라고 알리는 장면입니다. 오른쪽으로 눈을 옮기면 마리아 쪽에도 글씨가 있어요. 확대 화면에서 두 줄의 방향을 비교해보세요. 마리아의 대답은 거꾸로 적혀 있습니다.' },
    { type: 'heading', text: '이 대답은 누가 읽게 될까요?' },
    { type: 'figure', src: '/assets/artworks/van-eyck-annunciation-mary.jpg', alt: '마리아의 얼굴 위로 이어지는 교회의 높은 창과 벽.', caption: '마리아와 교회 창 · 작품 일부 · NGA 1937.1.39', maxWidth: 500 },
    { type: 'paragraph', html: '워싱턴 내셔널 갤러리는 위에서 읽히도록 마리아의 대답을 뒤집어 그렸다고 설명합니다. 그림을 다시 올려다보면 마리아 위로 높은 창과 벽이 이어져요. 같은 자리에 서서 두 줄을 읽다가, 한 줄이 어디를 향하는지 다시 살펴보세요.' },
  ],
  usebox: '천사 쪽 인사말부터 찾고, 마리아 쪽 금빛 글씨와 방향을 비교해보세요.',
  sources: [nga, ngaStory],
};

export const daily = {
  id: 'daily14',
  number: '14',
  title: '편지 봉투가 왜 입 가까이에 있을까요?',
  titleHtml: '편지 봉투가 왜<br>입 가까이에 있을까요?',
  artist: '메리 카사트',
  work: '〈편지〉, 1890–91',
  publishedDate: '2026-12-14',
  newsletterConversion: true,
  summary: '두 손 사이의 봉투를 본 뒤, 파란 책상 위 흰 종이로 시선을 옮겨봅니다.',
  image: { src: '/assets/daily/14-envelope.jpg', alt: '여성이 두 손에 흰 봉투를 들고 열린 덮개를 입술 가까이에 댄다.' },
  credit: letterCredit,
  sourceNote: '워싱턴 내셔널 갤러리 소장품 2014.136.198의 공개 도판에서 전체와 부분을 사용했습니다.',
  blocks: [
    { type: 'heading', text: '두 손 사이에 봉투가 있어요' },
    { type: 'figure', src: '/assets/daily/14-envelope.jpg', alt: '파란 옷을 입은 인물이 흰 봉투를 두 손으로 들고 있다.', caption: '두 손이 든 봉투 · 작품 일부 · NGA 2014.136.198', maxWidth: 710 },
    { type: 'paragraph', html: '책상 앞에 앉은 사람의 두 손을 보세요. 흰 봉투의 덮개가 입술 가까이에 있습니다.' },
    { type: 'heading', text: '파란 책상 위에 놓인 흰 종이' },
    { type: 'figure', src: '/assets/daily/14-desk.jpg', alt: '파란 책상 위에 흰 종이가 비스듬히 놓여 있다.', caption: '책상 위 흰 종이 · 작품 일부 · NGA 2014.136.198', maxWidth: 710 },
    { type: 'paragraph', html: '봉투에서 시선을 조금 내리면 파란 책상이 보여요. 그 위에 흰 종이 한 장이 비스듬히 놓여 있습니다.' },
    { type: 'heading', text: '봉투를 닫기 직전' },
    { type: 'figure', src: '/assets/daily/14-seal.jpg', alt: '봉투 양옆을 잡은 손가락과 입술 가까이 놓인 덮개 끝의 세부.', caption: '열린 덮개와 손 · 작품 일부 · NGA 2014.136.198', maxWidth: 710 },
    { type: 'paragraph', html: '소장처는 여성이 열린 덮개를 입에 대는 장면으로 설명합니다. 덮개 끝과 봉투의 양옆을 잡은 손가락을 다시 보세요.' },
    { type: 'heading', text: '전체 그림에서 다시 찾아보세요' },
    { type: 'figure', src: '/assets/daily/14-whole.jpg', alt: '꽃무늬 벽지 앞 인물과 파란 책상, 봉투가 종이 여백과 함께 보이는 판화 전체.', caption: '원작 전체 · 메리 카사트 〈편지〉 · NGA 2014.136.198', maxWidth: 680 },
    { type: 'paragraph', html: '봉투와 책상 위 흰 종이를 함께 찾아보세요. 처음 그림을 봤을 때 어떤 곳이 먼저 보였나요?' },
  ],
  sources: [{ label: '워싱턴 내셔널 갤러리 · 〈편지〉', url: cassatt }],
};

export const weekly = {
  number: '023',
  label: '2026 · 12월 14일–20일',
  published: '2026-12-14',
  headline: '월요일부터, 이번 주 전시 세 곳',
  refreshLabel: '경복궁의 유묵에서 충무로의 두 가지 해설, 덕수궁의 파리 회화까지. 갈 수 있는 날부터 골라보세요.',
  note: '12월 14일 공식 안내 확인. 17일 덕수궁관 일반 입장과 16아카이브 2층 이동은 방문 전 확인해 주세요.',
  schedule: [
    '12/14 월 · 국립고궁박물관',
    '12/15 화 · 국립고궁박물관',
    '12/16 수 · 국립고궁박물관, 16아카이브',
    '12/17 목 · 고궁박물관, 16아카이브, 덕수궁관 전시 개막. 덕수궁관 일반 입장 시간은 방문 전 확인.',
    '12/18 금 · 세 곳 모두',
    '12/19 토 · 세 곳 모두. 고궁박물관과 덕수궁관은 21:00까지. 고궁박물관 20:30, 덕수궁 대한문 20:00 입장 마감.',
    '12/20 일 · 세 곳 모두',
  ],
  picks: [
    {
      tag: '월요일도 관람 · 무료',
      venue: '국립고궁박물관 · 종로구 효자로 12, 2층 기획전시실Ⅱ',
      title: '《독대: 안중근이 남긴 여덟 글자》',
      description: '여덟 글자를 본 뒤 왼쪽으로 눈을 옮겨보세요. 날짜와 장소가 적혀 있고 그 아래에 손도장이 남아 있어요.',
      startDate: '2026-10-27', endDate: '2026-12-27',
      hours: '월–금·일 09:30–17:30(입장 17:00까지) · 토 09:30–21:00(입장 20:30까지) · 매월 마지막 월요일 휴관',
      price: '무료 · 02-3701-7500',
      image: { src: 'https://www.gogung.go.kr/upload/cheditor/attach/20261026094839_kzofqmlm.jpg', width: 800, height: 1201, alt: '어두운 바탕 위로 한 줄기 빛이 비치는 독대 공식 포스터.', caption: '공식 포스터 · 국립고궁박물관' },
      url: palace,
    },
    {
      tag: '수–일 관람 · 무료',
      venue: '16아카이브 · 중구 퇴계로45길 31-15, 2층',
      title: '《사실의 말투 According to》',
      description: '작품 하나를 먼저 본 뒤 도록에서 작가의 설명과 동료 작가의 해석을 차례로 읽어보세요. 작품에서 처음과 다르게 보이는 곳이 있나요? 2층 이동 편의는 방문 전 공간에 문의해 주세요.',
      startDate: '2026-12-09', endDate: '2026-12-27',
      hours: '수–일 12:00–19:00 · 월·화 휴관',
      price: '무료',
      image: { src: 'https://framerusercontent.com/images/RAVJPKj52HaYptzjZnCaqWGzr0.png?height=3508&width=2481', width: 2481, height: 3508, alt: '회색으로 흐릿하게 겹친 형태 위에 한글과 영어 제목이 놓인 사실의 말투 공식 포스터.', caption: '공식 포스터 · 16아카이브' },
      url: archive,
    },
    {
      tag: '12/17 목 개막',
      venue: '국립현대미술관 덕수궁 · 중구 세종대로 99, 1–4전시실',
      title: '《파리(巴里)의 이방인》',
      description: '박영선의 〈센강의 고서점〉과 김흥수의 〈얼굴 있는 정물〉을 찾아보세요. 같은 도시를 만난 두 작가에게 무엇이 먼저 보였을까요? 17일 일반 입장 시간은 미술관 공지를 확인해 주세요.',
      startDate: '2026-12-17', endDate: '2027-05-09',
      hours: '화·목·금·일 10:00–18:00 · 수·토 10:00–21:00 · 월 휴관 · 토 대한문 20:00 입장 마감',
      price: '전시 2,000원 · 궁 입장 1,000원 별도 · 수·토 18:00 이후 전시 무료(궁 입장 별도) · 02-2022-0600',
      image: { src: 'https://kr.ambafrance-culture.org/wp-content/uploads/2026/11/%ED%8C%8C%EB%A6%AC%EC%9D%98-%EC%9D%B4%EB%B0%A9%EC%9D%B8-%ED%8F%AC%EC%8A%A4%ED%84%B0-2-scaled.jpg', width: 1809, height: 2560, alt: '흰 바탕의 제목 아래 푸른색 풍경이 보이는 파리의 이방인 공식 포스터.', caption: '공식 포스터 · 국립현대미술관 / 주한 프랑스대사관 문화과' },
      url: paris,
    },
  ],
};

const original = (name, caption) => ({ url: seongbukImages + name + '.max-2400x2400.format-webp.webpquality-84.webp', caption });
export const dive = {
  id: 'deep-dive-06',
  number: '06',
  exhibition: '《서세옥·서도호: 어루만지다(撫)》',
  venue: '성북구립미술관',
  question: '집을 떠올릴 때 어느 부분부터 기억나나요?',
  summary: '서세옥의 먹선에서 시작해 서도호가 탁본과 실 드로잉으로 옮긴 성북동 한옥의 흔적을 봅니다.',
  cover: {
    src: 'https://www.sbartweek.com/media/images/row-01-poster.max-2400x2400.format-webp.webpquality-84.webp',
    alt: '전시 제목과 회갈색의 한옥 표면을 담은 어루만지다 공식 포스터.',
    caption: '공식 포스터 · 성북아트위크 / 성북구립미술관', creditUrl: seongbuk,
  },
  visit: {
    venue: '성북구립미술관 · 서울 성북구 성북로 134',
    startDate: '2026-10-20', endDate: '2026-12-20',
    hours: '화–일 10:00–18:00 · 월요일 휴관',
    price: '무료',
    contact: '입장 마감 문의 02-6925-5011',
    url: seongbuk,
  },
  scenes: [
    {
      heading: '두 사람이 함께 기억하는 집',
      text: '서세옥이 살며 작업했고 서도호가 자란 성북동 한옥이 이야기의 출발점입니다. 전시에서는 같은 집의 기억이 서로 다른 재료로 이어져요.',
      sources: [{ url: seongbukRelease, caption: '성북문화재단의 전시 소개' }],
    },
    {
      heading: '먹선의 시작과 끝을 보세요',
      text: '서세옥의 〈장생〉 앞에서 붓이 눌린 곳과 종이에서 떨어졌을 듯한 곳을 따라가 보세요. 선은 어느 부분에서 가늘어지나요?',
      sources: [original('row-01-image', '공식 도판 · 서세옥 〈장생〉, 1972 · 성북구립미술관 소장')],
    },
    {
      heading: '종이에 남은 집의 표면',
      text: '서도호는 한옥 담벼락의 문양과 정원의 석조물 같은 부분을 탁본했습니다. 돌의 윤곽이나 반복되는 문양이 어디에서 이어지다 끊기는지 찾아보세요.',
    },
    {
      heading: '실의 선으로 본 집',
      text: '이제 집을 묘사한 실 드로잉 앞에 서보세요. 탁본에 남은 흔적을 떠올리며 실이 만나는 곳과 선 사이에 비어 있는 곳을 비교해보세요. 전시를 나오고 나서도 어느 부분이 가장 오래 기억에 남나요?',
      sources: [original('row-01-image-0', '성북아트위크 공식 전시 이미지')],
    },
  ],
};
