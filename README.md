# Vinuth Gamage portfolio

Your portfolio site. It's three things:

| File | What it is | Do you edit it? |
|---|---|---|
| `index.html` | The whole site: design, About, Experience, Skills, Contact | Only to change those sections |
| `projects.js` | Your list of projects | Yes, this is where projects go |
| `projects/` | One folder per project, holding its plots, schematics and photos | Yes, upload images here |

---

## Part 1: Put it online (once, about 10 minutes)

The site is hosted free on **GitHub Pages**. You'll end up with an address like
`https://vinuthgamage.github.io`.

1. **Make a GitHub account** at https://github.com/signup if you don't have one.
   Your username becomes your web address, so pick something professional
   (for example `vinuthgamage`).
2. **Create the repository.** Click **+** (top right) → **New repository**.
   - Repository name: exactly `YOUR-USERNAME.github.io`
     (e.g. `vinuthgamage.github.io`)
   - Set it to **Public**
   - Click **Create repository**
3. **Upload the site.** On the new, empty repository page, click
   **uploading an existing file**. Unzip the portfolio on your computer, select
   everything inside the folder (`index.html`, `projects.js`, `README.md`,
   and the `projects` folder) and drag it all into the browser.
   Click **Commit changes**.
4. **Turn on Pages.** Go to **Settings** → **Pages**. Under *Build and
   deployment*, set Source to **Deploy from a branch**, Branch to **main** and
   folder to **/ (root)**, then click **Save**.
   (For a `username.github.io` repository this is often already on.)
5. **Wait a minute or two**, then open `https://YOUR-USERNAME.github.io`.
   That's the link to put on your CV, LinkedIn and job applications.

---

## Part 2: Add a new project (each time)

### Step A: Write the project with the form

1. Open your site with `#add-project` on the end:
   `https://YOUR-USERNAME.github.io/#add-project`
   (Bookmark it. Visitors never see this form unless they type that address.)
2. Fill in the project name, unit, summary, key figures and what you did.
3. Add sections with the buttons:
   - **+ Plot, schematic or photo**: pick the image file from your computer
   - **+ Code**: paste your code and choose the language
   - **+ Steps diagram**: one step per line, written as `Title | detail`
   - **+ Text**: paragraphs, with a blank line between them
4. Press **Preview the full page** to see exactly how it will look.
   **Back to the form** returns you to it. Nothing is lost.
5. Press **Copy block**. Under the block, the form also tells you the
   folder name (e.g. `projects/line-following-robot/`) and which image files
   go in it.

### Step B: Paste it into projects.js

1. On GitHub, open your repository → click `projects.js` → click the
   **pencil icon** (Edit).
2. Find the line `const PROJECTS = [` and paste the block on the **next line**.
   (Projects show in list order, so the top one appears first.)
3. Click **Commit changes**.

### Step C: Upload the images

1. On your computer, make a folder called `projects`. Inside it, make a folder
   with the exact name the form showed (e.g. `line-following-robot`) and put the
   images in it, keeping the same file names you picked in the form.
2. On GitHub, go to your repository's home page → **Add file** →
   **Upload files** → drag your `projects` folder in → **Commit changes**.
   GitHub merges it into the existing `projects` folder.

Wait about a minute and refresh your site. Done.

---

## Editing or removing a project

Open `projects.js` with the pencil icon. Each project is one `{ ... },` block.
Change the words, reorder the blocks, or delete a whole block from `{` to `},`.

To add a section to an existing project, use the form to write just that
section, then copy only its `{ type: ... }` line(s) into that project's
`sections: [ ... ]` list, with a comma between sections.

## If the projects disappear

The Projects area will say *"The project list didn't load"*. That means the last
edit to `projects.js` has a typo, usually a missing comma between blocks or a
missing quote mark. Open the file's **History** on GitHub to see what changed,
fix it, and commit again.

## Trying changes on your own computer first

Double-click `index.html` to open the site in your browser straight from the
folder. Project images work too, as long as they're in the right
`projects/<id>/` folder.

## Changing the rest of the site

About, Experience, Skills, Leadership and Contact are plain text in `index.html`.
Use the pencil icon, search (Ctrl+F) for the words you want to change, edit them,
and commit.
