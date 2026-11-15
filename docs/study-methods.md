# Study methods and limitations

Supporting notes for my 2024 MSc Data Science dissertation. These notes document the historical analysis and corrections made when presenting the results in this portfolio.

## Research sources

The results were checked against my dissertation report, dated 25 August 2024, and the saved regression outputs in my original notebook. The report’s Tables 1–3 contain the regression results. Table 4 and the original ROC and SHAP figures document the final prediction model.

The notebook contains several exploratory branches. Its final machine-learning branch has no saved outputs, so the prediction metrics shown here are taken from the report and figures. The original dataset and modelling environment are unavailable for a new execution.

## Cohort and design

| Stage | Count | Evidence |
|---|---:|---|
| Available records | 2,244 | Report Methods/Results; notebook cell 12 |
| Original columns | 4,392 | Report; notebook cell 9 |
| Columns after >80% missingness filter | 350 | Notebook cells 7–12 |
| Records without facial grade excluded | 262 | Report; cohort difference 2,244 − 1,982 |
| Presence analysis | 1,982 | Saved binary regression, cell 77 |
| Grade 0, no facial acne | 78 | Report; notebook cell 64 |
| Severity analysis | 1,904 | Saved multinomial regression, cells 98 and 156 |
| Mild / moderate / severe | 1,323 / 498 / 83 | Report; notebook cells 88–94 |

The project maps grades 1–4 to mild, 5–8 to moderate and 9–12 to severe, and grade 0 to absent facial acne. These are the **project’s implemented definitions**, not a new recommendation about clinical grading.

The report calls the study a retrospective cohort study. The inspected analyses model recorded presence/severity without a demonstrated exposure-to-outcome follow-up structure. The portfolio therefore uses **retrospective observational analysis** and does not claim longitudinal risk prediction. A database collected over many years is not, by itself, evidence that these models analysed longitudinal follow-up. Patient uniqueness or repeated-visit handling cannot now be independently checked without the data.

Percentages recalculated using 1,904 as denominator are 69.5%, 26.2% and 4.4% to one decimal place. The report’s 26.1% for moderate acne is a rounding/reporting discrepancy. Rounded displayed percentages sum to 100.1%.

## Model identification

| Analysis | Specification used in this portfolio | Source |
|---|---|---|
| Presence | Binary Logit, smoking only, intercept | Cells 74–78; report Table 1 |
| Unadjusted severity | MNLogit, smoking only, mild reference | Cells 95–99; report Table 2 |
| Adjusted severity | Age + ONSET + Duration + Smoking_binary + Sex + Family; smoking/sex/family categorical | Cells 152–157; report Table 3 |
| Final ML task | Mild (0) vs moderate-to-severe (1), eight predictors, stratified 70:30 split | Cells 221–266; report Table 4 and figures |

The notebook also contains an alternative adjusted model including numerically coded skin type and description (cells 159–164), which gives slightly different estimates. Those estimates are not substituted for the final report’s model. Treating nominal skin descriptions as a linear numerical scale would impose an unwarranted ordering.

An earlier ML branch targets severe versus non-severe and experiments with SMOTE. Its high accuracy and low severe-class recall must not be mixed with the final mild-versus-moderate-to-severe model. The comment at cell 248 mentions SMOTE, but the final branch’s actual call uses `X_train_processed2, y_train2`, not resampled inputs.

## Corrected statistical reporting

The original tables give odds ratios alongside confidence limits still on the log-odds scale. The conversion is:

`OR lower = exp(log lower); OR upper = exp(log upper)`

| Smoking contrast | Reported OR | Saved log limits | Approx. OR 95% CI | p |
|---|---:|---|---|---|
| Presence, unadjusted | 0.537679 | −1.187, −0.054 | 0.31–0.95 | 0.032 |
| Moderate vs mild, unadjusted | 1.200924 | −0.129, 0.495 | 0.88–1.64 | 0.250 |
| Severe vs mild, unadjusted | 2.539683 | 0.401, 1.463 | 1.49–4.32 | 0.001 |
| Moderate vs mild, adjusted | 1.397864 | 0.009, 0.661 | 1.01–1.94 | 0.044 |
| Severe vs mild, adjusted | 3.126770 | 0.578, 1.702 | 1.78–5.48 | <0.001 |

These intervals are approximate because the saved bounds were rounded. They are not newly estimated confidence intervals. A displayed p-value of 0.000 is reported as <0.001, not zero. The unadjusted moderate p-value is **0.250**, not 0.025. The severe unadjusted upper log bound is **1.463** in both the table and notebook; the prose has a typographical error, 1.1463.

For the multinomial models, exponentiated coefficients compare the outcome-category ratio (for example, P(severe)/P(mild)) between exposure groups conditional on the covariates. The portfolio retains the dissertation’s OR terminology; these are not absolute probabilities or risk ratios. OR 3.13 does not mean a smoker has a 3.13-fold absolute probability of developing acne.

`downloads/adjusted-model.csv` contains all twelve non-intercept terms from report Table 3, with both log and transformed CI limits. `downloads/smoking-estimates.csv` contains the five smoking contrasts. The downloadable tables contain aggregate model estimates.

## Prediction and interpretation

The final report records 572 test observations: 397 mild and 175 moderate-to-severe. Reported results:

| Metric | Mild | Moderate-to-severe |
|---|---:|---:|
| Precision | 0.75 | 0.42 |
| Recall | 0.74 | 0.43 |
| F1 | 0.74 | 0.43 |
| Support | 397 | 175 |

Overall accuracy is 0.65, balanced accuracy 0.5858, and ROC AUC 0.61. A baseline always predicting mild would have 397/572 = 69.4% accuracy, 50% balanced accuracy and 0% moderate-to-severe recall. It illustrates why accuracy alone is unsuitable; it does not mean that the baseline is a useful clinical tool or dominates on every metric.

The ROC image’s “moderate discrimination power” phrase is too favourable. The portfolio uses “limited discrimination.” ROC AUC concerns discrimination, not calibration, clinical net benefit or causal validity. Raw predictions are absent; no new ROC curve, confidence interval, calibration curve or exact confusion matrix is claimed. Rounded class metrics do not uniquely establish the original confusion matrix.

The supplied SHAP figure ranks encoded sex, age and duration highest by mean absolute SHAP value. It explains the recorded model’s output for the positive class. Absolute SHAP values show magnitude, not direction. `Sex_2.0` is the female indicator, `Smoke_2.0` the non-smoker indicator, and `Family_2.0` no family history. One-hot category rankings are not the same as aggregating importance across an entire variable. No numerical SHAP values have been reverse-engineered from the bars.

## Methodological limitations and next work

- **Clinical selection and temporality:** the cohort comes from an acne service, not a population sampling frame. Absence of facial acne does not imply absence of acne elsewhere. The presence comparison is highly imbalanced. Referral selection, reverse causality and residual confounding are plausible; the estimates do not show protection or harm caused by smoking.
- **Missingness:** median/mode single imputation does not propagate missing-data uncertainty. “Don’t know” family history was treated as missing. A future reanalysis should assess missingness mechanisms, report cohort-specific missingness, and compare suitable complete-case/multiple-imputation approaches. The choice would depend on the missingness assessment.
- **Related predictors:** age, onset age and duration may be strongly dependent. Inspect relationships, conditioning, clinically justified adjustment and sensitivity to alternative specifications; convergence alone cannot establish model adequacy.
- **Cross-validation:** in the final branch, preprocessing is fitted on the training split before RandomizedSearchCV. The test split is transformed with training-fitted objects, which avoids that particular test-set leakage, but CV validation folds influence preprocessing. Moving the entire pipeline inside CV addresses this issue. The magnitude/direction of any bias cannot be recovered here.
- **Model selection:** the report says a searched class weight of `{0:1, 1:10}` was replaced, while the notebook narrative says `{0:1, 1:20}`. Final explicit code uses `class_weight='balanced'`, 300 trees, min_samples_split 5, min_samples_leaf 4, max_features sqrt and no depth limit. The exact searched best result cannot be verified. Which data informed the manual change is unclear; the evaluation should therefore be treated as exploratory.
- **Rare outcomes and generalisation:** only 83 severe cases; one clinic context; uncertain representativeness. Assess uncertainty, class-wise performance, temporal/group-aware splitting if warranted, calibration and external validation before any potential clinical use.
- **Reproducibility:** the original data and environment are unavailable. Model fitting, performance claims and figure reproduction cannot be validated by a clean rerun. The portfolio records the available historical evidence and its limitations.

