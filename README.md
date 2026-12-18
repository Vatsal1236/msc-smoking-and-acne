# Smoking and facial acne

Vatsal Kantliwala · MSc Data Science, University of York · 2024

For my dissertation, I investigated the association between smoking and facial acne presence and severity using routinely collected data from Harrogate & District NHS Foundation Trust. I also explored whether a Random Forest classifier could distinguish mild from moderate-to-severe acne.

The website presents the research questions, cohort, statistical findings, original ROC and SHAP figures, and my reflections on the methods.

## Read the study

- [View the live case study](https://vatsal1236.github.io/msc-smoking-and-acne/).
- Read the [study methods and limitations](docs/study-methods.md) for model specifications and reporting corrections.
- Download the [smoking estimates](docs/downloads/smoking-estimates.csv) and [adjusted model table](docs/downloads/adjusted-model.csv).

## Research workflow

See how NHS dermatology records were screened, which records fed each analysis, and how those analyses connect to the [findings below](#main-findings).

```mermaid
---
config:
  htmlLabels: false
  markdownAutoWrap: false
  themeVariables:
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif'
    fontSize: '17px'
  flowchart:
    nodeSpacing: 24
    rankSpacing: 34
    padding: 14
    wrappingWidth: 212
---
flowchart TD
    accTitle: Dissertation research workflow
    accDescr: NHS dermatology records were screened for missing data. Records with a facial grade supported the presence analysis. Records with facial acne also supported a three-level severity analysis and a two-class prediction task. The public portfolio brings together the aggregate regression results and the archived model figures.

    records(["`**NHS dermatology records**
    2,244 available records`"])
    screen["`**Screen for missing data**
    Drop variables with
    over 80% missing data
    Exclude 262 with no grade`"]
    graded["`**Graded cohort**
    1,982 with a facial grade`"]
    cases["`**Facial acne cohort**
    Exclude 78 grade-0 records
    Keep 1,904 records`"]

    presence["`**Presence outcome**
    Grade 0 vs grades 1–12`"]
    severity["`**Severity outcome**
    Mild, moderate or severe`"]
    prediction["`**Prediction target**
    Mild vs moderate-to-severe`"]

    presenceModel["`**Binary logit**
    Smoking as sole predictor`"]
    severityModel["`**Multinomial logit**
    Unadjusted and adjusted
    Mild as the reference`"]
    split["`**Stratified split**
    70% training · 30% test`"]
    train["`**Random Forest training**
    Fit preprocessing on the
    training split before tuning
    with five-fold CV`"]
    test["`**Held-out evaluation**
    ROC and per-class metrics`"]

    estimates["`**Smoking odds ratios**
    Convert saved intervals
    to the odds-ratio scale`"]
    archive["`**Portfolio outputs**
    Aggregate estimate tables
    ROC and SHAP figures`"]

    records --> screen --> graded
    graded --> presence --> presenceModel --> estimates
    graded --> cases
    cases --> severity --> severityModel --> estimates
    cases --> prediction --> split --> train --> test
    estimates --> archive
    test --> archive

    classDef cohort fill:#e9eff8,stroke:#526985,color:#172b42
    classDef association fill:#e4f4ef,stroke:#347463,color:#143b32
    classDef classification fill:#f2eafb,stroke:#79589a,color:#38214e
    classDef output fill:#253853,stroke:#7085a0,color:#ffffff
    class records,screen,graded,cases cohort
    class presence,presenceModel,severity,severityModel,estimates association
    class prediction,split,train,test classification
    class archive output
    linkStyle default stroke:#7488a3,stroke-width:1.5px
```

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

The research was supervised by <a href="https://www.hyms.ac.uk/about/people/alison-layton" target="_blank" rel="noopener noreferrer">Professor Alison Layton</a> and <a href="https://www.hyms.ac.uk/about/people/lewis-paton" target="_blank" rel="noopener noreferrer">Dr Lewis Paton</a>. This portfolio of the MSc Data Science dissertation research project uses the historical aggregate outputs and figures. The original NHS data access ended after the dissertation, so the analysis cannot be rerun from this repository. Details are recorded in [DATA_ETHICS.md](DATA_ETHICS.md).
