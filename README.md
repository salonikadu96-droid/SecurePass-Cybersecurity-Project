# SecurePass – Cybersecurity Capstone Project

SecurePass is a client-side password strength checker and secure password generator.

## Run the project
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Enter a sample password to see the five strength checks.
4. Select password length and character groups, then click **Generate password**.
5. Click **Copy** to copy the generated password.

No installation or server is required. The app uses HTML, CSS and vanilla JavaScript.

## Features
- Checks length, uppercase, lowercase, number and symbol requirements.
- Gives a simple strength label and progress meter.
- Generates passwords using the browser Web Crypto API (`crypto.getRandomValues`).
- Copies generated passwords when clipboard permission is available.
- Does not save or transmit passwords.

## Important limitations
This is an educational demonstration, not a full enterprise password auditing service. It does not check breached-password databases, estimate resistance to every guessing strategy, or enforce password policy on external websites. Do not enter a password currently used for an important account.

## Project structure
- `index.html` – user interface
- `style.css` – responsive design
- `script.js` – strength checks and password generation
- `screenshots/` – project interface preview

## GitHub upload
Create a new public repository named `SecurePass-Cybersecurity-Project`, upload all files and copy the repository URL into the project report. Do not write a made-up repository URL.
