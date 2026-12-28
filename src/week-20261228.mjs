const publishedDate = '2026-12-28';
const bull = 'https://www.mmca.go.kr/collections/collectionsDetailPage.do?artistnm=%EC%9D%B4%EC%A4%91%EC%84%AD&wrkinfoSeqno=10755';
const met = 'https://www.metmuseum.org/art/collection/search/380483';
const seoulArtNow = 'https://www.seoulartnow.com/올해의한점';
const heading = text => ({type:'heading', text});
const paragraph = html => ({type:'paragraph', html});

export const episode = {
  id:'ep26', number:'26', artistKey:'LEE JUNGSEOP', artist:'이중섭',
  movement:'한국 근현대미술', published:'2026.12', publishedDate, minutes:3,
  title:'이 소는 왜 우는 것처럼 보일까요?',
  titleHtml:'이 소는 왜<br>우는 것처럼 보일까요?',
  summary:'‘소가 운다’는 말을 들으면 울음소리가 먼저 떠오르나요, 눈물이 먼저 떠오르나요?',
  seoDescription:'이중섭의 〈황소〉에서 입과 눈을 번갈아 가리며 소리와 표정으로 읽히는 두 가지 울음을 살펴봅니다.',
  newsletterConversion:true, instagramPublished:false, instagramUrl:'https://instagram.com/crackers.kr',
  image:{src:'/assets/artworks/lee-bull.jpg',width:1920,height:1381,fit:'contain',alt:'붉은 바탕에 고개를 들고 입을 벌린 황소. 검은 눈에 흰 붓자국이 보인다.',caption:'이중섭 〈황소〉, 1950년대 · 국립현대미술관 소장, 관리번호 10000'},
  original:{url:bull, label:'국립현대미술관에서 〈황소〉 원본 보기 ↗', credit:'이중섭, 〈황소〉, 1950년대, 종이에 유화 물감, 26.5×36.7cm. 국립현대미술관 소장, 관리번호 10000.'},
  blocks:[
    paragraph('‘소가 운다’는 문장을 읽고 떠오른 장면을 잠깐 기억해 두세요. 고개를 들고 길게 소리를 내는 소가 보였나요? 아니면 커다란 눈에 물기가 어린 소가 보였나요?'),
    heading('한 얼굴에서 두 번 울어요'),
    paragraph('먼저 코 아래를 보세요. 윗입술과 아랫입술 사이에 어두운 틈이 있어요. 안쪽에서는 붉은 혀가 살짝 말려 올라갑니다. 저 입에서 소리가 난다면 낮고 길게 이어질 것 같아요. 한번 따라 해보면 나도 모르게 턱이 조금 들려요.'),
    paragraph('이제 눈으로 올라가 볼까요? 이마에서 내려온 굵은 선이 눈 바로 위에서 둥글게 휘어요. 그 밑에 또 한 겹, 그 아래 다시 한 겹. 겹겹이 쌓인 선 아래로 검은 눈동자가 보입니다. 그 안의 짧은 흰 자국 하나가 눈을 유난히 촉촉하게 보이게 해요. 조금 전까지 귓가에 맴돌던 ‘운다’는 말이 여기서는 슬픈 표정처럼 읽히기도 합니다.'),
    heading('우리가 기억하는 황소는 같은 소일까요?'),
    paragraph('국립현대미술관에 따르면 붉은 바탕에 황소의 머리를 크게 그린 이중섭의 〈황소〉는 네 점이 전해져요. 이 그림을 기억해 두고 싶다면 눈가의 흰 자국과 코끝에서 휘어지는 분홍색 선을 함께 봐두세요. 다른 〈황소〉를 만났을 때 두 자리를 먼저 비교할 수 있어요.'),
    heading('이 얼굴에 겹쳐 보는 것들'),
    paragraph('국립현대미술관은 이중섭의 소에서 우리 민족의 인내와 끈기를 읽기도 하고, 화가 자신의 모습을 찾기도 해요. 굵은 목과 위로 단단히 뻗은 뿔을 보면 어느 쪽에서 그런 이야기가 나왔을지 짐작이 갑니다.'),
    paragraph('화가가 쓴 편지를 한 통 곁에 놓으면 어떨까요? 한국전쟁 중 제주로 피란했던 이중섭은 1952년 아내와 두 아들을 일본에 보냈어요. 한국에 남은 그는 가족에게 그림을 곁들인 편지를 여러 번 보냈습니다.'),
    paragraph('그 사연을 읽고 나서 소의 눈에 가족을 향한 그리움이 어른거린다면, 그건 우리가 이 얼굴에 겹쳐 보는 마음이에요. 화가가 이 소의 표정에 정확히 어떤 뜻을 담았는지는 알 수 없습니다.'),
    paragraph('다음 편에서는 베르트 모리조의 〈요람〉에 드리운 얇은 천을 따라가 봅니다.'),
  ],
  usebox:'손바닥으로 입을 가려 눈만 보세요. 이번에는 눈을 가리고 입만 보세요. 처음 떠올렸던 ‘소가 운다’는 어느 쪽에 가까웠나요?',
  sources:[bull,'https://www.mmca.go.kr/collections/collectionsDetailPage.do?wrkinfoSeqno=7419'],
};

const winter = (part,alt,caption,maxWidth=680) => ({
  type:'figure',src:'/assets/daily/16-'+part+'.jpg',alt,caption:caption+' · The Met 63.550.120',maxWidth,
});
export const daily = {
  id:'daily16',number:'16',publishedDate,newsletterConversion:true,minutes:2,
  title:'썰매에 실린 통, 몇 개가 보이나요?',
  titleHtml:'썰매에 실린 통,<br>몇 개가 보이나요?',
  artist:'커리어와 아이브스 발행',work:'〈시골의 겨울 아침〉, 1873',
  summary:'썰매에 실린 우유통에서 집 앞의 작은 통까지, 눈길을 따라 겨울 아침을 들여다봐요.',
  image:{src:'/assets/daily/16-cover.jpg',alt:'눈길을 달리는 붉은 썰매에 앉은 두 사람과 그 앞에 실린 은빛 통들.'},
  credit:'커리어와 아이브스 발행, 〈시골의 겨울 아침〉, 1873, 손으로 채색한 석판화. The Metropolitan Museum of Art, Bequest of Adele S. Colgate, 1962, 63.550.120 · Public Domain.',
  sourceNote:'원제는 Winter Morning in the Country입니다. 작품명은 크래커스가 우리말로 옮겼어요.',
  blocks:[
    heading('뚜껑을 세면 네 개예요'),
    winter('cans','앞줄 두 통 뒤로 둥근 뚜껑 손잡이가 두 개 더 솟아 있다.','두 줄로 놓인 우유통 · 작품 일부',510),
    paragraph('다리를 따뜻하게 덮은 두 사람 앞에 은빛 통이 놓여 있어요. 몸통만 보면 두 개 같죠. 그런데 앞줄 뚜껑 사이로 손잡이가 두 개 더 올라와 있어요. 메트로폴리탄 미술관의 설명을 보니, 썰매에 실린 건 커다란 우유통 네 개랍니다.'),
    heading('통 아래에 바퀴가 없어요'),
    winter('rails','썰매 아래 길게 뻗은 날이 왼쪽 끝에서 위로 휜다.','눈길에 닿은 썰매 날 · 작품 일부'),
    paragraph('통에서 아래로 시선을 내려보세요. 붉은 차체와 눈밭 사이, 가느다란 선들이 그릇처럼 둥글게 휘어 있어요. 그 아래 눈에 닿은 긴 선이 썰매 날이에요. 말이 달리는 쪽으로 끝이 살짝 들렸죠.'),
    heading('집 앞에도 통이 하나 더 있어요'),
    winter('pail','빨간 옷을 입은 사람이 집 앞에서 손잡이 달린 통을 들고 있다.','농가 앞의 작은 통 · 작품 일부',520),
    paragraph('이번에는 썰매 너머로 빨간 옷을 찾아보세요. 집 앞에 선 사람도 손잡이 달린 통을 들고 있어요. 썰매의 우유통과 달리 위가 활짝 열려 있네요. 안에 무엇이 들었는지는 보이지 않아요.'),
    heading('썰매에서 집까지 눈길을 따라가요'),
    winter('winter','말 두 마리가 끄는 썰매와 눈 덮인 농가, 집 앞에 통을 들고 선 사람.','원작 전체 · 〈시골의 겨울 아침〉, 1873'),
    paragraph('이제 썰매와 집 사이가 한눈에 들어옵니다. 집 앞의 사람은 저 썰매를 기다리고 있을까요? 아니면 서로 다른 아침 일을 하다 잠깐 길이 겹쳤을까요?'),
  ],
  sources:[{label:'메트로폴리탄 미술관 · Winter Morning in the Country',url:met}],
};

const openHours = '삼청로 9–17시, 새문안로 9–18시, 안국 10–18시';
export const weekly = {
  number:'025', label:'2026.12.28–2027.1.3', published:publishedDate,
  headline:'올해의 마지막 전시, 새해의 첫 전시',
  refreshLabel:'달력 한 장, 일기 한 줄, 작은 기념품. 종로에서 무료로 보는 전시 세 곳을 골랐어요.',
  note:'1월 1일은 세 곳 모두 쉬고, 2일과 3일은 모두 열어요. 특별 운영과 예약 여부는 방문 전 확인해 주세요.',
  schedule:[
    '12/28 월 · 삼청로 9–17시, 새문안로와 안국 휴관',
    '12/29 화 · '+openHours, '12/30 수 · '+openHours, '12/31 목 · '+openHours,
    '1/1 금 · 세 곳 모두 휴관', '1/2 토 · '+openHours, '1/3 일 · '+openHours,
  ],
  picks:[
    {
      tag:'삼청로 · 월요일도 관람',venue:'국립민속박물관 · 종로구 삼청로 37, 본관 기획전시실 2',
      title:'《함께해, 양! – 멀고도 가까운 양 이야기》',
      description:'2027년은 양의 해예요. 그런데 양이 왜 속옷 광고에 나올까요? 하루에 한 장씩 떼는 달력에서 ‘백양표’라는 글자를 찾아보세요. 흰 양을 보고 깨끗하고 하얀 속옷을 떠올리도록 만든 광고랍니다.',
      startDate:'2026-12-08',endDate:'2027-03-01',hours:'겨울철 09:00–17:00 · 입장 마감 16:00 · 1/1 휴관',
      price:'무료 · 경복궁 입장료 별도 · 02-3704-3114',
      image:{src:'/assets/exhibitions/weekly-025/sheep.jpg',width:500,height:625,alt:'초록 언덕에 흰 양들이 모여 있는 함께해, 양! 포스터.',caption:'공식 포스터 · 국립민속박물관'},
      url:'https://www.nfm.go.kr/user/planexhibition/home/20/selectPlanExhibitionNView.do?planExhibitionIdx=1643',
    },{
      tag:'새문안로 · 일기와 글',venue:'서울역사박물관 · 종로구 새문안로 55, 기획전시실 A',
      title:'《사대부본색 정원용》',
      description:'정원용이 70여 년간 쓴 일기와 글에는 백성의 살림 걱정도, 부모님을 향한 고마움도 남아 있어요. 여러분이 새 일기장을 편다면 첫 줄에 누구 이야기를 쓰고 싶나요?',
      startDate:'2026-12-18',endDate:'2027-03-28',hours:'화–일 09:00–18:00 · 입장 마감 17:30 · 월요일과 1/1 휴관',
      price:'무료 · 02-724-0274',
      image:{src:'/assets/exhibitions/weekly-025/history.jpg',width:1232,height:1848,alt:'흰 종이에 검은 글씨를 세로로 배치한 사대부본색 정원용 포스터.',caption:'공식 포스터 · 서울역사박물관'},
      url:'https://museum.seoul.go.kr/www/board/NR_boardView.do?bbsCd=1002&ctgCd=&currentPage=&endDt=&museumCd=&pageType=&q_exhSttus=next&q_listType=THUMBNAIL&regPwd=N&searchKey=TITLE___1002&searchVal=&seq=20261130195341129&showSummaryYn=N&sortName=&sortOrder=&sso=ok&startDt=',
    },{
      tag:'안국 · 권혜현의 도자기',venue:'서울공예박물관 · 종로구 율곡로3길 4, 전시3동 1층 쇼윈도 갤러리',
      title:'《Souvenirs: 장소의 기억들》',
      description:'숭례문과 에펠탑이 한 진열장에 들어갔어요. 권혜현이 손으로 빚은 작은 도자기와 그 옆의 확대 이미지를 번갈아 보세요. 표면을 타고 흘러내린 유약은 어디에서 멈췄나요?',
      startDate:'2026-12-16',endDate:'2027-01-31',hours:'화–일 10:00–18:00 · 입장 마감 17:30 · 월요일과 1/1 휴관',
      price:'무료 · 02-6450-7000',
      image:{src:'/assets/exhibitions/weekly-025/craft.jpg',width:2000,height:1102,alt:'분홍 바탕 위에 여행 기념품을 그린 장소의 기억들 가로 포스터.',caption:'공식 포스터 · 서울공예박물관'},
      url:'https://craftmuseum.seoul.go.kr/exhibit/plan/view/207',
    },
  ],
};

const gallery = (id,width,height,alt,label) => ({
  src:'/assets/deep-dives/one-work/'+id+'.jpg',width,height,alt,
  caption:label+' · 사진 제공 서울아트나우',creditUrl:seoulArtNow,
});
export const dive = {
  id:'deep-dive-08', number:'08', exhibition:'《올해의 한 점》', venue:'서울아트나우',
  question:'어느 꽃이 사진 위에 피었을까요?',
  summary:'연필로 그린 검은 꽃과 사진 위에 피어난 흰 꽃. 다섯 작가의 작품에서 매일 아침 보고 싶은 한 점을 골라보세요.',
  cover:gallery('01',1400,797,'검은 꽃 네 점과 작은 캔버스 열 점이 이어지는 전시장.','《올해의 한 점》 전시 전경'),
  visit:{
    venue:'서울아트나우 · 서울 서초구 반포대로24길 41-14, 102호',
    startDate:'2026-12-01',endDate:'2026-12-31',
    hours:'수요일 11:30–19:00 상시 오픈 · 그 외 요일은 사전 예약 방문 · 12월 30일(수)은 예약 없이 관람, 31일(목)은 예약 필수',
    price:'무료',contact:'문의 02-572-7987 · contact@seoulartnow.com',url:seoulArtNow,
  },
  scenes:[
    {heading:'두 화병을 나란히 놓고 보세요',text:'하얀 종이 위에는 검은 꽃이, 어두운 바탕 위에는 흰 꽃이 피어 있어요. 하나는 연필로 그린 그림이고, 다른 하나는 사진 위에 젤을 올린 작품이에요. 어느 쪽에서 카메라를 썼을까요?',
      figures:[gallery('04',1348,1870,'짙은 검정으로 겹친 잎 아래로 연한 화병이 드러난다.','김은주 〈그려보다〉, 2026, 종이 위에 연필, 30×22cm'),gallery('06',1347,1900,'어둠 속 흰 꽃과 초록 줄기 사이로 빛이 반짝인다.','조이경 〈The Wedding Bouquet - a photo〉, 2021, 필름 프린트 위에 젤, 60×40cm')]},
    {heading:'꽃에서 화병까지',text:'사진에서 출발한 쪽은 조이경의 흰 꽃입니다. 초록 줄기에 맺힌 작은 빛은 꽃을 찍을 때 들어온 빛일까요, 사진 위에 올린 젤이 지금 받아 내는 빛일까요? 옆으로 한 걸음 움직여 어떤 빛이 따라오는지 살펴보세요. 김은주의 검은 꽃으로 돌아가면 잎 뒤에 동그란 화병이 보입니다. 꽃과 같은 연필로 그렸는데도 종이와 구별하기 어려울 만큼 옅어요.'},
    {heading:'검은 선이 얼굴이 되는 자리',text:'감민경의 그림에서는 아래쪽부터 보세요. 왼쪽 눈가에서 이마로, 오른쪽 옆얼굴에서 머리카락으로 선을 따라갑니다. 두 사람의 머리 위에서 선이 빙글빙글 얽혀요. 어디까지가 머리카락이고 어디서부터 주변 풍경일까요?',
      figures:[gallery('03',1400,1019,'뒤엉킨 목탄 선 아래로 두 얼굴이 보인다.','감민경 〈0시의 땅〉, 2024, 종이에 목탄, 29.7×42cm')]},
    {heading:'손으로 그린 디지털 잡음',text:'열 점 가운데 아랫줄 왼쪽에서 두 번째를 보세요. 회색 바탕에 흰 점들이 모여 있다가 중간중간 자리가 빕니다. 박종규는 디지털 화면에서 생기는 잡음을 확대해 캔버스에 손으로 다시 그립니다. 옆 그림에서는 점이 길게 늘어난 듯한 세로줄을 만날 수 있어요.',
      figures:[gallery('05',1400,707,'작은 캔버스 열 점에 점과 세로줄이 반복된다.','박종규 〈Vertical Time〉 연작 10점, 2026, 캔버스에 아크릴, 각 25×20cm')]},
    {heading:'원 하나를 수십 번 찍고 말리는 시간',text:'최례의 원은 한 번에 꾹 눌러 찍은 것처럼 보입니다. 하지만 작가는 원 하나를 만들기 위해 수십 번씩 찍고 말립니다. 이 이야기를 듣고 주황색을 다시 보면, 매끈해 보이던 면 안에서 가느다란 결이 눈에 들어옵니다.',
      figures:[gallery('07',1398,1900,'연두색 원과 주황색 원이 거의 맞닿은 수성 목판화.','최례 〈空-541〉, 2022, 수성 목판화, 70×50cm')]},
    {heading:'집에 들이고 싶은 한 점',text:'가까이서 본 작품들을 이번엔 벽에 걸린 크기로 바라보세요. 현관문을 열 때 가장 먼저 보였으면 하는 그림과 잠들기 전 침대에서 보고 싶은 그림은 같을까요?',
      figures:[gallery('02',1400,776,'한쪽 벽에는 목탄 드로잉이, 맞은편에는 꽃을 담은 작품이 걸려 있다.','《올해의 한 점》 전시 전경')]},
  ],
};
