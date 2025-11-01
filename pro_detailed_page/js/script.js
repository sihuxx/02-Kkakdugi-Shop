const pro = document.getElementById("pro")
pro.style.color = "rgb(24, 116, 255)"

const loginAfter = document.querySelectorAll("#login-after")
const loginBox = document.querySelector(".login-box")
const closeBtn = document.querySelector(".close")
const backgroundFilter = document.querySelector(".background-filter")

const proDetailCutBtn = document.querySelector(".pro-detailed-cut")
const proInfoBox = document.getElementById("pro-info-box-cut")

const toggleBtns = document.querySelectorAll(".toggle-box")
const toggleBoxes = document.querySelectorAll(".toggle")

const proDetailBtn = document.querySelector(".pro-detailed-btn")
const buyGuideBtn = document.querySelector(".buy-guide-btn")

const sizeBtns = document.querySelectorAll(".size-btn")

const quantityCount = document.getElementById("quantity-count")
const priceContent = document.getElementById("price")
const plusBtn = document.getElementById("plus-btn")
const minusBtn = document.getElementById("minus-btn")
let price = 23200
let count = 1

plusBtn.addEventListener('click', () => {
  plusQuantity()
})

minusBtn.addEventListener('click', () => {
  minusQuantity()
})

function plusQuantity() {
  count += 1
  quantityCount.textContent = count
  priceContent.textContent = (price * count).toLocaleString() + '원'
}

function minusQuantity() {
  if (count > 1) {
    count -= 1
    quantityCount.textContent = count
    priceContent.textContent = (price * count).toLocaleString() + '원'
  }
}

quantityCount.textContent = count
priceContent.textContent = (price * count).toLocaleString() + '원'

sizeBtns.forEach(btn => { // sizeBtns에 foreach를 돌려 각 항목 선택
  btn.addEventListener('click', () => { // 각 btn 클릭했을 때 
    sizeBtns.forEach(b => { // 각 버튼에 붙어있던
      b.classList.remove("size-box-toggle") // 클래스를 삭제하고
    })

    btn.classList.add("size-box-toggle") // 클릭한 버튼엔 클래스를 붙인다
  })
})

proDetailBtn.addEventListener('click', () => {
  buyGuideBtn.style = ''
  proDetailBtn.style.color = 'black'
  proDetailBtn.style.borderBottom = '2px solid black'
})

buyGuideBtn.addEventListener('click', () => {
  proDetailBtn.style = ''
  buyGuideBtn.style.color = 'black'
  buyGuideBtn.style.borderBottom = '2px solid black'
})

proDetailCutBtn.addEventListener('click', () => {
  if (!proInfoBox.classList.contains("active")) { // 문자열 검색
    proDetailCutBtn.textContent = "상품 상세 접기"
    proInfoBox.classList.add("active")
  }
  else {
    proDetailCutBtn.textContent = "상품 상세 펼치기"
    proInfoBox.classList.remove("active")
  }
})

toggleBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    toggleBoxes[index].classList.toggle("toggle-active")
  })
})

loginAfter.forEach(btn => {
  btn.addEventListener('click', () => {
    // document.body.style.overflow = "hidden" // 스크롤 막음
    loginBox.style.display = 'flex'
    backgroundFilter.style.visibility = 'visible'

    loginBox.animate(
      [
        { transform: 'translateY(0px)', opacity: 0 },
        { transform: 'translateY(-150px)', opacity: 1 },
      ],
      {
        duration: 350,
        easing: "ease",
        fill: "forwards"
      }
    )
    backgroundFilter.animate(
      [
        { opacity: 0, visibility: 'hidden' },
        { opacity: 1, visibility: 'visible' },
      ],
      {
        duration: 350,
        easing: "ease",
        fill: "forwards"
      }
    )
  })
})


backgroundFilter.addEventListener("click", () => {
  // document.body.style.overflow = "" // 스크롤 품
  loginBox.animate(
    [
      { transform: 'translateY(-150px)', opacity: 1 },
      { transform: 'translateY(0px)', opacity: 0 },
    ],
    {
      duration: 350,
      easing: "ease-out",
      fill: "forwards"
    }
  )
  backgroundFilter.animate(
    [
      { opacity: 1, visibility: 'visible' },
      { opacity: 0, visibility: 'hidden' },
    ],
    {
      duration: 350,
      easing: "ease-out",
      fill: "forwards"
    }
  )
})

closeBtn.addEventListener('click', () => {
  loginBox.animate(
    [
      { transform: 'translateY(-150px)', opacity: 1 },
      { transform: 'translateY(0px)', opacity: 0 },
    ],
    {
      duration: 350,
      easing: "ease-out",
      fill: "forwards"
    }
  )
  backgroundFilter.animate(
    [
      { opacity: 1, visibility: 'visible' },
      { opacity: 0, visibility: 'hidden' },
    ],
    {
      duration: 350,
      easing: "ease-out",
      fill: "forwards"
    }
  )
})

