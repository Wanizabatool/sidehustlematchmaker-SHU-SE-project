# sidehustlematchmaker-SHU-SE-project
Client-side student side-hustle recommendation web app built with HTML, CSS, and JavaScript using a weighted compatibility algorithm and PKR earning estimates.
# SideHustle Matchmaker

SideHustle Matchmaker is a client-side student side-hustle recommendation web application built with HTML5, CSS3, and vanilla JavaScript (ES6+). It evaluates a student's skills, interests, daily available time, starting budget, and experience level against a local dataset of 12 side hustles and ranks the top five matches with compatibility scores, reasons, and indicative PKR earning estimates.

## Key Features
- **Student Profile Questionnaire:** Collects skills, interests, daily available time, starting budget tier, and experience level.
- **Client-Side Validation:** Checks required selections on submit and displays clear inline error messages without rendering incomplete results.
- **Weighted Matching Algorithm:** Scores all 12 side hustles (0–100%) using weighted factors (Skills: 40%, Interests: 25%, Time: 15%, Budget: 10%, Experience: 10%) and displays the top five matches.
- **Full Catalog & Reset:** Allows browsing all 12 side hustles via **Explore All Hustles** and clearing inputs, errors, and results via **Try Again**.
- **Responsive Interface:** Adapts across desktop and mobile viewports with a mobile navigation menu.

## Tech Stack
- **HTML5** for semantic structure and form controls
- **CSS3** for styling, layout, progress bars, and responsive design
- **JavaScript (ES6+)** for validation, scoring, sorting, and DOM updates

## Project Structure
- `index.html` — Main page layout, navigation, questionnaire form, and results/catalog sections
- `style.css` — Visual styling and responsive rules
- `script.js` — Side-hustle dataset, validation logic, weighted matching engine, and UI event handlers

## Setup & Execution Instructions
No backend server, database, package installation, or external API keys are required.

1. **Get the Project Files**
   - Download and extract the repository ZIP from GitHub, or clone it using Git:
     ```bash
     git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
     ```
2. **Run the Application**
   - Open `index.html` directly in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari).
   - *(Optional)* Serve the folder using a local static server such as VS Code's **Live Server** extension.
3. **Test & Use**
   - Navigate to **Find Your Best Match**, choose at least one skill and interest plus your available time, budget, and experience level, and click **Find My Matches**.
   - Use **Explore All Hustles** to view all 12 options or **Try Again** to reset the form and results.

## Important Notes
- **Privacy & Local Execution:** All calculations run locally in browser memory with no external network requests or user tracking.
- **Indicative Earnings:** PKR earning estimates are illustrative benchmarks and not guaranteed income.

## Project Info
- **Course:** Software Engineering
- **Team:** Waniza Batool, Muhammad Chand
