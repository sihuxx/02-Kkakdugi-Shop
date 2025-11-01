const idInput = document.getElementById("id")
const pwInput = document.getElementById("pw")
const gobtn = document.querySelector(".go")
const back = document.querySelector(".back")

document.getElementById("btn").addEventListener('click', () => {
  const id = idInput.value // 로그인 아이디
  const pw = pwInput.value // 로그인 패스워드
  const saveduser = JSON.parse(localStorage.getItem("userinfo"))
  // saveduser에 userinfo에 저장한 유저들의 정보를 모두 불러옴.

  const user = saveduser.find((users) => {
    return id === users.id
  })  // user에 로그인한 아이디와 saveduser에 저장 되어있는 정보 중 아이디가 일치하는 객체를 찾음.

  if (user.id === id && user.pw === pw) { // 찾은 객체의 아이디와 로그인 아이디가 같고, 찾은 객체의 패스워드가 로그인 패스워드와 같다면
    const frame = { // 프레임 객체 생성
      id: user.id, // id는 찾은 객체의 유저 아이디
      nickname: user.nickname // nickname은 찾은 객체의 유저 아이디
    }
    location.href = "index_signIn.html" // 위 if문 검사를 끝낸 후 인덱스 페이지로 이동
    localStorage.setItem("loggedUser", JSON.stringify(frame)) // loggedUser라는 키값에 frame을 문자열로 바꿔서 저장함
  } else {
    alert("아이디 또는 비밀번호가 일치하지 않습니다.") // 만약 if문을 만족하지 못할 시 경고문 알림창 출력
  }
})


back.addEventListener('click', () => {
  history.back()
})

function checkBool() {
  const isBool =
    id.value.trim() !== "" && pw.value.trim() !== ""

    
  gobtn.disabled = !isBool

  if (isBool) {
    gobtn.style.color = "white"
    gobtn.style.backgroundColor = "rgb(39, 108, 255)"
    gobtn.style.cursor = "pointer"
  }
  else {
    gobtn.style.color = ""
    gobtn.style.backgroundColor = ""
    gobtn.style.cursor = ""
  }
}

[id, pw].forEach(input => {
  input.addEventListener('input', checkBool)
})

checkBool()