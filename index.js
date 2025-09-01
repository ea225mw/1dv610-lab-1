//---------- REFERENCES ----------
const form = document.querySelector('form')
const nameDiv = document.querySelector('#nameDiv')
const presentationDiv = document.querySelector('#presentationDiv')
const boldName = document.querySelector('#boldName')
const welcomeDiv = document.querySelector('#welcomeDiv')
const banditLangugaeDiv = document.querySelector('#banditLanguageDiv')

//---------- REGULAR EXPRESSIONS ----------
const allowedCharRegEx = /^[\p{L}\s-]+$/u; // Matches all charachters that Unicode classifies as letters, plus whitespace and -.

const justLettersRegEx = /\p{L}+/gu // Matches all charachters that Unicode classifies as letters.

//---------- EVENT LISTENERS ----------
form.addEventListener('submit', (event) => {
  event.preventDefault()
  const submittedName = event.target[0].value
  if (allowedCharRegEx.test(submittedName)) {
    printWelcomeMessage(submittedName)  
  }
})

//---------- FUNCTIONS ----------
function printWelcomeMessage(name) {
  const trimmedName = name.trim()
  const numberOfLetters = countLetters(trimmedName)
  const banditLanguageName = banditLanguageConversion(trimmedName)

  boldName.textContent = `Välkommen ${trimmedName}!`
  welcomeDiv.textContent = `Det var ett vackert namn! Det innehåller ${numberOfLetters} bokstäver.`

  banditLangugaeDiv.innerHTML = `
    <div class="jollyroger">🏴‍☠️</div>
    <div>Ditt namn skrivs så här på rövarspråket: <span>${banditLanguageName}</span></div>
    <div class="jollyroger">🏴‍☠️</div>`
}

function countLetters(name) {
  let numberOfLetters = 0

  const justLettersArray = name.match(justLettersRegEx)

  for (const element of justLettersArray) {
    numberOfLetters += element.length
  }
  return numberOfLetters
}

function banditLanguageConversion(name) {
  const consonantsRegEx = /[BCDFGHJKLMNPQRSTVXZbcdfghjklmnpqrstvxz]/g

  let banditLanguageName = ''

  for (let i = 0; i < name.length; i++) {
    let char = name.charAt(i)
    if (char.match(consonantsRegEx)) {
      banditLanguageName += `${char}o${char.toLowerCase()}`
    } else {
      banditLanguageName += char
    }
  }
  const lowerCaseName = banditLanguageName.toLowerCase()
  const transformedName = lowerCaseName.charAt(0).toUpperCase() + lowerCaseName.slice(1)
  return transformedName
}