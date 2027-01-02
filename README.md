# 🌐 여기서 놀자 — 번호별 숙소 모음

인스타그램 **여기서 놀자** (`@stay_hotdeal_kr`) 프로필에 거는 **번호제 숙소 특가 링크허브**입니다.
GitHub Pages로 배포됩니다: <https://peter005374-jpg.github.io/stay-hotdeal/>

- 댓글 `'여행'` 문의 → 번호(`[01]`, `[02]`)만 안내 → 이 페이지에서 번호·지역명 검색 → 숙소명·가격·예약 링크 확인
- 다크 네이비 + 골드/옐로우 톤 (모바일 390px 최우선, 760px 이상 2열 카드)

## 구성

```
index.html            페이지 마크업 (헤더 · 빠른 찾기 · 결과 · 숙소 카드 · 푸터 고지)
data.js               숙소 데이터 (STAY_DATA) — 새 번호는 여기에 한 블록만 추가
assets/style.css      스타일 (다크 네이비 #08111F + 골드 #F6C445)
assets/app.js         렌더링 · 번호/지역 검색 · 번호 칩 필터 · #해시 딥링크 (의존성 없음)
assets/stay-01.jpg    [01] 정동진 썬크루즈 호텔 대표 이미지 (800×600, 메타데이터 없음)
assets/stay-02.jpg    [02] 토모노야 시그니처 료칸 남해 대표 이미지 (800×600, 메타데이터 없음)
assets/stay-03.jpg    [03] 호텔 센트럴베이 광안리 대표 이미지 (800×600, 메타데이터 없음)
og-image.png          링크 공유(OG) 미리보기 이미지 1200×630
README.md             이 문서
```

## 새 번호(03, 04 …) 추가 방법

1. `assets/` 에 대표 이미지를 `stay-{두 자리 번호}.jpg` (**800×600 JPEG, EXIF·XMP·ICC 없음**)로 넣습니다.
   - 이미지 준비 스크립트: `scripts/prep_stay_web.py` (워크스페이스 루트 기준) — 크롭 박스만 바꿔 쓰면 됩니다.
   - 메타데이터 없는 새 JPEG로 저장(PIL 재인코딩)해서 원본 사진의 위치·기기 정보가 실리지 않게 합니다.
2. `data.js` 의 `stays` 배열 **끝**에 항목을 추가합니다.

   ```js
   {
     no: 3,
     region: "속초",
     theme: "설악 온천 리조트",
     name: "숙소 이름",
     rating: 4.8,
     reviewCount: 1438,
     dateLabel: "2027.1.5~6 평일",
     discount: "37% 특가",
     price: "175,950원~",
     priceNote: "객실명 · 정가 280,000원",
     extraNote: "주말 414,000원~",              // 없으면 ""
     facts: ["포인트 1", "포인트 2"],
     link: "https://nol.yanolja.com/stay/domestic/0000000?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06",
     linkLabel: "NOL에서 가격 보기",
     affiliate: false,
     subLink: { label: "공식 홈페이지", url: "https://example.com/" },  // 없으면 null
     image: "assets/stay-03.jpg",
     imageAlt: "숙소 이미지 설명",
     keywords: ["속초", "온천", "리조트"],
   }
   ```

3. 커밋·푸시(또는 GitHub 웹 업로드) → 1~2분 안에 GitHub Pages에 반영됩니다.

## 배포 · 수정 방법 (2026-12-26 현재)

- 저장소: `peter005374-jpg/stay-hotdeal` (public) · GitHub Pages `main` / `/ (root)` · <https://peter005374-jpg.github.io/stay-hotdeal/>
- Pickle의 GitHub 연결 토큰은 이 저장소에 **읽기 전용**이라(저장소 생성·`git push` 403) 파일 반영은 **GitHub 웹 업로드**로 합니다.
  저장소 → `Add file` → `Upload files` (또는 `https://github.com/peter005374-jpg/stay-hotdeal/upload/main`) → 파일 끌어다 놓기 → `Commit changes`.
  - 루트: `index.html`, `data.js`, `README.md`, `og-image.png`
  - `assets` 폴더: `https://github.com/peter005374-jpg/stay-hotdeal/upload/main/assets` → `style.css`, `app.js`, `stay-NN.jpg`
- 업로드 후 1~2분 안에 GitHub Pages가 자동 재빌드됩니다(우하단 `Deployments`/`Actions`의 `pages build and deployment` 성공 확인).
- 같은 파일 이름으로 다시 업로드하면 덮어쓰기 커밋이 됩니다.

## NOL mate 제휴 링크로 교체할 때

- 해당 항목의 `link` 를 NOL mate 제휴 링크로 바꾸고 `affiliate: true` 로 바꿉니다.
- 그러면 예약 버튼 `rel` 이 `noopener noreferrer nofollow sponsored` 로 바뀌고, 썸네일 왼쪽 위에 `AD` 뱃지가 붙습니다.
- 푸터의 제휴 고지 문구(`site.disclosures`)는 `index.html`에도 같은 문구가 들어 있으니 함께 유지합니다.

### 2026-12-28 네이버 여행 커넥트 링크로 교체 완료

- `[01]~[10]` 예약 버튼을 김효조님이 네이버 앱(브랜드 커넥트 → 여행 커넥트)에서 발급한 4% 제휴 단축 링크(`naver.me`)로 교체하고 `affiliate: true` 적용 (버튼 문구: `네이버 호텔에서 최저가 비교`, 보조 링크는 그대로 유지).
- 링크별 실제 연결 숙소 검증 결과 (2026-12-28, `naver.me` → `brandconnect.naver.com/connect/{id}` → `gw-brandconnect` redirect → `hotels.naver.com` 상품 페이지 제목):
  - `[01]` 정동진 썬크루즈 호텔 → <https://naver.me/xwoIpONr> → 썬크루즈 호텔&리조트 (상품 `1_11731892`)
  - `[02]` 토모노야 시그니처 료칸 남해 → <https://naver.me/I5wYfnl1> → 토모노야 시그니처 료칸 남해 AB (상품 `1_1448713754`)
  - `[03]` 호텔 센트럴베이 광안리 → <https://naver.me/GgUbz1vU> → 호텔센트럴베이 (상품 `1_1479586940`)
  - `[04]` 씨사이드 인 여수 호텔 앤 리조트 → <https://naver.me/Ghw6kBUU> → 씨사이드인여수호텔앤리조트 (상품 `1_1755515016`)
  - `[05]` 리슈빌 시그니처 호텔 앤 리조트 → <https://naver.me/59lr5dV4> → 리슈빌시그니처 (상품 `1_2009005267`)
  - `[06]` 라한셀렉트 경주 → <https://naver.me/x9VytOnd> → hotels.naver.com `11609515` 「라한셀렉트 경주」 · 2026-12-28 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20261228-06-ad-badge.png` · 웹 업로드 커밋 `36e626e`, 로컬 `6e43822`) · 교체 전 NOL 링크 <https://nol.yanolja.com/stay/domestic/3001175?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[07]` 제주 봄그리고가을 호텔&리조트 → <https://naver.me/5MvRc7sl> → hotels.naver.com `19558302` 「봄 그리고 가을리조트」(제주 서귀포시 성산읍 해맞이해안로 2660 · 2027-01-05~06 2인 최저 67,041원~) · 2026-12-29 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20261229-07-ad-badge.png` · 로컬 커밋 `8d49f3c`) · 교체 전 NOL 링크 <https://nol.yanolja.com/stay/domestic/3001285?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[08]` 거제 프래밀리 풀빌라 앤 호텔 → <https://naver.me/GEdoFXi4> → hotels.naver.com `37555589` 「프래밀리풀빌라호텔」(경남 거제시 일운면 거제대로 2308 · 2성급 · 2027-01-05~06 1박 2인 60,660원~) · 2026-12-29 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20261229-08-ad-badge.png`) · 교체 전 NOL 링크 <https://nol.yanolja.com/stay/domestic/3013212?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[09]` 켄싱턴호텔 평창 → <https://naver.me/52aK56AB> → hotels.naver.com `37230621` 「켄싱턴호텔 평창」(강원 평창군 진부면 진고개로 231 · 5성급 · 네이버 4.0/5) · 2026-12-30 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20261230-09-ad-badge.png`) · 교체 전 NOL 링크 <https://nol.yanolja.com/stay/domestic/3000675?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[10]` 통영 스탠포드 호텔앤리조트 → <https://naver.me/5imDVmnd> → hotels.naver.com `1104350668` 「스탠포드호텔앤리조트」(경남 통영시 도남로 347 · 4성급 · 네이버 4.5/5) · 2026-12-30 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20261230-10-ad-badge.png`) · 교체 전 NOL 링크 <https://nol.yanolja.com/stay/domestic/3012725?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[12]` 한옥 풀빌라 가평재 → <https://naver.me/FLE7Y3rv> → hotels.naver.com `1660874232` 「한옥 풀빌라 가평재」(경기 가평군 상면 원흥길 76-40 · 2급 · 호텔스컴바인 9.2/10 · 링크 랜딩은 2027-01-07~08 2인 기준) · 2026-12-31 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20261231-12-ad-badge.png`) · 교체 전 링크 <https://hotels.naver.com/accommodation/search/detail/domestic/1660874232?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · 보조 링크 NOL 유지
  - `[13]` 도화온천풀빌라 → <https://naver.me/5746qUot> → hotels.naver.com `1931668880` 「도화온천풀빌라」(전남광주 구례군 산동면 관산구산길 14-28 · 2급 · 0507-1354-4487 · 링크 랜딩은 2027-01-08~09 2인 기준 3관 354,000원) · 2027-01-01 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20270101-13-ad-badge.png`) · 교체 전 링크 <https://hotels.naver.com/accommodation/search/detail/domestic/1931668880?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · 보조 링크 NOL 유지
  - `[14]` 빌라코지 풀빌라 → <https://naver.me/xk9v7GDY> → hotels.naver.com `1820753009` 「빌라코지 풀빌라」(경기 가평군 청평면 호반로 753-7 · 2급 · 링크 랜딩은 2027-01-08~09 2인 기준 201호 아틱A 160,050원) · 2027-01-01 라이브 반영 확인(AD 뱃지 · 버튼 라벨 · `rel="noopener noreferrer nofollow sponsored"` · 스크린샷 `_check/live-20270101-14-aff.png`) · 교체 전 링크 <https://hotels.naver.com/accommodation/search/detail/domestic/1820753009?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · 보조 링크 NOL 유지
- 교체 전 사용하던 NOL 링크 백업 (2027-01-05~06, 2인):
  - `[01]` <https://nol.yanolja.com/stay/domestic/1000114130?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[02]` <https://nol.yanolja.com/stay/domestic/10046481?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[03]` <https://nol.yanolja.com/stay/domestic/1000110235?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[04]` <https://nol.yanolja.com/stay/domestic/10045743?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
  - `[05]` <https://nol.yanolja.com/stay/domestic/10065947?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>

## 2026-12-29 [07] 제주 봄그리고가을 호텔&리조트 카드 추가

- `[07]` **제주 · 성산 오션뷰 6만원대** — `no: 7`, `name: "제주 봄그리고가을 호텔&리조트"`, 평점 4.7 · 후기 5,735 (NOL) / 9.1 · 2,634 (여기어때)
- 2027-01-05(화)~06(수) 1박 성인 2인 · NOL 회원가: **A동 4층 디럭스 더블 오션뷰(2인) 정상가 300,000원 → 77% 반짝특가 67,500원** (A동 3층 패밀리 트윈 오션뷰(4인) 67,500원 77% · A동 2층 디럭스 트윈 오션뷰(4인·취사가능) 77,000원 · A동 1층 패밀리 트윈 가든뷰(4인·취사가능) 61,380원 69% · B동 주니어 스위트 오션뷰(6인) 195,300원 51% · B동 로얄 스위트 오션뷰-월풀불포함(4인) 227,850원 64% · 주말 1.9~10도 67,500원~ · 여기어때 92,000원)
- 현재 링크: NOL <https://nol.yanolja.com/stay/domestic/3001285?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06> · `affiliate: false` · 보조 링크 여기어때 <https://www.yeogi.com/domestic-accommodations/7255?checkIn=2027-01-05&checkOut=2027-01-06&personal=2>
- 썸네일: `assets/stay-07.jpg` (800×600 · 메타데이터 없음 · 훅 컷 4:3 크롭)
- **네이버 여행 커넥트 4% 링크 교체 완료(2026-12-29)**: `no: 7` `link` = <https://naver.me/5MvRc7sl>, `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (여기어때 `subLink` 유지).
- 참고: 야외수영장은 5월 1일~10월 12일만 운영(겨울 미운영) · 일부 객실만 취사 가능 · 일부 객실에서 우도·성산일출봉 오션뷰 · 3월 A동 리뉴얼 예정.

## 2026-12-29 [08] 거제 프래밀리 풀빌라 앤 호텔 카드 추가

- `[08]` **거제 · 겨울 루프탑 온수풀 호캉스** — `no: 8`, `name: "거제 프래밀리 풀빌라 앤 호텔"`, 평점 4.8 · 후기 1,153 (NOL 4.82) / 9.4 · 1,286개 평가 (여기어때)
- 2027-01-05(화)~06(수) 1박 성인 2인 · NOL 회원가: **호텔동 프랜드 스탠다드 - 오션뷰 불가(2인·31.3㎡) 정상가 200,000원 → 66% 반짝특가 67,397원** (체크인 시 랜덤 배정 31.3㎡ 동일 67,397원 · 프랜드 스탠다드 72,584원(63%) · 프랜드 더블 하프오션뷰 103,695원(48%) · 프랜드 스위트 124,434원(37%) · 풀빌라 패밀리 허니문 2인 조식 무료 155,539원(50%) / 전용풀 온수 무료 191,621원(47%) · 풀빌라 패밀리 골드 전용풀 온수 무료 212,360원(75%·정상가 850,000원) · 주말 1.9~10 104,731원~ · 여기어때 76,546원~ 쿠폰가)
- 현재 링크: NOL <https://nol.yanolja.com/stay/domestic/3013212?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06> · `affiliate: false` · 보조 링크 여기어때 <https://www.yeogi.com/domestic-accommodations/7526?checkIn=2027-01-05&checkOut=2027-01-06&personal=2>
- 썸네일: `assets/stay-08.jpg` (800×600 · 메타데이터 없음 · 루프탑 온수풀 주간 컷 4:3 크롭)
- 365일 루프탑 온수풀 · 노천스파·사우나·자쿠지(호텔동 기준 인원 무료 · 15:00~21:30) · 와현해수욕장 차 2분 · 풀빌라 7종 개인 수영장(미온수 30도 1회 100,000원 사전예약) · 조식 뷔페 성인 18,000원 · 12.31(목) 17:00 전 취소 시 수수료 50%
- **네이버 여행 커넥트 4% 링크 교체 완료(2026-12-29)**: `no: 8` `link` = <https://naver.me/GEdoFXi4>, `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (여기어때 `subLink` 유지).

## 2026-12-30 [09] 켄싱턴호텔 평창 카드 추가

- `[09]` **평창 · 5성급 설경 호캉스** — `no: 9`, `name: "켄싱턴호텔 평창"`, 평점 4.5 · 후기 1,143 (NOL 4.47) / 8.7 · 1,013개 평가 (여기어때)
- 2027-01-05(화)~06(수) 1박 성인 2인 · NOL 회원가: **디럭스 더블 산 전망(2인·33㎡) 정상가 359,000원 → 74% 89,900원** (프리미어 더블 공원 전망 129,900원(71%) · 디럭스 패밀리 트윈(3인) 109,900원(71%) · 디럭스 온돌(3인) 119,900원(69%) · 조식 2인 PKG 149,900원(58%) · 커넥팅 패밀리 하이브리드(6인) 169,900원(76%) · 주말 1.9~10 269,900원~ · 여기어때 89,900원 / 3% 쿠폰가 87,608원)
- 현재 링크: NOL <https://nol.yanolja.com/stay/domestic/3000675?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06> · `affiliate: false` · 보조 링크 여기어때 <https://www.yeogi.com/domestic-accommodations/6518?checkIn=2027-01-05&checkOut=2027-01-06&personal=2>
- 썸네일: `assets/stay-09.jpg` (800×600 · 메타데이터 없음 · 훅 컷(눈 덮인 정원) 4:3 크롭)
- 한국관광협회 5성급 인증(2024.05.27) · 2만평 프랑스식 정원 '켄싱턴 가든' · 사계절 실내 수영장·사우나 B1층(09:00~18:00 · 1회 2시간 성인 19,900원) · 오대산·월정사 차 7분 · KTX 진부역 차 10분 · 알펜시아 스키장 차 20분 · 조식 모닝 뷔페 '소금강' 성인 29,900원(주중)/35,900원(주말) · 무료 주차 · **NOL·여기어때 이 요금제는 취소·환불 불가**
- **네이버 여행 커넥트 4% 링크 교체 완료(2026-12-30)**: `no: 9` `link` = <https://naver.me/52aK56AB>, `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (여기어때 `subLink` 유지).

## 2026-12-30 [10] 통영 스탠포드 호텔앤리조트 카드 추가

- `[10]` **통영 · 4성급 오션뷰 리조트** — `no: 10`, `name: "통영 스탠포드 호텔앤리조트"`, 평점 4.7 · 후기 1,538 (NOL 4.73) / 9.4 · 972개 평가 (여기어때)
- 2027-01-05(화)~06(수) 1박 성인 2인 · NOL 회원가: **슈페리어 랜덤배정 오션뷰(2인·26.2㎡·체크인 시 침대 배정) 초강력특가 130,100원** (NOL특가 63% 131,080원 · 정상가 360,000원 · 슈페리어 더블·트윈 오션뷰 158,200원(56%) · 조식 1인 포함 더블 158,200원(60%) · 조식 2인 포함 트윈 180,800원(58%) · 디럭스 하버뷰 205,660원(51%) · 패밀리 스탠다드 하버뷰(최대 3인) 207,920원(55%) · 세미 스위트 오션뷰 255,380원(60%) · 온돌 스위트(4인) 280,240원(46%) · 주말 1.9~10 190,000원~ · 여기어때 122,970원)
- 현재 링크: NOL <https://nol.yanolja.com/stay/domestic/3012725?adultCount=2&checkInDate=2027-01-05&checkOut=2027-01-06> · `affiliate: false` · 보조 링크 여기어때 <https://www.yeogi.com/domestic-accommodations/49850?checkIn=2027-01-05&checkOut=2027-01-06&personal=2>
- 썸네일: `assets/stay-10.jpg` (800×600 · 메타데이터 없음 · 훅 컷(오션뷰 거실) 4:3 크롭)
- 한국관광협회 4성급 인증(2024.06.11) · 도남관광단지·도남해수욕장 앞 · 한려수도조망케이블카 1.3km · 스카이라인루지 1.4km · 해수 사우나 B1(07:00~21:00 · 투숙객 성인 8,000원) · 조식 뷔페 '카페 스탠포드' 1F(성인 40,000원 / 투숙객 30,000원) · **루프탑 인피니티 풀은 동계 휴장(1월 1일~4월 23일·12월)** · 호텔형 최대 2인 · 12.31(목) 17:00 전까지 취소 시에도 수수료 40% · 무료 주차
- **네이버 여행 커넥트 4% 링크 교체 완료(2026-12-30)**: `no: 10` `link` = <https://naver.me/5imDVmnd>, `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (여기어때 `subLink` 유지).

## 2026-12-31 [11] 스테이안영 카드 추가

- `[11]` **대전 · 천장 열리는 사계절 온수풀 독채** — `no: 11`, `name: "스테이안영"`, 평점 4.8 · 후기 20 (NOL 4.84)
- 2027-01-05(화)~06(수) 1박 성인 2인 · NOL 회원가: **B동 104호 Standard Pool(기준 2인·최대 4인·59㎡·복층 침대방 1·욕실 1) 239,000원 → 8% 219,000원 + 온수풀 60,000원(필수·현장결제) = 2인 총 279,000원** (B동 103·104·105·106호 같은 요금 · A동 102호(기준 4인·최대 9인·105㎡·침대방+온돌방·욕실 2·실내 자쿠지) 439,000원 + 온수풀 60,000원 = 4인 499,000원 · 주말 1.9~10 B동 104호 419,000원(4%) + 온수풀 60,000원 · 추가 성인 40,000원 / 유아동 30,000원(12개월 미만 무료·인원수 포함) · 전기그릴 20,000원)
- 현재 링크: NOL <https://nol.yanolja.com/stay/domestic/10066182?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06> · `affiliate: false` · 보조 링크 없음(여기어때·네이버예약 미확인)
- 썸네일: `assets/stay-11.jpg` (800×600 · 메타데이터 없음 · 훅 컷(열린 천장 아래 온수풀) 4:3 크롭)
- 전 객실 독채(1팀 1동·8동) · 사계절 인피니티 온수풀 수심 1.1m · 전자동 천장·창문 · 침대 위 천창(투명 유리 천장 침실) · A동 실내 자쿠지·온돌방 · 성인·아동·보행기튜브 구비 · 방수기저귀 1인 2장 무료 · 체크인 15:00 / 체크아웃 11:00 · 무료 주차 · 전 객실 금연 · 반려동물 불가 · 대전 중구 뿌리공원로 29(뿌리공원 바로 옆·안영IC 인접)
- **네이버 여행 커넥트 4% 링크 교체 대기**: 숙소명 「스테이안영」 — 발급되면 `no: 11` `link` = naver.me URL, `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true`로 교체.

## 2026-12-31 [12] 한옥 풀빌라 가평재 카드 추가

- `[12]` **가평 · 한옥 독채 옹기 온수풀** — `no: 12`, `name: "한옥 풀빌라 가평재"`, 평점 4.0 · 후기 4 (NOL 4.0) / 여기어때 9.1 · 53개 평가 / 호텔스컴바인 9.2/10
- 2027-01-05(화)~06(수) 1박 · 기준 4인·최대 8인(27평·89.1㎡) 한옥 독채: **가평재 제2~6채 149,000원~ (NOL)** · 네이버 호텔 154,000원(트립비토즈 '겨울 온수풀 & 불멍 스테이/주중') · 제7채 129,000원(옹기풀 없음) · 제1·8·9·10채 1/5~6 마감 · 주말 1.9~10 제4·6채 390,000원 · 제8·10채 360,000원
- 현재 링크: 네이버 호텔 <https://hotels.naver.com/accommodation/search/detail/domestic/1660874232?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · `affiliate: false` · 보조 링크 NOL <https://nol.yanolja.com/stay/domestic/10067866?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
- 썸네일: `assets/stay-12.jpg` (800×600 · 메타데이터 없음 · 훅 컷(한옥 창 너머 산 + 실내 옹기풀) 4:3 크롭)
- 전 객실 독채 한옥 10채(채마다 개별 마당) · 전통 흙가마에서 구운 3.3×3.6m 옹기 POOL(실내·미온수 33℃까지 50,000원 현장결제·9:30~22:00·제7·8채는 없음) · 탁 트인 산 전망(운악산) · 계곡 인접 · 실내 정글짐·트램플린 · 침대룸(킹1)+온돌룸+거실+화장실 1 · 벽난로 25,000원 · 야외 불멍 20,000원 · 개별 바베큐 25,000원(4인 이하) · 추가 인원 1인 20,000원(만 7세 이하 15,000원·만 2세 이하 무료) · 체크인 15:00 / 체크아웃 11:00 · 경기 가평군 상면 원흥길 76-40
- **네이버 여행 커넥트 4% 링크 교체 완료(2026-12-31)**: `no: 12` `link` = <https://naver.me/FLE7Y3rv> (→ hotels.naver.com `1660874232` 「한옥 풀빌라 가평재」), `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (보조 링크 NOL 유지).

## 2027-01-01 [13] 도화온천풀빌라 카드 추가

- `[13]` **구례 · 천연 온천수 독채 · 프라이빗 노천탕** — `no: 13`, `name: "도화온천풀빌라"`, 평점 5.0 · 후기 22 (NOL 5.0) / 여기어때 10(7)·1관 기준
- 2027-01-05(화)~06(수) 1박 · 성인 2인 · 독채: **게르마늄 온천풀빌라 1관·3관(기준 2인·최대 5인) 정상가 700,000원 → 57% 299,000원 (NOL)** · 4관 339,000원(51%) · 2관 마감 · 5관 700,000원 · 여기어때 299,040원~ · 주말 1.9~10 2·3관 399,000원(43%)
- 현재 링크: 네이버 호텔 <https://hotels.naver.com/accommodation/search/detail/domestic/1931668880?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · `affiliate: false` · 보조 링크 NOL <https://nol.yanolja.com/stay/domestic/10052173?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
- 썸네일: `assets/stay-13.jpg` (800×600 · 메타데이터 없음 · 훅 컷(김 서린 프라이빗 노천탕) 4:3 크롭)
- 전 객실 독채 5채(1~4관 최대 5인·5관 최대 6인) · 국내 유일 게르마늄 천연 온천수 · 매일 전수교체 · 프라이빗 노천탕 1회 50,000원(현장결제·입실 후 저녁 7시 전 급수·약 2시간) · 개별 온천수영장 미온수 33도 200,000원 / 냉천수 70,000원 · 추가 성인 50,000원 / 소인 40,000원(24개월 미만 무료) · 바비큐 30,000원 · 석식 2인 70,000원 · 체크인 16:00 / 체크아웃 11:00 · 전남 구례군 산동면 관산구산길 14-28
- **네이버 여행 커넥트 4% 링크 교체 완료(2027-01-01)**: `no: 13` `link` = <https://naver.me/5746qUot> (→ hotels.naver.com `1931668880` 「도화온천풀빌라」), `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (보조 링크 NOL 유지).

## 2027-01-01 [14] 빌라코지 풀빌라 카드 추가

- `[14]` **가평 · 청평호 리버뷰 · 프라이빗 실내 온수풀** — `no: 14`, `name: "빌라코지 풀빌라"`, 평점 4.97 · 후기 1,383 (NOL 4.97)
- 2027-01-05(화)~06(수) 1박 · 성인 2인: **201호 아틱A(기준 2인·최대 4인·82.6㎡·다락·프라이빗 온수풀) 정상가 299,000원 → 61% 116,100원 (NOL 회원가)** · 102호 코지데크뷰 125,100원(58%) · 301호·401호 아틱 129,000원(56%) · 202호 복층시너리(기준 4인) 143,100원(52%) · 402호 복층 히노끼 179,000원(40%) · L01 코지아웃도어풀(기준 4인) 189,000원(36%) · 주말 1.9~10 201호·301호 239,000원(52%)~
- 온수풀 80,000원(사전예약 필수·현장결제) · 전기그릴 30,000원(사전결제) · 추가 인원 1인 30,000원 · 취소수수료 20%(1.2 00:00 전)
- 현재 링크: 네이버 호텔 <https://hotels.naver.com/accommodation/search/detail/domestic/1820753009?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · `affiliate: false` · 보조 링크 NOL <https://nol.yanolja.com/stay/domestic/10054623?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
- 썸네일: `assets/stay-14.jpg` (800×600 · 메타데이터 없음 · 훅 컷(청평호 리버뷰 실내 온수풀) 4:3 크롭)
- 전 객실 청평호 리버뷰 · 2023년 7월 신축 · 전 객실 프라이빗 온수풀(8개 호실) · 402호 히노끼탕 · 202호 창가 원형 욕조 · 인피니티풀은 4월 중순~10월 중순 운영 · 체크인 15:00 / 체크아웃 11:00 · 경기 가평군 청평면 호반로 753-7
- **네이버 여행 커넥트 4% 링크 교체 완료(2027-01-01)**: `no: 14` `link` = <https://naver.me/xk9v7GDY> (→ hotels.naver.com `1820753009` 「빌라코지 풀빌라」), `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (보조 링크 NOL 유지).

## 2027-01-02 [15] 가온재독채풀빌라 카드 추가

- `[15]` **강화도(석모도) · 하루 한 팀 독채 · 개인 미온수 수영장** — `no: 15`, `name: "가온재독채풀빌라"`, 평점 4.84 · 후기 257 (NOL 4.84) · 네이버 호텔 3급 · 인천 강화군 삼산면 석모리 9-23 (도로명 인천광역시 강화군 삼산면 삼산북로263번길 47-14)
- 2027-01-05(화)~06(수) 1박 · 성인 2인: **가온재 독채(기준 4인·최대 10인·231.4㎡·복층·더블 침대 3개·개인 미온수 수영장) 정상가 359,000원 → 19% 288,100원 (NOL 회원가)** · 미온수 수영장 70,000원(1박·필수·현장결제) · 숯+그릴 50,000원(현장결제·숯불 19시까지) · 장작 1망 20,000원 · 추가 인원 1인 성인·취학아동 30,000원 / 미취학·영유아 20,000원 · 코너스톤풀빌라(기준 2인·최대 4인·독채 아님) 54% 162,100원 · 코너스톤201 162,100원(54%) · 베어스톤(독채)·코너스톤301 예약마감 · 주말(1.9~10) 가온재 766,000원(35%) · 코너스톤풀빌라 378,100원(68%)
- 현재 링크: 네이버 호텔 <https://hotels.naver.com/accommodation/search/detail/domestic/1185082594?dCheckIn=2027-01-05&dCheckOut=2027-01-06&dAdultCnt=2> · `affiliate: false` · 보조 링크 NOL <https://nol.yanolja.com/stay/domestic/10044893?adultCount=2&checkInDate=2027-01-05&checkOutDate=2027-01-06>
- 썸네일: `assets/stay-15.jpg` (800×600 · 메타데이터 없음 · 훅 컷(개인 미온수 수영장과 창밖 초록 산) 4:3 크롭)
- 하루 한 팀 3층 독채(231.4㎡·침실 3) · 1층 거실 옆 개인 미온수 수영장(입실~퇴실 온도 유지·튜브 구비) · 마당 화로 불멍 · 실내 숯불 바비큐장 · 잔디 정원 · 체크인 15:00~22:00 / 체크아웃 11:00 · 반려동물 불가 · 전 객실 금연
- **네이버 여행 커넥트 4% 링크 교체 완료(2027-01-02)**: `no: 15` `link` = <https://naver.me/FhugERhQ> (→ hotels.naver.com `1185082594` 「가온재독채풀빌라」 · 인천 강화군 삼산면 삼산북로263번길 47-14 · 3급 · `dtm_source=brandconnect&dtm_medium=affiliate` · 랜딩 2027-01-09~10 2인 기준, 도착지 일치 확인 · 랜딩 스크린샷 `work/stay-hotdeal-site/_check/naver-FhugERhQ-landing-20270102.png`), `linkLabel` = `네이버 호텔에서 최저가 비교`, `affiliate: true` (보조 링크 NOL 유지).

## 검색 동작

- `1`, `01`, `[01]`, `1호`, `1번` → 해당 번호만 표시
- `강릉`, `남해`, `일출`, `료칸`, `자쿠지`, `썬크루즈`, `토모노야` 등 → 지역·테마·숙소명·키워드 부분 일치 (여러 단어는 모두 포함)
- 상단 번호 칩(`전체` / `[01] 강릉` / `[02] 남해`)으로 바로 필터
- `https://peter005374-jpg.github.io/stay-hotdeal/#01` 처럼 해시로 바로 열기 가능

## 고지

- ※ 이 포스팅은 네이버 여행 커넥트 활동의 일환으로, 예약 발생 시 수수료를 제공받습니다.
- ※ 이 페이지에는 제휴 링크(네이버 여행 커넥트·NOL mate 등)가 포함될 수 있으며, 링크를 통한 예약 발생 시 일정액의 수수료를 제공받습니다.
- ※ 가격·잔여 객실은 2026-12-26~2027-01-02 검색 기준이며 실시간으로 변동됩니다.
- 이미지: 숙소 공식 홍보 이미지(또는 제휴 플랫폼 등록 이미지) 클린 컷. 인스타 게시물의 문구 오버레이·로고·주소는 넣지 않았습니다.
- 가격·객실 근거: `work/travel-carousel/east-coast-sunrise-20261226.md`, `work/travel-carousel/winter-hotspring-20261226.md`, `work/travel-carousel/shorts03-meta.txt`
