const form = document.querySelector('form')
const nameDiv = document.querySelector('#nameDiv')
const resultDiv = document.querySelector('#resultDiv')

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const submittedName = event.target[0].value
  printWelcomeMessage(submittedName)
})

function printWelcomeMessage(name) {
  const numberOfLetters = countLetters(name)
  resultDiv.innerHTML = ''
  const div = document.createElement('div')
  div.textContent = `${name}! Det var ett vackert namn! Det innehåller ${numberOfLetters} bokstäver.`
  resultDiv.append(div)
}

function countLetters(name) {
  const lettersRegEx = /\p{L}+/gu
  let numberOfLetters = 0

  const justLettersArray = name.match(lettersRegEx)

  for (const element of justLettersArray) {
    numberOfLetters += element.length
  }
  return numberOfLetters
}