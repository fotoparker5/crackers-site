const cleveland = 'https://www.clevelandart.org/art/1993.9';
const chicago = 'https://archive.artic.edu/500ways/artwork/20684';
const chicagoTechnique = 'https://publications.artic.edu/caillebotte/reader/paintingsanddrawings/section/574/p-574-31';
const gallery = 'https://www.arariogallery.com/ko/exhibitions/385-solo-exhibition/';
const galleryPress = 'https://www.arariogallery.com/usr/documents/exhibitions/press_release_url/385/web-arario-gallery-seoul-ahn-chang-hong-paradise_4-nov-26-dec-2026_press-release.pdf';
const durer = '/assets/artworks/durer-rhinoceros-whole.jpg';
const caillebotte = '/assets/daily/13-whole.jpg';
const durerCredit = '알브레히트 뒤러, 〈코뿔소〉, 1515. 클리블랜드미술관, John L. Severance Fund, 1993.9 · CC0.';
const caillebotteCredit = '귀스타브 카유보트, 〈파리 거리, 비 오는 날〉, 1877. 시카고미술관, Charles H. and Mary F. S. Worcester Collection, 1964.336 · Public Domain.';

export const episode = {
  id: 'ep23',
  number: '23',
  artistKey: 'DURER',
  artist: '알브레히트 뒤러',
  movement: '북유럽 르네상스',
  published: '2026.12',
  publishedDate: '2026-12-07',
  minutes: 3,
  title: '이 코뿔소의 어깨에는 왜 뿔이 하나 더 있을까요?',
  titleHtml: '이 코뿔소의 어깨에는<br>왜 뿔이 하나 더 있을까요?',
  summary: '코끝의 큰 뿔을 본 뒤 어깨 쪽으로 시선을 옮겨보세요. 실물을 보지 못했던 뒤러가 남긴 목판화입니다.',
  lede: '1515년, 인도코뿔소 한 마리가 리스본에 도착했습니다. 뉘른베르크에 있던 뒤러는 전해진 설명과 스케치를 바탕으로 코뿔소를 그렸어요. 완성된 목판화에는 코끝과 어깨에 각각 뿔이 하나씩 솟아 있습니다.',
  seoDescription: '알브레히트 뒤러의 1515년 목판화 〈코뿔소〉에서 작은 어깨 뿔과 갑옷 같은 몸통을 찾아봅니다.',
  ogDescription: '뒤러는 코뿔소를 직접 보지 못했습니다. 그가 남긴 목판화에서 두 뿔을 찾아봅니다.',
  newsletterConversion: true,
  instagramPublished: false,
  instagramUrl: 'https://instagram.com/crackers.kr',
  image: { src: durer, cardSrc: durer, fit: 'contain', width: 1600, height: 1268, alt: '오른쪽을 향한 코뿔소의 옆모습. 코끝과 어깨에 뿔이 하나씩 솟아 있다.', caption: durerCredit },
  blocks: [
    { type: 'heading', text: '코끝에서 어깨 위로' },
    { type: 'figure', src: '/assets/artworks/durer-rhinoceros-horns.jpg', alt: '코끝의 큰 뿔과 어깨 위에 작게 솟은 뿔이 함께 보인다.', caption: '두 뿔 · 작품 일부 · 클리블랜드미술관 1993.9 · CC0', maxWidth: 680 },
    { type: 'paragraph', html: '코끝의 뿔을 먼저 찾고, 귀 뒤에서 어깨 위로 시선을 옮겨보세요. 훨씬 작은 뿔이 하나 더 있습니다. 실제 인도코뿔소의 어깨에는 이런 뿔이 없어요. 당시 어떤 단계에서 이 부분이 더해졌는지는 알기 어렵습니다.' },
    { type: 'heading', text: '몸통을 가르는 선' },
    { type: 'figure', src: '/assets/artworks/durer-rhinoceros-body.jpg', alt: '굵은 선으로 나뉜 몸통의 표면에 작은 점과 둥근 무늬가 반복된다.', caption: '갑옷처럼 보이는 몸통 · 작품 일부 · 클리블랜드미술관 1993.9 · CC0', maxWidth: 730 },
    { type: 'paragraph', html: '몸통을 나누는 굵은 선과 판마다 달라지는 무늬를 따라가 보세요. 딱딱한 판을 한 장씩 이어 붙인 것처럼 보입니다. 그림 전체로 다시 돌아갔을 때도 처음과 같은 곳에 시선이 머무나요?' },
  ],
  usebox: '코끝의 큰 뿔과 어깨의 작은 뿔을 찾고, 몸통을 나누는 선까지 따라가 보세요.',
  sources: [cleveland, 'https://www.nga.gov/artworks/47903-rhinoceros', 'https://www.metmuseum.org/art/collection/search/356497'],
};

export const daily = {
  id: 'daily13',
  number: '13',
  title: '비가 왔다는 걸 발밑에서 찾아보세요',
  titleHtml: '비가 왔다는 걸<br>발밑에서 찾아보세요',
  artist: '귀스타브 카유보트',
  work: '〈파리 거리, 비 오는 날〉, 1877',
  publishedDate: '2026-12-07',
  newsletterConversion: true,
  summary: '가까운 돌의 밝은 면과 어두운 틈을 보고, 멀어질수록 노면이 어떻게 달라 보이는지 따라갑니다.',
  image: { src: '/assets/daily/13-street.jpg', alt: '우산을 쓴 사람들의 발 아래로 젖은 돌길이 이어진다.' },
  credit: caillebotteCredit,
  sourceNote: '시카고미술관 소장품 1964.336의 공개 도판에서 전체와 부분을 사용했습니다. 미술관 기술 자료에서도 젖은 돌바닥의 세부를 살펴볼 수 있습니다.',
  blocks: [
    { type: 'heading', text: '그림 왼쪽 아래, 돌 한 장' },
    { type: 'figure', src: '/assets/daily/13-near.jpg', alt: '밝은 회색 포석 사이로 어두운 줄눈이 엇갈려 이어진다.', caption: '가까운 포석 · 작품 일부 · 시카고미술관 1964.336', maxWidth: 850 },
    { type: 'paragraph', html: '그림 왼쪽 아래로 눈을 내려보세요. 가까운 돌은 밝은 면과 그 사이의 어두운 틈이 한 장씩 보입니다.' },
    { type: 'heading', text: '멀리서는 한 덩어리의 빛처럼' },
    { type: 'figure', src: '/assets/daily/13-far.jpg', alt: '우산 쓴 보행자 주변으로 옅게 빛나는 돌길. 멀리 갈수록 돌 사이 틈이 흐릿하다.', caption: '보행자 주변의 포석 · 작품 일부 · 시카고미술관 1964.336', maxWidth: 850 },
    { type: 'paragraph', html: '눈을 보행자 쪽으로 옮기면 돌 사이의 틈이 옅어집니다. 멀리 있는 길은 옅은 빛 한 면처럼 이어져 보여요.' },
    { type: 'heading', text: '돌 한 장씩 보이는 곳까지' },
    { type: 'figure', src: '/assets/daily/13-street.jpg', alt: '거리의 앞쪽 포석과 그 너머의 보행자를 한 화면에서 볼 수 있다.', caption: '앞쪽에서 먼 길까지 · 작품 일부 · 시카고미술관 1964.336', maxWidth: 850 },
    { type: 'paragraph', html: '앞쪽에서 먼 쪽으로 천천히 시선을 옮겨보세요. 어디부터 돌 하나하나를 구분하기 어려워지나요?' },
    { type: 'heading', text: '전체로 돌아가 보기' },
    { type: 'figure', src: caillebotte, alt: '넓은 교차로 왼쪽에 젖은 돌길, 오른쪽에 우산을 든 두 사람이 보인다.', caption: '원작 전체 · 귀스타브 카유보트 〈파리 거리, 비 오는 날〉 · 시카고미술관 1964.336', maxWidth: 860 },
    { type: 'paragraph', html: '비가 그친 뒤, 실제로 걷는 길에서도 발밑을 한 번 내려다보세요. 어디가 먼저 밝게 보이나요?' },
  ],
  sources: [
    { label: '시카고미술관 · 〈파리 거리, 비 오는 날〉', url: chicago },
    { label: '시카고미술관 기술 조사 · 젖은 포석 부분', url: chicagoTechnique },
  ],
};

export const weekly = {
  number: '022',
  label: '2026 · 12월 7일–13일',
  published: '2026-12-07',
  headline: '12월 둘째 주, 언제 전시 갈까요?',
  refreshLabel: '광화문 산수화부터 대학로 설치, 북서울 사운드 전시까지. 갈 수 있는 날부터 골라보세요.',
  note: '월요일 광화문, 화요일부터 대학로, 목요일부터 북서울. 금요일에는 광화문 22시, 북서울 21시까지. 12월 7일 공식 안내 확인.',
  schedule: [
    '12/7 월 · 광화문',
    '12/8 화–12/9 수 · 광화문, 대학로',
    '12/10 목 · 광화문, 대학로, 북서울 개막. 개막식 16:00, 퍼포먼스 16:40. 행사 전 일반 입장 시간은 미술관에 확인해 주세요.',
    '12/11 금 · 세 곳 모두. 광화문 22:00까지, 북서울 21:00까지(20:00 입장 마감).',
    '12/12 토–12/13 일 · 세 곳 모두. 광화문은 13일 종료, 대학로는 13일 작가 프로그램.',
  ],
  picks: [
    {
      tag: '월요일도 관람',
      venue: '교보아트스페이스 · 종로구 종로 1, 광화문점 지하 1층',
      title: '《동양화에 기운》',
      description: '유승호의 〈bzzz…〉 앞에서 먼저 산의 윤곽을 보고, 한 걸음 가까이 가보세요. 작게 반복되는 글자들이 모여 산처럼 보입니다.',
      startDate: '2026-11-03', endDate: '2026-12-13',
      hours: '매일 09:30–22:00',
      price: '무료 · 예약 불필요 · 1544-1900',
      image: { src: 'https://contents.kyobobook.co.kr/etc/culture/7407c0e6e28741c187ca4b13d8078cad.jpg', width: 4500, height: 5625, alt: '아이보리 바탕에 먹색 제목을 크게 적은 동양화에 기운 공식 포스터.', caption: '공식 포스터 · 교보아트스페이스' },
      contextImage: { src: 'https://contents.kyobobook.co.kr/pmtn/2026/general/261103_artspace/work_1.jpg', width: 580, height: 570, alt: '작은 먹 자국이 모여 능선과 바위를 이룬 유승호의 산수화.', caption: '유승호 〈bzzz…〉, 2006 · 교보아트스페이스' },
      url: 'https://store.kyobobook.co.kr/culture/art-space/877',
    },
    {
      tag: '화요일부터 관람',
      venue: 'NC문화재단 · 종로구 이화장길 100, 2층 Studio White',
      title: '신명준 《HOME&HOME》',
      description: '계단, 벽, 난간처럼 익숙한 구조를 다른 자리에 놓으면 어떤 역할로 보일까요? 12/13(일) 13:00–15:00 작가 프로그램이 있습니다. 토크·워크숍은 12/10(목) 18:00까지 선착순 20명 신청 안내가 있으며, 작가와 함께하는 관람은 현장 참여가 가능합니다.',
      startDate: '2026-12-05', endDate: '2026-12-17',
      hours: '화–일 10:00–19:00 · 월요일 휴관',
      price: '무료 · 070-8065-3837',
      image: { src: 'https://www.culture.go.kr/upload/ucms/oneCltInfo/2026/202611/ad2a5a379cfd47be90fd87195dcc22fb.png', width: 1203, height: 1696, alt: '푸른 계단과 얇은 난간이 보이는 HOME&HOME 공식 포스터.', caption: '공식 포스터 · NC문화재단 / 문화포털' },
      url: 'https://ncfoundation.or.kr/community/notice/6930',
    },
    {
      tag: '12/10 목요일 개막',
      venue: '서울시립 북서울미술관 · 노원구 동일로 1238, 전시실 1–4',
      title: '《사운드는 언제나 살아있다》',
      description: '전후 라디오 실험에서 오늘날의 사운드 설치와 퍼포먼스까지 이어지는 전시입니다. 전시장에 들어서면 가장 먼저 들리는 소리가 어디서 오는지 살펴보세요. 12/10 개막식 전 일반 입장 시간은 미술관에 확인해 주세요.',
      startDate: '2026-12-10', endDate: '2027-03-21',
      hours: '화–목 일반 10:00–20:00 · 금 10:00–21:00 · 12월 토·일 10:00–18:00 · 입장 종료 1시간 전 · 월요일 휴관',
      price: '무료 · 02-2124-5248/5249',
      image: { src: 'https://sema.seoul.go.kr/common/imgFileView?FILE_ID=1036448', width: 1000, height: 1250, alt: '검정 바탕에 붉은색과 청록색 글자를 배치한 사운드는 언제나 살아있다 공식 포스터.', caption: '공식 포스터 · 서울시립미술관' },
      url: 'https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1597141',
    },
  ],
};

const photo = (name, width, height, alt, label) => ({
  src: `/assets/deep-dives/paradise/${name}.jpg`,
  width, height, alt, caption: `${label} · ©안창홍. 작가 및 아라리오갤러리 제공`,
  creditUrl: galleryPress,
});

export const dive = {
  id: 'deep-dive-05',
  number: '05',
  exhibition: '안창홍 개인전 《지상낙원》',
  venue: '아라리오갤러리 서울',
  question: '3미터 얼굴에서 작은 초상까지',
  summary: '1층 무쇠 두상에서 3층의 사진과 물감, 4층의 작은 유화까지. 재료와 크기가 바뀔 때 얼굴이 어떻게 다가오는지 봅니다.',
  cover: photo('paradise-1f', 1300, 975, '흰 전시장 가운데 갈색 무쇠 두상이 서 있고 양쪽 벽에 손과 얼굴의 회화가 걸려 있다.', '《지상낙원》 1층 전경, 2026'),
  visit: {
    venue: '아라리오갤러리 서울 · 종로구 율곡로 85, 1·3·4층',
    startDate: '2026-11-04',
    endDate: '2026-12-26',
    hours: '화–토 11:00–18:00 · 일·월 휴관',
    price: '관람료·개인 예약은 갤러리 문의',
    contact: '02-541-5701',
    url: gallery,
  },
  scenes: [
    {
      heading: '안창홍은 어떤 얼굴을 그려왔을까요?',
      text: '1953년 밀양에서 태어난 안창홍은 한국 근현대사의 폭력과 비극 속에서 잊힌 개인을 회화와 조각으로 다뤄왔어요. 이번 전시에서는 같은 관심이 층마다 다른 재료와 크기로 이어집니다.',
      figures: [photo('ahn-portrait', 779, 696, '큰 그림 앞 낮은 의자에 앉아 있는 안창홍 작가.', '안창홍 작가 프로필')],
      sources: [{ url: 'https://www.arariogallery.com/ko/artists/117-ahn-chang-hong/', caption: '갤러리의 작가 소개' }],
    },
    {
      heading: '1층 · 포탄이 얼굴을 가르는 자리',
      text: '입구에서 높이 290cm의 무쇠 두상 〈눈먼 자들 – 전쟁〉을 마주합니다. 얼굴을 사선으로 가르는 포탄과 그 곁에 놓인 눈의 자리를 보세요.',
      figures: [photo('blindness-war', 433, 562, '무쇠로 만든 갈색 두상의 얼굴을 길쭉한 포탄이 대각선으로 가로지른다.', '〈눈먼 자들 – 전쟁〉, 2026')],
    },
    {
      heading: '1층 · 오래된 부조를 사진으로',
      text: '〈지상낙원 – 얼굴〉과 〈손〉은 초기 사진 기법인 다게레오타이프로 부조를 촬영하고, 캔버스에 확대 인화한 뒤 아크릴을 더한 작업입니다. 두 화면에서 표면의 자국이 어떻게 다르게 보이는지 살펴보세요.',
      figures: [
        photo('paradise-face-2', 960, 1200, '검은 배경의 얼굴 한쪽에서 가는 선이 방사형으로 퍼진다.', '〈지상낙원 – 얼굴’2〉, 2026 · 다게레오타이피스트 박성일'),
        photo('paradise-hand-reference', 951, 1200, '검은 바탕 위 손가락과 손바닥의 거친 표면이 보인다.', '〈지상낙원 – 손’1〉, 2026 · 다게레오타이피스트 박성일'),
      ],
    },
    {
      heading: '3층 · 사진 위로 흐르는 물감',
      text: '〈눈물〉 연작에서 안창홍은 버려진 동물 박제를 찍은 사진 위에 물감을 더했어요. 작품 가까이에서 눈가와 물감 자국을 살펴보세요.',
      figures: [
        photo('paradise-3f', 1300, 566, '긴 전시장 벽 양쪽에 노란색과 붉은색을 띠는 회화가 걸려 있다.', '《지상낙원》 3층 전경, 2026'),
        photo('noon-mool-2024-7', 1023, 1200, '고개를 위로 든 박제 새의 주변에 붉은 물감 자국이 보인다.', '〈눈물 2024’7〉 · 사진 박성일'),
      ],
    },
    {
      heading: '4층 · 얼굴이 한 줄로 이어집니다',
      text: '〈이름도 없는〉의 가로세로 38cm 캔버스에는 얼굴이 하나씩 그려져 있습니다. 한 걸음 물러서 벽 전체를 본 다음, 한 얼굴 앞에 멈춰보세요.',
      figures: [photo('paradise-4f', 1300, 746, '흰 벽을 따라 작은 정사각형 초상들이 일정한 높이에 걸려 있다.', '《지상낙원》 4층 전경, 2026')],
    },
  ],
};
