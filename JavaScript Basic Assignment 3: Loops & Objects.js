/******************************************************************************
------------------------------------
!READ THE TASK DESCRIPTION CAREFULLY!
------------------------------------

1.

Use a regular 'for loop' to iterate through the `people` array and do the following:

- If the object's `name` value is "Otto", none of the changes below should be made
  to that object (hint: use the `continue` keyword).

- Create a new key on each person object in the array called "city" and set the value
  to a random city from the `cities` array.

- Create a new key on each person object called "title" and set it to "Mr." for
  men and "Ms." for women.

- Increase the age by 2.

- Add "coding" to the beginning of the hobbies array in each object.

**PS**: Use only one loop to do all of the steps above.

Use `console.log(people)` after the loop to check that the changes are correct.

Use your loop to calculate the combined age of all the person objects
and store it in the variable `combinedAge`.

Then, after the loop, use the combined age to calculate the average age
for everyone, and store it in the variable `averageAge`.

Do the calculations AFTER you add two years to the age, and remember, skip Otto!

******************************************************************************/

// Write the code for task 1 here :

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
	{
		name: "Thomas",
		male: true,
		age: 23,
		hobbies: ["cycling", "football", "pool"]
	},
	{
		name: "Susan",
		male: false,
		age: 26,
		hobbies: ["jogging", "travelling", "dancing"]
	},
	{
		name: "Monica",
		male: false,
		age: 21,
		hobbies: ["skateboarding", "guitar", "concerts"]
	},
	{
		name: "Avery",
		male: true,
		age: 28,
		hobbies: ["writing", "games", "memes"]
	},
	{
		name: "Phillip",
		male: true,
		age: 24,
		hobbies: ["boxing", "wrestling", "mma"]
	},
	{
		name: "Otto",
		male: true,
		age: 36,
		hobbies: ["movies", "cinema", "music"]
	},
	{
		name: "Annabelle",
		male: false,
		age: 30,
		hobbies: ["makeup", "fashion", "shopping"]
	},
	{
		name: "Cathy",
		male: false,
		age: 18,
		hobbies: ["design", "drawing", "css"]
	}
];

let combinedAge = 0;
let peopleCount = 0;

// Normal for loop
for (let i = 0; i < people.length; i++) {
	// If the person is Otto, skip the rest of this loop
	if (people[i].name === "Otto") {
		continue;
	}

	// Pick a random city from the cities array
	let randomIndex = Math.floor(Math.random() * cities.length);
	people[i].city = cities[randomIndex];

	// Add title depending on male value
	if (people[i].male === true) {
		people[i].title = "Mr.";
	} else {
		people[i].title = "Ms.";
	}

	// Increase age by 2
	people[i].age = people[i].age + 2;

	// Add coding to the beginning of hobbies
	people[i].hobbies.unshift("coding");

	// Add this person's age to combinedAge
	combinedAge = combinedAge + people[i].age;

	// Count this person, because Otto is skipped
	peopleCount++;
}

let averageAge = combinedAge / peopleCount;

console.log(people);
console.log("Combined age:", combinedAge);
console.log("Average age:", averageAge);


/******************************************************************************
2.

Create the following function:

The function should take one number as a parameter.

The function should return an array with random numbers between 1 and 6.
The length of the array is decided by the number the function receives as a parameter
(think of it as the number of dice we are rolling).

Examples:
diceRoller(4) should return something like: [4, 1, 2, 6]
diceRoller(6) should return something like: [5, 5, 6, 2, 3, 4]

Add a second parameter to the function that decides how many sides the dice should have.
diceRoller(5, 20) should return an array with 5 random numbers from 1-20.

******************************************************************************/

// Write the code for task 2 here

function diceRoller(numberOfDice, sides) {
	let results = [];

	for (let i = 0; i < numberOfDice; i++) {
		let randomNumber = Math.floor(Math.random() * sides) + 1;
		results.push(randomNumber);
	}

	return results;
}

// Tests
console.log(diceRoller(4, 6));
console.log(diceRoller(6, 6));
console.log(diceRoller(5, 20));

/******************************************************************************
3.

Create the following function:

The function should take one array of strings as a parameter.

Inside the function, do the following:

Write a loop that iterates through the strings in the array, and does the following:
- Remove spaces from the beginning and end of each word.
- Convert all the words to lowercase.

Use a "for...of" loop.

After the loop, use a method to join the array into one single string
with one space between the words (" "), and return the resulting string.

Example:
[" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"]
should return:
"this text needs to be cleaned up"

******************************************************************************/

// Write the code for task 3 here

function cleanWords(wordsArray) {
	let cleanedWords = [];

	for (let word of wordsArray) {
		let cleanWord = word.trim().toLowerCase();
		cleanedWords.push(cleanWord);
	}

	let finalString = cleanedWords.join(" ");

	return finalString;
}

// Test
console.log(
	cleanWords([" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"])
);



/******************************************************************************
4.

Complete the function below to achieve the following:

Return the string received in the first parameter with the following changes:

Each letter in the string that matches `charA` (the second parameter) should be replaced
with `charB` (the third parameter), and VICE VERSA — that means letters that
match `charA` should be swapped with `charB`, and letters that match `charB` should
be swapped with `charA`.

Examples:

doubleSwap("this is a string", "i", "s")
should return "thsi si a itrsng"

doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a")
should return "maybe another approach is necessary"

doubleSwap("what is the point of this?", "o", "t")
should return "whao is ohe ptino tf ohis?"

******************************************************************************/

function doubleSwap(string, charA, charB) {
	let newString = "";

	for (let i = 0; i < string.length; i++) {
		if (string[i] === charA) {
			newString = newString + charB;
		} else if (string[i] === charB) {
			newString = newString + charA;
		} else {
			newString = newString + string[i];
		}
	}

	return newString;
}

// Tests
console.log(doubleSwap("this is a string", "i", "s"));
console.log(doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a"));
console.log(doubleSwap("what is the point of this?", "o", "t"));

/******************************************************************************
5.

EXTRA CHALLENGE:

(Solving this task is not required, only for those who want an extra challenge)

Create a function called `helloChecker` that takes a string as a parameter.

Write code that checks all the words in the string to find out if any of them
match the word for "hello" in any of these languages:

- hello (English)
- ciao (Italian)
- salut (French)
- hallo (German)
- hola (Spanish)
- czesc (Polish)

If any of the words in the string match one of these, the function should return:
"HELLO detected in (name of the language)."

If none of the words in the string match, the function should return:
"No HELLO detected."

PS: Make sure the function is case-insensitive; both "Hello" and "hello" should be detected.

I have added some test variables to check your function.

******************************************************************************/

// Write the code for task 5 here

const greetings = [
	"Hello, how are you today?",
	"Diciamo ciao prima di andare!",
	"Salut, ça va bien?",
	"Kannst du mich hören? Hallo!",
	"Hva er regex?",
	"Nos saludamos con un alegre hola.",
	"Ona pomachała i powiedziała cześć z uśmiechem.",
	"Good afternoon gentlemen!"
];

function helloChecker(sentence) {
	// Make sentence lowercase
	let lowerSentence = sentence.toLowerCase();

	// Remove punctuation symbols
	lowerSentence = lowerSentence.replace(/[.,!?]/g, "");

	// Split sentence into words
	let words = lowerSentence.split(" ");

	for (let word of words) {
		if (word === "hello") {
			return "HELLO detected in English.";
		} else if (word === "ciao") {
			return "HELLO detected in Italian.";
		} else if (word === "salut") {
			return "HELLO detected in French.";
		} else if (word === "hallo") {
			return "HELLO detected in German.";
		} else if (word === "hola") {
			return "HELLO detected in Spanish.";
		} else if (word === "czesc" || word === "cześć") {
			return "HELLO detected in Polish.";
		}
	}

	return "No HELLO detected.";
}

// Tests
for (let greeting of greetings) {
	console.log(helloChecker(greeting));
}