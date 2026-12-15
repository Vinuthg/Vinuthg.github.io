# Vinuth Gamage portfolio

Live site: https://vinuthg.github.io
Admin panel: https://app.pagescms.org (sign in with GitHub)

## What's in here

| File or folder | What it is |
|---|---|
| `index.html` | The site's design. You don't need to edit it. |
| `content/profile.json` | Your intro, experience, education, skills, leadership and contact details |
| `content/projects.json` | Your projects and everything on their pages |
| `media/` | Images you upload in the admin panel (plots, schematics, photos) |
| `.pages.yml` | Settings that tell the admin panel which forms to show |

You edit `content/` and `media/` through the admin panel, never by hand.

---

## One-time setup: switch to the admin panel

### 1. Upload the new files
1. Unzip this folder on your computer.
2. Go to https://github.com/Vinuthg/Vinuthg.github.io
3. Click **Add file → Upload files**.
4. Open the unzipped folder, press **Ctrl+A** to select everything
   (`index.html`, `.pages.yml`, `README.md`, the `content` folder and the
   `media` folder) and drag it onto the GitHub page.
5. Click **Commit changes**.
6. Check the file list on the repository page shows **`.pages.yml`**.
   If it's missing (some computers hide files starting with a dot):
   click **Add file → Create new file**, type `.pages.yml` as the name,
   open `.pages.yml` from the folder in Notepad, copy everything into the
   GitHub editor, and click **Commit changes**.

### 2. Remove the old files (optional, but tidier)
`projects.js` and the old `projects` folder are no longer used.
Click `projects.js` → the **⋯** menu (top right) → **Delete file** →
**Commit changes**. Do the same for `projects/put-project-images-here.txt`
(the folder disappears once it's empty).

### 3. Connect the admin panel
1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. Approve the access GitHub asks for. If it asks which repositories Pages CMS
   may use, choose **Vinuthg.github.io** (or "All repositories").
3. Pick **Vinuthg/Vinuthg.github.io** from the list.
4. You'll see **Projects**, **Profile and CV** and **Media** in the sidebar.

Bookmark the admin panel. That's it.

---

## Everyday use

### Add a project
1. Open the admin panel → **Projects**.
2. Click **Add an entry** (or the **+** under the last project).
   New projects go to the bottom; drag one to the top if you want it first.
3. Fill in the name, a **web name** (lowercase-with-hyphens, e.g.
   `line-following-robot`, different for each project), unit, year, summary
   and card drawing.
4. **Key figures**: add the big numbers, e.g. `44.1 kHz` / `ADC sample rate`.
5. **Project page sections**: click **Add** and choose:
   - **Plot, schematic or photo**: click the image box and upload from your
     computer
   - **Code**: pick the language and paste your code
   - **Steps diagram**: add a row for each step
   - **Text**: paragraphs, with a blank line between them
   Drag sections to change their order.
6. Click **Save**. Your site updates about a minute later
   (refresh with Ctrl+F5).

### Edit your profile, experience, skills or contact
Admin panel → **Profile and CV** → change anything → **Save**.

### Remove something
Every list item has a delete (bin) button. Click it, then **Save**.

---

## Good to know
- Every Save is recorded on GitHub. To undo, open the file
  (`content/projects.json` or `content/profile.json`) on GitHub → **History**.
- Keep images under about 1 MB so pages load quickly. Screenshots of plots
  and schematics saved as PNG look sharpest.
- Opening `index.html` by double-clicking it on your computer shows an error,
  because browsers block the content files that way. Always check the live site.
