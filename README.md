# Jechelle Kate Torres — Portfolio Website

A responsive, static personal portfolio designed for GitHub Pages.

## Files
- `index.html` — page structure
- `styles.css` — visual design and responsive layout
- `script.js` — all editable portfolio content and navigation tabs
- `profile.jpg` — optional profile photo stored in the repository root

## Edit your tabs and content
Open `script.js`. At the top, find the `portfolio` object.

### Rename, add, or remove tabs
Edit the `tabs` array. Each tab needs:
- `label`: the text shown in the navigation
- `id`: the matching section ID in `index.html`

The existing sections use these IDs: `home`, `education`, `experience`, `projects`, and `contact`. If you add a completely new section, add its HTML section in `index.html` too.

### Edit your information
In `script.js`, update:
- `education` — add your high school and university names, dates, and details
- `experience` — update job titles, organizations, dates, summaries, and bullet points
- `projects` — add project descriptions and links to samples
- `contact` — add your real email address and LinkedIn URL

The website has been populated using your uploaded Executive Assistant CV. Your professional photo file is `profile.jpg` in the repository root. You can still add your high school graduation year if desired, and add links or screenshots for your project samples. Your university, high school, and LinkedIn details have been added.

## Publish free with GitHub Pages
1. Sign in at https://github.com/ or create a free account.
2. Create a new repository named `yourusername.github.io` (replace `yourusername` with your GitHub username).
3. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and `profile.jpg` to the repository's root.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait a few minutes. Your site will be available at `https://yourusername.github.io/`.

## Add a profile photo
Upload `profile.jpg` directly to the repository root (the same folder as `index.html`); you do not need to create an `assets` folder. The current hero uses a styled placeholder. To show your photo, replace the `.portrait-placeholder` block in `index.html` with:

```html
<img class="profile-photo" src="profile.jpg" alt="Jechelle Kate Torres">
```

Then add this to `styles.css`:

```css
.profile-photo {
  width: min(100%, 360px);
  height: 430px;
  object-fit: cover;
  object-position: center;
  border: 8px solid white;
  border-radius: 180px 180px 12px 12px;
  box-shadow: 0 20px 60px #39433112;
}
```

## Updating the live site
After editing a file, commit the change to the `main` branch. GitHub Pages will publish the updated version automatically.

Note: This is a static website. Editing content in the source files and committing the changes updates the public website. It does not include a private browser-based content management system.
