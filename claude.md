# CLAUDE.md

# Frontend Project — TODO & Development Guidelines

## 1. Project Overview

**Project Type:** Web Application
**Technologies:** HTML, CSS, JavaScript
**Frameworks:** None
**Backend:** None
**Database:** None

### Objective

Build a clean, responsive, user-friendly web application using only:

* HTML5
* CSS3
* Vanilla JavaScript

Do not introduce React, Angular, Vue, Bootstrap, Tailwind, jQuery, or other frameworks/libraries unless explicitly requested.

---

# 2. Project Structure

Use a simple and organized structure:

```text
project/
│
├── index.html
├── pages/
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── login.js
│   └── register.js
│
└── assets/
    ├── images/
    └── icons/
```

Keep HTML, CSS, and JavaScript separated.

---

# 3. Development Status

| Module            | Status    | Priority |
| ----------------- | --------- | -------- |
| Project Structure | ⬜ Pending | High     |
| Home Page         | ⬜ Pending | High     |
| Login Page        | ⬜ Pending | High     |
| Registration Page | ⬜ Pending | High     |
| Form Validation   | ⬜ Pending | High     |
| Navigation        | ⬜ Pending | High     |
| Dashboard         | ⬜ Pending | Medium   |
| Responsive Design | ⬜ Pending | High     |
| Error Handling    | ⬜ Pending | Medium   |
| UI Improvements   | ⬜ Pending | Medium   |
| Testing           | ⬜ Pending | High     |

---

# 4. TODO List

## Phase 1 — Project Setup

* [ ] Create project folder
* [ ] Create `index.html`
* [ ] Create CSS folder
* [ ] Create JavaScript folder
* [ ] Create assets folder
* [ ] Connect CSS to HTML
* [ ] Connect JavaScript to HTML
* [ ] Verify project runs correctly

---

# 5. Home Page

* [ ] Create navigation bar
* [ ] Create logo/title
* [ ] Create hero section
* [ ] Add main content
* [ ] Add buttons
* [ ] Add footer
* [ ] Make page responsive
* [ ] Test navigation links

---

# 6. Login Page

* [ ] Create login form
* [ ] Add username/mobile/email field
* [ ] Add password field
* [ ] Add login button
* [ ] Add show/hide password functionality
* [ ] Add validation
* [ ] Display validation messages
* [ ] Handle empty fields
* [ ] Handle invalid input
* [ ] Display successful login message
* [ ] Add navigation to registration page

---

# 7. Registration Page

* [ ] Create registration form
* [ ] Add name field
* [ ] Add email field
* [ ] Add mobile number field
* [ ] Add password field
* [ ] Add confirm password field
* [ ] Add registration button
* [ ] Validate required fields
* [ ] Validate email
* [ ] Validate mobile number
* [ ] Validate password
* [ ] Check password confirmation
* [ ] Display appropriate error messages
* [ ] Display successful registration message

---

# 8. Form Validation

Implement client-side validation using JavaScript.

### Required Validation

* [ ] Check empty fields
* [ ] Check minimum/maximum length
* [ ] Validate email format
* [ ] Validate mobile number
* [ ] Validate password strength
* [ ] Compare password and confirm password
* [ ] Prevent form submission when validation fails

### Error Handling

Error messages should:

* Be clear
* Be user-friendly
* Appear near the relevant field
* Disappear when the input becomes valid

Example:

```text
Email is required
Invalid email format
Password must contain at least 8 characters
Passwords do not match
```

---

# 9. Navigation

* [ ] Home → Login
* [ ] Home → Registration
* [ ] Login → Registration
* [ ] Registration → Login
* [ ] Login → Dashboard
* [ ] Dashboard → Logout
* [ ] Verify all navigation links

---

# 10. JavaScript Requirements

Use **Vanilla JavaScript only**.

### JavaScript should handle:

* [ ] DOM manipulation
* [ ] Form validation
* [ ] Button events
* [ ] Navigation
* [ ] Error messages
* [ ] Success messages
* [ ] Show/hide password
* [ ] Dynamic UI updates
* [ ] Local storage where required

Prefer:

```javascript
document.querySelector()
document.addEventListener()
addEventListener()
classList
localStorage
```

Avoid unnecessary global variables.

---

# 11. CSS Requirements

The UI should be:

* Clean
* Modern
* Consistent
* Responsive
* Easy to understand

### Responsive Design

Test the application on:

* [ ] Desktop
* [ ] Laptop
* [ ] Tablet
* [ ] Mobile

Use CSS media queries where required.

---

# 12. HTML Requirements

Use semantic HTML5 elements where appropriate:

```html
<header>
<nav>
<main>
<section>
<article>
<footer>
<form>
```

Follow these rules:

* Use meaningful IDs and classes.
* Provide labels for form fields.
* Use appropriate input types.
* Keep HTML readable.
* Avoid unnecessary inline CSS.
* Avoid inline JavaScript.

---

# 13. Code Quality Rules

Claude must follow these rules:

* Use only HTML, CSS and Vanilla JavaScript.
* Do not introduce frameworks or libraries.
* Keep HTML, CSS and JavaScript separate.
* Use meaningful names.
* Avoid duplicate code.
* Keep functions small and focused.
* Write readable JavaScript.
* Use semantic HTML.
* Keep CSS organized.
* Do not modify unrelated files.
* Do not remove existing functionality unless required.
* Do not create unnecessary files.
* Maintain the existing project structure.

---

# 14. Implementation Rules for Claude

Before implementing a TODO:

1. Read this `CLAUDE.md`.
2. Inspect the existing project structure.
3. Identify the files related to the task.
4. Understand the existing implementation.
5. Implement only the requested TODO.
6. Follow the project structure and coding rules.
7. Test the functionality.
8. Fix any errors.
9. Verify that existing functionality still works.
10. Update the TODO status in this file.

---

# 15. TODO Status Rules

Use:

```text
- [ ] Pending
- [x] Completed
```

Example:

Before:

```text
- [ ] Create login form
```

After completion:

```text
- [x] Create login form
```

Do not mark a task as completed until it has been tested successfully.

---

# 16. Definition of Done

A task is considered complete only when:

* [ ] Implementation is finished
* [ ] HTML is valid and properly structured
* [ ] CSS is working correctly
* [ ] JavaScript works without errors
* [ ] Required validation works
* [ ] UI is responsive
* [ ] Existing functionality still works
* [ ] Task is tested
* [ ] TODO is marked as completed

---

# 17. Current Task

**Current Phase:** Phase 1 — Project Setup

**Current Objective:**

Create the basic HTML, CSS and JavaScript project structure and implement the initial UI.

After completing the current task, update the TODO checklist and continue with the next pending task.

---

# 18. Final Verification

Before considering the project complete, verify:

* [ ] All pages load correctly
* [ ] All navigation works
* [ ] Forms work correctly
* [ ] Validation works
* [ ] Buttons work
* [ ] No JavaScript console errors
* [ ] No broken links
* [ ] No missing files
* [ ] Responsive design works
* [ ] Code is clean and organized
