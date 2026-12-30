# Imam Barakat School Website

An Arabic, right-to-left website for Imam Barakat School (grades 10–12), built with plain HTML, CSS and JavaScript. It includes an early PHP and MySQL backend for login and course selection.

![Home page of the Imam Barakat School website](docs/home.png)

> **Status:** prototype. The public pages work as a static site. The login and course selection backend is incomplete; see [Known limitations](#known-limitations).

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | School introduction, upcoming events and news |
| Schedules | `schedule.html` | Sample class timetable for each grade |
| Staff | `staff.html` | Subjects by grade, with placeholder links for books, summaries and tests |
| Library | `library.html` | Book list with a rental form (demo only, nothing is saved) |
| Course selection | `courses.html` | Form for choosing subjects (not yet connected) |
| Login | `login.html` | Sign-in form that posts to `login.php` |

Form fields have labels, and the expandable grade and subject panels report their open or closed state to screen readers.

## Tech stack

- **Frontend:** HTML, CSS and JavaScript, with no framework or build step
- **Backend:** PHP with the `mysqli` extension
- **Database:** MySQL

## Getting started

### View the static pages

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/alanqoudif/imam-barakat-school-site.git
cd imam-barakat-school-site
```

### Run with PHP and MySQL

You need PHP with `mysqli` and a local MySQL server.

1. Create the `school_db` database, its tables and the sample data:

   ```bash
   mysql -u root < "mysql 23.sql"
   ```

2. Check the connection settings at the top of `login.php` and in `save_courses.php`. Both expect the user `root` with an empty password on `localhost`.

3. Start PHP's built-in server from the project folder:

   ```bash
   php -S localhost:8000
   ```

4. Open <http://localhost:8000>.

## Database

`mysql 23.sql` defines these tables:

| Table | Contents |
| --- | --- |
| `users` | Accounts with an `admin`, `student` or `teacher` role |
| `staff` | Staff names, subjects and contact details |
| `courses` | Available subjects |
| `selected_courses` | Subjects chosen by each user |
| `books` | Library catalogue |
| `purchases` | Book orders |
| `news` | School news |
| `admin_notifications` | Messages for administrators |

The pages do not read from the database yet; their content is written directly in the HTML.

## Project structure

```text
.
├── index.html, schedule.html, staff.html,
│   library.html, courses.html, login.html    Pages
├── styles.css, login.css                     Styles
├── scripts.js                                Panels and schedule behaviour
├── login.php, logout.php                     Session handling
├── save_courses.php                          Course selection (unfinished)
├── mysql 23.sql                              Database schema and sample data
├── docs/                                     README images
└── kloo نسخه اولى/                           First version, kept for reference
```

The first version also has a room booking page that stores bookings in the browser.

## Known limitations

**Do not deploy the PHP backend publicly in its current state.**

- **Sample accounts cannot sign in with their listed passwords.** The database stores hash-style strings, but `login.php` compares passwords as plain text. It should use `password_hash()` and `password_verify()`.
- **`save_courses.php` is open to SQL injection.** Its first block puts form input directly into a query, and uses columns that are not in the schema.
- **Some referenced files do not exist:** `home.html`, `courses.php`, `submit_selection.php` and `get_user_type.php`. A successful login therefore leads to a missing page, and the course form has nowhere to submit.
- **Pages are not protected.** Every page can be opened without signing in, and the logout link goes to the login page without ending the session.
- **The course selection link stays hidden** in the navigation. Open `courses.html` directly to see it.

## Contributing

Issues and pull requests are welcome. The limitations above are a good place to start.

## License

No license has been specified for this repository.
