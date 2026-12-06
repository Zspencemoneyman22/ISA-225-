const topics = [
  {
    "chapter": "10–11",
    "name": "Sampling & confidence intervals",
    "formula": "SE = s/√n · CI = x̄ ± critical value × SE · df = n − 1",
    "questions": [
      {
        "id": "1-1",
        "prompt": "What does a sampling distribution of the mean describe?",
        "explanation": "The statistic is the sample mean. Repeating the sampling process produces a distribution of that statistic.",
        "options": [
          "Means from repeated samples of the same size",
          "All values in one sample",
          "All population values",
          "All possible sample sizes"
        ]
      },
      {
        "id": "1-2",
        "prompt": "A 95% confidence interval runs from 48 to 52. What is its margin of error?",
        "explanation": "The margin of error is half the width: (52 − 48)/2 = 2.",
        "answer": 2.0,
        "precision": 0
      },
      {
        "id": "1-3",
        "prompt": "A sample of 36 has a mean of 42.5 and a known population SD of 12. Find the lower endpoint of its 95% z-interval.",
        "explanation": "SE = 12/√36 = 2. The lower endpoint is 42.5 − 1.96(2) = 38.58.",
        "answer": 38.58,
        "precision": 2
      },
      {
        "id": "1-4",
        "prompt": "Population SD is unknown. Which critical value do you use for a one-mean interval?",
        "explanation": "Estimating σ with s adds uncertainty. Use the t distribution with n − 1 degrees of freedom when the conditions hold.",
        "options": [
          "t with n − 1 degrees of freedom",
          "z with n degrees of freedom",
          "t with n degrees of freedom",
          "z with no degrees of freedom"
        ]
      },
      {
        "id": "1-5",
        "prompt": "How do you interpret a 95% confidence level?",
        "explanation": "The confidence level describes the long-run coverage of the interval procedure.",
        "options": [
          "About 95% of intervals built by this method capture the true mean in repeated sampling",
          "95% of observations are in the interval",
          "95% of sample means equal the population mean",
          "There is a 95% chance that a new observation falls in this interval"
        ]
      },
      {
        "id": "1-6",
        "prompt": "Planning a 90% interval with z* = 1.645, estimated SD 5.4 and target margin of error 0.8, what minimum sample size is needed?",
        "explanation": "Square (1.645 × 5.4 / 0.8) to get about 123.29, then round up.",
        "answer": 124.0,
        "precision": 0
      },
      {
        "id": "1-7",
        "prompt": "What happens to margin of error when confidence increases from 90% to 95% with the same sample?",
        "explanation": "Higher confidence requires a larger critical value, so the interval extends further on each side.",
        "options": [
          "It increases",
          "It decreases",
          "It stays fixed",
          "It becomes zero"
        ]
      }
    ]
  },
  {
    "chapter": "12–13",
    "name": "One-sample hypothesis tests",
    "formula": "t = (x̄ − μ₀)/(s/√n) · Reject H₀ when p ≤ α",
    "questions": [
      {
        "id": "2-1",
        "prompt": "Which alternative matches a claim that mean delivery time fell below 30 hours?",
        "explanation": "The claim is about the population mean μ. Below gives a left-tailed test.",
        "options": [
          "μ < 30",
          "μ > 30",
          "μ = 30",
          "x̄ < 30"
        ]
      },
      {
        "id": "2-2",
        "prompt": "A gym tests whether average weight loss exceeds 5 lb. It gets p = .0735 at α = .05. What conclusion follows?",
        "explanation": "The p-value exceeds α, so fail to reject H₀. State the evidence in terms of the original claim.",
        "options": [
          "Insufficient evidence that mean loss exceeds 5 lb",
          "Sufficient evidence that mean loss exceeds 5 lb",
          "Proof that mean loss equals 5 lb",
          "Sufficient evidence that mean loss is below 5 lb"
        ]
      },
      {
        "id": "2-3",
        "prompt": "In a left-tailed one-sample t-test, where is the p-value on the t curve?",
        "explanation": "A left-tailed alternative treats smaller t statistics as more extreme.",
        "options": [
          "Area to the left of the observed t statistic",
          "Area to the right of the observed t statistic",
          "Combined area in both tails",
          "Area between zero and the observed t statistic"
        ]
      },
      {
        "id": "2-4",
        "prompt": "Delivery times have n = 49, x̄ = 29.1 and s = 3.5. Test against μ₀ = 30. What is the t statistic?",
        "explanation": "SE = 3.5/√49 = 0.5. Then t = (29.1 − 30)/0.5 = −1.8.",
        "answer": -1.8,
        "precision": 1
      },
      {
        "id": "2-5",
        "prompt": "A test asks whether mean package weight is above 500 g. The population σ is known. Which setup fits?",
        "explanation": "There is one sample, known σ, and Hₐ: μ > 500.",
        "options": [
          "Right-tailed one-sample z-test",
          "Left-tailed one-sample z-test",
          "Right-tailed paired t-test",
          "Two-tailed one-sample t-test"
        ]
      },
      {
        "id": "2-6",
        "prompt": "What is a p-value?",
        "explanation": "The calculation assumes H₀ and defines extremeness using Hₐ.",
        "options": [
          "The probability of a test statistic at least as extreme as observed, assuming H₀ is true",
          "The probability that H₀ is true",
          "The chance that the sample was randomly selected",
          "The chance that the alternative is false"
        ]
      }
    ]
  },
  {
    "chapter": "14",
    "name": "Comparing two means",
    "formula": "Define the difference first · Paired t for matched observations · Welch t for independent groups",
    "questions": [
      {
        "id": "3-1",
        "prompt": "Revenue data come from separate random samples from two stores. Variances are unknown. Which test compares their means without assuming equal variances?",
        "explanation": "The samples are independent, and Welch’s test allows unequal population variances.",
        "options": [
          "Welch two-sample t-test",
          "Paired t-test",
          "Two-sample z-test",
          "Chi-square independence test"
        ]
      },
      {
        "id": "3-2",
        "prompt": "The same 30 stores try two layouts. Which design fits?",
        "explanation": "Each store contributes both measurements. Analyze one difference per store.",
        "options": [
          "Paired comparison using within-store differences",
          "Independent groups using pooled variances",
          "One proportion test",
          "Chi-square goodness-of-fit"
        ]
      },
      {
        "id": "3-3",
        "prompt": "A 95% CI for μ₁ − μ₂ is (−5.2, −1.4). Which conclusion fits?",
        "explanation": "The entire interval is negative, meaning μ₁ − μ₂ is estimated below zero.",
        "options": [
          "Population 1 has a lower mean",
          "Population 1 has a higher mean",
          "The interval includes equal means",
          "There is no evidence of a difference"
        ]
      },
      {
        "id": "3-4",
        "prompt": "To test whether Store A’s mean exceeds Store B’s by more than $300, what is Hₐ?",
        "explanation": "Define the difference A minus B, then use a right-tailed test at the $300 threshold.",
        "options": [
          "μA − μB > 300",
          "μA − μB > 0",
          "μA − μB < 300",
          "μA − μB = 300"
        ]
      },
      {
        "id": "3-5",
        "prompt": "When is a pooled two-sample t-test appropriate?",
        "explanation": "Pooling estimates a common population variance.",
        "options": [
          "Independent samples with equal population variances assumed",
          "Independent samples with unequal variances assumed",
          "Matched observations from the same individuals",
          "Two categorical outcomes"
        ]
      }
    ]
  },
  {
    "chapter": "15",
    "name": "Chi-square tests",
    "formula": "Expected = n × p for goodness-of-fit · Expected = row total × column total / grand total for independence",
    "questions": [
      {
        "id": "4-1",
        "prompt": "Which test compares employee shift preferences to a specified 40%/35%/25% split?",
        "explanation": "A single categorical variable is compared with a hypothesized distribution.",
        "options": [
          "Chi-square goodness-of-fit",
          "Chi-square independence",
          "Paired t-test",
          "Two-sample z-test"
        ]
      },
      {
        "id": "4-2",
        "prompt": "What are the degrees of freedom for a chi-square independence test with three learning formats and four majors?",
        "explanation": "df = (3 − 1)(4 − 1) = 6.",
        "answer": 6.0,
        "precision": 0
      },
      {
        "id": "4-3",
        "prompt": "Among 240 employees, 35% are expected to prefer the afternoon shift. What is the expected count?",
        "explanation": "Multiply the total by the hypothesized share: 240 × .35 = 84.",
        "answer": 84.0,
        "precision": 0
      },
      {
        "id": "4-4",
        "prompt": "In a contingency table, the row total is 50, column total is 100, and grand total is 300. Find the expected cell count.",
        "explanation": "Under independence the expected count is (50 × 100)/300 ≈ 16.67.",
        "answer": 16.67,
        "precision": 2
      },
      {
        "id": "4-5",
        "prompt": "A test of independence yields p = .27 at α = .05. What conclusion is justified?",
        "explanation": "Failing to reject H₀ leaves insufficient evidence of association in the sample.",
        "options": [
          "Insufficient evidence of association",
          "The variables are proven independent",
          "A significant association exists",
          "Their population proportions are all identical"
        ]
      },
      {
        "id": "4-6",
        "prompt": "Which counts matter for checking the chi-square approximation?",
        "explanation": "Small expected cell counts can make the chi-square approximation unreliable.",
        "options": [
          "Expected counts",
          "Observed counts alone",
          "Row totals alone",
          "Grand total alone"
        ]
      }
    ]
  },
  {
    "chapter": "16–17",
    "name": "Simple linear regression",
    "formula": "ŷ = b₀ + b₁x · Residual = observed − predicted · Slope t-test df = n − 2",
    "questions": [
      {
        "id": "5-1",
        "prompt": "A model predicts weekly sales from online ad spending. What is the response?",
        "explanation": "The response is the outcome being predicted.",
        "options": [
          "Weekly sales",
          "Ad spending",
          "Correlation",
          "The residual"
        ]
      },
      {
        "id": "5-2",
        "prompt": "Which correlation shows the strongest negative linear relationship?",
        "explanation": "The negative sign sets the direction. Magnitude measures the strength of a linear relationship.",
        "options": [
          "−0.95",
          "−0.20",
          "0.85",
          "0"
        ]
      },
      {
        "id": "5-3",
        "prompt": "In ŷ = 21,710.626 − 0.123x, x is mileage. What is the predicted price at 37,500 miles?",
        "explanation": "Substitute 37,500 for x to get 21,710.626 − 4,612.50 = 17,098.126.",
        "answer": 17098.13,
        "precision": 2
      },
      {
        "id": "5-4",
        "prompt": "A car sells for $19,000 and its predicted price is $17,098.13. What is its residual?",
        "explanation": "Residual = actual − predicted, so the car sold for $1,901.87 above the prediction.",
        "answer": 1901.87,
        "precision": 2
      },
      {
        "id": "5-5",
        "prompt": "Both sales and ad spend are in thousands of dollars. The fitted slope is 3.5. How do you interpret it?",
        "explanation": "A one-unit change in x means $1,000, and a 3.5-unit change in ŷ means $3,500.",
        "options": [
          "Each extra $1,000 of ad spend is associated with $3,500 higher predicted sales",
          "Each extra $1 of ad spend is associated with $3,500 higher sales",
          "Each extra $1,000 of ad spend is associated with $3.50 higher sales",
          "Predicted sales are $3,500 at zero ad spend"
        ]
      },
      {
        "id": "5-6",
        "prompt": "Which interval should you use to estimate the price of one particular car at a given mileage?",
        "explanation": "The prediction interval includes the uncertainty from individual observations around the mean response.",
        "options": [
          "Prediction interval",
          "Confidence interval for the mean price",
          "Confidence interval for the slope",
          "Confidence interval for the intercept"
        ]
      },
      {
        "id": "5-7",
        "prompt": "A slope’s 95% CI is (1.5, 4.8). What does that imply at the 5% level for a two-sided test?",
        "explanation": "Zero lies outside the interval and both endpoints are positive.",
        "options": [
          "A statistically significant positive slope",
          "A statistically significant negative slope",
          "Insufficient evidence of a nonzero slope",
          "A perfect linear fit"
        ]
      }
    ]
  },
  {
    "chapter": "18",
    "name": "Multiple regression & ANOVA",
    "formula": "R² = SSR/SST · MSE = SSE/(n − k − 1) · F = MSR/MSE · t = b/SE(b)",
    "questions": [
      {
        "id": "6-1",
        "prompt": "What does a coefficient of 363.106 on staff experience mean in the pizza sales model?",
        "explanation": "A multiple-regression slope describes a one-unit change in one predictor with the others fixed.",
        "options": [
          "Predicted sales rise $363.106 per extra year of experience at fixed ad spend and discount",
          "Sales rise $363.106 for every extra ad dollar",
          "Staff experience rises 363.106 years per $1 of sales",
          "Sales rise $363.106 regardless of how the other predictors change"
        ]
      },
      {
        "id": "6-2",
        "prompt": "An overall F-test has a very small p-value. What does this support?",
        "explanation": "The F-test compares the full model against the intercept-only model.",
        "options": [
          "At least one population slope differs from zero",
          "Every slope differs from zero",
          "The residuals are normal",
          "The model predicts every point exactly"
        ]
      },
      {
        "id": "6-3",
        "prompt": "Which output table gives the t statistic for an individual slope?",
        "explanation": "The parameter table reports each estimate, its standard error, t ratio, and p-value.",
        "options": [
          "Parameter Estimates",
          "Summary of Fit",
          "Correlation matrix",
          "Descriptive statistics"
        ]
      },
      {
        "id": "6-4",
        "prompt": "ANOVA output shows SST = 8,608.231 and SSE = 5,997.7627. Find SSR.",
        "explanation": "SST = SSR + SSE, so subtract SSE from SST.",
        "answer": 2610.4683,
        "precision": 4
      },
      {
        "id": "6-5",
        "prompt": "An ANOVA gives MSE = 13.725. Find RMSE to three decimals.",
        "explanation": "Take the square root of MSE. RMSE is in the response variable’s original units.",
        "answer": 3.705,
        "precision": 3
      },
      {
        "id": "6-6",
        "prompt": "A model uses 442 observations and 4 predictors plus an intercept. What is its error df?",
        "explanation": "Subtract four predictor coefficients and one intercept from 442.",
        "answer": 437.0,
        "precision": 0
      },
      {
        "id": "6-7",
        "prompt": "A coefficient is −0.097587 and its standard error is .014432. Find the t ratio.",
        "explanation": "Divide the estimate by its standard error. Preserve the negative sign.",
        "answer": -6.76,
        "precision": 2
      },
      {
        "id": "6-8",
        "prompt": "A regression table displays a p-value of 0.000. How should you report this?",
        "explanation": "Software rounds small p-values. Use the available precision or report a threshold such as p < .001.",
        "options": [
          "A very small p-value rounded by the software",
          "A p-value of exactly zero",
          "A 100% chance H₀ is false",
          "A test statistic of zero"
        ]
      }
    ]
  },
  {
    "chapter": "19",
    "name": "Diagnostics & dummy variables",
    "formula": "Residuals vs. fitted for shape and spread · Q–Q for normality · k − 1 indicators with intercept",
    "questions": [
      {
        "id": "7-1",
        "prompt": "A residual plot fans out as fitted values increase. What condition is in doubt?",
        "explanation": "A funnel shows that the size of residuals changes across the fitted values.",
        "options": [
          "Constant variance",
          "Normality alone",
          "Random sampling alone",
          "A categorical reference level"
        ]
      },
      {
        "id": "7-2",
        "prompt": "A residual plot has a clear U-shape. What does this suggest?",
        "explanation": "A systematic curve means the linear model is missing a pattern.",
        "options": [
          "The relationship may need a nonlinear term",
          "Equal variance is proven",
          "Residuals are normally distributed",
          "The model has too many categories"
        ]
      },
      {
        "id": "7-3",
        "prompt": "Which plot assesses whether residuals are approximately normal?",
        "explanation": "A Q–Q plot compares residual quantiles with theoretical normal quantiles.",
        "options": [
          "Normal Q–Q plot",
          "Pie chart of categories",
          "Scatterplot of two predictors",
          "Histogram of fitted values"
        ]
      },
      {
        "id": "7-4",
        "prompt": "Teaching method has Online, Hybrid, and In-person levels. With an intercept, how many dummy variables are needed?",
        "explanation": "Use k − 1 indicators. The remaining level is the reference group.",
        "answer": 2.0,
        "precision": 0
      },
      {
        "id": "7-5",
        "prompt": "With Non-meat as reference, the Chicken indicator slope is −85.77. What does that tell you?",
        "explanation": "The indicator compares two categories at the same values of the other predictors.",
        "options": [
          "Chicken items have 85.77 fewer predicted calories than Non-meat items at fixed other predictors",
          "Chicken items have exactly 85.77 calories",
          "Every meat category has 85.77 fewer predicted calories",
          "Adding one gram of chicken reduces calories by 85.77"
        ]
      },
      {
        "id": "7-6",
        "prompt": "Why can adjusted R² decrease when adding a predictor?",
        "explanation": "Adjusted R² accounts for model complexity, so a weak predictor can lower it.",
        "options": [
          "It penalizes added predictors that contribute too little fit",
          "It removes the intercept",
          "It equals the correlation of the last variable",
          "It ignores the sample size"
        ]
      },
      {
        "id": "7-7",
        "prompt": "A positive response has right-skewed residuals and expanding spread. What is a reasonable next step?",
        "explanation": "A log transform can stabilize variance and help with skew. Recheck the refitted model.",
        "options": [
          "Try a log transformation of the response and recheck diagnostics",
          "Increase α until the residuals look normal",
          "Delete the intercept automatically",
          "Use a chi-square goodness-of-fit test instead"
        ]
      }
    ]
  },
  {
    "chapter": "20",
    "name": "Time series & forecasting",
    "formula": "MA = mean of last L actuals · Sₜ = αyₜ + (1 − α)Sₜ₋₁ · MAPE = mean absolute percentage error",
    "questions": [
      {
        "id": "8-1",
        "prompt": "Ice cream sales peak every summer. Which component is that?",
        "explanation": "A recurring pattern at a fixed calendar frequency is seasonality.",
        "options": [
          "Seasonality",
          "Trend",
          "Business cycle",
          "Irregular variation"
        ]
      },
      {
        "id": "8-2",
        "prompt": "Which model fits a steady upward trend plus quarterly seasonality?",
        "explanation": "Time captures the long-term change, and three indicators capture quarterly offsets relative to a baseline.",
        "options": [
          "Regression with a time trend and three quarterly indicators",
          "A constant mean only",
          "Three-point moving average only",
          "Regression with an intercept and four quarterly indicators"
        ]
      },
      {
        "id": "8-3",
        "prompt": "Demand in the latest three years was 41, 32, and 52 hundreds of bottles. Use MA(3) to forecast next year in bottles, rounded to the nearest bottle.",
        "explanation": "Average the three values to get 41.6667 hundreds, then multiply by 100 and round.",
        "answer": 4167.0,
        "precision": 0
      },
      {
        "id": "8-4",
        "prompt": "Production in the last four years was 47, 51, 58, and 62 thousand units. Forecast next year using MA(4) in thousands.",
        "explanation": "The four-point forecast uses the latest four actuals: (47 + 51 + 58 + 62)/4.",
        "answer": 54.5,
        "precision": 1
      },
      {
        "id": "8-5",
        "prompt": "Last smoothed value was 40, current actual is 47, and α = .75. What is the new smoothed value?",
        "explanation": "Compute .75(47) + .25(40) = 45.25. This is also the next period’s forecast.",
        "answer": 45.25,
        "precision": 2
      },
      {
        "id": "8-6",
        "prompt": "What happens when α increases in single exponential smoothing?",
        "explanation": "Higher α gives the latest actual observation more weight.",
        "options": [
          "The forecast responds more to recent observations",
          "The forecast becomes smoother",
          "The oldest point gets more weight",
          "The forecast becomes a trend regression"
        ]
      },
      {
        "id": "8-7",
        "prompt": "Forecasts of 90 and 120 correspond to actuals of 100 and 150. What is MAPE as a percent?",
        "explanation": "Absolute percentage errors are 10% and 20%. Their mean is 15%.",
        "answer": 15.0,
        "precision": 0
      },
      {
        "id": "8-8",
        "prompt": "Two methods have MAPE of 21% and 12.64% on the same evaluation periods. Which had lower percentage error?",
        "explanation": "Smaller MAPE means smaller average absolute percentage error over those periods.",
        "options": [
          "The method with MAPE 12.64%",
          "The method with MAPE 21%",
          "Both methods have equal error",
          "MAPE cannot compare forecasts"
        ]
      }
    ]
  },
  {
    "chapter": "21",
    "name": "Decision trees & data mining",
    "formula": "Follow split rules to a leaf · Train the model on training data · Evaluate on held-out data",
    "questions": [
      {
        "id": "9-1",
        "prompt": "Which tree predicts a numeric exam score?",
        "explanation": "A regression tree has a quantitative response and commonly predicts the mean in a leaf.",
        "options": [
          "Regression tree",
          "Classification tree",
          "Probability tree",
          "Association rule"
        ]
      },
      {
        "id": "9-2",
        "prompt": "A tree predicts 72 if study hours < 10. At 10 or more hours, it predicts 83 if attendance < 80% and 91 otherwise. What does it predict for 15 study hours and 80% attendance?",
        "explanation": "Follow the branch for at least 10 hours, then the branch for attendance at least 80%. That leaf predicts 91.",
        "answer": 91.0,
        "precision": 0
      },
      {
        "id": "9-3",
        "prompt": "Training R² keeps climbing, but validation accuracy starts falling. What does this suggest?",
        "explanation": "Validation performance estimates how well the tree generalizes to fresh data.",
        "options": [
          "The extra splits may be overfitting",
          "The extra splits should always be kept",
          "The model has no splits",
          "The response must be continuous"
        ]
      },
      {
        "id": "9-4",
        "prompt": "What is the validation set used for in the course tree examples?",
        "explanation": "The validation observations are held out from training so they can guide model selection.",
        "options": [
          "Estimate performance on unseen observations and help decide when to stop splitting",
          "Fit every split along with the training set",
          "Replace the response variable",
          "Guarantee perfect prediction"
        ]
      },
      {
        "id": "9-5",
        "prompt": "A retailer predicts whether a customer will buy organic products. Which model outcome fits?",
        "explanation": "The target has two categories: purchase or no purchase.",
        "options": [
          "Binary classification",
          "Quantitative regression",
          "Chi-square goodness-of-fit",
          "Seasonal decomposition"
        ]
      },
      {
        "id": "9-6",
        "prompt": "What does velocity mean in the classic big-data Vs?",
        "explanation": "Velocity measures the rate of arrival. Volume measures amount, and variety measures diversity of formats.",
        "options": [
          "How quickly data are generated or arrive",
          "How much data exist",
          "How many data formats exist",
          "How trustworthy the data are"
        ]
      }
    ]
  },
  {
    "chapter": "21",
    "name": "Probability & market basket",
    "formula": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) · Confidence A → B = P(B given A) · Lift = confidence/P(B)",
    "questions": [
      {
        "id": "10-1",
        "prompt": "Out of 200 baskets, 80 contain shirts, 60 contain pants, and 30 contain both. Find P(shirt or pants) as a decimal.",
        "explanation": "Subtract the overlap once: (80 + 60 − 30)/200 = .55.",
        "answer": 0.55,
        "precision": 2
      },
      {
        "id": "10-2",
        "prompt": "Out of 200 baskets, 80 contain shirts, 60 contain pants, and 30 contain both. What is P(shirt given pants) as a decimal?",
        "explanation": "The condition fixes the denominator at 60 pants baskets. Of these, 30 also contain shirts.",
        "answer": 0.5,
        "precision": 1
      },
      {
        "id": "10-3",
        "prompt": "Out of 200 baskets, 80 contain shirts, 60 contain pants, and 30 contain both. What is support for shirt → pants as a decimal?",
        "explanation": "Support is the joint share: 30/200 = .15. Reversing the rule leaves support unchanged.",
        "answer": 0.15,
        "precision": 2
      },
      {
        "id": "10-4",
        "prompt": "Out of 200 baskets, 80 contain shirts, 60 contain pants, and 30 contain both. What is confidence for shirt → pants?",
        "explanation": "The antecedent is shirts. Divide 30 baskets with both by the 80 with shirts.",
        "answer": 0.375,
        "precision": 3
      },
      {
        "id": "10-5",
        "prompt": "For a rule coffee → muffin, confidence is .50 and muffin support is .30. What is lift?",
        "explanation": "Divide confidence by the consequent’s marginal probability: .50/.30 ≈ 1.67.",
        "answer": 1.67,
        "precision": 2
      },
      {
        "id": "10-6",
        "prompt": "What does lift greater than 1 mean?",
        "explanation": "The conditional probability of the consequent is greater than its overall probability.",
        "options": [
          "The items co-occur more often than expected under independence",
          "The rule’s confidence exceeds 100%",
          "The items are mutually exclusive",
          "The consequent is less likely when the antecedent occurs"
        ]
      },
      {
        "id": "10-7",
        "prompt": "60% of faults involve the case, and 80% of case faults are fixed. All other faults are fixed 30% of the time. Find P(case given fixed) as a decimal.",
        "explanation": "P(case and fixed) = .60 × .80 = .48. P(fixed) = .48 + .40 × .30 = .60. Divide .48 by .60.",
        "answer": 0.8,
        "precision": 1
      },
      {
        "id": "10-8",
        "prompt": "Can two disjoint events with positive probabilities be independent?",
        "explanation": "Independence requires P(A ∩ B) = P(A)P(B). For disjoint events the left side is zero.",
        "options": [
          "No, because their joint probability is 0 but their marginal probabilities multiply to a positive value",
          "Yes, because both events can be observed over time",
          "Yes, if their probabilities sum to 1",
          "Only when their probabilities are equal"
        ]
      }
    ]
  }
];
