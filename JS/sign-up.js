document.getElementById("btn").addEventListener("click", () => {
    const id = document.getElementById("id").value
    const pw = document.getElementById("pw").value
    const nickname = document.getElementById("nickname").value
    const user = { id, pw, nickname }

    const userList = JSON.parse(localStorage.getItem("userinfo"))
    // userinfo에 저장된 유저 정보 불러옴

    if (!userList) { // 만약에 userinfo에 아무런 정보도 저장되어있지 않다면
        localStorage.setItem("userinfo", "[]")
        // userinfo라는 key값으로 배열 생성
        const userLists = JSON.parse(localStorage.getItem("userinfo"))
        // userLists에 userinfo 배열 저장
        userLists.push(user) // 배열에 user 정보값 (아이디, 비번, 닉네임) 집어넣기
        localStorage.setItem("userinfo", JSON.stringify(userLists)) // 로컬스토리지에 첫 유저 정보값 업데이트
    } else {
        userList.push(user) // 배열에 user 정보값 (아이디, 비번, 닉네임) 집어넣기
        localStorage.setItem("userinfo", JSON.stringify(userList)) //로컬스토리지에 새로운 유저 정보값 업데이트
    }

    // 처음에 유저 정보가 존재하지 않으면 새 배열을 생성함. 그 후 생성한 배열 안에 유저의 정보값을 집어넣고 로컬스토리지에 유저의 정보값을 업데이트함.
    // 처음에 유저 정보가 존재하면 이미 생성된 배열에 유저의 정보값을 집어넣고 다시 로컬스토리지에 새로운 유저의 정보값을 업데이트함.
})

const checkAll = document.getElementById("accept") // 전체 선택
const check = document.querySelectorAll(".checkbox") // 모든 체크박스
const btn = document.querySelector(".go") // 가입 버튼
const back = document.querySelector(".back")

checkAll.addEventListener("change", () => { // 전체 선택 체크박스 클릭 시
    check.forEach(checks => { // 모든 체크박스의 체크 상태를
        checks.checked = checkAll.checked
        // 전체 선택의 체크 상태와 동일하게 만든다
        // 전체 선택 체크 취소 :: 모든 체크박스 체크 취소
        // 전체 선택 체크 :: 모든 체크박스 체크
    })
})

check.forEach(checks => { // 모든 체크박스를
    checks.addEventListener('change', () => {
        // 체크박스가 클릭 되었을 때
        const allchecked = Array.from(check).every(i => i.checked)
        // Array.from :: 체크박스들을 배열로 전환 (원래 형태는 NodeJs)
        // every :: 모든 요소가 조건 만족하는지 확인하는 함수
        // > 모든 체크박스 i가 체크되어있는지 확인
        // >> 체크되어있으면 true, 아니면 false (boolen 값)
        checkAll.checked = allchecked
        // allchecked의 true 혹은 false 값을 가져와서 checked 상태 반영
    })
})

back.addEventListener('click', () => {
    history.back()
})

btn.addEventListener("click", () => {
    location.href = "sign-in.html"
})

function checkBool() {
    const isBool = // 조건 검사 변수 생성
        id.value.trim() !== "" && // 만약 id input의 입력값아 공백이 아니고
        pw.value.trim() !== "" && // 만약 pw input의 입력값아 공백이 아니고
        nickname.value.trim() !== "" && // 만약 nickname input의 입력값아 공백이 아니고
        checkAll.checked // 만약 전체 선택이 체크 되어있다면 True,
    // 조건 중 하나라도 만족하지 않을 시 False

    btn.disabled = !isBool // 만약 isBool의 bool값이 false라면 버튼 비활성화
    // disabled :: 비활성화

    if (isBool) { // 만약 모든 조건을 만족한다면
        btn.style.color = "white" // 버튼 컬러를 흰색으로 바꾸고
        btn.style.backgroundColor = "rgb(39, 108, 255)"
        btn.style.cursor = "pointer"
    }
    else {
        btn.style.color = ""
        btn.style.backgroundColor = ""
        btn.style.cursor = ""
    }
}

[id, pw, nickname].forEach(input => {
    input.addEventListener("input", checkBool)
})

checkAll.addEventListener("change", checkBool)