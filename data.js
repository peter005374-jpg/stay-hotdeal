/*
 * 여기서 놀자(@stay_hotdeal_kr) — 번호별 숙소 모음 데이터
 *
 * 새 숙소(03, 04 …)를 추가할 때는 stays 배열 끝에 항목 블록 하나만 추가하면 됩니다.
 * (페이지가 번호 오름차순으로 정렬하므로, 인스타 게시 순서대로 no를 매기면 됩니다.)
 *
 * 필드 설명
 *   no          번호 (숫자). 화면에는 [01]처럼 두 자리로 표시 · 검색 "1" / "01" / "[01]" / "1호" 모두 매칭
 *   region      지역 (예: "강릉")
 *   theme       한 줄 테마 (예: "동해 일출 숙소")
 *   name        숙소명
 *   rating      평점 (숫자, 예: 4.6)
 *   reviewCount 후기 수 (숫자)
 *   dateLabel   가격 기준 날짜 (예: "2027.1.5~6 평일")
 *   discount    할인 배지 문구 (예: "56% 특가")
 *   price       대표 가격 문구 (예: "88,000원~")
 *   priceNote   가격 보조 문구 (객실명·정가 등)
 *   extraNote   가격 아래 추가 안내 (없으면 "")
 *   facts       핵심 포인트 배열 (카드에 체크 목록으로 표시)
 *   link        예약·가격 링크 — 네이버 여행 커넥트 제휴 링크(naver.me)로 교체됨 (기존 NOL 링크는 README에 백업)
 *   linkLabel   예약 버튼 문구
 *   affiliate   제휴 링크 여부 — false면 일반 링크(noopener noreferrer),
 *               true로 바꾸면 rel에 "nofollow sponsored"가 붙고 썸네일에 "AD" 뱃지가 표시됩니다.
 *   subLink     보조 링크 { label, url } — 없으면 null
 *   image       assets/ 안 대표 이미지 (800×600 JPEG, 메타데이터 없음)
 *   imageAlt    이미지 대체 텍스트
 *   keywords    검색용 키워드 배열
 */
window.STAY_DATA = {
  site: {
    title: "여기서 놀자",
    handle: "@stay_hotdeal_kr",
    instagramUrl: "https://www.instagram.com/stay_hotdeal_kr/",
    tagline: "매일 오늘 제일 싼 숙소만 픽 · 번호로 바로 찾기",
    updated: "2026-12-29",
    disclosures: [
      "※ 이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 예약 발생 시 수수료를 제공받습니다.",
      "※ 이 페이지에는 제휴 링크(네이버 여행 커넥트·NOL mate 등)가 포함될 수 있으며, 링크를 통한 예약 발생 시 일정액의 수수료를 제공받습니다.",
      "※ 가격·잔여 객실은 2026-12-26~29 검색 기준이며 실시간으로 변동됩니다.",
    ],
  },
  stays: [
    {
      no: 1,
      region: "강릉",
      theme: "동해 일출 숙소",
      name: "정동진 썬크루즈 호텔",
      rating: 4.6,
      reviewCount: 4352,
      dateLabel: "2027.1.5~6 평일",
      discount: "56% 특가",
      price: "88,000원~",
      priceNote: "일출 하프오션뷰 · 정가 200,000원",
      extraNote: "오션뷰 121,000원~ · 주말(1.9~10) 187,000원~",
      facts: [
        "객실 창가 그대로 동해 일출",
        "1인 투숙 불가 · 전망은 객실 배정에 따라 다를 수 있어요",
      ],
      link: "https://naver.me/xwoIpONr",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: { label: "공식 홈페이지", url: "https://www.esuncruise.com/" },
      image: "assets/stay-01.jpg",
      imageAlt: "정동진 썬크루즈 호텔 객실 창가로 보이는 동해 일출",
      keywords: ["강릉", "정동진", "동해", "일출", "썬크루즈", "오션뷰", "하프오션뷰", "호텔", "바다", "해돋이"],
    },
    {
      no: 2,
      region: "남해",
      theme: "바다 노천 자쿠지 료칸",
      name: "토모노야 시그니처 료칸 남해",
      rating: 4.2,
      reviewCount: 202,
      dateLabel: "2027.1.5~6 평일",
      discount: "25% 반짝특가",
      price: "229,500원",
      priceNote: "다다미 더블 · 정가 308,000원 · 2인 조식·석식 포함",
      extraNote: "전 객실 히노끼 욕조 · 바다 보이는 노천 자쿠지(유료·예약제 15:00~20:00)",
      facts: [
        "2인 조식·석식 객실 제공",
        "전 객실 히노끼 욕조 · 바다 전망 다다미 료칸",
      ],
      link: "https://naver.me/I5wYfnl1",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: { label: "공식 홈페이지", url: "https://tomonoyanh.co.kr/" },
      image: "assets/stay-02.jpg",
      imageAlt: "토모노야 시그니처 료칸 남해 바다 보이는 노천 자쿠지",
      keywords: ["남해", "온천", "료칸", "자쿠지", "히노끼", "노천탕", "토모노야", "바다", "조식", "석식", "창선"],
    },
    {
      no: 3,
      region: "부산",
      theme: "광안리 오션뷰 호캉스",
      name: "호텔 센트럴베이 광안리",
      rating: 4.7,
      reviewCount: 4122,
      dateLabel: "2027.1.5~6 평일",
      discount: "85% 특가",
      price: "131,970원~",
      priceNote: "디럭스 트윈 오션뷰 · 정가 900,000원 · 바다 전망",
      extraNote: "시티뷰 98,770원~ · 온돌 오션뷰 189,000원~ · 여기어때 회원가 130,518원",
      facts: [
        "광안리해수욕장 도보 1분 · 통창에서 광안대교·바다 전망",
        "객실에서 일출·야경 · 온돌 오션뷰 객실도 있어요",
        "기계식 주차타워만 운영 · 전기차·대형 SUV 등 주차 불가",
      ],
      link: "https://naver.me/GgUbz1vU",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: { label: "여기어때에서 가격 보기", url: "https://www.yeogi.com/domestic-accommodations/65561?checkIn=2027-01-05&checkOut=2027-01-06&personal=2" },
      image: "assets/stay-03.jpg",
      imageAlt: "호텔 센트럴베이 광안리 오션뷰 온돌 객실과 창밖 광안대교",
      keywords: ["부산", "광안리", "광안대교", "오션뷰", "바다뷰", "해수욕장", "호캉스", "센트럴베이", "온돌", "일출", "야경"],
    },
    {
      no: 4,
      region: "여수",
      theme: "오션뷰 스파 호텔",
      name: "씨사이드 인 여수 호텔 앤 리조트",
      rating: 4.8,
      reviewCount: 1539,
      dateLabel: "2027.1.5~6 평일",
      discount: "81% 할인",
      price: "85,500원~",
      priceNote: "프리미엄스파 오션뷰(객실 욕조) · 정상가 450,000원",
      extraNote: "스텐다드 오션뷰 68,400원~ · VIP풀빌라룸(객실 풀장) 139,500원~ (수도 사용료 50,000원 별도) · 주말 139,500원~",
      facts: [
        "전 객실 오션뷰 · 객실 욕조(프리미엄스파) · 객실 풀장(VIP풀빌라룸)",
        "여수 돌산대교 1.7km · 객실에서 일출·야경 · 롯데마트 도보 2분",
        "루프탑 수영장은 12~4월 미운영 · 조식 없음 · 무료취소 12.28(월) 17:00 전",
      ],
      link: "https://naver.me/Ghw6kBUU",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: null,
      image: "assets/stay-04.jpg",
      imageAlt: "씨사이드 인 여수 호텔 앤 리조트 객실 풀장과 바다 전망",
      keywords: ["여수", "여수숙소", "여수호텔", "오션뷰", "스파", "욕조", "풀장", "돌산대교", "호캉스", "일출", "야경", "씨사이드"],
    },
    {
      no: 5,
      region: "속초",
      theme: "신축 오션뷰 호텔",
      name: "리슈빌 시그니처 호텔 앤 리조트",
      rating: 4.7,
      reviewCount: 980,
      dateLabel: "2027.1.5~6 평일",
      discount: "81% 반짝특가",
      price: "50,740원~",
      priceNote: "스탠다드 트윈 · 정상가 280,000원",
      extraNote: "하프오션 더블 60,030원(79%) · 오션 더블 92,650원(71%) · 오션 스위트 트리플 126,650원(66%·3인) · 주말(1.9~10) 125,100원~",
      facts: [
        "속초해수욕장 도보 1분 · 2024년 준공 · 앞에 속초아이 관람차",
        "오션뷰 객실·테라스 · 야외 인피니티풀은 12~4월 미운영",
        "무료 주차(지하 1~4층) · 조식 없음 · 시스템 히터 난방(온돌 아님)",
      ],
      link: "https://naver.me/59lr5dV4",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: { label: "여기어때에서 가격 보기", url: "https://www.yeogi.com/domestic-accommodations/87980?checkIn=2027-01-05&checkOut=2027-01-06&personal=2" },
      image: "assets/stay-05.jpg",
      imageAlt: "리슈빌 시그니처 호텔 앤 리조트 테라스에서 본 속초 바다와 관람차 노을",
      keywords: ["속초", "속초숙소", "속초호텔", "오션뷰", "관람차", "속초아이", "속초해수욕장", "신축호텔", "호캉스", "바다뷰", "리슈빌", "겨울바다"],
    },
    {
      no: 6,
      region: "경주",
      theme: "5성급 보문호 호캉스",
      name: "라한셀렉트 경주",
      rating: 4.7,
      reviewCount: 2536,
      dateLabel: "2027.1.5~6 평일",
      discount: "72% 특가",
      price: "167,400원~",
      priceNote: "디럭스 트윈 노발코니 산 전망 · 정상가 600,000원",
      extraNote: "디럭스 더블 산 전망 167,400원(16%) · 패밀리 트윈 노발코니(4인) 186,000원(70%) · 디럭스 더블 호수 전망 220,000원(66%) · 수영장 2인 패키지 190,000원(68%) · 주말(1.9~10) 289,000원~",
      facts: [
        "5성급 인증(한국관광협회) · 보문관광단지 내 · 보문호 산책로 바로 앞",
        "실내 수영장·사우나(투숙객 50% 할인)·헬스장 무료 · 조식 뷔페 '더플레이트' 별도(성인 48,000원)",
        "야외수영장은 하계 한정 미운영 · 전 객실 금연 · 숙박객 무료 주차(1대/1객실) · 무료취소 1.3(일) 18:00 전",
      ],
      link: "https://naver.me/x9VytOnd",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: { label: "여기어때에서 가격 보기", url: "https://www.yeogi.com/domestic-accommodations/6900?checkIn=2027-01-05&checkOut=2027-01-06&personal=2" },
      image: "assets/stay-06.jpg",
      imageAlt: "라한셀렉트 경주 코너 스위트 트윈 호수 전망 객실과 보문호",
      keywords: ["경주", "경주숙소", "경주호텔", "보문호", "보문관광단지", "호수뷰", "5성급", "라한셀렉트", "호캉스", "수영장", "사우나", "조식"],
    },
    {
      no: 7,
      region: "제주",
      theme: "성산 오션뷰 6만원대",
      name: "제주 봄그리고가을 호텔&리조트",
      rating: 4.7,
      reviewCount: 5735,
      dateLabel: "2027.1.5~6 평일",
      discount: "77% 반짝특가",
      price: "67,500원~",
      priceNote: "A동 4층 디럭스 더블 오션뷰(2인) · 정상가 300,000원",
      extraNote: "A동 3층 패밀리 트윈 오션뷰(4인) 67,500원(77%) · A동 2층 디럭스 트윈 오션뷰(4인·취사가능) 77,000원 · 가든뷰 패밀리 트윈(4인·취사가능) 61,380원(69%) · 주말(1.9~10)도 67,500원~ · 여기어때 92,000원",
      facts: [
        "전 객실 테라스 · 일부 객실에서 우도·성산일출봉 오션뷰",
        "성산일출봉·성산항 차 10분 · 섭지코지 차 15분 · 올레 1코스 440m",
        "일부 객실 취사 가능 · 1층 CU편의점·치킨집 · 무료 주차 · 야외수영장은 5~10월만 운영(겨울 미운영)",
      ],
      link: "https://naver.me/5MvRc7sl",
      linkLabel: "네이버 호텔에서 최저가 비교",
      affiliate: true,
      subLink: { label: "여기어때에서 가격 보기", url: "https://www.yeogi.com/domestic-accommodations/7255?checkIn=2027-01-05&checkOut=2027-01-06&personal=2" },
      image: "assets/stay-07.jpg",
      imageAlt: "제주 봄그리고가을 호텔 테라스 오션뷰 객실과 바다",
      keywords: ["제주", "제주숙소", "제주호텔", "성산", "성산일출봉", "우도", "오션뷰", "테라스", "호캉스", "봄그리고가을", "성산숙소", "제주동부"],
    },
    {
      no: 8,
      region: "거제",
      theme: "겨울 루프탑 온수풀 호캉스",
      name: "거제 프래밀리 풀빌라 앤 호텔",
      rating: 4.8,
      reviewCount: 1153,
      dateLabel: "2027.1.5~6 평일",
      discount: "66% 반짝특가",
      price: "67,397원~",
      priceNote: "호텔동 프랜드 스탠다드 - 오션뷰 불가(2인·31.3㎡) · 정상가 200,000원",
      extraNote: "체크인 시 랜덤 배정(31.3㎡) 67,397원(66%) · 호텔동 프랜드 스탠다드 72,584원(63%) · 프랜드 더블 하프오션뷰 103,695원(48%) · 풀빌라 패밀리 허니문 2인 조식 무료 155,539원(50%) / 전용풀 온수 무료 191,621원(47%) · 풀빌라 패밀리 골드 전용풀 온수 무료 212,360원(75%·정상가 850,000원) · 주말(1.9~10) 104,731원~ · 여기어때 76,546원~ (쿠폰가)",
      facts: [
        "365일 루프탑 온수풀 · 노천스파·사우나·자쿠지 (호텔동 기준 인원 무료 · 15:00~21:30)",
        "와현해수욕장 차 2분 · 구조라 유람선 선착장 차 4분 · 일부 객실 오션뷰",
        "풀빌라 7종 개인 수영장 · 미온수(30도) 1회 100,000원 사전예약 · 일부 요금제 전용풀 온수 무료",
        "조식 뷔페 성인 18,000원(08:00~09:40) · 12.31(목) 17:00 전 취소 시 수수료 50% · 무료 주차",
      ],
      link: "https://nol.yanolja.com/stay/domestic/3013212?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06",
      linkLabel: "NOL에서 가격 보기",
      affiliate: false,
      subLink: { label: "여기어때에서 가격 보기", url: "https://www.yeogi.com/domestic-accommodations/7526?checkIn=2027-01-05&checkOut=2027-01-06&personal=2" },
      image: "assets/stay-08.jpg",
      imageAlt: "거제 프래밀리 풀빌라 앤 호텔 루프탑 온수풀과 바다 전망",
      keywords: ["거제", "거제숙소", "거제호텔", "거제풀빌라", "프래밀리", "루프탑온수풀", "온수풀", "오션뷰", "와현해수욕장", "사우나", "히노끼탕", "호캉스"],
    },
  ],
};
