# Communications Analytics Dashboard

A front-end college project prototype for analysing communication activity for Bannerghatta Biological Park.

## Files
- `index.html` — page structure
- `style.css` — responsive blue-and-white styling
- `script.js` — sample data, charts, CSV upload/export and report printing
- `sample-data.csv` — example CSV structure

## Run locally
1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Internet access is required to load Chart.js from its CDN.

## Publish with GitHub Pages
1. Create a public repository named `communications-analytics-dashboard`.
2. Upload all project files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The URL appears in the Pages section.

## CSV upload format
Upload a CSV with a `platform` column and one or more of:
`reach`, `likes`, `comments`, `shares`.

Optional campaign columns:
`campaign`, `channel`, `date`, `reach`, `engagement`.

Optional feedback columns:
`date`, `topic`, `sentiment`, `feedback` (or `comment`).

For a combined upload, use one row per platform/campaign/feedback record and include the relevant columns. For best results, keep platform, campaign and feedback records in separate CSV files if you are maintaining separate datasets. The prototype expects a platform column to be present to initialise a CSV upload.

## Important project note
All built-in numbers and sample feedback are illustrative demonstration data, not verified statistics from Bannerghatta Biological Park. Replace them with field-visit observations or authorised data before presenting findings as factual. This is a front-end prototype; it does not include a login system, database, live social-media API connection or secure multi-user storage.
