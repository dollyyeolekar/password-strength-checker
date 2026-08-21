# Vault Check — Password Strength Checker

A simple web tool that checks the strength of a password in real time and gives feedback on how to improve it.

Live demo: https://dollyyeolekar.github.io/password-strength-checker/

## Features
- Checks password length (8+ characters)
- Detects uppercase & lowercase letters
- Detects numbers
- Detects special characters
- Real-time strength meter (Very Weak → Very Strong)
- Suggestions to improve weak passwords
- Show/hide password toggle

## How it works
1. User types a password into the input field
2. JavaScript checks it against 5 criteria using regular expressions
3. A score (0–5) is calculated based on how many criteria pass
4. The strength meter, label, and tip update live as the user types

## Technologies
- HTML5
- CSS3
- JavaScript (vanilla, no frameworks or libraries)

## What I learned
- String handling in JavaScript
- Regular expressions (regex) for pattern matching
- Password security best practices
- DOM manipulation and real-time UI updates

## Run it locally
Clone the repo and open `index.html` in your browser — no build step or server needed.

```bash
git clone <your-repo-url>
cd password-strength-checker
open index.html
```

## Project structure
```
password-strength-checker/
├── index.html
├── style.css
├── script.js
└── README.md
```