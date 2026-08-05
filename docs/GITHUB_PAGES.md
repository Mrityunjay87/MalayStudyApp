# Run the app with GitHub Pages

The app is configured as a static Next.js export and deploys through GitHub Actions.

## One-time repository setting

Open **Settings → Pages** and set **Source** to **GitHub Actions**.

## Deployment

Every push to `main` triggers `.github/workflows/deploy-pages.yml`.

After a successful workflow, the app will be available at:

`https://mrityunjay87.github.io/MalayStudyApp/`

You can also manually run the workflow from **Actions → Deploy MalayStudyApp to GitHub Pages → Run workflow**.

## Limitations

GitHub Pages serves static files only. The current child-facing prototype works there. Future login, shared parent data, AI story generation and server-side analytics will require a backend service such as Supabase or a separately hosted API.
