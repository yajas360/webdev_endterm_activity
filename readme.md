MindShift – Adaptive Arcade Logic Game

MindShift is a browser-based arcade logic game designed to test a player’s ability to adapt, think quickly, and make correct decisions under time pressure. Unlike traditional reaction games that depend only on speed, MindShift focuses on understanding rules, cognitive flexibility, and smart decision-making.

The game changes its rules during gameplay, which forces players to continuously adjust their thinking. This constant shift in rules is the core idea behind the name “MindShift”.

Gameplay Overview

The game displays a 4×4 grid of cards on the screen.
Each card contains a number between 1 and 20 and is colored either red or blue.

At the top of the screen, a rule is shown, such as clicking only even numbers or clicking only red cards. The player must click cards that satisfy the current rule. The rule changes automatically every 5 seconds, so the player must stay alert. The game runs on a timer, and it ends when the timer reaches zero.

Core Game Mechanics

The game uses a countdown timer that runs in real time.
A dynamic rule engine changes the rules periodically during gameplay.
The score is calculated based on the value of the card clicked.
Incorrect clicks trigger penalties.
The highest score is stored using the browser’s localStorage and remains saved across sessions.

All these mechanics work together to create a fast-paced but thoughtful arcade experience.

Game Rules

The player must always follow the rule displayed at the top of the screen.
Each wrong click reduces the remaining time by 2 seconds.
Clicking a larger valid number gives more points.
Only red and blue cards appear in the game.
The game ends when the timer reaches zero.
Rules change every 5 seconds.

Scoring System

If the player clicks a correct card, the score increases by the number shown on that card.
If the player clicks an incorrect card, the score decreases slightly and 2 seconds are removed from the timer.
The highest score achieved is saved and displayed even after refreshing the page.

This system rewards careful thinking instead of random clicking.

User Interface and Design

The game uses an arcade-inspired visual design.
Clean and readable typography is used for better clarity.
Game rules are displayed on the right side and remain visible at all times.
There is a clear visual hierarchy for score, time, and current rules.
The interface is responsive and smooth to ensure good user experience.

The design is kept simple to minimize confusion and help the player stay focused.

Technology Stack

HTML5 is used for the basic structure of the game.
CSS3 is used for layout, styling, and responsiveness.
JavaScript handles game logic, timers, rule changes, and state management.
The localStorage API is used to store and retrieve the high score.

No external libraries or frameworks are used in this project.