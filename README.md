# Academic Advising Appointment Portal

**Course:** CSE326 – Internet Programming
**Live site:** https://aryan1-hash.github.io/academic-advising-portal/
**Repository:** https://github.com/Aryan1-hash/academic-advising-portal

## Problem statement
Students have to walk to an advisor's cabin without knowing if the advisor is free, wait in long
queues, or keep emailing back and forth to fix a meeting time.

## Our solution
A simple website that lists every academic advisor with their department, room, free days and
timings, and lets a student book an appointment online and get a booking ID immediately.

## Features
- **Home page:** problem, solution, how it works, and what students can get help with
- **Advisors page:** timetable of 5 advisors with a "Book" button on each row
- **Booking page:**
  - Form with name, registration number, advisor, date, time and reason
  - Checks the input: all fields filled, registration number is 8 digits, time between 09:00 and 17:00
  - Stops double booking of the same advisor, date and time
  - Shows a booking ID (ADV-101, ADV-102, …) and adds the booking to the **My Appointments** table
  - **Cancel Last Booking** button and a live booking counter
- **Dark / Light theme** button on every page
- **Responsive** layout for mobile, tablet and desktop

> Bookings are kept only while the page is open; they are cleared on refresh.

## Technologies used
| Technology | Used for |
|---|---|
| HTML5 | Page structure, semantic tags (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), forms, tables |
| CSS3 | CSS variables, Flexbox, Grid, pseudo-classes and pseudo-elements, transitions, animation, media queries |
| JavaScript | Variables, strings, if/else, functions, arrow function, arrays, objects, DOM (`getElementById`, `innerHTML`) |
| GitHub Pages | Hosting |

## Project structure
```
index.html       Home page
advisors.html    Advisor timetable
book.html        Booking form and My Appointments
css/style.css    All styles (dark + light theme)
js/script.js     Booking logic and theme switch
```

## How to run
Open the live site, or download the repository and open `index.html` in any browser.

## Team and contributions
| Member | GitHub | Contribution |
|---|---|---|
| Aryan | [@Aryan1-hash](https://github.com/Aryan1-hash) | Home page, Advisors page, README, GitHub repository and GitHub Pages hosting |
| Sneha Sinha | [@snehasinha4759-pixel](https://github.com/snehasinha4759-pixel) | Booking page and JavaScript (validation, booking, cancel, double-booking check) |
| Arya Kumari | [@Arya-kumari65](https://github.com/Arya-kumari65) | CSS styling: dark/light theme, layout, responsive design |
