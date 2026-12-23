### Quantitative Investment Risk Analyst  
**Quantitative Risk & Portfolio Modeling and Analysis**

Quantitative Investment Risk Analyst portfolio — Python &amp; SQL projects in portfolio optimization, market/credit risk modeling, VaR/CVaR, and derivatives valuation.
I develop reproducible mathematical models and production-ready Python pipelines for multi-asset portfolio construction, market and credit risk measurement, and derivative valuation. 

Connecting applied mathematics, investment decisions, and financial risk through transparent models and reproducible research.

[GitHub](https://github.com/mzallaghi4) 

[LinkedIn](https://www.linkedin.com/in/mehdizallaghi/) 

[Email](mailto:mmzallaghi@gmail.com)



![Portfolio Banner](files/bannerMZ.png)



## Portfolio website

Open 




## Architecture

| Location | Responsibility |
|---|---|
| [Configuration](src/investment_risk/config.py) and [input data](src/investment_risk/data.py) | Validate YAML and price panels, generate correlated paths or read a selected source |
| [Storage](src/investment_risk/storage.py) | Save and query the SQLite snapshot used for evaluation |
| [Strategies](src/investment_risk/strategies.py) | Estimate covariance and compute ordered targets from a historical window |
| [Backtester](src/investment_risk/backtest.py) | Schedule delayed fills and reconcile cash, holdings and trades |
| [Metrics](src/investment_risk/metrics.py) and [reporting](src/investment_risk/reporting.py) | Measure realized risk, generate tables and render figures |
| [CLI](src/investment_risk/cli.py) and [pipeline](src/investment_risk/pipeline.py) | Coordinate isolated runs, record failures and export research files |
| [Dashboard](app/dashboard.py) and [static site](docs/) | Present saved results without submitting orders or fetching prices |
| [Jupyter notebooks](notebooks/) | Examine each model, verify calculations and compare alternatives on the same calendar |




## Project roadmap

| Project | Status | Research question |
|---|---|---|
| [Portfolio optimization and rebalancing](projects/portfolio-optimization/) | Implemented | How do allocation methods change realized risk, turnover and costs? |
| [Market Risk & Stress Testing](projects/market-risk/) | Roadmap only | Which positions drive stress losses, and how often do forecasts fail? |
| [Credit Risk & Expected Loss Modeling](projects/credit-risk/) | Roadmap only | How do borrower risk, exposure and recovery drive expected losses? |
| [Derivatives Pricing & Hedging Analytics](projects/derivatives-analytics/) | Roadmap only | How do hedge frequency and costs change replication error? |




---
## Connect

I welcome discussions about quantitative investment research, portfolio optimization, financial risk, and applied mathematical modeling.

- GitHub: [mzallaghi4](https://github.com/mzallaghi4)
- LinkedIn: [Mehdi Zallaghi](https://www.linkedin.com/in/mehdizallaghi/)
- Email: [mmzallaghi@gmail.com](mailto:mmzallaghi@gmail.com)
- Repository: [Quantitative Investment Risk Analyst](https://github.com/mzallaghi4/Quantitative-Investment-Risk-Analyst)

---

## Disclaimer

This repository is for educational and research purposes only; it is not investment advice or a recommendation to buy or sell financial instruments.

Historical and simulated results don’t guarantee future performance. Model outputs depend on data quality, estimation choices, and assumptions that may not hold in live markets.
