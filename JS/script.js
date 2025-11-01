const header = document.querySelector("header")
const dugi = document.querySelector(".dugi-img")
const dugiBox = document.querySelector(".dugimom-box")
const dugiBoxHtml = dugiBox.innerHTML
const loginAfter = document.querySelectorAll("#login-after")
const loginBox = document.querySelector(".login-box")
const closeBtn = document.querySelector(".close")
const backgroundFilter = document.querySelector(".background-filter")

const user = JSON.parse(localStorage.getItem("loggedUser"))

const dugiProArray = [
  {
    name: "사색두기 티셔츠",
    price: 23200,
    image: "./image/dugi_Tshirts_01.png",
    src: "./pro_detailed_page/pro_detailed_page_01.html"
  },
  {
    name: "댄싱두기처럼 춤을 잘 추게 되는 티셔츠",
    price: 23200,
    image: "./image/dugi_Tshirts_02.png",
    src: "./pro_detailed_page/pro_detailed_page_02.html"
  },
  {
    name: "두기카 티셔츠",
    price: 23200,
    image: "./image/dugi_Tshirts_03.png",
    src: "./pro_detailed_page/pro_detailed_page_03.html"
  },
  {
    name: "뒷면 두기카 티셔츠",
    price: 23200,
    image: "./image/dugi_Tshirts_04.png",
    src: "./pro_detailed_page/pro_detailed_page_04.html"
  },
  {
    name: "두기카 후드티",
    price: 31400,
    image: "./image/dugi_Tshirts_05.png",
    src: "./pro_detailed_page/pro_detailed_page_05.html"
  },
  {
    name: "아무 지능이 없는 베이비두기 스마트톡",
    price: 10000,
    image: "./image/dugi_06.png",
    src: "./pro_detailed_page/pro_detailed_page_06.html"
  },
  {
    name: "아무 지능이 없는 베이비두기 키링",
    price: 8900,
    image: "./image/dugi_07.webp",
    src: "./pro_detailed_page/pro_detailed_page_07.html"
  },
  {
    name: "두기카 에어팟프로2 하드케이스",
    price: 13900,
    image: "./image/dugi_08.webp",
    src: "./pro_detailed_page/pro_detailed_page_08.html"
  }
]

function productData() {
  const itemBox = document.querySelector(".item-box")

  dugiProArray.forEach(product => {
    const itemHtml = document.createElement("div")
    itemHtml.innerHTML = `
      <a class="item" href="${product.src}">
        <img src="${product.image}" alt="">
        <h6>꺅두기샵</h6>
        <p>${product.name}</p>
        <h2>${product.price.toLocaleString()}원</h2>
      </a>
      `
    itemBox.appendChild(itemHtml)
  })
}



window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on")
    dugi.style.display = "none"
    dugiBox.innerHTML = `<a href="index.html" class="dugishop">
    <img src="./image/dugimom.png">
    <h3>꺅두기샵</h3>
    </a>`
  }
  else {
    header.style.transition = ".3s"
    header.classList.remove("on")
    dugi.style.display = "block"
    dugiBox.innerHTML = dugiBoxHtml
  }
})

loginAfter.forEach(btn => {
  btn.addEventListener('click', () => {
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

productData()