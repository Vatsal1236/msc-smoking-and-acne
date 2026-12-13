# Smoking and facial acne

Vatsal Kantliwala · MSc Data Science, University of York · 2024

For my dissertation, I investigated the association between smoking and facial acne presence and severity using routinely collected data from Harrogate & District NHS Foundation Trust. I also explored whether a Random Forest classifier could distinguish mild from moderate-to-severe acne.

The website presents the research questions, cohort, statistical findings, original ROC and SHAP figures, and my reflections on the methods.

## Read the study

- Open `docs/index.html` in a browser to view the complete case study.
- Read the [study methods and limitations](docs/study-methods.md) for model specifications and reporting corrections.
- Download the [smoking estimates](docs/downloads/smoking-estimates.csv) and [adjusted model table](docs/downloads/adjusted-model.csv).

## Main findings

The presence analysis included 1,982 records. The severity analysis included 1,904 records, comprising 1,323 mild, 498 moderate and 83 severe cases.

| Smoking comparison | Odds ratio | Approximate 95% CI | p-value |
|---|---:|---|---|
| Facial acne presence, unadjusted | 0.54 | 0.31-0.95 | 0.032 |
| Moderate vs mild, unadjusted | 1.20 | 0.88-1.64 | 0.250 |
| Severe vs mild, unadjusted | 2.54 | 1.49-4.32 | 0.001 |
| Moderate vs mild, adjusted | 1.40 | 1.01-1.94 | 0.044 |
| Severe vs mild, adjusted | 3.13 | 1.78-5.48 | <0.001 |

The adjusted severity model included age, sex, onset age, duration and family history. Confidence limits were converted from the saved, rounded log-odds limits using exponentiation.

The Random Forest had a reported ROC AUC of 0.61 and balanced accuracy of 58.6%. Clinic selection, missingness, class imbalance and uncertain exposure timing limit interpretation. The study supports discussion of statistical associations and methodological limitations.

## Files

| File or folder | Purpose |
|---|---|
| `docs/index.html` | Case-study page |
| `docs/site.css` | Page layout, colours and responsive styles |
| `docs/results-chart.js` | Adjusted/unadjusted chart interaction |
| `docs/study-results.js` | Historical aggregate estimates used by the chart |
| `docs/assets/` | Original figures and site icon |
| `docs/downloads/` | Aggregate result tables |
| `docs/study-methods.md` | Methods, sources and limitations |
| `DATA_ETHICS.md` | Data access and sharing scope |
| `WEBSITE.md` | How to edit and publish the website |

## Data and acknowledgements

The research was supervised by [Professor Alison Layton](https://www.hyms.ac.uk/about/people/alison-layton) and [Dr Lewis Paton](https://www.hyms.ac.uk/about/people/lewis-paton). This portfolio of the MSc Data Science dissertation research project uses the historical aggregate outputs and figures. The original NHS data access ended after the dissertation, so the analysis cannot be rerun from this repository. Details are recorded in [DATA_ETHICS.md](DATA_ETHICS.md).
