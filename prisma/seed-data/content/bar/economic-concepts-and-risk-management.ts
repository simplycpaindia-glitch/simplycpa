import type { TopicContent } from "../types";

export const economicsRiskStrategy: TopicContent = {
  study: `
<h2>Why this topic matters</h2>
<p>Business Analysis and Reporting (BAR) Area I includes two blueprint topics that accountants often skip: <strong>risk management</strong> (the Committee of Sponsoring Organizations of the Treadway Commission (COSO) Enterprise Risk Management (ERM) framework, environmental, social and governance (ESG) risks, financial risk mitigation and working capital) and <strong>economic and market influences on business</strong> (supply and demand, elasticity, inflation, opportunity cost and strengths, weaknesses, opportunities and threats (SWOT) analysis). The Auditing and Attestation (AUD) section also expects basic economics when the auditor understands an entity's environment. Questions are mostly conceptual, with short calculations on elasticity, inflation and working capital.</p>

<h2>Supply, demand and market equilibrium</h2>
<ul>
<li><strong>Demand curve</strong> slopes down: at a lower price, buyers want more. A change in the good's own price moves <em>along</em> the curve (a change in quantity demanded).</li>
<li>The demand curve <strong>shifts</strong> when something other than price changes: buyers' income, prices of substitutes and complements, tastes, expectations, and the number of buyers.</li>
<li><strong>Supply curve</strong> slopes up. It shifts with input costs, technology, taxes and subsidies, the number of sellers and expectations.</li>
<li><strong>Equilibrium</strong> is where quantity supplied equals quantity demanded. A government <strong>price ceiling</strong> set below equilibrium causes a shortage; a <strong>price floor</strong> set above equilibrium (such as a minimum wage) causes a surplus.</li>
</ul>
<table>
<thead><tr><th>Shift</th><th>Effect on equilibrium price</th><th>Effect on equilibrium quantity</th></tr></thead>
<tbody>
<tr><td>Demand increases (shifts right)</td><td>Up</td><td>Up</td></tr>
<tr><td>Demand decreases</td><td>Down</td><td>Down</td></tr>
<tr><td>Supply increases (shifts right)</td><td>Down</td><td>Up</td></tr>
<tr><td>Supply decreases</td><td>Up</td><td>Down</td></tr>
</tbody>
</table>
<p>Substitutes: if the price of tea rises, demand for coffee rises. Complements: if the price of printers rises, demand for ink falls. A <strong>normal good</strong>'s demand rises with income; an <strong>inferior good</strong>'s falls.</p>

<h2>Elasticity</h2>
<p><strong>Price elasticity of demand</strong> = % change in quantity demanded ÷ % change in price (shown as an absolute value). The exam usually uses the <strong>midpoint (arc) method</strong>: each percentage change is measured against the average of the old and new values.</p>
<table>
<thead><tr><th>Elasticity</th><th>Meaning</th><th>Price increase does what to total revenue?</th></tr></thead>
<tbody>
<tr><td>Greater than 1 (elastic)</td><td>Buyers are price-sensitive (many substitutes, luxury, big share of budget)</td><td>Decreases</td></tr>
<tr><td>Equal to 1 (unit elastic)</td><td>Proportional response</td><td>No change (revenue is at its maximum)</td></tr>
<tr><td>Less than 1 (inelastic)</td><td>Buyers keep buying (necessities, few substitutes)</td><td>Increases</td></tr>
</tbody>
</table>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> A price rises from $10 to $12 and units sold fall from 1,000 to 800. Quantity change = 200 ÷ 900 = 22.2%; price change = 2 ÷ 11 = 18.2%. Elasticity = 22.2 ÷ 18.2 = 1.22, so demand is elastic: revenue falls from $10,000 to $9,600.</p></div>
<ul>
<li><strong>Income elasticity:</strong> positive for normal goods, negative for inferior goods; above 1 for luxuries.</li>
<li><strong>Cross elasticity:</strong> positive for substitutes, negative for complements.</li>
<li><strong>Price elasticity of supply</strong> is higher when producers can raise output quickly and over longer time horizons.</li>
</ul>

<h2>Costs, profit maximization and market structures</h2>
<p>A firm maximizes profit where <strong>marginal revenue = marginal cost</strong>. Marginal cost is the cost of one more unit; marginal revenue is the revenue from one more unit.</p>
<table>
<thead><tr><th>Structure</th><th>Sellers</th><th>Product</th><th>Pricing power</th><th>Barriers to entry</th></tr></thead>
<tbody>
<tr><td>Perfect competition</td><td>Many</td><td>Identical</td><td>None (price taker)</td><td>None</td></tr>
<tr><td>Monopolistic competition</td><td>Many</td><td>Differentiated</td><td>Some, through branding</td><td>Low</td></tr>
<tr><td>Oligopoly</td><td>Few</td><td>Identical or differentiated</td><td>Significant; firms watch each other's prices</td><td>High</td></tr>
<tr><td>Monopoly</td><td>One</td><td>Unique, no close substitute</td><td>High (price maker), limited by regulation</td><td>Very high</td></tr>
</tbody>
</table>

<h2>Business cycles and economic indicators</h2>
<p>The business cycle moves through <strong>expansion → peak → contraction (recession) → trough</strong>. A recession is commonly described as a significant decline in economic activity lasting more than a few months; two consecutive quarters of falling real gross domestic product (GDP) is a popular rule of thumb, not an official definition.</p>
<table>
<thead><tr><th>Type</th><th>Moves</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>Leading</td><td>Before the economy turns</td><td>Stock prices, building permits, new orders for manufactured goods, average weekly jobless claims, the yield curve</td></tr>
<tr><td>Coincident</td><td>With the economy</td><td>Industrial production, nonfarm payroll employment, personal income, manufacturing and trade sales</td></tr>
<tr><td>Lagging</td><td>After the economy turns</td><td>Unemployment duration, the prime rate, consumer price inflation for services, outstanding commercial loans</td></tr>
</tbody>
</table>
<ul>
<li><strong>Nominal GDP</strong> uses current prices; <strong>real GDP</strong> removes inflation, so only real GDP measures output growth.</li>
<li>The Federal Reserve's main policy tool is the target range for the <strong>federal funds rate</strong>. Raising it tightens credit to fight inflation; lowering it supports growth. Fiscal policy (government spending and taxes) is set by Congress.</li>
<li>Bond yields rise when interest rates rise, and existing bond prices fall. An <strong>inverted yield curve</strong> (short-term rates above long-term rates) has often preceded recessions.</li>
</ul>

<h2>Inflation and opportunity cost</h2>
<ul>
<li>The <strong>consumer price index (CPI)</strong> measures prices paid by urban consumers for a basket of goods and services; the <strong>producer price index (PPI)</strong> measures prices received by domestic producers. Both are published by the US Bureau of Labor Statistics.</li>
<li><strong>Real price</strong> = nominal price ÷ (1 + cumulative inflation). <strong>Real interest rate</strong> ≈ nominal rate − expected inflation.</li>
<li>Inflation hurts lenders and holders of cash and fixed-rate receivables; it helps borrowers with fixed-rate debt, who repay in cheaper dollars.</li>
<li><strong>Demand-pull</strong> inflation comes from too much spending chasing limited output; <strong>cost-push</strong> inflation from rising input costs. Deflation (falling prices) can delay spending and raise the real burden of debt.</li>
<li><strong>Opportunity cost</strong> is the benefit given up from the next-best alternative. It is relevant to decisions even though it is never recorded in the accounts.</li>
</ul>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> A product sells for $110 today and sold for $100 two years ago. Cumulative inflation over the period was 12%. Real price today in the earlier year's dollars = $110 ÷ 1.12 = $98.21, so the real price actually fell, even though the nominal price rose 10%.</p></div>

<h2>Strategy: SWOT and the five forces</h2>
<ul>
<li><strong>SWOT analysis:</strong> strengths and weaknesses are <em>internal</em> (brand, cost structure, skills, systems); opportunities and threats are <em>external</em> (markets, regulation, competitors, technology, the economy). Use it to match internal strengths to external opportunities and to shore up weaknesses that expose the entity to threats.</li>
<li><strong>Porter's five forces</strong> explain industry profitability: rivalry among existing competitors, threat of new entrants, bargaining power of suppliers, bargaining power of buyers, and threat of substitutes. Stronger forces mean lower industry profits.</li>
<li><strong>Generic strategies:</strong> cost leadership, differentiation, or a focus on a narrow segment using either.</li>
<li>Market influences push strategy: rising input prices may lead to new sourcing or productivity programs; slowing demand may lead to new markets, new products, divestitures or acquisitions.</li>
</ul>

<h2>COSO Enterprise Risk Management</h2>
<p>The current COSO framework is <em>Enterprise Risk Management — Integrating with Strategy and Performance</em> (2017). It replaced the 2004 cube-shaped framework, which older study notes still describe. It links risk to strategy and performance rather than treating it as a separate compliance exercise.</p>
<table>
<thead><tr><th>Component</th><th>Principles (20 in total)</th></tr></thead>
<tbody>
<tr><td>1. Governance and culture</td><td>Board risk oversight; operating structures; desired culture; commitment to core values; attracting, developing and retaining capable people</td></tr>
<tr><td>2. Strategy and objective-setting</td><td>Analyze business context; define risk appetite; evaluate alternative strategies; formulate business objectives</td></tr>
<tr><td>3. Performance</td><td>Identify risk; assess severity; prioritize risks; implement risk responses; develop a portfolio view</td></tr>
<tr><td>4. Review and revision</td><td>Assess substantial change; review risk and performance; pursue improvement in ERM</td></tr>
<tr><td>5. Information, communication and reporting</td><td>Leverage information and technology; communicate risk information; report on risk, culture and performance</td></tr>
</tbody>
</table>
<ul>
<li><strong>Risk appetite:</strong> the amount of risk, in broad terms, an entity is willing to accept in pursuit of value. <strong>Tolerance</strong> is the acceptable variation in performance around a target.</li>
<li><strong>Risk responses:</strong> accept, avoid, pursue, reduce, or share (for example, insurance, hedging or outsourcing).</li>
<li><strong>Portfolio view:</strong> look at risks together, because they can offset or compound each other.</li>
<li><strong>Limitations:</strong> ERM can't remove all risk. Judgment can be faulty, controls can be overridden or circumvented by collusion, and costs must be weighed against benefits.</li>
<li>ERM is broader than internal control. The COSO <em>Internal Control — Integrated Framework</em> (2013, five components and 17 principles) supports ERM but is not a substitute for it.</li>
</ul>

<h3>ESG-related risks</h3>
<p>COSO and the World Business Council for Sustainable Development issued guidance in 2018 on applying ERM to environmental, social and governance risks. The idea is to run ESG risks (such as climate effects on facilities, supply chain labor practices, or water scarcity) through the same five components: governance oversight, inclusion in strategy, identification and assessment using the same severity scales as other risks, responses, and reporting.</p>

<h2>Managing financial risks</h2>
<table>
<thead><tr><th>Risk</th><th>What it is</th><th>Common mitigation</th></tr></thead>
<tbody>
<tr><td>Interest rate risk</td><td>Rate changes affect borrowing costs or asset values</td><td>Fixed-rate debt, interest rate swaps, matching the duration of assets and liabilities</td></tr>
<tr><td>Currency (exchange rate) risk</td><td>Foreign currency receivables, payables or operations change in value</td><td>Forward contracts, options, natural hedges (borrowing in the same currency as revenue)</td></tr>
<tr><td>Commodity price risk</td><td>Input or output prices move</td><td>Futures, fixed-price supply contracts</td></tr>
<tr><td>Credit risk</td><td>A customer or counterparty doesn't pay</td><td>Credit checks, limits, collateral, credit insurance, factoring without recourse</td></tr>
<tr><td>Liquidity risk</td><td>The entity can't meet obligations as they fall due</td><td>Cash reserves, committed credit lines, staggered debt maturities</td></tr>
</tbody>
</table>
<p>Hedging reduces risk but has a cost and caps upside. The accounting for hedges is in the <a href="/cpa/bar/derivatives-and-hedge-accounting">derivatives and hedge accounting</a> topic.</p>

<h2>Working capital management</h2>
<ul>
<li><strong>Cash conversion cycle</strong> = days inventory outstanding + days sales outstanding − days payables outstanding. Shorter frees cash.</li>
<li><strong>Conservative</strong> working capital policy: high current assets, more long-term financing; safer but less profitable. <strong>Aggressive</strong> policy: lean current assets and more short-term financing; more profitable but riskier.</li>
<li><strong>Receivables:</strong> credit terms such as 2/10, net 30 trade a discount for faster cash. The annualized cost of <em>not</em> taking that discount is about 2/98 × 365/20 ≈ 37%, so borrowing to take it usually pays.</li>
<li><strong>Inventory:</strong> the economic order quantity (EOQ) = √(2 × annual demand × cost per order ÷ annual carrying cost per unit) balances ordering costs against carrying costs. The <strong>reorder point</strong> = daily usage × lead time in days + safety stock. Just-in-time systems keep inventory low but depend on reliable suppliers.</li>
<li><strong>Payables:</strong> stretching payments preserves cash but costs discounts and supplier goodwill.</li>
</ul>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> Annual demand is 7,200 units, each order costs $50 to place, and carrying one unit for a year costs $2. EOQ = √(2 × 7,200 × 50 ÷ 2) = √360,000 = 600 units, so the company orders 12 times a year.</p></div>

<h2>How it is tested</h2>
<ul>
<li>Predict the effect of a demand or supply shift on equilibrium price and quantity.</li>
<li>Compute price elasticity and say what a price change does to total revenue.</li>
<li>Classify an indicator as leading, coincident or lagging, and adjust a price or return for inflation.</li>
<li>Sort facts into a SWOT grid or the five forces, and recommend a strategy.</li>
<li>Name the COSO ERM component or principle a scenario illustrates, and pick a risk response or hedge.</li>
<li>Compute the cash conversion cycle, the cost of forgoing a discount, or the EOQ.</li>
</ul>
<div class="callout callout-tip"><p><strong>EXAM TIP:</strong> Elastic demand + price increase = revenue down. Inelastic demand + price increase = revenue up. Most elasticity questions are really asking only that.</p></div>
`,
  revision: `
<h3>Supply and demand</h3>
<ul>
<li>Own price change → movement along the curve; anything else → the curve shifts.</li>
<li>Demand up → price and quantity up. Supply up → price down, quantity up.</li>
<li>Price ceiling below equilibrium → shortage. Price floor above equilibrium → surplus.</li>
</ul>

<h3>Elasticity</h3>
<ul>
<li>Price elasticity = %Δquantity ÷ %Δprice (midpoint method).</li>
<li>Elastic (&gt;1): price up → revenue down. Inelastic (&lt;1): price up → revenue up.</li>
<li>Cross elasticity: + substitutes, − complements. Income elasticity: + normal, − inferior.</li>
</ul>

<h3>Economy</h3>
<ul>
<li>Cycle: expansion → peak → contraction → trough.</li>
<li>Leading: stock prices, building permits, new orders, jobless claims. Coincident: payrolls, industrial production. Lagging: unemployment duration, prime rate.</li>
<li>Real = nominal ÷ (1 + inflation). Inflation helps fixed-rate borrowers, hurts lenders.</li>
<li>Profit maximized where marginal revenue = marginal cost.</li>
</ul>

<h3>Strategy</h3>
<ul>
<li>Strengths, weaknesses, opportunities and threats (SWOT): strengths and weaknesses are internal; opportunities and threats external.</li>
<li>Five forces: rivalry, new entrants, suppliers, buyers, substitutes.</li>
</ul>

<h3>Committee of Sponsoring Organizations of the Treadway Commission (COSO) Enterprise Risk Management (ERM), 2017</h3>
<ul>
<li>Five components, 20 principles: governance and culture; strategy and objective-setting; performance; review and revision; information, communication and reporting.</li>
<li>Responses: accept, avoid, pursue, reduce, share.</li>
<li>Environmental, social and governance (ESG) risks run through the same components (2018 guidance).</li>
</ul>

<h3>Working capital</h3>
<ul>
<li>Cash conversion cycle = inventory days + receivable days − payable days.</li>
<li>Cost of skipping 2/10, net 30 ≈ 2/98 × 365/20 ≈ 37%.</li>
<li>Economic order quantity = √(2DS ÷ H). Reorder point = daily usage × lead time + safety stock.</li>
</ul>
`,
};
