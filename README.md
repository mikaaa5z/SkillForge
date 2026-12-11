# SkillForge — Programming Learning Platform

A web platform that combines theoretical material with practical code verification. Users write solutions directly in the browser, and the system runs them against prepared tests in an isolated environment.

## 🖥️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (client-side logic, code editor interaction, dynamic UI rendering).
* **Backend:** Python (Flask) — request handling, routing, and session management.
* **Supported task languages:** Python, JavaScript, Pascal, C++.

## ⚙️ Code Execution Architecture

The key feature of the project is running user code. User input is processed as follows:

1. **Process Isolation:** Code runs in a separate process, not in the main server thread.
2. **Strict Resource Limits:** 
   * Max execution time: **3 seconds**.
   * Max memory limit: **200 MB**.
   * Limit: **1 process** per execution.
3. **Temporary Directories:** A temporary folder is created for each run and deleted immediately after verification.

> *Note: Hiding or disabling standard output (e.g., `console.log`) does not provide code isolation. Runtime limits operate at the process level.*

## 🧩 System Modules

1. **Task Module (Code Runner):**
   * Lifecycle: `Select Task -> Write Code -> Test -> Result`.
   * Includes a built-in code editor, test input/output, and user statistics updates.
2. **Tutorial Module (Theory):**
   * Structured materials for 4 languages (Python, C++, Pascal, JavaScript).
   * Includes code examples and syntax highlighting.
3. **Authentication Module:**
   * Registration and login system with name verification and account creation.

## 📁 Project Structure

```text
SkillForge/
├── app.py                # Main backend file (Flask)
├── requirements.txt      # Project dependencies (Flask, gunicorn, Pillow)
├── static/               # Static files (Frontend)
│   ├── background.js     # Background animation
│   ├── script.js         # Main client-side script
│   ├── style.css         # UI styles
│   ├── tasks.js          # Tasks module logic (editor, tests)
│   └── topics.js         # Tutorial module logic (theory rendering)
└── templates/            # HTML templates (Jinja2)
    ├── index.html        # Home page / Authorization
    ├── login.html        # Login page
    ├── profile.html      # User profile
    ├── register.html     # Registration page
    ├── tasks.html        # Tasks page
    └── topics.html       # Tutorial page
