const form = document.querySelector('form')
const nameDiv = document.querySelector('#nameDiv')
const presentationDiv = document.querySelector('#resultDiv')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const submittedName = event.target[0].value
  printWelcomeMessage(submittedName)
})

function printWelcomeMessage(name) {
  const trimmedName = name.trim()
  const numberOfLetters = countLetters(trimmedName)
  const banditLanguageName = banditLanguageConversion(trimmedName)

  presentationDiv.innerHTML = ''

  const welcomeDiv = document.createElement('div')
  welcomeDiv.textContent = `${trimmedName}! Det var ett vackert namn! Det innehåller ${numberOfLetters} bokstäver.`

  const banditLangugaeDiv = document.createElement('div')
  banditLangugaeDiv.textContent = `Ditt namn skrivs så här på rövarspråket: ${banditLanguageName}`

  presentationDiv.append(welcomeDiv, banditLangugaeDiv)
}

function countLetters(name) {
  const lettersRegEx = /\p{L}+/gu // Matches all charachters that Unicode classifies as letters.
  let numberOfLetters = 0

  const justLettersArray = name.match(lettersRegEx)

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
  return banditLanguageName
}