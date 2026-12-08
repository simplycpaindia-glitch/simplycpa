import type { TopicContent } from "../types";

export const managerialCostAccounting: TopicContent = {
  study: `
<h2>Why this topic matters</h2>
<p>Managerial and cost accounting sits in Business Analysis and Reporting (BAR) Area I (Business Analysis, 40–50% of the section). The blueprint asks you to calculate fixed, variable and mixed costs; describe and use absorption, variable, activity-based, process and job order costing; choose the right variance analysis; and explain sales results through price, volume and mix. Expect calculations in multiple-choice questions and a costing or variance schedule in a task-based simulation.</p>

<h2>Cost behavior</h2>
<table>
<thead><tr><th>Cost type</th><th>Total cost as activity rises</th><th>Cost per unit as activity rises</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Variable</td><td>Rises in proportion</td><td>Constant</td><td>Direct materials, sales commissions</td></tr>
<tr><td>Fixed</td><td>Constant (within the relevant range)</td><td>Falls</td><td>Factory rent, straight-line depreciation</td></tr>
<tr><td>Mixed (semi-variable)</td><td>Rises, but not in proportion</td><td>Falls</td><td>Utilities with a base charge, a salesperson's salary plus commission</td></tr>
<tr><td>Step</td><td>Constant, then jumps at set levels</td><td>Varies</td><td>A supervisor needed for every 20 workers</td></tr>
</tbody>
</table>
<p>The <strong>relevant range</strong> is the band of activity where these patterns hold. Outside it, a "fixed" cost can change (a second factory) and variable cost per unit can change (volume discounts).</p>

<h3>Splitting a mixed cost: the high-low method</h3>
<p>Take the highest and lowest <em>activity</em> levels (not the highest and lowest costs). Variable cost per unit = change in cost ÷ change in activity. Fixed cost = total cost at either point − (variable rate × activity at that point).</p>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> Maintenance cost was $26,000 at 4,000 machine hours and $18,000 at 2,000 machine hours. Variable rate = $8,000 ÷ 2,000 = $4 per hour. Fixed cost = $26,000 − (4,000 × $4) = $10,000. Cost formula: $10,000 + $4 per machine hour. Regression gives a better estimate because it uses every observation, but the high-low method is quick and testable.</p></div>

<h2>Product costs, period costs and the cost of goods manufactured</h2>
<ul>
<li><strong>Prime cost</strong> = direct materials + direct labor. <strong>Conversion cost</strong> = direct labor + manufacturing overhead. Direct labor is in both.</li>
<li><strong>Product (inventoriable) costs</strong> attach to units and are expensed as cost of goods sold when the units are sold. <strong>Period costs</strong> (selling, general and administrative) are expensed when incurred.</li>
</ul>
<table>
<thead><tr><th>Schedule</th><th>Calculation</th></tr></thead>
<tbody>
<tr><td>Direct materials used</td><td>Beginning materials + purchases − ending materials</td></tr>
<tr><td>Total manufacturing costs</td><td>Direct materials used + direct labor + manufacturing overhead applied</td></tr>
<tr><td>Cost of goods manufactured</td><td>Total manufacturing costs + beginning work in process − ending work in process</td></tr>
<tr><td>Cost of goods sold</td><td>Cost of goods manufactured + beginning finished goods − ending finished goods (then adjust for over- or underapplied overhead)</td></tr>
</tbody>
</table>

<h2>Absorption versus variable costing</h2>
<table>
<thead><tr><th></th><th>Absorption (full) costing</th><th>Variable (direct) costing</th></tr></thead>
<tbody>
<tr><td>Fixed manufacturing overhead</td><td>Product cost, carried in inventory</td><td>Period cost, expensed in full</td></tr>
<tr><td>Allowed for external reporting under US Generally Accepted Accounting Principles (GAAP) and for tax?</td><td>Yes</td><td>No (internal use only)</td></tr>
<tr><td>Income statement format</td><td>Sales − cost of goods sold = gross margin</td><td>Sales − all variable costs = contribution margin</td></tr>
</tbody>
</table>
<p>The difference in operating income equals the change in inventory units × fixed manufacturing overhead per unit.</p>
<ul>
<li>Production &gt; sales (inventory grows): absorption income is <strong>higher</strong>, because some fixed overhead is deferred in ending inventory.</li>
<li>Sales &gt; production (inventory shrinks): absorption income is <strong>lower</strong>, because fixed overhead from earlier periods is released.</li>
<li>Production = sales: the two incomes are equal.</li>
</ul>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> Fixed manufacturing overhead is $120,000 and 12,000 units are produced, so $10 per unit. Sales are 10,000 units. Ending inventory grows by 2,000 units, so absorption income exceeds variable-costing income by 2,000 × $10 = $20,000.</p></div>
<div class="callout callout-warning"><p><strong>COMMON TRAP:</strong> Variable <em>selling</em> costs are period costs under both methods. Only fixed <em>manufacturing</em> overhead is treated differently.</p></div>

<h2>Job order and process costing</h2>
<table>
<thead><tr><th></th><th>Job order costing</th><th>Process costing</th></tr></thead>
<tbody>
<tr><td>Used for</td><td>Distinct, customized jobs (construction, audits, custom furniture)</td><td>Continuous production of identical units (chemicals, cement, beverages)</td></tr>
<tr><td>Costs accumulated by</td><td>Job (job cost sheet)</td><td>Department or process</td></tr>
<tr><td>Unit cost</td><td>Total job cost ÷ units in the job</td><td>Department costs ÷ equivalent units</td></tr>
</tbody>
</table>
<h3>Applying overhead</h3>
<p>Overhead is applied with a <strong>predetermined rate</strong> = budgeted overhead ÷ budgeted activity (for example, direct labor hours), set before the year. Applied overhead = rate × actual activity. If actual overhead exceeds applied, overhead is <strong>underapplied</strong> (debit balance); the difference is usually closed to cost of goods sold, or prorated across work in process, finished goods and cost of goods sold when material.</p>

<h3>Equivalent units</h3>
<p>Equivalent units express partly finished units as whole units of work. Materials are often added at the start of a process (100% complete), while conversion costs are added evenly.</p>
<table>
<thead><tr><th>Method</th><th>Equivalent units</th><th>Cost per equivalent unit</th></tr></thead>
<tbody>
<tr><td>Weighted average</td><td>Units completed and transferred out + equivalent units in ending work in process</td><td>(Beginning work in process cost + current costs) ÷ equivalent units</td></tr>
<tr><td>First-in, first-out (FIFO)</td><td>Work to finish beginning work in process + units started and completed + equivalent units in ending work in process</td><td>Current period costs only ÷ equivalent units</td></tr>
</tbody>
</table>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> Beginning work in process 2,000 units (40% converted); 18,000 units started; 16,000 units completed; ending work in process 4,000 units (25% converted). Materials are added at the start.<br><strong>Weighted average, conversion:</strong> 16,000 + (4,000 × 25%) = 17,000. <strong>Materials:</strong> 16,000 + 4,000 = 20,000.<br><strong>FIFO, conversion:</strong> finish beginning units 2,000 × 60% = 1,200; started and completed 16,000 − 2,000 = 14,000; ending 1,000. Total 16,200. <strong>FIFO, materials:</strong> 0 + 14,000 + 4,000 = 18,000.<br>The two methods differ by the work already done on beginning inventory in the prior period (2,000 × 40% = 800 conversion units; 2,000 materials units).</p></div>
<p>Spoilage: <strong>normal spoilage</strong> (expected under efficient operations) is a product cost absorbed by the good units; <strong>abnormal spoilage</strong> is a loss for the period.</p>

<h2>Activity-based costing</h2>
<p>Traditional costing spreads overhead using one volume-based driver (such as direct labor hours). Activity-based costing (ABC) first assigns overhead to <strong>activities</strong> (machine setups, inspections, purchase orders), then to products using each activity's <strong>cost driver</strong>.</p>
<ul>
<li><strong>Cost hierarchy:</strong> unit-level (each unit), batch-level (each setup or batch), product-sustaining (each product line, such as engineering changes), facility-sustaining (the plant as a whole; often not allocated to products).</li>
<li>Low-volume, complex products are usually <strong>undercosted</strong> by traditional costing, and high-volume, simple products overcosted. ABC corrects this cross-subsidy.</li>
<li>ABC costs more to design and run; it pays off when overhead is large and products differ a lot in how they use activities.</li>
</ul>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> Setup costs of $90,000 are driven by 300 setups, so $300 per setup. Product A needs 50 setups and Product B 250 setups. ABC assigns $15,000 to A and $75,000 to B, even if both use the same labor hours.</p></div>

<h2>Joint products and by-products</h2>
<p>Joint costs are incurred before the <strong>split-off point</strong>, where separate products become identifiable. They are allocated using physical units, relative sales value at split-off, or net realizable value (final sales value − separable costs after split-off). For a decision to <strong>sell at split-off or process further</strong>, joint costs are irrelevant: process further only if incremental revenue exceeds incremental (separable) cost.</p>

<h2>Variance analysis</h2>
<p>A standard cost system compares actual results with standards for the <strong>actual</strong> output (a flexible budget). Favorable (F) means actual cost below standard; unfavorable (U) means above.</p>
<table>
<thead><tr><th>Variance</th><th>Formula</th><th>Usually responsible</th></tr></thead>
<tbody>
<tr><td>Direct materials price</td><td>(Actual price − standard price) × actual quantity purchased</td><td>Purchasing</td></tr>
<tr><td>Direct materials quantity (usage)</td><td>(Actual quantity used − standard quantity allowed for actual output) × standard price</td><td>Production</td></tr>
<tr><td>Direct labor rate</td><td>(Actual rate − standard rate) × actual hours</td><td>Human resources or production scheduling</td></tr>
<tr><td>Direct labor efficiency</td><td>(Actual hours − standard hours allowed) × standard rate</td><td>Production</td></tr>
<tr><td>Variable overhead spending / efficiency</td><td>Same pattern as labor, using the variable overhead rate</td><td>Production</td></tr>
<tr><td>Fixed overhead budget (spending)</td><td>Actual fixed overhead − budgeted fixed overhead</td><td>Management</td></tr>
<tr><td>Fixed overhead volume</td><td>Budgeted fixed overhead − fixed overhead applied to actual output</td><td>Capacity use; not a spending measure</td></tr>
</tbody>
</table>
<div class="callout callout-example"><p><strong>EXAMPLE:</strong> The standard is 3 pounds at $5 per pound per unit. 1,000 units were made using 3,200 pounds bought for $15,680 ($4.90 per pound).<br>Price variance = ($4.90 − $5.00) × 3,200 = $320 F.<br>Quantity variance = (3,200 − 3,000) × $5 = $1,000 U.<br>Total = $680 U. Cheaper material that wastes more is a classic trade-off to explain.</p></div>

<h3>Sales variances: price, volume and mix</h3>
<ul>
<li><strong>Sales price variance</strong> = (actual price − budgeted price) × actual units sold.</li>
<li><strong>Sales volume variance</strong> = (actual units − budgeted units) × budgeted contribution margin per unit. It splits into a <strong>sales mix</strong> variance (selling more of the low- or high-margin product than planned) and a <strong>sales quantity</strong> variance (selling more or fewer units in total at the budgeted mix).</li>
<li>A static budget variance compares actual results with the original budget; a flexible budget variance strips out the effect of volume and isolates price and efficiency.</li>
</ul>

<h2>Cost-volume-profit and relevant costs</h2>
<ul>
<li><strong>Break-even units</strong> = fixed costs ÷ contribution margin per unit. <strong>Break-even sales dollars</strong> = fixed costs ÷ contribution margin ratio. Add target profit to fixed costs to find the sales needed for that profit.</li>
<li><strong>Margin of safety</strong> = actual (or budgeted) sales − break-even sales.</li>
<li><strong>Operating leverage</strong> = contribution margin ÷ operating income; a high degree means profit swings sharply with sales.</li>
<li><strong>Relevant costs</strong> differ between alternatives and lie in the future. Sunk costs are never relevant; avoidable fixed costs and opportunity costs are.</li>
<li><strong>Make or buy:</strong> compare the purchase price with the costs that would be avoided by not making the item, plus the contribution from any alternative use of the capacity.</li>
<li><strong>Special order with idle capacity:</strong> accept if the price covers variable costs plus any incremental fixed costs. Without idle capacity, add the contribution margin lost on displaced sales.</li>
<li><strong>Scarce resource:</strong> rank products by contribution margin per unit of the constrained resource (for example, per machine hour), not per unit of product.</li>
</ul>

<h2>How it is tested</h2>
<ul>
<li>Reconcile absorption and variable-costing income from inventory changes.</li>
<li>Compute equivalent units and cost per unit under weighted average and FIFO.</li>
<li>Assign overhead with activity rates and explain why product costs change.</li>
<li>Calculate and interpret materials, labor and overhead variances, and split a sales variance into price, mix and quantity.</li>
<li>Make a relevant-cost decision (special order, make or buy, process further).</li>
</ul>
<div class="callout callout-tip"><p><strong>EXAM TIP:</strong> In every variance formula, the price or rate variance uses <em>actual</em> quantity and the quantity or efficiency variance uses <em>standard</em> price. If you remember only that, you can rebuild the rest.</p></div>
`,
  revision: `
<h3>Cost behavior</h3>
<ul>
<li>Variable: total changes, per unit constant. Fixed: total constant in the relevant range, per unit falls.</li>
<li>High-low: use highest and lowest <strong>activity</strong>; variable rate = Δcost ÷ Δactivity.</li>
<li>Prime = direct materials + direct labor. Conversion = direct labor + overhead.</li>
</ul>

<h3>Absorption vs variable costing</h3>
<ul>
<li>Only fixed manufacturing overhead differs: in inventory (absorption, required by Generally Accepted Accounting Principles (GAAP)) vs expensed (variable).</li>
<li>Income difference = change in inventory units × fixed overhead per unit. Inventory up → absorption income higher.</li>
</ul>

<h3>Job order, process, activity-based costing (ABC)</h3>
<ul>
<li>Predetermined overhead rate = budgeted overhead ÷ budgeted activity; under- or overapplied overhead usually goes to cost of goods sold.</li>
<li>Weighted average equivalent units = completed + ending work in process equivalent units. First-in, first-out (FIFO) also excludes work done last period on beginning inventory.</li>
<li>Normal spoilage → product cost; abnormal spoilage → period loss.</li>
<li>ABC: activities and cost drivers; traditional costing undercosts low-volume, complex products.</li>
<li>Joint costs are irrelevant to sell-or-process-further decisions.</li>
</ul>

<h3>Variances</h3>
<ul>
<li>Price/rate = (actual − standard price) × <strong>actual</strong> quantity.</li>
<li>Quantity/efficiency = (actual − standard quantity allowed) × <strong>standard</strong> price.</li>
<li>Fixed overhead volume variance measures capacity use, not spending.</li>
<li>Sales volume variance = mix + quantity, valued at budgeted contribution margin.</li>
</ul>

<h3>Decisions</h3>
<ul>
<li>Break-even units = fixed costs ÷ contribution margin per unit.</li>
<li>Sunk costs are irrelevant; opportunity costs and avoidable costs are relevant.</li>
<li>Scarce resource: rank by contribution margin per constrained unit.</li>
</ul>
`,
};
