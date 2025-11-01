# 02: KkakDugi Shop

### 프로젝트 개요
실력 향상과 동시에 좋아하는 캐릭터인 꺅두기에 관련한 사이트를 제작하고 싶은 맘에 만든 꺅두기 마플샵 클론코딩 사이트. 

### 프로젝트 설명
전체적인 디자인 및 기능은 거의 모두 원본 사이트인 [꺅두기샵 공식 굿즈샵](https://marpple.shop/kr/kkyakdugi?srsltid=AfmBOopRkL44nhumMU1C4rJ2L1F8dfr_ZTucurf8KYq8uhKSBxk6KFhR)과 동일하며, 캐릭터 꺅두기의 굿즈인 티셔츠, 그립톡 등을 판매하고 그에 대한 리뷰를 남길 수 있는 사이트이다. 몇몇 오류와 추가하지 못한 기능들이 조금씩 존재하며, 당시의 부족한 지식으로 비효율적으로 코딩한 부분이 조금씩 존재한다.

### 페이지 구성
- 로그인 전 메인 페이지 - index.html
- 로그인 후 메인 페이지 - index_signIn.html
- 회원가입 페이지 - sign-up.html
- 로그인 페이지 - sign-in.html
- 로그인 전 팬레터 페이지 - ../fanLetter_page/fanLetter.html
- 로그인 후 팬레터 페이지 - ../fanLetter_page_signIn/fanLetter.html
- 로그인 전 상품 목록 페이지 - ../pro_page_list/pro_page_all.html
- 로그인 후 상품 목록 페이지 - ../pro_page_list-signIn/pro_page_all.html
- 상품 상세 페이지 -
  - ../pro-detailed-page/pro_detailed_page_01 
  - ../pro-detailed-page/pro_detailed_page_02
  - ../pro-detailed-page/pro_detailed_page_03
  - ../pro-detailed-page/pro_detailed_page_04
  - ../pro-detailed-page/pro_detailed_page_05
  - ../pro-detailed-page/pro_detailed_page_06
  - ../pro-detailed-page/pro_detailed_page_07
  - ../pro-detailed-page/pro_detailed_page_08

### 개발 기간
2025.07.25 ~ 2025.08.05

### 기능
- localstorage를 통한 회원가입 및 로그인 기능
- localstorage에 저장된 닉네임 및 아이디 기반 유저 정보 확인 및 로그아웃 기능
- vanilla JS를 통한 프론트엔드 구현
- animate 함수를 통한 UI 애니메이션 기능
- 로그인 유효성 검사 기능을 통한 로그인 요청 알람 모달 구현
- 각 상품 목록 JSON 구현
- 만들어둔 상품 목록 JSON를 통해 각 상품 별 정보를 불러와서 각 상품 상세 페이지를 효율적으로 구현
- 각 상품 별 색깔을 JSON에 저장하여 상품 내에서 다른 색깔 클릭 시 JSON으로 해당 색깔의 상품 정보 이미지가 불러와지는 기능
- 상세 페이지 내 상품 개수 증가 시 가격도 함께 증가하는 기능
- 팬레터 페이지 작성 시 계정 별 localstorage에 저장 및 추후 삭제 가능 기능
- 상품 상세페이지 안내사항 토글 기능
- 스크롤 높이에 따라 달라지는 헤더 디자인 기능

### 기술 스택
- HTML
- CSS
- JS
