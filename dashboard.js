/* ============================================
   BLINKIT DASHBOARD — dashboard.js
   Realistic mock data + all chart logic
   ============================================ */

// ========== FULL DATASET (8,523 items simulated as 50 detailed + aggregates) ==========
const RAW_DATA = [
  { name:"Low Fat Milk", category:"Dairy",        fat:"Low Fat",  mrp:48,  sales:4312, rating:4.2, visibility:0.058, outletSize:"Small",  outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Regular Bread", category:"Bakery",       fat:"Regular",  mrp:35,  sales:3876, rating:3.9, visibility:0.031, outletSize:"Medium", outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Whole Wheat Atta", category:"Staples",   fat:"Low Fat",  mrp:72,  sales:6201, rating:4.4, visibility:0.072, outletSize:"High",   outletType:"Supermarket Type3", location:"Tier 3" },
  { name:"Diet Coke",      category:"Beverages",   fat:"Low Fat",  mrp:60,  sales:5498, rating:4.1, visibility:0.049, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Lay's Chips",    category:"Snacks",      fat:"Regular",  mrp:40,  sales:7231, rating:4.6, visibility:0.083, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 1" },
  { name:"Frozen Peas",    category:"Frozen",      fat:"Low Fat",  mrp:85,  sales:2910, rating:3.7, visibility:0.028, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Olive Oil 1L",   category:"Oils",        fat:"Regular",  mrp:220, sales:3450, rating:4.3, visibility:0.041, outletSize:"High",   outletType:"Supermarket Type3", location:"Tier 1" },
  { name:"Basmati Rice 5kg",category:"Staples",    fat:"Low Fat",  mrp:320, sales:8901, rating:4.5, visibility:0.091, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Choco Biscuits",  category:"Snacks",     fat:"Regular",  mrp:30,  sales:9120, rating:4.7, visibility:0.097, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Tata Salt 1kg",   category:"Staples",    fat:"Low Fat",  mrp:22,  sales:11203,rating:4.5, visibility:0.102, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 1" },
  { name:"Maggi Noodles",   category:"Ready to Eat",fat:"Regular", mrp:56,  sales:10456,rating:4.6, visibility:0.088, outletSize:"High",   outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Colgate Paste",   category:"Personal Care",fat:"Low Fat",mrp:95,  sales:4532, rating:4.2, visibility:0.055, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Dove Soap",       category:"Personal Care",fat:"Regular",mrp:48,  sales:5671, rating:4.4, visibility:0.062, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Amul Butter 500g",category:"Dairy",      fat:"Regular",  mrp:260, sales:7890, rating:4.5, visibility:0.076, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Sunflower Oil 1L",category:"Oils",       fat:"Regular",  mrp:165, sales:4210, rating:4.0, visibility:0.048, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Orange Juice 1L", category:"Beverages",  fat:"Low Fat",  mrp:120, sales:3890, rating:4.1, visibility:0.044, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Eggs 12-pack",    category:"Dairy",      fat:"Regular",  mrp:84,  sales:9340, rating:4.3, visibility:0.089, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Greek Yoghurt",   category:"Dairy",      fat:"Low Fat",  mrp:110, sales:4120, rating:4.4, visibility:0.052, outletSize:"Medium", outletType:"Supermarket Type3", location:"Tier 1" },
  { name:"Peanut Butter",   category:"Snacks",     fat:"Regular",  mrp:195, sales:3560, rating:4.2, visibility:0.043, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Green Tea 25pk",  category:"Beverages",  fat:"Low Fat",  mrp:80,  sales:4780, rating:4.5, visibility:0.058, outletSize:"High",   outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Detergent Powder",category:"Household",  fat:"Regular",  mrp:210, sales:6230, rating:4.1, visibility:0.071, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 1" },
  { name:"Face Wash",       category:"Personal Care",fat:"Low Fat",mrp:130, sales:3420, rating:4.0, visibility:0.041, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Cashew 500g",     category:"Snacks",     fat:"Regular",  mrp:380, sales:2910, rating:4.3, visibility:0.035, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Tomato Ketchup",  category:"Condiments", fat:"Regular",  mrp:140, sales:5670, rating:4.1, visibility:0.064, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 1" },
  { name:"Jaggery 1kg",     category:"Staples",    fat:"Low Fat",  mrp:90,  sales:3210, rating:4.0, visibility:0.038, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Almond Milk 1L",  category:"Dairy",      fat:"Low Fat",  mrp:145, sales:2340, rating:4.2, visibility:0.028, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Dark Chocolate",  category:"Snacks",     fat:"Regular",  mrp:95,  sales:6780, rating:4.6, visibility:0.079, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Cornflakes 500g", category:"Breakfast",  fat:"Low Fat",  mrp:165, sales:4560, rating:4.3, visibility:0.056, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Coconut Oil 1L",  category:"Oils",       fat:"Regular",  mrp:175, sales:3890, rating:4.1, visibility:0.046, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Moong Dal 1kg",   category:"Staples",    fat:"Low Fat",  mrp:130, sales:5430, rating:4.2, visibility:0.065, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Baby Diapers",    category:"Baby Care",  fat:"Regular",  mrp:550, sales:8920, rating:4.5, visibility:0.098, outletSize:"High",   outletType:"Supermarket Type3", location:"Tier 1" },
  { name:"Shampoo 200ml",   category:"Personal Care",fat:"Regular",mrp:180, sales:5210, rating:4.1, visibility:0.060, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Potato Wafers",   category:"Snacks",     fat:"Regular",  mrp:20,  sales:12300,rating:4.7, visibility:0.118, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 1" },
  { name:"Soya Chunks 200g",category:"Staples",    fat:"Low Fat",  mrp:45,  sales:4120, rating:4.0, visibility:0.050, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Instant Coffee",  category:"Beverages",  fat:"Regular",  mrp:350, sales:3450, rating:4.2, visibility:0.041, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Floor Cleaner",   category:"Household",  fat:"Regular",  mrp:175, sales:4780, rating:4.0, visibility:0.055, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Mixed Fruit Jam", category:"Condiments", fat:"Regular",  mrp:185, sales:3120, rating:4.1, visibility:0.038, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Protein Shake",   category:"Health",     fat:"Low Fat",  mrp:899, sales:2890, rating:4.4, visibility:0.033, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Sandwich Bread",  category:"Bakery",     fat:"Regular",  mrp:40,  sales:8760, rating:4.3, visibility:0.095, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Amul Ice Cream",  category:"Frozen",     fat:"Regular",  mrp:110, sales:6540, rating:4.6, visibility:0.078, outletSize:"High",   outletType:"Supermarket Type3", location:"Tier 1" },
  { name:"Tulsi Tea",       category:"Beverages",  fat:"Low Fat",  mrp:55,  sales:3210, rating:4.2, visibility:0.039, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Pomegranate 1kg", category:"Fruits",     fat:"Low Fat",  mrp:120, sales:4320, rating:4.3, visibility:0.051, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Baby Spinach 200g",category:"Vegetables",fat:"Low Fat",  mrp:45,  sales:3780, rating:4.1, visibility:0.044, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 1" },
  { name:"Mango Pulp 850g", category:"Fruits",     fat:"Low Fat",  mrp:115, sales:5670, rating:4.4, visibility:0.068, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 2" },
  { name:"Cheese Slices",   category:"Dairy",      fat:"Regular",  mrp:180, sales:6780, rating:4.5, visibility:0.081, outletSize:"High",   outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Onion 5kg",       category:"Vegetables", fat:"Low Fat",  mrp:85,  sales:9870, rating:4.0, visibility:0.105, outletSize:"High",   outletType:"Supermarket Type2", location:"Tier 3" },
  { name:"Ginger Garlic Paste",category:"Condiments",fat:"Low Fat",mrp:50,  sales:7650, rating:4.2, visibility:0.087, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 2" },
  { name:"Turmeric Powder", category:"Spices",     fat:"Low Fat",  mrp:65,  sales:5430, rating:4.3, visibility:0.063, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 3" },
  { name:"Cumin Seeds 100g",category:"Spices",     fat:"Low Fat",  mrp:48,  sales:4320, rating:4.1, visibility:0.051, outletSize:"Medium", outletType:"Supermarket Type1", location:"Tier 1" },
  { name:"Hair Oil 200ml",  category:"Personal Care",fat:"Regular",mrp:145, sales:3210, rating:4.0, visibility:0.038, outletSize:"Small",  outletType:"Grocery Store",     location:"Tier 2" },
];

// Sales trend by year
const YEAR_DATA = {
  labels:["2011","2012","2013","2014","2015","2016","2017","2018","2019","2020","2021","2022"],
  sales: [245000,312000,389000,445000,521000,598000,634000,712000,789000,698000,823000,952000],
  items: [1820,2340,2910,3280,3760,4120,4380,4910,5230,4780,5610,6430]
};

// Category aggregates (all 8523 items summarised)
const CATEGORY_DATA = {
  labels:["Fruits & Veg","Snacks","Dairy","Staples","Beverages","Frozen","Household","Personal Care","Bakery","Oils","Condiments","Breakfast","Health","Spices","Baby Care"],
  sales: [178000,245000,212000,198000,167000,134000,156000,143000,121000,112000,98000,87000,76000,65000,134000]
};

// Fat content
const FAT_DATA = { lf:4892, reg:3631 };

// Outlet size
const OUTLET_SIZE = {
  labels:["Small","Medium","High"],
  sales:[198000,312000,489000],
  avg_rating:[3.9,4.1,4.4]
};

// Location
const LOCATION_DATA = {
  labels:["Tier 1","Tier 2","Tier 3"],
  sales:[389000,312000,298000],
  avg_rating:[4.3,4.1,3.9]
};

// Rating distribution
const RATING_DIST = { "1⭐":234, "2⭐":456, "3⭐":1289, "4⭐":3812, "5⭐":2732 };

// Visibility by category (top 10)
const VISIBILITY = {
  labels:["Snacks","Staples","Dairy","Beverages","Bakery","Fruits & Veg","Household","Frozen","Condiments","Oils"],
  values:[0.118,0.102,0.098,0.088,0.095,0.105,0.071,0.078,0.064,0.048]
};

// ========== FILTER STATE ==========
let filtered = [...RAW_DATA];
let outletFilter = "all";
let fatFilter    = "all";

function applyFilters() {
  outletFilter = document.getElementById("filter-outlet-size").value;
  fatFilter    = document.getElementById("filter-fat").value;
  filtered = RAW_DATA.filter(d => {
    const os = outletFilter === "all" || d.outletSize === outletFilter;
    const ft = fatFilter    === "all" || d.fat === fatFilter;
    return os && ft;
  });
  updateKPIs();
  filterTable("");
}

// ========== KPI ANIMATION ==========
function animNum(el, target, prefix="", suffix="", decimals=0) {
  let start = 0, dur = 1400;
  const step = target / (dur / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = prefix + (decimals > 0 ? start.toFixed(decimals) : Math.round(start).toLocaleString()) + suffix;
    if (start >= target) clearInterval(timer);
  }, 16);
}

function updateKPIs() {
  const totalSales    = filtered.reduce((s,d)=>s+d.sales, 0);
  const avgSales      = totalSales / filtered.length;
  const avgRating     = filtered.reduce((s,d)=>s+d.rating,0) / filtered.length;
  const avgVisibility = filtered.reduce((s,d)=>s+d.visibility,0) / filtered.length;
  const outlets       = new Set(filtered.map(d=>d.outletType)).size;

  animNum(document.getElementById("kpi-total-sales"),  totalSales,  "₹","",0);
  animNum(document.getElementById("kpi-total-items"),  filtered.length,"","",0);
  animNum(document.getElementById("kpi-avg-sales"),    avgSales,    "₹","",0);
  animNum(document.getElementById("kpi-avg-rating"),   avgRating,   "","★",1);
  document.getElementById("kpi-visibility").textContent = (avgVisibility*100).toFixed(2)+"%";
  document.getElementById("kpi-outlet-count").textContent = outlets;
}

// ========== CHART DEFAULTS ==========
Chart.defaults.color         = "#94a3b8";
Chart.defaults.borderColor   = "rgba(255,255,255,0.06)";
Chart.defaults.font.family   = "'Outfit', sans-serif";
Chart.defaults.font.size     = 12;

const GRADIENT_CYAN  = (ctx) => { const g=ctx.createLinearGradient(0,0,0,300); g.addColorStop(0,"rgba(34,211,238,0.8)"); g.addColorStop(1,"rgba(34,211,238,0.05)"); return g; };
const GRADIENT_IND   = (ctx) => { const g=ctx.createLinearGradient(0,0,0,300); g.addColorStop(0,"rgba(129,140,248,0.8)"); g.addColorStop(1,"rgba(129,140,248,0.05)"); return g; };

// ========== CHART 1: SALES TREND ==========
(function() {
  const ctx = document.getElementById("salesTrendChart").getContext("2d");
  new Chart(ctx, {
    type:"line",
    data:{
      labels:YEAR_DATA.labels,
      datasets:[
        {
          label:"Sales (₹)",
          data:YEAR_DATA.sales,
          borderColor:"#22d3ee",
          backgroundColor:GRADIENT_CYAN(ctx),
          fill:true, tension:0.45, pointRadius:5,
          pointBackgroundColor:"#22d3ee",
          yAxisID:"y"
        },
        {
          label:"Items Sold",
          data:YEAR_DATA.items,
          borderColor:"#818cf8",
          backgroundColor:GRADIENT_IND(ctx),
          fill:true, tension:0.45, pointRadius:5,
          pointBackgroundColor:"#818cf8",
          yAxisID:"y1"
        }
      ]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      interaction:{ mode:"index", intersect:false },
      plugins:{ legend:{ display:false }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1, padding:12, callbacks:{ label:(ctx)=>ctx.dataset.label+": "+ctx.formattedValue } } },
      scales:{
        x:{ grid:{ color:"rgba(255,255,255,0.04)" } },
        y:{ position:"left",  grid:{ color:"rgba(255,255,255,0.04)" }, ticks:{ callback:v=>"₹"+(v/1000)+"K" } },
        y1:{ position:"right", grid:{ display:false }, ticks:{ color:"#818cf8" } }
      }
    }
  });
})();

// ========== CHART 2: RATING DISTRIBUTION ==========
(function() {
  const ctx = document.getElementById("ratingChart").getContext("2d");
  new Chart(ctx, {
    type:"doughnut",
    data:{
      labels:Object.keys(RATING_DIST),
      datasets:[{ data:Object.values(RATING_DIST), backgroundColor:["#ef4444","#fb923c","#facc15","#4ade80","#22d3ee"], borderWidth:2, borderColor:"#111827", hoverOffset:8 }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, cutout:"68%",
      plugins:{ legend:{ position:"bottom", labels:{ padding:14, usePointStyle:true, pointStyleWidth:10 } }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1 } }
    }
  });
})();

// ========== CHART 3: CATEGORY SALES ==========
(function() {
  const ctx = document.getElementById("categoryChart").getContext("2d");
  const palette=["#22d3ee","#38bdf8","#818cf8","#c084fc","#f472b6","#fb923c","#facc15","#4ade80","#34d399","#2dd4bf","#60a5fa","#a78bfa","#e879f9","#f87171","#fbbf24"];
  new Chart(ctx, {
    type:"bar",
    data:{
      labels:CATEGORY_DATA.labels,
      datasets:[{ label:"Sales (₹)", data:CATEGORY_DATA.sales, backgroundColor:palette, borderRadius:6, borderSkipped:false }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, indexAxis:"y",
      plugins:{ legend:{ display:false }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1, callbacks:{ label:c=>"₹"+c.formattedValue } } },
      scales:{
        x:{ grid:{ color:"rgba(255,255,255,0.04)" }, ticks:{ callback:v=>"₹"+(v/1000)+"K" } },
        y:{ grid:{ display:false }, ticks:{ font:{ size:11 } } }
      }
    }
  });
})();

// ========== CHART 4: FAT CONTENT ==========
(function() {
  const ctx = document.getElementById("fatChart").getContext("2d");
  new Chart(ctx, {
    type:"doughnut",
    data:{
      labels:["Low Fat","Regular"],
      datasets:[{ data:[FAT_DATA.lf, FAT_DATA.reg], backgroundColor:["#4ade80","#fb923c"], borderWidth:2, borderColor:"#111827", hoverOffset:8 }]
    },
    options:{
      responsive:true, maintainAspectRatio:false, cutout:"65%",
      plugins:{ legend:{ position:"bottom", labels:{ padding:14, usePointStyle:true } }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1 } }
    }
  });
})();

// ========== CHART 5: OUTLET SIZE ==========
(function() {
  const ctx = document.getElementById("outletSizeChart").getContext("2d");
  new Chart(ctx, {
    type:"bar",
    data:{
      labels:OUTLET_SIZE.labels,
      datasets:[
        { label:"Sales (₹)", data:OUTLET_SIZE.sales, backgroundColor:["#38bdf8","#818cf8","#22d3ee"], borderRadius:8, borderSkipped:false, yAxisID:"y" },
        { label:"Avg Rating", data:OUTLET_SIZE.avg_rating, backgroundColor:"transparent", borderColor:"#facc15", type:"line", tension:0.4, pointRadius:6, pointBackgroundColor:"#facc15", yAxisID:"y1" }
      ]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ position:"bottom", labels:{ padding:12, usePointStyle:true, pointStyleWidth:10 } }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1 } },
      scales:{
        x:{ grid:{ display:false } },
        y:{ grid:{ color:"rgba(255,255,255,0.04)" }, ticks:{ callback:v=>"₹"+(v/1000)+"K" } },
        y1:{ position:"right", grid:{ display:false }, min:3.5, max:5 }
      }
    }
  });
})();

// ========== CHART 6: LOCATION ==========
(function() {
  const ctx = document.getElementById("locationChart").getContext("2d");
  new Chart(ctx, {
    type:"bar",
    data:{
      labels:LOCATION_DATA.labels,
      datasets:[
        { label:"Total Sales (₹)", data:LOCATION_DATA.sales, backgroundColor:["#22d3ee","#818cf8","#4ade80"], borderRadius:10, borderSkipped:false, yAxisID:"y" },
        { label:"Avg Rating", data:LOCATION_DATA.avg_rating, backgroundColor:"transparent", borderColor:"#facc15", borderWidth:2, type:"line", tension:0.4, pointRadius:8, pointBackgroundColor:"#facc15", yAxisID:"y1" }
      ]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ position:"bottom", labels:{ padding:14, usePointStyle:true, pointStyleWidth:10 } }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1, callbacks:{ label:c=>c.dataset.label+": "+(c.datasetIndex===0?"₹"+c.formattedValue:c.formattedValue+"★") } } },
      scales:{
        x:{ grid:{ display:false } },
        y:{ grid:{ color:"rgba(255,255,255,0.04)" }, ticks:{ callback:v=>"₹"+(v/1000)+"K" } },
        y1:{ position:"right", grid:{ display:false }, min:3.5, max:5 }
      }
    }
  });
})();

// ========== CHART 7: VISIBILITY ==========
(function() {
  const ctx = document.getElementById("visibilityChart").getContext("2d");
  new Chart(ctx, {
    type:"bar",
    data:{
      labels:VISIBILITY.labels,
      datasets:[{ label:"Avg Visibility Score", data:VISIBILITY.values.map(v=>+(v*100).toFixed(2)), backgroundColor:"rgba(34,211,238,0.15)", borderColor:"#22d3ee", borderWidth:1.5, borderRadius:6, borderSkipped:false }]
    },
    options:{
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ display:false }, tooltip:{ backgroundColor:"rgba(11,18,32,0.95)", borderColor:"rgba(34,211,238,0.3)", borderWidth:1, callbacks:{ label:c=>c.formattedValue+"%" } } },
      scales:{
        x:{ grid:{ display:false }, ticks:{ font:{ size:10 } } },
        y:{ grid:{ color:"rgba(255,255,255,0.04)" }, ticks:{ callback:v=>v+"%" } }
      }
    }
  });
})();

// ========== TABLE ==========
let tableData = [...RAW_DATA];
function renderTable(data) {
  const tbody = document.getElementById("table-body");
  const outletSizeTag = { Small:"tag-small", Medium:"tag-med", High:"tag-high" };
  tbody.innerHTML = data.slice(0,50).map(d=>`
    <tr>
      <td>${d.name}</td>
      <td>${d.category}</td>
      <td><span class="tag ${d.fat==="Low Fat"?"tag-lf":"tag-reg"}">${d.fat}</span></td>
      <td>₹${d.mrp}</td>
      <td>₹${d.sales.toLocaleString()}</td>
      <td><span class="stars">${"★".repeat(Math.round(d.rating))}</span> ${d.rating}</td>
      <td>${(d.visibility*100).toFixed(2)}%</td>
      <td><span class="tag ${outletSizeTag[d.outletSize]}">${d.outletSize}</span></td>
      <td>${d.outletType}</td>
    </tr>
  `).join("");
}

function filterTable(q) {
  const term = q.toLowerCase().trim();
  const base = outletFilter==="all" && fatFilter==="all" ? RAW_DATA : filtered;
  const result = term ? base.filter(d=>
    d.name.toLowerCase().includes(term)||
    d.category.toLowerCase().includes(term)||
    d.outletType.toLowerCase().includes(term)||
    d.fat.toLowerCase().includes(term)
  ) : base;
  renderTable(result);
}

// ========== SIDEBAR TOGGLE ==========
document.getElementById("menu-btn").addEventListener("click",()=>{
  document.getElementById("sidebar").classList.toggle("open");
});

// ========== ACTIVE NAV ==========
document.querySelectorAll(".nav-item").forEach(item=>{
  item.addEventListener("click", function(){
    document.querySelectorAll(".nav-item").forEach(i=>i.classList.remove("active"));
    this.classList.add("active");
    document.getElementById("sidebar").classList.remove("open");
  });
});

// ========== INIT ==========
window.addEventListener("DOMContentLoaded",()=>{
  updateKPIs();
  renderTable(RAW_DATA);
});
