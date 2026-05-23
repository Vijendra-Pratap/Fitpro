# FitPro — Complete Setup Guide (MySQL + XAMPP)

---

## What's Inside This Project

| Folder / File | Purpose |
|---|---|
| `index.html` | Login / Landing page |
| `register.html` | Registration page |
| `dashboard.html` | Main dashboard |
| `pages/` | All app pages (chatbot, workout, nutrition, etc.) |
| `php/db.php` | MySQL PDO connection (edit credentials here) |
| `php/auth.php` | Register / Login / Profile API |
| `php/setup_db.php` | **One-click database + table creator** |
| `php/save-data.php` | Save workouts, nutrition, progress, habits |
| `php/get-data.php` | Fetch data for dashboard and pages |
| `php/chatbot_api.php` | Chatbot backend (optional Anthropic API proxy) |
| `css/` | Stylesheets |
| `js/` | JavaScript files |

---

## STEP 1 — Install XAMPP

1. Download XAMPP from **https://www.apachefriends.org/**
2. Run the installer — keep all defaults — install to `C:\xampp`
3. When finished, open **XAMPP Control Panel**
   (Start Menu → XAMPP → XAMPP Control Panel)

---

## STEP 2 — Start Apache & MySQL

In the XAMPP Control Panel:

1. Click **Start** next to **Apache** → status turns green
2. Click **Start** next to **MySQL** → status turns green

> ⚠️ If Apache fails to start on port 80:
> Click Config → Apache (httpd.conf) → change `Listen 80` to `Listen 8080`
> Then use `http://localhost:8080/...` for all URLs below.

---

## STEP 3 — Place Project Files

Copy the entire `fitpro_updated` folder into XAMPP's web root:

```
C:\xampp\htdocs\fitpro_updated\
```

Result should be:
```
C:\xampp\htdocs\
└── fitpro_updated\
    ├── index.html
    ├── dashboard.html
    ├── pages\
    ├── php\
    ├── css\
    ├── js\
    └── ...
```

---

## STEP 4 — Create the Database

Open your browser and visit:

```
http://localhost/fitpro_updated/php/setup_db.php
```

You should see:
> ✅ Database setup complete! Tables created successfully.

**Tables created:**

| Table | What it stores |
|---|---|
| `users` | Accounts, hashed passwords, profiles |
| `workouts` | Logged workout sessions |
| `workout_exercises` | Exercises per workout |
| `nutrition_logs` | Daily food & calorie tracking |
| `progress_logs` | Weight, body fat, measurements |
| `habits` | User habits |
| `habit_logs` | Daily habit completions |
| `chat_history` | Chatbot conversation history |
| `user_rewards` | Earned points and badges |

> 🔒 After setup succeeds, delete `php/setup_db.php` for security.

---

## STEP 5 — Open the App

```
http://localhost/fitpro_updated/index.html
```

Click **Register** → create your account → Log in → Done! 🎉

---

## Database Configuration

Default settings in `php/db.php` work with a fresh XAMPP install:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'fitpro_db');
define('DB_USER', 'root');
define('DB_PASS', '');    // XAMPP default = empty password
```

If you set a MySQL root password, update `DB_PASS` here.

---

## Verify in phpMyAdmin (Optional)

```
http://localhost/phpmyadmin
```

Login: Username `root`, Password blank (default).
You should see `fitpro_db` in the left panel with all 9 tables.

---

## Chatbot — Fully Rule-Based (No API Key Needed)

The AI Coach works completely offline with a built-in rule engine.
All 8 welcome screen topic cards work correctly:

- Workout Plans, Nutrition Advice, Fat Loss, Mindset & Habits
- Pre/Post Workout, Injury & Recovery, BMI & TDEE, Supplements

No Anthropic API key is required. All responses are instant.

---

## Troubleshooting

**"Database connection failed"**
→ Make sure MySQL is Started (green) in XAMPP Control Panel
→ Check `php/db.php` password matches your MySQL root password

**404 / Page not found**
→ Folder must be at `C:\xampp\htdocs\fitpro_updated\`
→ Apache must be Started in XAMPP Control Panel

**Apache port conflict (port 80 busy)**
→ XAMPP Control Panel → Apache → Config → httpd.conf
→ Change `Listen 80` to `Listen 8080` → Restart Apache
→ Use `http://localhost:8080/fitpro_updated/index.html`

**setup_db.php shows "Access denied"**
→ Edit `php/setup_db.php` line: `$pass = '';` → add your MySQL password
→ Also update `php/db.php` with the same password

---

## Quick Reference URLs

| Page | URL |
|---|---|
| App Login | `http://localhost/fitpro_updated/index.html` |
| Register | `http://localhost/fitpro_updated/register.html` |
| Dashboard | `http://localhost/fitpro_updated/dashboard.html` |
| Create Database | `http://localhost/fitpro_updated/php/setup_db.php` |
| phpMyAdmin | `http://localhost/phpmyadmin` |

---

## Changes in This Version

1. **Chatbot fixed** — All 8 welcome screen topic cards now trigger correct rule-based responses. Fixed missing keywords for: pre/post workout, knee pain/injury, TDEE calculation, demotivation, and beginner workout plans.

2. **Chatbot is rule-based only** — Removed PHP/API dependency from chatbot. Works instantly, fully offline, no API key needed.

3. **MySQL integration** — PHP files use PDO + MySQL for all data persistence.

4. **Sidebar scrollbar fixed** — Changed `min-height:100vh` to `height:100vh; overflow-y:auto`.
