export const HERO_PILLARS = [
  { title: 'Solar Powered', sub: 'Zero diesel or grid dependency' },
  { title: 'Water Saving', sub: 'Paired with drip lines & scheduling' },
  { title: 'Better Yield', sub: 'Regular water for healthy crops' },
  { title: 'Low Maintenance', sub: 'Simple operation & local service' },
  { title: 'Eco Friendly', sub: 'Clean renewable energy' },
];

export const FLOW_STAGES = [
  {
    id: 'sunlight',
    step: '01',
    title: 'Sunlight',
    short: 'Renewable input',
    detail:
      'Natural solar irradiance strikes the array. Output depends on sunlight intensity, temperature, and keeping panels free of shade.',
  },
  {
    id: 'panel',
    step: '02',
    title: 'Solar Panel',
    short: 'PV DC electricity',
    detail:
      'Photovoltaic solar panels convert sunlight directly into DC electrical power sized for the farm’s daily water requirement.',
  },
  {
    id: 'controller',
    step: '03',
    title: 'Controller',
    short: 'Power & protection',
    detail:
      'The pump controller regulates electrical output from the panels and protects the motor under fluctuating solar conditions.',
  },
  {
    id: 'pump',
    step: '04',
    title: 'Water Pump',
    short: 'Source extraction',
    detail:
      'A compatible solar pump draws water from a reliable source—such as a well, pond, or storage tank—at the required pumping head.',
  },
  {
    id: 'pipes',
    step: '05',
    title: 'Filter & Pipes',
    short: 'Clean distribution',
    detail:
      'Filters and valves manage water quality and pressure while pipes transport water across the plot without leakage.',
  },
  {
    id: 'crops',
    step: '06',
    title: 'Crops & Drip',
    short: 'Root-zone delivery',
    detail:
      'Drip lines or sprinklers deliver water directly near plant roots on a planned schedule, avoiding unnecessary wastage.',
  },
];

export const WEATHER_MODES = [
  {
    id: 'sunny',
    label: 'Full Sun + Drip',
    output: 'Optimal DC Output',
    waterNote: 'High efficiency via root-zone drip lines',
    tankNote: 'Surplus pumped to optional storage tank',
  },
  {
    id: 'cloudy',
    label: 'Cloudy / Low Sun',
    output: 'Reduced Pumping Rate',
    waterNote: 'Controller stabilizes motor draw safely',
    tankNote: 'Gravity feed from storage tank maintains flow',
  },
  {
    id: 'scheduled',
    label: 'Scheduled Morning',
    output: 'Planned Irrigation Cycle',
    waterNote: 'Minimizes evaporation loss on fields',
    tankNote: 'Matches crop & soil moisture demand',
  },
];

export const SYSTEM_COMPONENTS = [
  {
    icon: 'panel',
    name: 'Solar Panels',
    purpose: 'Convert sunlight into direct current (DC) electrical energy.',
  },
  {
    icon: 'pump',
    name: 'Solar Pump & Motor',
    purpose: 'Draws water from a well, pond, or tank and moves it to the field.',
  },
  {
    icon: 'controller',
    name: 'Controller / Driver',
    purpose: 'Manages power delivery and protects the pump per system design.',
  },
  {
    icon: 'pipe',
    name: 'Pipes & Fittings',
    purpose: 'Carry pumped water reliably from source to crop beds.',
  },
  {
    icon: 'drop',
    name: 'Drip Lines / Sprinklers',
    purpose: 'Distribute water efficiently near plant roots.',
  },
  {
    icon: 'mount',
    name: 'Mounting Structure',
    purpose: 'Supports and angles the solar panels safely for maximum sun.',
  },
  {
    icon: 'filter',
    name: 'Filter & Valves',
    purpose: 'Manage water quality, pressure, and clean flow.',
  },
  {
    icon: 'tank',
    name: 'Optional Storage Tank',
    purpose: 'Stores water for irrigation when sunlight or pumping is low.',
  },
];

export const INSTALL_WORKFLOW = [
  {
    step: '01',
    title: 'Assess plot, crop & water demand',
    summary: 'Understand the customer’s crop type, plot size, water source, and daily water requirement.',
    deliverable: 'Customer Requirement Sheet',
    points: [
      'Record current pumping method and fuel/grid costs',
      'Estimate daily litres needed by crop and season',
    ],
  },
  {
    step: '02',
    title: 'On-site technical assessment',
    summary: 'Check sunlight availability, shading, pumping height (head), distance, and water availability.',
    deliverable: 'Site Feasibility Checklist',
    points: [
      'Verify water source is adequate before quoting',
      'Never promise identical output across different sites',
    ],
  },
  {
    step: '03',
    title: 'Select rated kit components',
    summary: 'Source properly matched panels, pump, controller, pipes, and filters from qualified suppliers.',
    deliverable: 'Bill of Materials & Warranty Check',
    points: [
      'Confirm component compatibility and supplier warranties',
      'Include optional drip-irrigation lines as needed',
    ],
  },
  {
    step: '04',
    title: 'Qualified technician installation',
    summary: 'Trained adults or certified technicians assemble electrical wiring, mounting frame, and pump.',
    deliverable: 'Safety & Commissioning Sign-off',
    points: [
      'Follow manufacturer electrical and water-safety standards',
      'Test flow rate, pipe joints, leaks, and controller cutoffs',
    ],
  },
  {
    step: '05',
    title: 'Handover & seasonal support',
    summary: 'Train the farmer on panel cleaning, filter maintenance, scheduling, and warranty support.',
    deliverable: 'User Guide & Service Schedule',
    points: [
      'Provide simple illustrated operation instructions',
      'Schedule periodic maintenance reminders and repair logs',
    ],
  },
];

export const KIT_BUDGET_ITEMS = [
  { item: 'Small solar panel set', amount: 12000 },
  { item: 'Compatible small pump and controller', amount: 8000 },
  { item: 'Pipes, fittings and basic filter', amount: 3000 },
  { item: 'Mounting frame and installation', amount: 3000 },
  { item: 'Transport, testing and instruction sheet', amount: 2000 },
];

export const SALES_TARGETS = [
  { month: 'M1', kits: 1, revenue: 33000 },
  { month: 'M2', kits: 1, revenue: 33000 },
  { month: 'M3', kits: 2, revenue: 66000 },
  { month: 'M4', kits: 2, revenue: 66000 },
  { month: 'M5', kits: 3, revenue: 99000 },
  { month: 'M6', kits: 4, revenue: 132000 },
];

export const FUNCTIONAL_AREAS = [
  {
    title: 'Management & Operations',
    desc: 'Plan site assessments, source quality parts, coordinate installation, and track delivery timelines.',
  },
  {
    title: 'Finance & Accounting',
    desc: 'Prepare budgets, log purchases and sales, monitor cash flow, and maintain a service reserve.',
  },
  {
    title: 'Human Resources',
    desc: 'Coordinate a 4-person core team (operations, finance, marketing, support) plus qualified technicians.',
  },
  {
    title: 'Marketing & Sales',
    desc: 'Demonstrate working models at agricultural fairs, partner with local dealers, and give clear quotes.',
  },
];

export const TARGET_CUSTOMERS = [
  'Small & Medium Farmers',
  'Plant Nurseries',
  'Greenhouse Owners',
  'Kitchen Gardens',
  'Schools with Gardens',
  'Community Farms',
];

export const RISKS_AND_FUTURE = [
  {
    category: 'Environmental & Operational Risks',
    items: [
      'Cloudy weather and shading reduce panel electrical output',
      'Inadequate water sources or wrong pump sizing lowers performance',
      'Solar pumping alone does not conserve groundwater—drip scheduling is essential',
      'End-of-life panels and electrical parts should be repaired or recycled responsibly',
    ],
  },
  {
    category: 'Future Growth & Roadmap',
    items: [
      'Add soil-moisture sensors to trigger irrigation based on actual soil conditions',
      'Integrate storage tank water-level monitoring where affordable and practical',
      'Expand into modular kit sizes for kitchen gardens, nurseries, and larger plots',
      'Partner with agricultural cooperatives, local installers, and rural organisations',
    ],
  },
];

export const REFERENCES = [
  {
    label: 'Ministry of New and Renewable Energy (MNRE) — Solar Pumping / PM-KUSUM',
    url: 'https://mnre.gov.in/',
  },
  {
    label: 'PM-KUSUM Official Portal',
    url: 'https://pmkusum.mnre.gov.in/',
  },
  {
    label: 'Food and Agriculture Organization (FAO) — Land & Water Resources',
    url: 'https://www.fao.org/land-water/',
  },
  {
    label: 'International Renewable Energy Agency (IRENA) — Agriculture Resources',
    url: 'https://www.irena.org/',
  },
];
