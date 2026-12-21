const leutze = 'https://www.metmuseum.org/art/collection/search/11417';
const degas = 'https://www.metmuseum.org/art/collection/search/436139';
const museum = 'https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1616117';
const semaImage = id => 'https://sema.seoul.go.kr/common/imgFileView?FILE_ID=' + id;
const publishedDate = '2026-12-21';

export const episode = {
  id: 'ep25', number: '25', artistKey: 'LEUTZE', artist: '에마누엘 로이체',
  movement: '19세기 역사화', published: '2026.12', publishedDate, minutes: 3,
  title: '이 깃발은 반년 일찍 도착했어요',
  titleHtml: '이 깃발은 반년 일찍<br>도착했어요',
  summary: '1776년 크리스마스 밤을 그린 그림에 이듬해에야 국기로 정해진 깃발이 펄럭여요.',
  lede: '배 위에서 꼿꼿이 서 있는 사람부터 보셨나요? 얼음과 부딪힐 듯한 뱃머리 너머를 바라보는 조지 워싱턴입니다. 이번에는 그의 어깨 너머, 바람에 크게 부푼 천 한 장을 보세요.',
  seoDescription: '에마누엘 로이체의 〈델라웨어강을 건너는 워싱턴〉에서 1776년 크리스마스와 미국 국기 채택일 사이의 반년을 살펴봅니다.',
  newsletterConversion: true, instagramPublished: false, instagramUrl: 'https://instagram.com/crackers.kr',
  image: { src: '/assets/artworks/leutze-delaware.jpg', cardSrc: '/assets/artworks/leutze-flag.jpg', width: 2200, height: 1284, fit: 'contain',
    alt: '얼음 사이를 지나는 배 위에 워싱턴이 서 있고, 등 뒤로 별과 줄무늬가 있는 깃발이 펼쳐진다.',
    caption: '에마누엘 로이체, 〈델라웨어강을 건너는 워싱턴〉, 1851. The Metropolitan Museum of Art, Gift of John Stewart Kennedy, 1897, 97.34 · Public Domain.' },
  blocks: [
    {type:'heading', text:'깃발의 날짜를 찾아서'},
    {type:'figure', src:'/assets/artworks/leutze-flag.jpg', alt:'접힌 깃발의 파란 부분에 별이 보이고 그 아래로 줄무늬가 이어진다.', caption:'워싱턴의 등 뒤에 펼쳐진 깃발 · 작품 일부 · The Met 97.34', maxWidth:620},
    {type:'paragraph', html:'접힌 천 사이로 파란 바탕에 놓인 별이 몇 개 보여요. 그 아래로는 줄무늬가 이어집니다. 우리가 성조기라고 부르는 깃발이죠. 이 깃발과 배에 탄 사람들이 같은 날을 가리키고 있는지, 달력을 한번 펴볼까요?'},
    {type:'heading', text:'1776년 12월 25일과 1777년 6월 14일'},
    {type:'paragraph', html:'워싱턴의 군대는 1776년 크리스마스 저녁에 델라웨어강을 건너기 시작했습니다. 도하는 26일 새벽까지 이어졌어요. 그런데 미국 대륙회의가 별 열세 개와 줄무늬 열세 개를 담은 깃발을 국기로 정한 건 이듬해 6월 14일입니다. 그림 속 깃발이 반년쯤 일찍 도착한 셈이에요.'},
    {type:'paragraph', html:'그럼 그날 밤 배에는 어떤 깃발이 있었을까요? 워싱턴 크로싱 역사공원은 당시 어떤 깃발을 썼는지, 궂은 날씨에 깃발을 펼치기는 했는지조차 확실치 않다고 설명합니다.'},
    {type:'heading', text:'깃발을 손으로 가려보세요'},
    {type:'figure', src:'/assets/artworks/leutze-oar.jpg', alt:'뱃머리에 앉은 사람은 얼음 쪽으로 한 발을 내밀고 옆 사람은 몸을 기울여 노를 젓는다.', caption:'뱃머리에서 얼음을 헤치는 사람들 · 작품 일부 · The Met 97.34', maxWidth:650},
    {type:'paragraph', html:'로이체가 이 장면을 그린 건 강을 건넌 해로부터 75년 뒤인 1851년이에요. 그림 맨 위로 돌아가 손가락으로 깃발만 살짝 가려보세요. 뱃머리 밖으로 내민 발 하나가 보이나요? 바로 아래 얼음과 얼마나 가까운지도 살펴보세요.'},
  ],
  usebox:'깃발 끝에서 노 끝으로 시선을 옮겨보세요. 배를 앞으로 밀어내는 사람들의 몸은 어느 쪽으로 기울어 있나요?',
  sources:[leutze,'https://www.washingtoncrossingpark.org/cross-with-us/myths/','https://unwritten-record.blogs.archives.gov/2022/06/13/celebrating-flag-day/'],
};

export const daily = {
  id:'daily15', number:'15', publishedDate, newsletterConversion:true,
  title:'발레 연습실에 물뿌리개가 왜 있을까요?',
  titleHtml:'발레 연습실에<br>물뿌리개가 왜 있을까요?',
  artist:'에드가 드가', work:'〈바에서 연습하는 무용수들〉, 1877',
  summary:'물뿌리개의 긴 주둥이와 무용수가 뻗은 다리. 연습실 양쪽 끝에서 닮은 모양을 찾아보세요.',
  image:{src:'/assets/daily/15-can.jpg',alt:'연습실 마룻바닥에 놓인 금속 물뿌리개와 벽에 적힌 드가의 서명.'},
  credit:'에드가 드가, 〈바에서 연습하는 무용수들〉, 1877. The Metropolitan Museum of Art, H. O. Havemeyer Collection, Bequest of Mrs. H. O. Havemeyer, 1929, 29.100.34 · Public Domain.',
  sourceNote:'메트로폴리탄 미술관이 공개한 같은 도판에서 세부와 전체를 함께 봅니다.',
  blocks:[
    {type:'heading',text:'물을 뿌린 곳은 마룻바닥이에요'},
    {type:'figure',src:'/assets/daily/15-floor.jpg',alt:'왼쪽 물뿌리개와 오른쪽 무용수의 발끝 사이에 마룻바닥이 넓게 펼쳐진다.',caption:'물뿌리개와 발끝 · 작품 일부 · The Met 29.100.34',maxWidth:710},
    {type:'paragraph',html:'여기에 물을 줄 화분이 있나 싶어서 주변을 둘러봤어요. 가까이에 있는 건 무용수의 발끝과 넓은 마룻바닥뿐입니다. 메트로폴리탄 미술관의 설명에 따르면 무용수들이 춤출 때 먼지가 덜 날리도록 연습실 바닥에 물을 뿌리곤 했대요.'},
    {type:'heading',text:'노란 리본을 찾아보세요'},
    {type:'figure',src:'/assets/daily/15-dancers.jpg',alt:'두 무용수가 가로대에 한쪽 다리씩 올려 서로 반대 방향으로 뻗고 있다.',caption:'가로대 앞의 두 무용수 · 작품 일부 · The Met 29.100.34',maxWidth:710},
    {type:'paragraph',html:'두 사람이 나란히 서서 한쪽 다리를 가로대 위에 올렸어요. 왼쪽 무용수의 발끝은 왼쪽을, 노란 리본을 맨 무용수의 발끝은 오른쪽을 향해요.'},
    {type:'heading',text:'조금 전에도 본 모양이에요'},
    {type:'figure',src:'/assets/daily/15-leg.jpg',alt:'노란 리본을 맨 무용수의 한쪽 다리가 치맛자락 밖으로 길게 뻗어 있다.',caption:'오른쪽 무용수가 뻗은 다리 · 작품 일부 · The Met 29.100.34',maxWidth:465},
    {type:'paragraph',html:'퍼진 치맛자락에서 발끝까지 눈으로 선을 그어보세요. 아까 본 물뿌리개의 둥근 몸통과 긴 주둥이가 생각나지 않나요?'},
    {type:'heading',text:'두 모양이 이만큼 떨어져 있었어요'},
    {type:'figure',src:'/assets/daily/15-whole.jpg',alt:'넓은 연습실 왼쪽 아래에 물뿌리개가 놓이고 오른쪽 위에 두 무용수가 있다.',caption:'원작 전체 · 에드가 드가 〈바에서 연습하는 무용수들〉 · The Met 29.100.34',maxWidth:710},
    {type:'paragraph',html:'왼쪽 아래에서 오른쪽 위로 천천히 시선을 옮겨보세요. 작은 물뿌리개 하나 덕분에 비어 보이던 마룻바닥을 몇 번이나 가로지르게 돼요.'},
  ],
  sources:[{label:'메트로폴리탄 미술관 · Dancers Practicing at the Barre',url:degas}],
};

export const weekly = {
  number:'024', label:'2026 · 12월 21일–27일', published:publishedDate,
  headline:'크리스마스 주간, 무료 전시 세 곳',
  refreshLabel:'월요일에는 홍릉, 성탄절에는 원서동과 사당으로. 고희동미술관은 2027년 1월 10일까지 연장됐어요.',
  note:'성탄절에는 사당 17시, 원서동 17시 30분 입장 마감. 특별 운영과 예약 여부는 방문 전 확인해 주세요.',
  schedule:[
    '12/21 월 · 홍릉 김희수아트센터 11–18시',
    '12/22 화 · 홍릉 11–18시, 원서동 10–18시, 사당 10–20시',
    '12/23 수 · 홍릉 11–18시, 원서동 10–18시, 사당 10–20시',
    '12/24 목 · 홍릉 11–18시, 원서동 10–18시, 사당 10–20시',
    '12/25 금 · 홍릉 휴관. 원서동과 사당은 10–18시, 입장은 각각 17시 30분과 17시까지.',
    '12/26 토 · 홍릉 11–18시, 원서동과 사당 10–18시',
    '12/27 일 · 홍릉 휴관. 원서동과 사당 10–18시',
  ],
  picks:[
    {
      tag:'홍릉 · 월요일도 관람',venue:'김희수아트센터 · 동대문구 홍릉로 118, 아트갤러리 2',
      title:'《우리는 무수히 많은 제목과 이름 속에서 길을 잃고》',
      description:'네 작가가 말과 몸짓, 리듬으로 이야기를 건넵니다. 이야기 하나를 골라보세요. 말로 들은 대목과 몸짓으로 기억나는 대목이 같나요?',
      startDate:'2026-12-10',endDate:'2027-01-11',hours:'월–토 11:00–18:00 · 일요일과 공휴일 휴관 · 12/25 휴관',
      price:'무료 · 개인 예약 및 입장 마감 문의 02-962-7911',
      image:{src:'/assets/exhibitions/weekly-024/soorim.jpg',width:1000,height:1250,alt:'얇은 글자가 여러 겹 포개진 김희수아트센터 전시 포스터.',caption:'공식 포스터 · 수림문화재단 / 디자인 양민영(불도저)'},
      url:'https://soorimcf.or.kr/content/program/view?code=PRO263154048MLHIA2138',
    },{
      tag:'원서동 · 2027년 1월 10일까지 연장',venue:'고희동미술관 · 종로구 창덕궁5길 40',title:'《만고상청: 군자의 품격》',
      description:'고희동이 살던 집에서 여러 서화가가 함께 그린 합작도를 찾아보세요. 한 그림 안에서 가느다란 선이 굵은 선으로 바뀌는 자리가 있나요?',
      startDate:'2025-09-05',endDate:'2027-01-10',hours:'화–일 10:00–18:00 · 입장 마감 17:30 · 월요일과 1/1 휴관',
      price:'무료 · 개인 예약 문의 02-741-8424',
      image:{src:'/assets/exhibitions/weekly-024/go.jpg',width:540,height:760,alt:'만고상청 공식 포스터. 인쇄된 12월 27일에서 2027년 1월 10일까지 연장.',caption:'공식 포스터 · 고희동미술관 / 포스터의 12월 27일에서 2027년 1월 10일까지 연장'},
      url:'https://www.jfac.or.kr/site/main/program/perf_exhi_list_view?pgIdx=2506',
    },{
      tag:'사당 · 성탄절 17시 입장 마감',venue:'서울시립 남서울미술관 · 관악구 남부순환로 2076, 2층',title:'《적응의 역학》',
      description:'유화수의 〈조경사와 이상한 기계〉 앞에서 기계가 움직이는 모습을 잠시 지켜보세요. 식물에 물을 주거나 빛을 비추는 일과는 상관없어 보이는 움직임도 있나요?',
      startDate:'2026-12-09',endDate:'2027-04-11',hours:'화–금 10:00–20:00 · 토·일·공휴일 10:00–18:00 · 폐관 1시간 전 입장 마감 · 월요일과 1/1 휴관',
      price:'무료 · 일반 관람 예약 불필요 · 02-598-6246',
      image:{src:'/assets/exhibitions/weekly-024/adapt.gif',width:392,height:490,alt:'초록색과 보라색 무늬 위에 제목을 세로로 적은 적응의 역학 포스터.',caption:'공식 포스터 · 서울시립미술관'},
      contextImage:{src:semaImage(1039899),width:1000,height:1409,alt:'기둥에 가지와 여러 장치가 연결된 설치 작품.',caption:'유화수, 〈조경사와 이상한 기계〉, 2026 · 서울시립미술관'},
      url:'https://sema.seoul.go.kr/kr/whatson/exhibition/detail?exNo=1614453',
    },
  ],
};

export const dive = {
  id:'deep-dive-07', number:'07', exhibition:'《눈을 감으면》', venue:'서울시립 사진미술관',
  question:'눈을 감고 사진을 볼 수 있을까요?',
  summary:'손끝으로 읽는 사진촉각책에서 천에 남은 빛까지, 창동에서 사진을 만나는 세 가지 방법.',
  cover:{src:'/assets/deep-dives/eyes/poster.gif',alt:'검은 바탕에 주황빛이 번지는 눈을 감으면 포스터.',caption:'공식 포스터 · 서울시립 사진미술관',creditUrl:museum,width:320,height:400},
  visit:{
    venue:'서울시립 사진미술관 · 도봉구 마들로13길 68, 3층 3·4전시실 · 창동역 1번 출구 도보 3분',
    startDate:'2026-12-18',endDate:'2027-04-04',
    hours:'화–금 10:00–20:00 · 12/25 및 겨울철 토·일·공휴일 10:00–18:00 · 3–4월 토·일·공휴일 10:00–19:00 · 폐관 1시간 전 입장 마감 · 월요일과 1/1 휴관',
    price:'무료 · 일반 관람 예약 불필요',contact:'촉각책 이용 문의 02-2124-7600',url:museum,
  },
  scenes:[
    {heading:'손끝으로 사진 한 장을 읽어요',text:'사진 속 모양을 손가락으로 따라갈 수 있다면, 가장 먼저 어떤 선을 만날까요? 사진촉각책 〈닿는 사진〉에는 점자와 볼록 솟거나 오목하게 들어간 부분이 있어요. 현장 안내에 따라 촉각책 한 장을 손에 들고, 손끝에 닿는 높이가 어디서 달라지는지 느껴보세요.'},
    {heading:'빛이 사라진 뒤에는 어떤 향이 날까요?',text:'박현진 작가와 김준범 조향사는 이 전시를 위해 세 장면을 향으로 옮겼어요. 눈을 감았을 때의 어둠, 필름과 인화지가 떠오르는 암실, 눈을 뜨고도 잠깐 남는 빛입니다. 셋 중 향을 떠올리기 가장 어려운 장면은 무엇인가요?',
      figures:[{src:semaImage(1038555),width:759,height:562,alt:'작은 색면이 격자로 늘어선 박현진의 작품.',caption:'박현진의 또 다른 출품작 〈Perfumegraphy〉, 2024–25 · 서울시립 사진미술관',creditUrl:museum}]},
    {heading:'천에 비친 두 가지 빛',text:'정승원의 〈Back Garden〉을 보면 초록빛 잎사귀가 어렴풋이 보여요. 〈Sitting Room - noon〉에는 볕이 번진 듯한 옅은 갈색이 남아 있습니다. 두 작품 모두 천에 사진을 인쇄했어요. 어느 쪽이 더 따뜻한 시간처럼 느껴지나요?',
      figures:[{src:semaImage(1038520),width:425,height:545,alt:'연둣빛 잎사귀가 흐리게 비친 듯한 천.',caption:'정승원, 〈Back Garden〉, 2023, 천에 디지털 인쇄 · 서울시립 사진미술관',creditUrl:museum},{src:semaImage(1038513),width:1000,height:1217,alt:'갈색빛이 감도는 천 위에 그림자가 겹쳐 있다.',caption:'정승원, 〈Sitting Room - noon〉, 2026, 천에 디지털 인쇄 · 서울시립 사진미술관',creditUrl:museum}]},
    {heading:'사진 한 장을 기억하는 방법',text:'전시장을 나와 잠깐 눈을 감아보세요. 사진의 색, 손끝에 닿은 굴곡, 코끝에 남은 향. 어떤 감각이 가장 먼저 돌아오나요?'},
  ],
};
