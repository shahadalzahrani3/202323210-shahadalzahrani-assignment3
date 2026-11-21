# AI Usage Report — Assignment 3

## Student Information

**Name:** Shahad Alzahrani  
**Student ID:** 202323210  
**Course:** SWE363 — Web Engineering

## 1. AI Tool Used

**Claude** by Anthropic (model: Claude Sonnet 5.5), used through the Claude app
with a coding workspace that can read a GitHub repository, edit files, run code and run
tests.

Assignment 2 used ChatGPT (see the Assignment 2 repository). Assignment 3 used Claude.

## 2. Purpose of Using AI

The purpose was to continue my Assignment 2 portfolio into Assignment 3 and to implement
the advanced functionality required by the rubric: API integration, complex logic,
state management and performance optimisation, together with the documentation.

## 3. How AI Was Used

Claude read my Assignment 2 repository (HTML, CSS, JavaScript, images, README and
documents) and extended it step by step. The work was committed in separate stages so the
Git history shows each rubric area.

| Rubric area | What Claude did |
|---|---|
| **API integration** | Chose the GitHub REST API (it fits a portfolio), wrote the request with a timeout, loading placeholders, search / language filter / sorting, specific error messages with a retry button, a saved copy of the data, and loading only when the section is near the screen |
| **Complex logic** | Rebuilt project filtering so category and level filters combine and the result is sorted; added level-based messages, an empty state, a multi-step contact form (rules per field, spam trap, cooldown, draft saving), a time-on-site timer and a visit counter |
| **State management** | Replaced separate saved values with one validated state object in `localStorage`; added a saved visitor name; made the theme follow the system until the visitor chooses |
| **Performance** | Converted the images to WebP (1,622 KB to 49 KB), added image sizes and `defer`, rewrote the CSS to use custom properties for the themes, removed repeated code, and measured the result with Lighthouse |
| **Testing and checks** | Wrote 79 automated browser tests (headless Chrome), ran Lighthouse before and after, ran ESLint and an HTML validator, measured and fixed a layout-shift problem that Lighthouse revealed, and fixed what the other checks found |
| **Documentation** | Drafted the README, the technical documentation and this report |

## 4. Example Prompts

The request given to Claude was, in summary:

- Continue my Assignment 2 repository (link provided) into Assignment 3 completely.
- Focus on the Assignment 3 rubric: API integration, complex logic, state management and performance.
- Use the repository structure from the rubric (README, `index.html`, `css/`, `js/`, `assets/images/`,
  `docs/ai-usage-report.md`, `docs/technical-documentation.md`, `.gitignore`).
- Access the link and send the complete project back to me.

## 5. My Role and Understanding

I supplied the Assignment 2 repository and the Assignment 3 rubric and asked for the
project to be continued. Claude wrote the code and documents, and made the design choices
that are described in the technical documentation.

The main concepts used in this assignment are:

- `fetch` with `async/await`, timeouts (`AbortController`) and HTTP status handling
- Error handling that turns failures into clear messages
- DOM creation with `textContent` to avoid HTML injection
- `localStorage` and `sessionStorage` for state, caching and drafts
- Combining several conditions (filter and filter, then sort)
- Form validation with regular expressions and step-by-step checks
- `IntersectionObserver` and `defer` for performance
- CSS custom properties for theming

**Before submitting, I will:**

- [ ] Read `js/script.js` and `docs/technical-documentation.md` until I can explain each section
- [ ] Open the site and try every feature (checklist in the technical documentation)
- [ ] Run the automated tests (`cd tests && npm install && npm test`)
- [ ] Confirm that my real GitHub repositories appear in the GitHub section after publishing
- [ ] Check that the level and date of each project in `index.html` are correct
- [ ] Paste the official AI declaration text below and add the date and my signature

## 6. Problem-Solving and Debugging

The debugging log in `docs/technical-documentation.md` (section 11) lists the real
problems found during development and how they were solved. Examples:

- A test with a mocked form service failed because a JSON request triggers a CORS preflight;
  the form now sends `FormData`, which avoids it.
- A failure in the display code could have been shown as a network error; only the
  request is now inside `try/catch`.
- ESLint and an HTML validator found unused variables and an unencoded `&`, which were fixed.
- A repeated Lighthouse run revealed a layout shift (the page jumped when JavaScript filled in the
  header). It was reproduced with a test that delays the script, fixed by reserving space for the
  dynamic content, and is now covered by a regression test.

The tests were also checked by temporarily breaking the code on purpose and confirming that
the right tests failed.

## 7. Limitations and Things to Confirm

- **GitHub API:** the automated tests use mock responses that follow GitHub's documented
  format. The real GitHub service could not be reached from the development environment, so
  the real data must be confirmed on the published site.
- **Project details:** the level (Beginner / Advanced) and date shown on the two project
  cards were chosen by Claude as examples and must be changed to match my real projects.
- **Contact form:** it runs in demo mode (validates but does not send) until a form service
  URL is added.
- **Browsers:** tested in Chrome only.

## 8. Conclusion

AI was used as a development assistant to extend my portfolio with advanced functionality
and to document and test it. The project shows how API data, application logic, saved state
and performance work can be combined in a plain HTML, CSS and JavaScript website. I am
responsible for understanding and being able to explain all of the submitted work.

## 9. AI Usage Log

| Tool | Date | Purpose | Files Affected | Changes Made |
|---|---|---|---|---|
| Claude (Anthropic) | November 21, 2026 | Read the Assignment 2 repository and plan Assignment 3 against the rubric | (all files read) | Created the Assignment 3 repository from the Assignment 2 baseline |
| Claude (Anthropic) | November 21, 2026 | Performance: image compression and page head | `assets/images/`, `index.html` | PNG to WebP, image dimensions, `defer`, meta description, favicon |
| Claude (Anthropic) | November 21, 2026 | Theming with CSS custom properties | `css/styles.css` | Replaced repeated dark-mode rules with design tokens |
| Claude (Anthropic) | November 21, 2026 | State management, visitor name, timer, visit counter | `index.html`, `css/styles.css`, `js/script.js` | One validated state object, saved name, session timer |
| Claude (Anthropic) | November 21, 2026 | Complex logic: project filtering, level selector, sorting | `index.html`, `css/styles.css`, `js/script.js` | Combined filters, sorting, level messages, empty state |
| Claude (Anthropic) | November 21, 2026 | API integration: GitHub repositories | `index.html`, `css/styles.css`, `js/script.js` | Request, loading state, error messages, saved copy, search/filter/sort |
| Claude (Anthropic) | November 21, 2026 | Complex logic: contact form | `index.html`, `css/styles.css`, `js/script.js` | Field rules, spam trap, cooldown, draft saving, demo mode |
| Claude (Anthropic) | November 21, 2026 | Testing and quality checks | `tests/`, `js/script.js`, `index.html` | 79 browser tests, Lighthouse, ESLint and HTML validation, layout-shift fix |
| Claude (Anthropic) | November 21, 2026 | Documentation | `README.md`, `docs/` | README, technical documentation, this report |

## 10. AI Declaration

[Paste the exact AI declaration statement from the official assignment guidelines here.]

Name: Shahad Alzahrani  
Student ID: 202323210  
Date: [add the date you submit]  
Signature: [type your name here to sign]
