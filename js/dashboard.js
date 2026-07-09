/* ============================================================
   Dashboard JS — FacilityOps AI
   Agent cards with mini sparklines + detail panel with full charts
   ============================================================ */

(function () {

  // ─────────────────────────────────────────────────────────
  // Agent Data
  // ─────────────────────────────────────────────────────────
  var agents = [
    {
      id: 'energy', number: '1.', name: 'Energy Agent',
      icon: '⚡', iconClass: 'icon-energy', status: 'active',
      runningStatus: 'running',
      desc: 'Monitors and optimizes energy and utility consumption across facilities using AI insights.',
      features: ['Energy Monitoring','HVAC Optimization','Lighting Optimization','Demand Forecasting'],
      metrics: [
        { label: 'This Month',    value: '12.4%', cls: 'green', sub: 'Energy Savings'   },
        { label: 'Cost Savings',  value: '₹1.25L',cls: '',      sub: 'vs Last Month'    },
        { label: 'Forecast Acc.', value: '98%',   cls: 'blue',  sub: 'Forecast Accuracy'}
      ],
      miniChartType: 'line',
      miniChartColor: '#10b981',
      miniData: [42, 38, 45, 35, 50, 44, 48, 52, 40, 55, 47, 60],
      detail: {
        kpis: [
          { label: 'Daily Consumption', value: '8.4 MWh', cls: '', change: '↓ 6%', dir: 'up' },
          { label: 'Peak Demand',       value: '1.2 MW',  cls: 'yellow', change: '↓ 11%', dir: 'up' },
          { label: 'Cost Saved MTD',    value: '₹1.25L',  cls: 'green',  change: '↑ 18%', dir: 'up' },
          { label: 'CO₂ Reduced',       value: '4.2 T',   cls: 'blue',   change: '↓ 9%',  dir: 'up' },
          { label: 'HVAC Efficiency',   value: '94%',     cls: 'green',  change: '↑ 3%',  dir: 'up' },
          { label: 'Solar Contribution',value: '28%',     cls: 'yellow', change: '↑ 5%',  dir: 'up' }
        ],
        charts: [
          {
            id: 'energy-main', title: '30-Day Energy Consumption (kWh)',
            subtitle: 'Actual vs AI predicted usage',
            type: 'line', span: 'full',
            labels: ['Jun 9','Jun 12','Jun 15','Jun 18','Jun 21','Jun 24','Jun 27','Jun 30','Jul 3','Jul 6'],
            datasets: [
              { label: 'Actual',    data: [820,790,850,780,760,800,830,770,740,800], color: '#2563eb', fill: true  },
              { label: 'Predicted', data: [840,810,830,800,750,820,840,790,760,810], color: '#10b981', fill: false }
            ]
          },
          {
            id: 'energy-zone', title: 'Energy by Zone (kWh)',
            subtitle: 'This week breakdown',
            type: 'bar', span: 'half',
            labels: ['HVAC','Lighting','IT Infra','Elevators','Others'],
            datasets: [
              { label: 'Consumption', data: [340, 180, 220, 90, 70], color: '#4f6ef7', fill: false }
            ]
          },
          {
            id: 'energy-hour', title: 'Hourly Load Profile',
            subtitle: 'Today vs yesterday',
            type: 'line', span: 'half',
            labels: ['6am','8am','10am','12pm','2pm','4pm','6pm','8pm'],
            datasets: [
              { label: 'Today',     data: [120,280,420,450,430,400,250,140], color: '#2563eb', fill: true  },
              { label: 'Yesterday', data: [130,270,400,440,410,390,240,150], color: '#94a3b8', fill: false }
            ]
          }
        ],
        activity: [
          { icon:'✅', type:'success', title:'HVAC schedule optimized — saved 12% today',         time:'2 hours ago'  },
          { icon:'⚡', type:'info',    title:'Peak demand alert avoided via load shifting',         time:'4 hours ago'  },
          { icon:'💡', type:'info',    title:'Smart lighting reduced floor 3 usage by 18%',        time:'6 hours ago'  },
          { icon:'⚠️', type:'warning', title:'Chiller unit running 8% above baseline — check due', time:'Yesterday'    }
        ]
      }
    },
    {
      id: 'maintenance', number: '2.', name: 'Maintenance Agent',
      icon: '🔧', iconClass: 'icon-maintenance', status: 'active',
      runningStatus: 'running',
      desc: 'Predicts equipment failures and automates maintenance workflows.',
      features: ['Equipment Health Monitoring','Predictive Maintenance','Work Order Generation','Downtime Reduction'],
      metrics: [
        { label: 'This Month', value: '92%',  cls: 'blue',  sub: 'MTBF Improvement'  },
        { label: 'Work Orders',value: '156',  cls: '',      sub: 'Work Orders Closed' },
        { label: 'Downtime ↓', value: '23%',  cls: 'green', sub: 'Downtime Reduced'   }
      ],
      miniChartType: 'bar',
      miniChartColor: '#2563eb',
      miniData: [12, 18, 9, 22, 15, 19, 14, 25, 11, 20, 16, 18],
      detail: {
        kpis: [
          { label: 'Open Work Orders',    value: '24',    cls: 'yellow', change: '↓ 8 this week',   dir: 'up' },
          { label: 'Assets Monitored',    value: '156',   cls: 'blue',   change: '↑ 12 new',         dir: 'up' },
          { label: 'MTBF Improvement',    value: '92%',   cls: 'green',  change: '↑ 4% vs last',     dir: 'up' },
          { label: 'Predicted Failures',  value: '3',     cls: 'red',    change: 'Next 7 days',       dir: 'down' },
          { label: 'Avg Response Time',   value: '1.4h',  cls: '',       change: '↓ 22 min',          dir: 'up' },
          { label: 'Cost Avoidance',      value: '₹80K',  cls: 'green',  change: '↑ 15% vs plan',     dir: 'up' }
        ],
        charts: [
          {
            id: 'maint-main', title: 'Work Orders Trend (Last 30 Days)',
            subtitle: 'Opened vs Closed per week',
            type: 'bar', span: 'full',
            labels: ['Week 1','Week 2','Week 3','Week 4'],
            datasets: [
              { label: 'Opened', data: [42,38,35,28], color: '#f59e0b', fill: false },
              { label: 'Closed', data: [38,40,37,32], color: '#10b981', fill: false }
            ]
          },
          {
            id: 'maint-health', title: 'Asset Health Score',
            subtitle: 'By equipment category',
            type: 'bar', span: 'half',
            labels: ['HVAC','Elevators','Fire Sys','Electrical','Plumbing'],
            datasets: [
              { label: 'Health %', data: [88, 95, 99, 82, 91], color: '#4f6ef7', fill: false }
            ]
          },
          {
            id: 'maint-mtbf', title: 'MTBF Trend (Months)',
            subtitle: 'Mean time between failures',
            type: 'line', span: 'half',
            labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul'],
            datasets: [
              { label: 'MTBF (hrs)', data: [480,510,495,530,520,560,580], color: '#2563eb', fill: true }
            ]
          }
        ],
        activity: [
          { icon:'🔧', type:'info',     title:'Chiller unit #3 scheduled for maintenance on Jul 12', time:'1 hour ago'   },
          { icon:'✅', type:'success',  title:'24 work orders closed — highest this month',          time:'3 hours ago'  },
          { icon:'⚠️', type:'warning',  title:'AHU-07 vibration anomaly detected — inspect soon',    time:'5 hours ago'  },
          { icon:'🚨', type:'critical', title:'Generator fuel level low — refill before Jul 10',      time:'Yesterday'    }
        ]
      }
    },
    {
      id: 'occupancy', number: '3.', name: 'Occupancy Agent',
      icon: '👥', iconClass: 'icon-occupancy', status: 'active',
      runningStatus: 'running',
      desc: 'Analyzes space utilization and optimizes occupancy and workspace allocation.',
      features: ['Space Utilization','Occupancy Heatmaps','Workspace Optimization','Usage Forecasting'],
      metrics: [
        { label: 'This Month', value: '65%',  cls: '',      sub: 'Avg. Space Utilization' },
        { label: 'Optimized',  value: '18%',  cls: 'green', sub: 'Space Optimization'     },
        { label: 'Forecast',   value: '85%',  cls: 'blue',  sub: 'Forecast Accuracy'      }
      ],
      miniChartType: 'line',
      miniChartColor: '#f59e0b',
      miniData: [55, 62, 48, 70, 65, 58, 72, 68, 60, 75, 63, 71],
      detail: {
        kpis: [
          { label: 'Peak Occupancy',  value: '84%',  cls: 'yellow', change: '↑ 9am–12pm',    dir: 'up' },
          { label: 'Avg Utilization', value: '65%',  cls: 'blue',   change: '↑ 5% vs last',  dir: 'up' },
          { label: 'Empty Zones',     value: '12',   cls: 'red',    change: 'Optimize these', dir: 'down' },
          { label: 'Meeting Rooms',   value: '78%',  cls: 'green',  change: 'Utilization',    dir: 'up' },
          { label: 'Desk Usage',      value: '61%',  cls: '',       change: 'Hot-desk ratio',  dir: 'up' },
          { label: 'CO₂ Comfort',     value: '98%',  cls: 'green',  change: '< 800 ppm avg',  dir: 'up' }
        ],
        charts: [
          {
            id: 'occ-main', title: 'Daily Occupancy Pattern (%)',
            subtitle: 'Avg occupancy by hour — this week',
            type: 'line', span: 'full',
            labels: ['7am','8am','9am','10am','11am','12pm','1pm','2pm','3pm','4pm','5pm','6pm'],
            datasets: [
              { label: 'Floor 1', data: [10,35,65,80,82,70,60,78,80,72,45,20], color: '#f59e0b', fill: true  },
              { label: 'Floor 2', data: [8, 28,55,72,75,65,55,70,74,66,40,15], color: '#4f6ef7', fill: false },
              { label: 'Floor 3', data: [5, 20,45,60,65,55,48,60,63,55,32,10], color: '#10b981', fill: false }
            ]
          },
          {
            id: 'occ-zone', title: 'Zone Utilization (%)',
            subtitle: 'By zone this week',
            type: 'bar', span: 'half',
            labels: ['Open Desks','Meeting Rms','Cafeteria','Lounges','Labs'],
            datasets: [
              { label: 'Utilization %', data: [61, 78, 85, 42, 55], color: '#f59e0b', fill: false }
            ]
          },
          {
            id: 'occ-trend', title: 'Weekly Occupancy Trend',
            subtitle: 'Last 6 weeks',
            type: 'line', span: 'half',
            labels: ['W1','W2','W3','W4','W5','W6'],
            datasets: [
              { label: 'Avg %', data: [58,61,55,67,63,65], color: '#7c3aed', fill: true }
            ]
          }
        ],
        activity: [
          { icon:'📊', type:'info',    title:'Floor 2 avg utilization up 8% — open more hot desks',  time:'1 hour ago'   },
          { icon:'✅', type:'success', title:'Meeting room booking conflict resolved automatically',    time:'2 hours ago'  },
          { icon:'⚠️', type:'warning', title:'Zone B12 empty for 3 days — recommend reassignment',     time:'4 hours ago'  },
          { icon:'📈', type:'info',    title:'Monday peak predicted at 91% — prepare overflow spaces', time:'Yesterday'    }
        ]
      }
    },
    {
      id: 'security', number: '4.', name: 'Security Agent',
      icon: '🛡️', iconClass: 'icon-security', status: 'warning',
      runningStatus: 'warning',
      desc: 'Monitors security systems and detects anomalies to ensure a safe environment.',
      features: ['Access Control Monitoring','Anomaly Detection','Incident Alerts','Video Analytics'],
      metrics: [
        { label: 'This Month', value: '120',   cls: '',      sub: 'Security Events'    },
        { label: 'Detection',  value: '98.6%', cls: 'green', sub: 'Threat Detection'   },
        { label: 'Resolved',   value: '15',    cls: 'blue',  sub: 'Incidents Resolved' }
      ],
      miniChartType: 'line',
      miniChartColor: '#7c3aed',
      miniData: [4, 7, 3, 9, 5, 8, 6, 11, 4, 8, 7, 9],
      detail: {
        kpis: [
          { label: 'Access Events',      value: '120',   cls: '',       change: 'This month',       dir: 'up' },
          { label: 'Threats Detected',   value: '98.6%', cls: 'green',  change: 'Detection rate',   dir: 'up' },
          { label: 'Incidents Resolved', value: '15',    cls: 'blue',   change: '↑ 3 vs last mo',   dir: 'up' },
          { label: 'Unauthorized Entry', value: '3',     cls: 'red',    change: 'Alerts this week',  dir: 'down' },
          { label: 'Cameras Online',     value: '48/50', cls: 'green',  change: '96% uptime',       dir: 'up' },
          { label: 'Avg Alert Time',     value: '1.2 min',cls: '',      change: '↓ 18s response',    dir: 'up' }
        ],
        charts: [
          {
            id: 'sec-main', title: 'Security Events — Last 30 Days',
            subtitle: 'Daily event count by severity',
            type: 'bar', span: 'full',
            labels: ['Jul 1','Jul 2','Jul 3','Jul 4','Jul 5','Jul 6','Jul 7','Jul 8'],
            datasets: [
              { label: 'Low',      data: [8,10,6,12,9,11,7,14], color: '#10b981', fill: false },
              { label: 'Medium',   data: [3, 4, 2, 5, 4, 6, 3,  5], color: '#f59e0b', fill: false },
              { label: 'Critical', data: [0, 1, 0, 1, 0, 2, 0,  1], color: '#ef4444', fill: false }
            ]
          },
          {
            id: 'sec-access', title: 'Access Control — Entry by Zone',
            subtitle: 'This week total entries',
            type: 'bar', span: 'half',
            labels: ['Main Gate','Floor 1','Floor 2','Floor 3','Server Rm','Parking'],
            datasets: [
              { label: 'Entries', data: [320,180,165,140,28,210], color: '#7c3aed', fill: false }
            ]
          },
          {
            id: 'sec-trend', title: 'Incident Trend (Monthly)',
            subtitle: 'Total incidents per month',
            type: 'line', span: 'half',
            labels: ['Feb','Mar','Apr','May','Jun','Jul'],
            datasets: [
              { label: 'Incidents', data: [22,18,20,16,17,15], color: '#ef4444', fill: true }
            ]
          }
        ],
        activity: [
          { icon:'🚨', type:'critical', title:'Unauthorized access attempt — Server Room at 11:42 PM', time:'2 hours ago'  },
          { icon:'✅', type:'success',  title:'Incident #SEC-089 resolved — guard dispatched',          time:'3 hours ago'  },
          { icon:'📹', type:'info',     title:'Camera CAM-32 (Parking B) offline — maintenance sent',   time:'5 hours ago'  },
          { icon:'⚠️', type:'warning',  title:'Tailgating detected at Floor 3 entry — alert sent',      time:'Yesterday'    }
        ]
      }
    }
  ];

  var filterMap = {
    'all': null,
    'operations': ['energy','occupancy'],
    'maintenance': ['maintenance'],
    'sustainability': ['cost'],
    'security': ['security']
  };

  // ─────────────────────────────────────────────────────────
  // Mini Sparkline Charts
  // ─────────────────────────────────────────────────────────
  var miniChartInstances = {};

  function renderMiniChart(canvasId, agent) {
    var canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === 'undefined') return;

    var ctx = canvas.getContext('2d');
    if (miniChartInstances[canvasId]) {
      miniChartInstances[canvasId].destroy();
    }

    var isBar = agent.miniChartType === 'bar';
    var color = agent.miniChartColor;

    var gradient = ctx.createLinearGradient(0, 0, 0, 54);
    gradient.addColorStop(0, color + '30');
    gradient.addColorStop(1, color + '00');

    miniChartInstances[canvasId] = new Chart(ctx, {
      type: isBar ? 'bar' : 'line',
      data: {
        labels: agent.miniData.map(function (_, i) { return i; }),
        datasets: [{
          data: agent.miniData,
          borderColor: color,
          backgroundColor: isBar ? color + '80' : gradient,
          borderWidth: isBar ? 0 : 2,
          fill: !isBar,
          tension: 0.4,
          pointRadius: 0,
          borderRadius: isBar ? 3 : 0
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: { duration: 800 },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false, grid: { display: false } },
          y: { display: false, grid: { display: false } }
        },
        elements: { line: { borderCapStyle: 'round' } }
      }
    });
  }

  // ─────────────────────────────────────────────────────────
  // Render Agent Cards
  // ─────────────────────────────────────────────────────────
  function renderAgents(filter) {
    var list = document.getElementById('agent-list');
    if (!list) return;

    var allowed = filterMap[filter] || null;
    var filtered = allowed
      ? agents.filter(function (a) { return allowed.indexOf(a.id) !== -1; })
      : agents;

    if (filtered.length === 0) {
      list.innerHTML = '<div style="text-align:center;padding:40px;color:#94a3b8;font-size:14px;">No agents in this category.</div>';
      return;
    }

    list.innerHTML = filtered.map(function (agent) {
      var statusCls   = agent.status === 'active' ? 'status-active' : agent.status === 'warning' ? 'status-warning' : 'status-critical';
      var statusLabel = agent.status === 'active' ? 'Active' : agent.status === 'warning' ? 'Warning' : 'Critical';
      var runningCls  = agent.runningStatus === 'warning' ? 'warning' : '';
      var runningLbl  = agent.runningStatus === 'warning' ? '● Warning' : '● Running';
      var runningColor= agent.runningStatus === 'warning' ? '#d97706' : '#10b981';

      return [
        '<div class="agent-card" id="card-' + agent.id + '">',
        // Icon column
        '  <div class="agent-icon-col">',
        '    <div class="agent-icon ' + agent.iconClass + '">' + agent.icon + '</div>',
        '    <span class="agent-status-badge ' + statusCls + '">' + statusLabel + '</span>',
        '  </div>',
        // Body
        '  <div class="agent-body">',
        '    <div class="agent-number">' + agent.number + '</div>',
        '    <div class="agent-name">' + agent.name + '</div>',
        '    <div class="agent-desc">' + agent.desc + '</div>',
        '    <div class="agent-features">',
        agent.features.map(function (f) { return '<div class="feature-tag">' + f + '</div>'; }).join(''),
        '    </div>',
        '  </div>',
        // Metrics
        '  <div class="agent-metrics-col">',
        '    <div class="metric-section-label">This Month</div>',
        agent.metrics.map(function (m) {
          return '<div><div class="metric-value ' + m.cls + '">' + m.value + '</div><div class="metric-sub">' + m.sub + '</div></div>';
        }).join(''),
        '  </div>',
        // Chart + actions
        '  <div class="agent-chart-col">',
        '    <div class="agent-running-badge" style="color:' + runningColor + '">',
        '      <span class="running-dot ' + runningCls + '"></span>' + runningLbl,
        '    </div>',
        '    <div class="mini-chart-wrap"><canvas id="mini-' + agent.id + '"></canvas></div>',
        '    <div class="agent-actions">',
        '      <button class="view-details-btn" onclick="openDetail(\'' + agent.id + '\')">View Details</button>',
        '      <button class="more-btn">⋮</button>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('');
    }).join('');

    // Render mini charts after DOM is ready
    setTimeout(function () {
      filtered.forEach(function (agent) {
        renderMiniChart('mini-' + agent.id, agent);
      });
    }, 50);
  }

  // ─────────────────────────────────────────────────────────
  // Render Together Section
  // ─────────────────────────────────────────────────────────
  function renderTogetherSection() {
    var sec = document.getElementById('together-agents');
    if (!sec) return;
    sec.innerHTML = agents.map(function (a, i) {
      return [
        '<div class="together-agent-chip" onclick="openDetail(\'' + a.id + '\')">',
        '  <div class="together-agent-chip chip-icon-wrap">' + a.icon + '</div>',
        '  <span>' + a.name + '</span>',
        '</div>',
        i < agents.length - 1 ? '<div class="together-arrow">→</div>' : ''
      ].join('');
    }).join('');
  }

  // ─────────────────────────────────────────────────────────
  // Detail Panel
  // ─────────────────────────────────────────────────────────
  var detailChartInstances = {};

  window.openDetail = function (agentId) {
    var agent = agents.find(function (a) { return a.id === agentId; });
    if (!agent) return;

    // Set header
    var iconEl    = document.getElementById('detail-icon');
    var titleEl   = document.getElementById('detail-title');
    var subtitleEl= document.getElementById('detail-subtitle');
    var bodyEl    = document.getElementById('detail-body');

    iconEl.className = 'detail-header-icon ' + agent.iconClass;
    iconEl.textContent = agent.icon;
    titleEl.textContent = agent.name + ' — Details';
    subtitleEl.textContent = agent.desc;

    // Destroy old charts
    Object.keys(detailChartInstances).forEach(function (k) {
      if (detailChartInstances[k]) { detailChartInstances[k].destroy(); delete detailChartInstances[k]; }
    });

    // Build KPI row
    var kpiHTML = '<div class="detail-kpi-row">' +
      agent.detail.kpis.map(function (k) {
        return [
          '<div class="detail-kpi">',
          '  <div class="detail-kpi-label">' + k.label + '</div>',
          '  <div class="detail-kpi-value ' + k.cls + '">' + k.value + '</div>',
          '  <div class="detail-kpi-change ' + k.dir + '">' + k.change + '</div>',
          '</div>'
        ].join('');
      }).join('') + '</div>';

    // Build chart cards
    var fullCharts = agent.detail.charts.filter(function (c) { return c.span === 'full'; });
    var halfCharts = agent.detail.charts.filter(function (c) { return c.span === 'half'; });

    var chartsHTML = '';

    fullCharts.forEach(function (ch) {
      chartsHTML += [
        '<div class="detail-chart-card">',
        '  <div class="detail-chart-title">' + ch.title + '</div>',
        '  <div class="detail-chart-subtitle">' + ch.subtitle + '</div>',
        '  <div class="detail-chart-wrap"><canvas id="' + ch.id + '"></canvas></div>',
        '</div>'
      ].join('');
    });

    if (halfCharts.length) {
      chartsHTML += '<div class="detail-charts-2col">';
      halfCharts.forEach(function (ch) {
        chartsHTML += [
          '<div class="detail-chart-card">',
          '  <div class="detail-chart-title">' + ch.title + '</div>',
          '  <div class="detail-chart-subtitle">' + ch.subtitle + '</div>',
          '  <div class="detail-chart-wrap"><canvas id="' + ch.id + '"></canvas></div>',
          '</div>'
        ].join('');
      });
      chartsHTML += '</div>';
    }

    // Activity list
    var activityHTML = [
      '<div class="detail-chart-card">',
      '  <div class="detail-chart-title">📋 Recent Activity & Alerts</div>',
      '  <div class="detail-chart-subtitle">Latest events from this agent</div>',
      '  <div class="activity-list">'
    ].join('');

    agent.detail.activity.forEach(function (a) {
      var typeCls = { info: 'alert-info', success: 'alert-success', warning: 'alert-warning', critical: 'alert-critical' }[a.type] || 'alert-info';
      activityHTML += [
        '<div class="activity-item ' + typeCls + '">',
        '  <span class="activity-icon">' + a.icon + '</span>',
        '  <div class="activity-body">',
        '    <div class="activity-title">' + a.title + '</div>',
        '    <div class="activity-time">' + a.time + '</div>',
        '  </div>',
        '</div>'
      ].join('');
    });

    activityHTML += '</div></div>';

    bodyEl.innerHTML = kpiHTML + chartsHTML + activityHTML;

    // Render detail charts after DOM is inserted
    setTimeout(function () {
      agent.detail.charts.forEach(function (ch) {
        renderDetailChart(ch);
      });
    }, 80);

    // Show overlay
    var overlay = document.getElementById('detail-overlay');
    if (overlay) overlay.classList.add('show');
  };

  function renderDetailChart(ch) {
    var canvas = document.getElementById(ch.id);
    if (!canvas || typeof Chart === 'undefined') return;

    var ctx = canvas.getContext('2d');

    var datasets = ch.datasets.map(function (ds) {
      var gradient = null;
      if (ds.fill && ch.type === 'line') {
        gradient = ctx.createLinearGradient(0, 0, 0, 200);
        gradient.addColorStop(0, ds.color + '40');
        gradient.addColorStop(1, ds.color + '00');
      }
      return {
        label: ds.label,
        data: ds.data,
        borderColor: ds.color,
        backgroundColor: ch.type === 'bar' ? ds.color + 'cc' : (ds.fill ? gradient : 'transparent'),
        borderWidth: ch.type === 'bar' ? 0 : 2.5,
        fill: ds.fill || false,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
        borderRadius: ch.type === 'bar' ? 5 : 0
      };
    });

    detailChartInstances[ch.id] = new Chart(ctx, {
      type: ch.type,
      data: { labels: ch.labels, datasets: datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        animation: { duration: 600 },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'top',
            labels: { font: { size: 11, family: 'Inter' }, color: '#64748b', boxWidth: 12, padding: 12 }
          },
          tooltip: {
            backgroundColor: '#1e293b', titleColor: '#f1f5f9', bodyColor: '#94a3b8',
            borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1,
            cornerRadius: 8, padding: 10,
            titleFont: { size: 12, weight: 'bold', family: 'Inter' },
            bodyFont:  { size: 12, family: 'Inter' }
          }
        },
        scales: {
          x: {
            grid: { color: '#f1f5f9', drawBorder: false },
            ticks: { font: { size: 11, family: 'Inter' }, color: '#94a3b8' }
          },
          y: {
            grid: { color: '#f1f5f9', drawBorder: false },
            ticks: { font: { size: 11, family: 'Inter' }, color: '#94a3b8' },
            beginAtZero: true
          }
        }
      }
    });
  }

  // Close panel
  document.addEventListener('DOMContentLoaded', function () {
    var overlay = document.getElementById('detail-overlay');
    var closeBtn = document.getElementById('detail-close');

    closeBtn && closeBtn.addEventListener('click', function () {
      overlay && overlay.classList.remove('show');
    });

    overlay && overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.classList.remove('show');
    });
  });

  // ─────────────────────────────────────────────────────────
  // Filter Tabs
  // ─────────────────────────────────────────────────────────
  function initFilterTabs() {
    var tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderAgents(tab.getAttribute('data-filter') || 'all');
      });
    });
  }

  // ─────────────────────────────────────────────────────────
  // Init
  // ─────────────────────────────────────────────────────────
  function init() {
    renderAgents('all');
    renderTogetherSection();
    initFilterTabs();
  }

  document.addEventListener('fops:ready', init);
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      var list = document.getElementById('agent-list');
      if (list && list.children.length === 0) init();
    }, 600);
  });

})();
