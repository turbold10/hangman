const hangmanContainer = document.getElementById('hangman-container')
const alphabetContainer = document.getElementById('alphabet')
const randomWord = document.getElementById('random-word')
const failedCountEl = document.getElementById('failed-count')
const hangmanImg = document.getElementById('hangman-img')
const restartBtn = document.getElementById('restart-game')

const alphabet = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
];

const randomWords = ['pinecone', 'GG', 'turuu', 'surguuli']
let clickedLetter = []

const randomNumber = Math.floor(Math.random() * randomWords.length)
const word = randomWords[randomNumber]

let display = ''

for (let i = 0; i < word.length; i++) {
  display = display + '_ '
}

randomWord.innerHTML = display
console.log(word)
let fail = 0

function isLose() {
  if (fail === 7) {
    alert('lost')
    const lostEl = document.createElement('div')
    lostEl.innerHTML = 'lost'
    hangmanContainer.appendChild(lostEl)
  }
  console.log('working inside fn')
}


function isWin() {
  if (randomWord.innerHTML.toLowerCase() === word.toLowerCase() && fail < 7) {
    alert('win')
  }
}

for (let i = 0; i < alphabet.length; i++) {
  const alphabetButton = document.createElement('button')
  alphabetButton.innerHTML = alphabet[i]

  alphabetButton.addEventListener('click', function () {
    alphabetButton.disabled = true
    clickedLetter.push(alphabet[i])
    let displayLetter = ''

    if (word.toUpperCase().includes(alphabet[i]) === false) {
      fail = fail + 1
      failedCountEl.innerHTML = `Fail: ${fail}`
      hangmanImg.src = `./images/${fail}.jpg`
    }

    isLose()

    for (let j = 0; j < word.length; j++) {
      if (clickedLetter.includes(word[j].toUpperCase())) {
        displayLetter = displayLetter + word[j]
        randomWord.innerHTML = displayLetter
      } else {
        displayLetter = displayLetter + '_ '
        randomWord.innerHTML = displayLetter
      }
    }

    isWin()
  })

  alphabetContainer.appendChild(alphabetButton)
}

restartBtn.addEventListener('click', function () {
  window.location.reload()
})