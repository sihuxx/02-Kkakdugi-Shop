const fanLetter = document.getElementById("fanletter")
fanLetter.style.color = "rgb(24, 116, 255)"

const loginAfter = document.querySelectorAll("#login-after")
const loginBox = document.querySelector(".login-box")
const closeBtn = document.querySelector(".close")
const backgroundFilter = document.querySelector(".background-filter")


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