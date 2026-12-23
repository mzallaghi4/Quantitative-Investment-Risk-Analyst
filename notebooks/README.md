# Portfolio risk in Jupyter notebook

Open [Portfolio_Risk_All_Cases.ipynb](Portfolio_Risk_All_Cases.ipynb) to explore the full experiment. The saved charts and tables use synthetic data. They illustrate calculations under stated assumptions and provide no evidence of real investment performance.

**A question to investigate.** The minimum-variance portfolio allocated 86.2% on average to one simulated short bond. Its annualized volatility was 2.97%, compared with 9.69% for equal weight. In [chapter 08](08_Sensitivity_Analysis.ipynb), compare the monthly minimum-variance row with the 25% cap. Track the changes in risk, turnover and the largest portfolio position on exactly the same dates.

## Start a session

From the repository root in an activated Python 3.11+ environment, run

~~~bash
python -m pip install -e ".[notebooks]"
python -m jupyterlab notebooks
~~~

Select the Python kernel for that environment. Choose **Kernel → Restart Kernel and Run All Cells**. Each file builds its own inputs and can be run independently. Within a notebook, run cells in order. All default examples work offline after installation.

**With just the master file**, use the installation command in its first cell. It contains a snapshot of the numerical routines, so it can run in an empty directory without the repository. Some setup cells are folded. Expand them to inspect the code. If you change the package, use the individual chapters to see those changes. The embedded copy in the master file stays fixed until you edit it.

## Choose a chapter

Chapters 01–08 use the installed repository package. Keep chapter 06 inside the checkout so it can find the YAML configurations, example CSV and saved results. Each strategy chapter examines the first decision, verifies a numerical example, follows the portfolio through each trade and plots the closing allocation. Equal weight is the common benchmark.

| Notebook | Question it answers |
|---|---|
| [01 · Equal weight](01_Equal_Weight.ipynb) | How can equal capital shares create unequal risk contributions? |
| [02 · Minimum variance](02_Minimum_Variance.ipynb) | How does a position cap affect the minimum attainable volatility? |
| [03 · Equal risk contribution](03_Equal_Risk_Contribution.ipynb) | Do the positions make equal contributions to estimated volatility? |
| [04 · Hierarchical risk parity](04_Hierarchical_Risk_Parity.ipynb) | How does the cluster tree determine the allocation order? |
| [05 · Minimum CVaR](05_Minimum_CVaR.ipynb) | Can sorting the scenario losses reproduce the optimized tail average? |
| [06 · Data, SQL and reports](06_Data_SQL_and_Reports.ipynb) | Can a CSV import, SQLite round trip and regenerated HTML report reproduce the reference outputs? |
| [07 · Accounting and timing](07_Accounting_and_Timing.ipynb) | Who earns the return on the execution date? Do fees, cash, risk statistics and failure cases reconcile? |
| [08 · Sensitivity analysis](08_Sensitivity_Analysis.ipynb) | Which assumptions change turnover and risk across 20 runs on one evaluation calendar? |

The next three notebooks use separate examples and can also run outside the checkout with NumPy, pandas, SciPy, Matplotlib and a Python Jupyter kernel. They illustrate individual techniques from the [research roadmap](../README.md). The full projects remain planned.

| Notebook | Worked exercise |
|---|---|
| [09 · Market risk](09_Market_Risk_Exercise.ipynb) | Compare a simulated loss distribution with three stress scenarios and attribute each loss to holdings. |
| [10 · Credit risk](10_Credit_Risk_Exercise.ipynb) | Explain changes in expected credit loss using default probability, loss severity and their interaction. |
| [11 · Option hedging](11_Option_Hedging_Exercise.ipynb) | Check a European call price and delta, then compare hedge errors and costs across trading schedules. |

## Keep or change the outputs

- **Default simulation** uses seed 271828, eight assets, 1,512 weekday observations, a trailing 252-return window and USD 1 million of starting cash. The first fee is included. Each method has 58 fills and 1,252 scored days. No final liquidation is assumed for these five portfolios.
- **Export a run** by setting `save_outputs = True` in Part E of the master notebook. It writes CSV, JSON and SQLite files to a new directory under `notebook_exports/`. In chapter 06, set `keep_reports = True` to retain the package-generated reports under `reports/` for the dashboard. The default tests use temporary directories.
- **Bring your own data** by changing `source_mode` and the input fields in Part E or chapter 06. External inputs are evaluated separately. Live downloads stay off unless you select `"yfinance"` and install the optional provider. Review data rights before sharing any provider outputs.
- **Verify the example** against the [reference summary](../docs/demo/summary.csv) and [daily balances](../docs/demo/nav.csv). Small differences across numerical libraries are possible. The package [guide](../projects/portfolio-optimization/README.md) defines the measures and execution conventions.
