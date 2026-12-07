import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_EN: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "The Arrow Robot",
      goal: "Sequences and instructions",
      task: "Draw a 4 × 4 grid. Choose a toy as your robot and another toy as the goal. Make forward, turn right, and turn left arrows, then build and test a route.",
      hint: "Give one instruction at a time. If the robot goes the wrong way, change just one arrow.",
    },
    {
      title: "The Floor Is Lava",
      goal: "Planning and debugging",
      task: "Look at the grid with lava squares. Program a safe route to the star, then try another sequence and fix it without touching the lava.",
      hint: "Follow the left edge upward, then cross along the top edge.",
    },
    {
      title: "A Story in Three Commands",
      goal: "Order of actions",
      task: "Choose a character and tell what happens at the beginning, in the middle, and at the end. Show the three actions with drawings or ScratchJr blocks.",
      hint: "Move one action and check how the story changes.",
    },
    {
      title: "The Character Moves",
      goal: "Start events and movement",
      task: "In ScratchJr, choose a background and a character. Add a start block and movement blocks to bring the character near an object.",
      hint: "Start with a few steps and check where the character ends up.",
    },
    {
      title: "Repeat the Dance",
      goal: "Repetition",
      task: "Create a dance with two different moves. Use the Repeat block to run the sequence three times, then compare it with the version without a loop.",
      hint: "Put only the moves you want to repeat inside Repeat.",
    },
    {
      title: "The Turtle Race",
      goal: "Comparing parameters",
      task: "Choose two characters and set up a short race. Change how far each one travels and see which arrives first.",
      hint: "Change one number at a time so you can see its effect.",
    },
    {
      title: "Big, Small, Invisible",
      goal: "Appearance and sequence",
      task: "Change a character's size: small, then big, then small again. Add a pause between the actions.",
      hint: "Check that the sequence starts from the beginning each time.",
    },
    {
      title: "Sound Stars",
      goal: "Touch events",
      task: "Add three stars to the scene. Program each one to react to a touch with a different sound or movement.",
      hint: "Test each star on its own before testing them all together.",
    },
    {
      title: "A Meeting in Space",
      goal: "Events and interaction",
      task: "Move a rocket toward a planet. When the two characters meet, make the planet spin or show a message.",
      hint: "Make the meeting work first, then add the effect.",
    },
    {
      title: "The Color Message",
      goal: "Communication between characters",
      task: "Have one character send a colored message and program a second character to react when it receives the message.",
      hint: "The sending and receiving blocks must use the same color.",
    },
    {
      title: "One Door, Two Scenes",
      goal: "Story sequence",
      task: "Create two pages. On the first, the character reaches a door. On the second, the character enters a new room and says hello.",
      hint: "Decide what must happen before the story moves to the second page.",
    },
    {
      title: "The Character's Voice",
      goal: "Audio and storytelling",
      task: "Record a short line for a character and add it at the right moment in the story. Ask an adult to help with microphone permissions.",
      hint: "Record one simple line; do not say a full name or personal information.",
    },
    {
      title: "Fish on the Move",
      goal: "Continuous loops",
      task: "Create an aquarium with two fish that move by repeating a sequence. Add a simple way to stop or restart the scene.",
      hint: "Use an endless loop only for an action that should keep going.",
    },
    {
      title: "The Friendly Maze",
      goal: "Precision and debugging",
      task: "Draw a maze with a few paths. Program the character to reach the exit, test the route, and fix steps that make it hit a wall.",
      hint: "If it gets stuck, return to the last correct spot and change the next command.",
    },
    {
      title: "Catch the Star",
      goal: "Designing a game rule",
      task: "Make a simple game: the character moves toward a star and celebrates when it touches it. Test the rule more than once.",
      hint: "Build one rule at a time: movement, then meeting the star, then the celebration.",
    },
    {
      title: "Project: My Game",
      goal: "Design and testing",
      task: "Draw a game screen with a hero, a goal, and two objects. Build the scene, try playing, and explain to an adult how to win.",
      hint: "Young children should do this activity together with an adult.",
    },
  ],
  "8-10": [
    {
      title: "Explore the Coordinates",
      goal: "X and Y coordinates",
      task: "In Scratch, create a sprite and place it in the center and then in each of the four corners using coordinates. Label each position.",
      hint: "Change one coordinate at a time and notice which way the sprite moves.",
    },
    {
      title: "A Smooth Animation",
      goal: "Loops and costumes",
      task: "Switch between two sprite costumes inside a loop and add a short wait. Adjust the timing until the movement looks natural.",
      hint: "Without a wait, the loop may run too fast to see.",
    },
    {
      title: "Keyboard Controls",
      goal: "Events and input",
      task: "Create a character controlled by the arrow keys. Add boundaries so it cannot leave the screen.",
      hint: "Test one direction first, then use the same idea for the others.",
    },
    {
      title: "The Invisible Wall",
      goal: "Conditions",
      task: "Draw a colorful maze. If the character touches a wall, send it back to the previous spot or to the starting point.",
      hint: "Test the collision check before you finish the whole maze.",
    },
    {
      title: "An Effects Button",
      goal: "Events and appearance",
      task: "Add a button that changes a sprite's color and size when clicked. Add a second click that restores the original look.",
      hint: "Reset the effects when the project starts.",
    },
    {
      title: "The Character Asks a Question",
      goal: "Input and responses",
      task: "Have the character ask which animal someone likes best and use the answer to make a sentence. Use made-up answers for testing.",
      hint: "Do not collect real names, contact details, or personal information.",
    },
    {
      title: "Points for the Apple",
      goal: "Variables",
      task: "Create a variable called Score that starts at zero and increases when the player touches an apple. Add an ending screen when the score reaches five.",
      hint: "Reset the score when the game restarts.",
    },
    {
      title: "The Game Timer",
      goal: "Time and conditions",
      task: "Add a 30-second countdown. When time runs out, stop the movement and show the score.",
      hint: "Start the timer at the beginning, not only when the ending message appears.",
    },
    {
      title: "Falling Clones",
      goal: "Repetition and objects",
      task: "Make copies of little stars appear from the top at regular intervals. Delete each star when it reaches the bottom.",
      hint: "Remove copies that are no longer visible so they do not fill up the game.",
    },
    {
      title: "A Two-Question Quiz",
      goal: "Messages and conditions",
      task: "Create a quiz with two multiple-choice questions. Show a different response for a right or wrong choice and update the score.",
      hint: "Make up the questions and do not ask the player for personal information.",
    },
    {
      title: "Messages Between Sprites",
      goal: "Coordinating events",
      task: "Have one sprite send a message when it reaches the goal; another sprite should react by showing a sentence.",
      hint: "Use clear message names and check that sending and receiving match.",
    },
    {
      title: "A Sound at the Right Time",
      goal: "Events and sequence",
      task: "Add one sound at the start and one when the game is complete, but no sound during movement. Check that the events are separate.",
      hint: "Use sounds from the app library or recordings approved by an adult.",
    },
    {
      title: "The Level Maze",
      goal: "Modular design",
      task: "Create two levels that get harder. When the player reaches the first exit, move to the second level.",
      hint: "Return the character to its starting position in each level.",
    },
    {
      title: "Bug Detective",
      goal: "Debugging",
      task: "Duplicate a small project and add a harmless bug, such as a score that increases twice. Find and fix the block causing it.",
      hint: "Watch what happens, make a guess, and test one change at a time.",
    },
    {
      title: "Project: Catch the Objects",
      goal: "Combining concepts",
      task: "Build a game with controls, collectible objects, a score, and an ending condition. Write the rules and ask someone to test it.",
      hint: "Make the simplest working game first; add effects after the rules work.",
    },
    {
      title: "Project: Version 2",
      goal: "Testing and improvement",
      task: "Ask a tester to try the game. Note one problem, fix it, and compare the first version with the updated one.",
      hint: "Ask for feedback about the game; do not collect the tester's personal information.",
    },
  ],
  "11-13": [
    {
      title: "Input and Output",
      goal: "Variables and conversions",
      task: "Write a Python program that asks for a number and prints double and triple its value. Handle numeric input and try an invalid input too.",
      hint: "input() returns text: convert the value and handle ValueError.",
    },
    {
      title: "Unit Converter",
      goal: "Operators and functions",
      task: "Create one function to convert kilometers to meters and another to convert minutes to seconds. Add three tests with expected results.",
      hint: "Give each function a descriptive name and return its result.",
    },
    {
      title: "Turtle: Polygons",
      goal: "Loops and angles",
      task: "Use turtle and a for loop to draw a triangle, square, and hexagon. Reuse a function that takes the number of sides.",
      hint: "The outside angle is 360 divided by the number of sides.",
    },
    {
      title: "A Made-Up Shopping List",
      goal: "Lists and indexing",
      task: "Create a list of five made-up products. Add one item, remove one, and print the first and last items.",
      hint: "Check the list length before using an index.",
    },
    {
      title: "Guess the Number",
      goal: "Loops and conditions",
      task: "Generate a random number from 1 to 20 and keep asking for guesses until the user gets it. Say whether each guess is too high or too low.",
      hint: "Limit the number of guesses and use a clear exit message.",
    },
    {
      title: "Rock, Paper, Scissors",
      goal: "Choices and logic",
      task: "Let the user choose a move, generate the computer's move, and decide whether it is a tie or who wins. Test every combination.",
      hint: "Check for a tie first, then handle the three winning conditions.",
    },
    {
      title: "A Counting Function",
      goal: "Functions and aggregation",
      task: "Write a function that takes a list of numbers and returns the minimum, maximum, and average. Check empty lists and decimal values.",
      hint: "Do not divide by zero when the list is empty.",
    },
    {
      title: "A Score Dictionary",
      goal: "Dictionaries and updates",
      task: "Create a dictionary of made-up team names and their scores. Update one score and print the team with the most points.",
      hint: "Use fictional names, not classmates' names.",
    },
    {
      title: "Search for an Item",
      goal: "Linear search",
      task: "Write a function that searches for a value in a list and returns its position or a not-found message. Test the first item, last item, and a missing value.",
      hint: "Decide what the function should return before writing it.",
    },
    {
      title: "Sort Without sort()",
      goal: "Sorting algorithms",
      task: "Sort a short list of numbers using a simple sorting method of your choice. Print the list after each step to see how it changes.",
      hint: "Use only a few values and write down the algorithm's rule.",
    },
    {
      title: "Read a CSV",
      goal: "Files and structured rows",
      task: "Create a CSV by hand with made-up book data. Read its rows with Python's csv module and print each title and page count. Do not use personal data.",
      hint: 'Use newline="" and the csv module instead of splitting the text by hand.',
    },
    {
      title: "A Small Quiz",
      goal: "Data structures and scoring",
      task: "Store three questions in a list of dictionaries, show the choices, and calculate the final score. Add an explanation for the correct answer.",
      hint: "Keep the question text, choices, and expected answer separate.",
    },
    {
      title: "Debug with a Hypothesis",
      goal: "Testing and debugging",
      task: "Write three simple tests for a function that calculates an average. Intentionally add an edge-case bug, then fix it using the test message.",
      hint: "Reproduce the error with the smallest possible example.",
    },
    {
      title: "Word Counter",
      goal: "Strings and dictionaries",
      task: "Analyze a made-up sentence, normalize capitalization and punctuation, and count how often each word appears.",
      hint: "Do not enter private text or copy someone else's messages.",
    },
    {
      title: "Project: Choose-Your-Path Adventure",
      goal: "Combining a program",
      task: "Create a text story with three choices, an inventory, and at least two endings. Draw the choice diagram before you code.",
      hint: "Use small functions for scenes and check that every choice can reach an ending.",
    },
    {
      title: "Project: Improve the Code",
      goal: "Refactoring and presentation",
      task: "Organize the adventure into functions, add instructions, and test every path. Present one design choice and one bug you fixed.",
      hint: "Keep a working copy before changing the code.",
    },
  ],
  "14-17": [
    {
      title: "Python: Types and Conversions",
      goal: "Types, input, and validation",
      task: "Write a command-line tool that converts measurement units. Validate non-numeric and out-of-range input; separate conversion logic and interface into functions.",
      hint: "Conversion functions should be pure and have independent tests.",
    },
    {
      title: "Functions with Contracts",
      goal: "Interfaces and tests",
      task: "Implement functions to calculate the mean and median. Define behavior for empty input, decimals, and invalid values, then add unit tests.",
      hint: "Make preconditions, return types, and possible exceptions explicit.",
    },
    {
      title: "Collections and Complexity",
      goal: "Lists, tuples, and dictionaries",
      task: "Solve the same counting problem with a list and a dictionary. Compare readability and work required using increasingly large synthetic datasets.",
      hint: "Choose a data structure based on the operations the program performs most often.",
    },
    {
      title: "Text Parser",
      goal: "Strings and untrusted input",
      task: "Build a parser for lines in a format you define. Handle incomplete lines, spaces, and unexpected separators without stopping the whole program.",
      hint: "Validate each field before using it and return understandable errors.",
    },
    {
      title: "Search and Sort",
      goal: "Algorithms and complexity",
      task: "Implement linear and binary search on sorted data. Check empty input, missing values, and duplicates; compare the number of comparisons.",
      hint: "Binary search requires the data to be sorted first.",
    },
    {
      title: "Read and Write CSV",
      goal: "Robust file I/O",
      task: "Read a synthetic CSV, validate its headers and values, calculate a summary, and write it to a new file. Do not overwrite the original.",
      hint: "Use pathlib and csv; handle missing files and malformed rows.",
    },
    {
      title: "Handle Errors Clearly",
      goal: "Exceptions and logging",
      task: "Handle a missing file, an invalid format, and invalid input explicitly. Log a useful message without hiding unexpected exceptions.",
      hint: "Do not use a broad except block that turns every error into success.",
    },
    {
      title: "Modules and Packages",
      goal: "Organizing code",
      task: "Split a small program into modules for logic, I/O, and the command-line interface. Define an entry point and check imports from the project folder.",
      hint: "Avoid running operations or reading files during import.",
    },
    {
      title: "Classes with Responsibilities",
      goal: "Essential object-oriented programming",
      task: "Model an imaginary library with Book and Catalog classes. Add search and borrowing, then test available and already-borrowed books.",
      hint: "Use objects only when they simplify state and behavior; avoid decorative classes.",
    },
    {
      title: "Automated Tests",
      goal: "Unit tests and edge cases",
      task: "Write pytest tests for a data-normalizing function. Include valid, empty, and malformed values, each with an expected outcome.",
      hint: "A test should check observable behavior, not internal details.",
    },
    {
      title: "Use a Public API Safely",
      goal: "HTTP and JSON",
      task: "Call a documented public endpoint, validate the status and response schema, and print only non-personal fields. Follow the service's limits and terms.",
      hint: "Do not put secret keys in code or send personal data; ask an adult to supervise.",
    },
    {
      title: "Resilient Requests",
      goal: "Timeouts and failed responses",
      task: "Add timeouts, HTTP status handling, and field validation to a learning client. Test an empty response and an unreachable request.",
      hint: "Do not retry without a limit or ignore network errors.",
    },
    {
      title: "Parameterized SQL",
      goal: "Queries and data safety",
      task: "Create a local SQLite database with made-up data. Write SELECT queries and filters using parameters, then verify the results with tests.",
      hint: "Do not build queries by concatenating values supplied by a user.",
    },
    {
      title: "A Small Command-Line Tool",
      goal: "Arguments and usability",
      task: "Build a command-line tool that accepts a CSV path and a column to analyze. Show help, validate arguments, and return suitable exit codes.",
      hint: "Use argparse and short messages; do not print the entire dataset.",
    },
    {
      title: "Project: Local Data Analyzer",
      goal: "End-to-end design",
      task: "Build a tool that reads a synthetic CSV, validates the data, calculates statistics, and saves results and a chart. Document setup and limitations.",
      hint: "Keep input, calculations, and output separate, and test the transformations.",
    },
    {
      title: "Project: Professional Review",
      goal: "Quality, documentation, and demo",
      task: "Review the project: add a README, edge-case tests, and a reproducible example. Present your technical choices and one limitation that remains.",
      hint: "Use only fictional data or public data with a verified license.",
    },
  ],
};
