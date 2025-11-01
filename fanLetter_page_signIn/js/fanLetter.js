const fanLetter = document.getElementById("fanletter")
fanLetter.style.color = "rgb(24, 116, 255)"

const userIcon = document.getElementById("user")
const profileBox = document.querySelector(".profile-box")

const fanInput = document.getElementById("fanInput")
const fanBtn = document.getElementById("fanBtn")
const reviewContainer = document.querySelector(".review-container")

const date = new Date() // date에 새 날짜 데이터 생성
const year = date.getFullYear(); // year에 년도 데이터 저장
const tomonth = date.getMonth() + 1; // tomonth에 월 데이터 저장 (현재 월보다 1 적게 나와서 + 1 해야함)
const todate = date.getDate(); // todate에 현재 일 데이터 저장
const TodayDate = year + "." + tomonth + "." + todate; // 2025. 7. 31 형태로 나오게 저장

const userData = localStorage.getItem("loggedUser") // userinfo에 저장된 유저 정보값을 userData에 저장 후
const user = JSON.parse(userData) // user에 객체 값으로 바꿔서 재 저장

if (!user) { // 만약 유저가 존재하지 않으면
  alert("로그인이 필요합니다.") // 재 로그인 요청 후
  location.href = "../sign-in.html" // 로그인 창 이동
}

userIcon.addEventListener('click', () => { // 유저 아이콘 클릭 시
  profileBox.classList.toggle("active") // 프로필 박스가 나타남
})


function UserProfile() { // 프로필 박스 생성 함수
  const userProfileBox = document.querySelector(".profile-box")

  const userHtml = document.createElement("div") 
  userHtml.classList.add("profile-info-box")
  userHtml.innerHTML = `
    <img src="https://mblogthumb-phinf.pstatic.net/MjAyMDAyMTBfODAg/MDAxNTgxMzA0MTE3ODMy.ACRLtB9v5NH-I2qjWrwiXLb7TeUiG442cJmcdzVum7cg.eTLpNg_n0rAS5sWOsofRrvBy0qZk_QcWSfUiIagTfd8g.JPEG.lattepain/1581304118739.jpg?type=w800">
    <div class="profile-p-box">
      <h1>${user.nickname}</h1>
      <p>${user.id}</p>
      <a href="../index.html">로그아웃</a>
    </div>
  `
  userProfileBox.appendChild(userHtml) // 프로필 박스에 만든 HTML
}

function addFanLetter(text) {
  if (!fanInput.value.trim()) return; // 공백이 존재하면 재입력 시도

  const fanLetter = document.createElement("div") // fanLetter에 div 생성 후 저장
  fanLetter.classList.add("review") // fanLetter에 review 클래스 붙임
  fanLetter.innerHTML = `
  <div class="top">
          <img
            src="https://mblogthumb-phinf.pstatic.net/MjAyMDAyMTBfODAg/MDAxNTgxMzA0MTE3ODMy.ACRLtB9v5NH-I2qjWrwiXLb7TeUiG442cJmcdzVum7cg.eTLpNg_n0rAS5sWOsofRrvBy0qZk_QcWSfUiIagTfd8g.JPEG.lattepain/1581304118739.jpg?type=w800"
            alt="">
          <div class="top-in-box">
            <h5>${user.nickname}</h5>
            <p>${TodayDate}</p>
          </div>
        </div>
        <p>${text}</p> `

  reviewContainer.appendChild(fanLetter)
  // review가 모아진 reviewContainer에 새 리뷰 저장

  uploadToLocalstorage() // 리뷰를 로컬스토리지에 업로드하는 함수
  addToDelBtn() // 리뷰에 삭제 버튼을 부여하는 함수
}

function uploadToLocalstorage() { // 로컬스토리지에 리뷰를 업로드 하는 함수
  localStorage.setItem("reviewList", JSON.stringify(reviewContainer.innerHTML))
  // reviewList라는 키값으로 reviewContainer에 저장된 리뷰들을 문자열로 모두 저장함
}

function localReview() {  // 로컬스토리지에 업로드된 리뷰를 실시간으로 불러오는 함수
  // uploadToLocalstorage()
  const reviewList = JSON.parse(localStorage.getItem("reviewList")) // reviewList에 아래에서 저장한 reviewContainer 안 리뷰들을 저장한 값을 불러옴
  reviewContainer.innerHTML = reviewList // reviewContainer에 그 리뷰들을 집어넣음
  // 맨 아래에 선언함으로서 새로고침 해도 팬레터를 계속 업로드 해도 계속 로컬스토리지에 저장됨으로서 작성한 팬레터가 유지됨. 
}

fanBtn.addEventListener('click', () => { // 등록 버튼
  addFanLetter(fanInput.value) // 팬레터의 textContent = fanInput.value
  fanInput.value = "" // 위 함수를 거친 후 입력창을 비우고
  fanInput.focus() // 다시 입력창에 포커스시킴
})

fanInput.addEventListener('keydown', (e) => { // 엔터 눌러도 등록되게
  if (e.key === 'Enter') { // 만약 인풋을 포커스한 채로 엔터를 눌렀다면
    fanBtn.click() // 등록 버튼을 클릭한 것과 같은 이벤트
  }
})


function addToDelBtn() { // 삭제 버튼 추가 함수
  const reviews = document.querySelectorAll(".review") // reviews에 모든 리뷰들을 다 불러옴

  reviews.forEach(review => { // 모든 리뷰에 forEach를 돌려서 다중선택
    const reviewName = review.querySelector("h5").textContent // 모든 리뷰에서 닉네임 칸인 h5를 떼옴

    if (reviewName == user.nickname) { // 만약 유저의 닉네임과 리뷰에 적힌 닉네임이 같다면
      const delBtn = document.createElement("button") // 삭제 버튼 생성 후
      delBtn.classList.add("deleteBtn") // 클래스 목록에 .deleteBtn 추가
      delBtn.textContent = "삭제" // 버튼에 삭제 글자를 넣음

      delBtn.onclick = () => { // 삭제 버튼 클릭 시
        review.remove() // 자기 자신 리뷰를 삭제하고
        uploadToLocalstorage() // 그 삭제한 값을 로컬스토리지에 업로드함
      }

      review.append(delBtn) // 리뷰의 자식 요소에 삭제 버튼을 추가
    }
  });
}

localReview() // 로컬 리뷰 함수 호출, 팬레터 정보 불러옴

addToDelBtn() // 각 팬레터에 삭제 버튼 부여

UserProfile()



// uploadToLocalstorage()를 여기서 호출하게 될 시 로컬스토리지에 새로고침한 상태가 바로 업로드 되면서 새 팬레터가 추가되지 않음.
// 즉 팬레터 추가 및 삭제 시에만 로컬스토리지에 그 리뷰를 업로드하고, 처음부터 업로드 하지 않음.