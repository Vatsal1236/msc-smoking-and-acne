# Working with the website

Open `docs/index.html` in a browser. The website uses HTML, CSS and JavaScript and requires no installation or build step.

## Making changes

1. Edit `docs/index.html` to change the written study summary.
2. Edit `docs/site.css` to change the appearance. Comments identify the page sections and responsive layouts.
3. Edit `docs/results-chart.js` to change the chart behaviour. The comments explain the logarithmic scale, intervals, model buttons and accessible table.
4. Keep any changes to the historical estimates consistent across `docs/study-results.js`, the CSV tables and the methods note. Check them against the archived research outputs.
5. Open the page again and test both model buttons, the download links and a narrow browser window.

## GitHub Pages

When the repository is public, open **Settings → Pages**. Choose **Deploy from a branch**, select **main** and **/docs**, then save. Use the website address displayed by GitHub after deployment completes.

The `.nojekyll` file enables plain static-file publishing. Keep links relative so they work both locally and under the repository’s GitHub Pages address.

For later updates, edit a file and commit it with a short description of the change. GitHub Pages republishes the selected branch after a successful deployment.
