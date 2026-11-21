
# Technical Documentation — Assignment 2

## 1. Project Overview

This project is an interactive personal portfolio
website developed using HTML5, CSS3, and JavaScript.

It builds on Assignment 1 by improving dynamic
content, data handling, user feedback, and animations.

## 2. Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and content |
| CSS3 | Styling, layout, animations |
| JavaScript | Interactivity and validation |
| localStorage | Saving theme preferences |
| Git/GitHub | Version control |

## 3. Website Structure

The website contains four main sections:

### About Me
Displays personal background and technical skills.

### Projects
Displays portfolio projects and provides interactive
category filtering.

### Achievements
Displays academic and professional achievements.

### Contact
Contains a contact form with input validation
and feedback messages.

## 4. Dynamic Content

### Project Filtering

Each project card contains a data-category attribute.

Example:

    <div class="project-card" data-category="web">

Each filter button contains a data-filter attribute.

JavaScript uses event listeners to detect clicks
and compares the selected filter against each
project's category.

Matching projects are displayed, while
non-matching projects are hidden.

The All Projects button displays every project.

If no projects match, a friendly message is shown.

## 5. Data Handling

### localStorage

The website stores the selected theme using:

    localStorage.setItem("portfolioTheme", "dark");

When the website loads, it reads the saved value:

    localStorage.getItem("portfolioTheme");

If the saved value is dark, the website automatically
applies dark mode.

This preference remains after page refreshes.

### Contact Form Data

The form retrieves input values using JavaScript.

Values are trimmed to remove unnecessary whitespace
and checked before showing confirmation feedback.

The form data is not sent to a backend.

## 6. Input Validation

The form validates three fields:
- Name
- Email
- Message

Validation rules:
1. All fields must contain non-whitespace text.
2. Email must match a basic email format.
3. Invalid inputs produce an error message.
4. Valid inputs produce a confirmation message.

JavaScript uses preventDefault() to stop the
normal form submission.

The novalidate attribute allows custom JavaScript
validation messages to be shown.

## 7. User Feedback and Error Handling

The website provides the following feedback:

- Empty form: asks the user to complete all fields.
- Invalid email: asks for a valid email address.
- Valid form: confirms successful validation.
- No matching projects: suggests selecting
  another filter.

Feedback messages use role="status" and
aria-live="polite" where appropriate.

## 8. Animations and Transitions

CSS animations and transitions are used to
improve the user experience.

Implemented effects include:
- Smooth scrolling
- Project card hover effects
- Achievement card hover effects
- Button color transitions
- Fade-in animations
- Theme color transitions

Reduced-motion preferences are respected through
the prefers-reduced-motion media query.

## 9. Responsive Design

The website uses flexible layouts and media queries.

For screens with a maximum width of 768px:
- Navigation links are stacked.
- Project cards use a vertical layout.
- Achievement cards use a vertical layout.
- Image heights are adjusted.
- Content padding is reduced.
- Form width adapts to the screen.

## 10. Accessibility

Accessibility improvements include:

- Semantic HTML sections
- Descriptive image alt text
- Form labels
- Visible keyboard focus indicators
- Button pressed-state information
- Screen-reader-friendly status messages
- Reduced-motion support

## 11. Performance

Performance considerations include:
- No external JavaScript framework required
- Lightweight CSS animations
- Lazy-loaded project images
- Simple DOM manipulation
- No external API calls

## 12. Testing Checklist

The following tests should be completed before
submission:

| Test | Expected Result |
|---|---|
| All Projects | Displays both projects |
| Web Development | Displays event project |
| Database | Displays exam project |
| Theme switch | Changes website colors |
| Theme persistence | Theme stays after refresh |
| Empty form | Shows error feedback |
| Invalid email | Shows error feedback |
| Valid form | Shows validation confirmation |
| Mobile layout | No horizontal overflow |
| Images | Both project images appear |
| Navigation | Links scroll to sections |

## 13. Limitations

The contact form does not connect to a server
and cannot deliver actual messages.

The project categories are currently defined
directly in HTML.

The website does not require authentication
or a database.

## 14. Conclusion

Assignment 2 improves the original portfolio
through dynamic content, saved user preferences,
input validation, feedback messages, animations,
and responsive design.

The improvements demonstrate practical web
engineering concepts using HTML, CSS, and JavaScript.
