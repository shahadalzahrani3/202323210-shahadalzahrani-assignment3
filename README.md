
# Personal Portfolio Website — Assignment 2

**Student:** Shahad Alzahrani  
**Student ID:** 202323210  
**Course:** SWE363 — Web Engineering

## Project Description

This project is an improved version of my Assignment 1
personal portfolio website. It presents my background,
technical skills, projects, achievements, and contact form.

Assignment 2 focuses on improving interactivity, data
handling, user experience, and responsiveness using HTML,
CSS, and JavaScript.

## Features

### 1. Dynamic Project Filtering
Users can filter portfolio projects by category:
- All Projects
- Web Development
- Database

The displayed projects change immediately when a filter
button is clicked.

### 2. Dark and Light Mode
Users can switch between dark and light themes.
The selected theme is saved using localStorage and
restored when the page is refreshed.

### 3. Dynamic Greeting
A greeting is displayed based on the user's local time:
morning, afternoon, or evening.

### 4. Contact Form Validation
The contact form checks for:
- Empty fields
- Invalid email addresses

It displays clear success or error messages.
The form is a front-end demonstration and does not
send messages to a server.

### 5. Animations and Transitions
The website includes:
- Hover effects on cards and buttons
- Smooth color transitions
- Fade-in animation for project cards
- Smooth scrolling between sections

### 6. Responsive Design
The layout adjusts to smaller screens using CSS
media queries.

## Technologies Used

- HTML5 — Website structure
- CSS3 — Styling, animations, and responsive layout
- JavaScript — Dynamic content and interactivity
- localStorage — Saving theme preferences
- Git and GitHub — Version control
- Visual Studio Code — Development environment

## Project Structure

```text
202323210-shahadalzahrani-assignment2/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── README.md
```

## How to Run Locally

1. Download or clone this GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if needed.
4. Open index.html.
5. Right-click and select "Open with Live Server".
6. The portfolio will open in your browser.

No npm installation or backend server is required.

## Testing

The following features should be verified:
- Project filtering displays the correct cards.
- The theme preference remains after refreshing.
- The form rejects empty fields and invalid emails.
- Valid form input produces confirmation feedback.
- Animations work smoothly.
- The website adapts to mobile screen sizes.

## AI Usage

ChatGPT was used to assist with implementing
JavaScript interactions, improving CSS styling,
developing form validation, and preparing documentation.

All generated code should be reviewed, understood,
and tested before submission.

See docs/ai-usage-report.md for more details.

## Assignment 1 vs Assignment 2

| Assignment 1 | Assignment 2 |
|---|---|
| Static projects | Interactive project filters |
| Basic theme switch | Theme saved with localStorage |
| Basic contact form | Form validation and feedback |
| Basic styling | Additional animations and transitions |
| Original portfolio | Improved interactive portfolio |
