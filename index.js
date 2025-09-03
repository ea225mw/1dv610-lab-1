//---------- REFERENCES ----------
const form = document.querySelector('form')
const nameDiv = document.querySelector('#nameDiv')
const presentationDiv = document.querySelector('#presentationDiv')
const boldName = document.querySelector('#boldName')
const welcomeDiv = document.querySelector('#welcomeDiv')
const banditLangugaeDiv = document.querySelector('#banditLanguageDiv')
const inputElement = document.querySelector('input')

//---------- REGULAR EXPRESSIONS ----------
const allowedCharRegEx = /^[\p{L}\s-]+$/u; // Matches all charachters that Unicode classifies as letters, plus whitespace and -.

const justLettersRegEx = /\p{L}+/gu // Matches all charachters that Unicode classifies as letters.

//---------- EVENT LISTENERS ----------
form.addEventListener('submit', (event) => {
  event.preventDefault()
  const submittedName = event.target[0].value
  if (allowedCharRegEx.test(submittedName)) {
    printWelcomeMessage(submittedName.trim())
  }
})

//---------- FUNCTIONS ----------

/**
 * Prints different messages regarding the submitted name.
 * 
 * @param {String} name - The submitted name.
 */
function printWelcomeMessage(name) {
  const numberOfLetters = countLetters(name)
  const banditLanguageName = convertToBanditLanguage(name)
  const reversedName = reverseLetterOrder(name)

  boldName.textContent = `Välkommen ${name}!`
  welcomeDiv.innerHTML = `
  <div>
    Det var ett vackert namn! Det innehåller ${numberOfLetters} bokstäver och läses det baklänges blir det <span>${reversedName}.</span>
  </div>`


  banditLangugaeDiv.innerHTML = `
    <div class="jollyroger">🏴‍☠️</div>
    <div>Ditt namn skrivs så här på rövarspråket: <span>${banditLanguageName}</span></div>
    <div class="jollyroger">🏴‍☠️</div>`

  inputElement.value = ''
}

/**
 * Counts the number of letters in the submitted name. Dashes, whitespaces or other characters than letters is excluded.
 * 
 * @param {String} name - The submitted name.
 * @returns {Number} - The number of letters in the name.
 */
function countLetters(name) {
  let numberOfLetters = 0

  // match() returns an array with the parts of the name that is letters. 
  // For example, "Eva-Maria" would result in this array: ["Eva", "Maria"]
  const justLettersArray = name.match(justLettersRegEx)

  for (const element of justLettersArray) {
    numberOfLetters += element.length
  }
  return numberOfLetters
}

/**
 * Converts the submitted name into "Bandit Language" ("Rövarspråket" in Swedish.)
 * 
 * @param {String} name - The submitted name.
 * @returns {String} - The converted name.
 */
function convertToBanditLanguage(name) {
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

  if (banditLanguageName.includes(' ')) {
    return makeFirstLetterUpperCase(lowerCaseName)
  } else {
    return lowerCaseName.charAt(0).toUpperCase() + lowerCaseName.slice(1)
  }
}

/**
 * Makes the first letters in names that includes whitespaces upper-case.
 * 
 * @param {String} name - The name to be transformed.
 * @returns {String} - The tranformed name.
 */
function makeFirstLetterUpperCase(name) {
  let transformedName = ''
  const splittedName = name.split(' ')
  splittedName.forEach((element) => {
    const char = element.charAt(0)
    const newString = element.replace(char, char.toUpperCase())
    transformedName += newString + ' '
  })

  return transformedName.trim()
}

/**
 * Reverses the name.
 * 
 * @param {String} name - The submitted name.
 * @returns {String} - The reversed name.
 */
function reverseLetterOrder(name) {
  const nameArray = Array.from(name)
  const reversedNameArray = nameArray.reverse()
  let reversedNameString = ''

  reversedNameArray.forEach((letter) => {
    reversedNameString += letter.toLowerCase()
  })

  if (reversedNameString.includes(' ')) {
    const test = makeFirstLetterUpperCase(reversedNameString)
    return test
  }

  return reversedNameString.charAt(0).toUpperCase() + reversedNameString.slice(1)
}

inputElement.focus()