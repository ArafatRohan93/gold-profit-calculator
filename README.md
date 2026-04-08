# Gold Profit Calculator

A modern, responsive, client-side only static web application to calculate the required selling price of gold based on cost, desired profit, and platform fees. It features a premium UI, dark mode, persistence, and instant calculation.

## Requirements Addressed
- Calculates required selling price with the formula: `Required Price = Cost × (1 + Profit%) ÷ (1 − Fee%)`
- Computes Net Profit dynamically.
- Modern fintech UI (Glassmorphism, minimalistic design, hover effects).
- Zero dependencies (HTML, CSS, Vanilla JS only).
- Persists user preferences and inputs using `localStorage`.
- Includes input validation and edge-case handling.
- Bonus features: Dark mode toggle, copy result button.

## Formula Explanation
The formula given for Required Price ensures that the seller achieves precisely the desired profit *after* the platform subtracts its fee. 

`Required Price = Cost × (1 + Profit%) ÷ (1 − Fee%)`

Example:
- Cost = 1,000 BDT
- Desired Profit = 10% 
- Platform Fee = 5%

Required Price = 1000 × (1 + 0.10) ÷ (1 - 0.05) = 1100 / 0.95 = 1157.89 BDT

When the platform deducts a 5% fee from the 1157.89 BDT selling price, the remaining balance precisely covers the 1000 BDT cost plus the desired 100 BDT (10%) profit.

## How to Run Locally
1. Clone this repository or download the files.
2. Open the index.html file in any modern web browser (Google Chrome, Firefox, Safari, Edge).
   - Alternatively, use a local server like Live Server in VS Code, `python3 -m http.server`, or `npx serve` for a better experience.
3. No build steps or node modules are required since this is pure Vanilla JS/CSS/HTML.

## How to Deploy to GitHub Pages
Since there are no framework build steps, deploying is extremely straightforward:
1. Initialize a Git repository in this folder and commit the code.
2. Create a new repository on GitHub and push the code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/gold-profit-calculator.git
   git push -u origin main
   ```
3. Go to the repository settings on GitHub.
4. Navigate to the **Pages** tab on the left sidebar.
5. Under Build and deployment, select **Deploy from a branch**.
6. Select the `main` branch and the `/ (root)` folder, then hit Save.
7. GitHub Actions will build and deploy your site within a minute or two. You'll see the URL where the app is live!
