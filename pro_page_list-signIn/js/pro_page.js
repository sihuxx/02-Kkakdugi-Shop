const pro = document.getElementById("pro")
pro.style.color = "rgb(24, 116, 255)"

const background = document.querySelector("body")
const userIcon = document.getElementById("user")
const profileBox = document.querySelector(".profile-box")

const all = document.getElementById("all")
const clothes = document.getElementById("clothes")
const goods = document.getElementById("goods")
const accessory = document.getElementById("accessory")

const proBox = document.querySelector(".pro-list-box")
const listA = document.querySelectorAll(".list-a")

const dugiProArrayALL = [
  {
    name: "사색두기 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_01.png",
    src: "../pro_detailed_page/pro_detailed_page_01.html"
  },
  {
    name: "댄싱두기처럼 춤을 잘 추게 되는 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_02.png",
    src: "../pro_detailed_page/pro_detailed_page_02.html"
  },
  {
    name: "두기카 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_03.png",
    src: "../pro_detailed_page/pro_detailed_page_03.html"
  },
  {
    name: "뒷면 두기카 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_04.png",
    src: "../pro_detailed_page/pro_detailed_page_04.html"
  },
  {
    name: "두기카 후드티",
    price: 31400,
    image: "../image/dugi_Tshirts_05.png",
    src: "../pro_detailed_page/pro_detailed_page_05.html"
  },
  {
    name: "아무 지능이 없는 베이비두기 스마트톡",
    price: 10000,
    image: "../image/dugi_06.png",
    src: "../pro_detailed_page/pro_detailed_page_06.html"
  },
  {
    name: "아무 지능이 없는 베이비두기 키링",
    price: 8900,
    image: "../image/dugi_07.webp",
    src: "../pro_detailed_page/pro_detailed_page_07.html"
  },
  {
    name: "두기카 에어팟프로2 하드케이스",
    price: 13900,
    image: "../image/dugi_08.webp",
    src: "../pro_detailed_page/pro_detailed_page_08.html"
  }
]

const dugiProArrayClothes = [
  {
    name: "사색두기 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_01.png",
    src: "../pro_detailed_page/pro_detailed_page_01.html"
  },
  {
    name: "댄싱두기처럼 춤을 잘 추게 되는 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_02.png",
    src: "../pro_detailed_page/pro_detailed_page_02.html"
  },
  {
    name: "두기카 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_03.png",
    src: "../pro_detailed_page/pro_detailed_page_03.html"
  },
  {
    name: "뒷면 두기카 티셔츠",
    price: 23200,
    image: "../image/dugi_Tshirts_04.png",
    src: "../pro_detailed_page/pro_detailed_page_04.html"
  },
  {
    name: "두기카 후드티",
    price: 31400,
    image: "../image/dugi_Tshirts_05.png",
    src: "../pro_detailed_page/pro_detailed_page_05.html"
  }
]

const dugiProArrayGoods = [
  {
    name: "아무 지능이 없는 베이비두기 키링",
    price: 8900,
    image: "../image/dugi_07.webp",
    src: "../pro_detailed_page/pro_detailed_page_07.html"
  }
]

const dugiProArrayAccessory = [
  {
    name: "아무 지능이 없는 베이비두기 스마트톡",
    price: 10000,
    image: "../image/dugi_06.png",
    src: "../pro_detailed_page/pro_detailed_page_07.html"
  },
  {
    name: "두기카 에어팟프로2 하드케이스",
    price: 13900,
    image: "../image/dugi_08.webp",
    src: "../pro_detailed_page/pro_detailed_page_08.html"
  }
]

function productData(arrays) {
  const proBox = document.querySelector(".pro-list-box")

  arrays.forEach(product => {
    const proHtml = document.createElement("div")
    proHtml.innerHTML = `
      <a class="pro" href="${product.src}">
        <img src="${product.image}" alt="">
        <h6>꺅두기샵</h6>
        <p>${product.name}</p>
        <h2>${product.price.toLocaleString()}원</h2>
      </a>
      `
    proBox.appendChild(proHtml)
  })
}

function clearAColor() {
  listA.forEach(lista => {
    lista.style.color = ""
  })
}

all.addEventListener('click', () => {
  proBox.innerHTML = ""
  productData(dugiProArrayALL)
  clearAColor()
  all.style.color = 'black'
})

clothes.addEventListener('click', () => {
  proBox.innerHTML = ""
  productData(dugiProArrayClothes)
  clearAColor()
  clothes.style.color = 'black'
})

goods.addEventListener('click', () => {
  proBox.innerHTML = ""
  productData(dugiProArrayGoods)
  clearAColor()
  goods.style.color = 'black'
})

accessory.addEventListener('click', () => {
  proBox.innerHTML = ""
  productData(dugiProArrayAccessory)
  clearAColor()
  accessory.style.color = 'black'
})

userIcon.addEventListener('click', () => {
  profileBox.classList.toggle("active")
})

function UserProfile() {
  const userData = localStorage.getItem("loggedUser")
  const user = JSON.parse(userData)
  const userProfileBox = document.querySelector(".profile-box")

  if (!user) {
    alert("로그인 상태가 아닙니다")
    location.href = "../sign-in.html"
  }

  const userHtml = document.createElement("div")
  userHtml.classList.add("profile-info-box")
  userHtml.innerHTML = `
    <img src="https://mblogthumb-phinf.pstatic.net/MjAyMDAyMTBfODAg/MDAxNTgxMzA0MTE3ODMy.ACRLtB9v5NH-I2qjWrwiXLb7TeUiG442cJmcdzVum7cg.eTLpNg_n0rAS5sWOsofRrvBy0qZk_QcWSfUiIagTfd8g.JPEG.lattepain/1581304118739.jpg?type=w800">
    <div class="profile-p-box">
      <h1>${user.nickname}</h1>
      <p>${user.id}</p>
      <a href="./index.html">로그아웃</a>
    </div>
  `
  userProfileBox.appendChild(userHtml)
}


UserProfile()
productData(dugiProArrayALL)