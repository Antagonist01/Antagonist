export const profile = {
  name: 'Shivam Dwivedi',
  role: 'Automation & Integration Engineer',
  location: 'Delhi NCR, India',
  email: 'dwivedishivam828734@gmail.com',
  github: 'https://github.com/Antagonist01',
  linkedin: 'https://www.linkedin.com/in/shivamdwivedi0',
};

export const themes = ['violet', 'ember', 'nocturne'];
export const themeNames = { violet: 'Violet / Solar', ember: 'Black / Ember', nocturne: 'Muted / Nocturne' };
export const validTheme = value => themes.includes(value) ? value : 'violet';

export const projects = [
  {
    id: 'paisa', title: 'Paisa', category: 'web', label: 'Personal product',
    summary: 'Everyday expenses, with room to see the bigger picture.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    source: null,
    live: 'https://expense-tracker-dun-iota-50.vercel.app',
    intro: 'An expense app built around a simple idea: capturing spending should be quick, and reviewing it should make sense.',
    challenge: 'Support several ways to capture an expense while keeping drafts, saved records, budgets and currencies separate.',
    approach: 'Type, voice and receipt-assisted entry feed a reviewable draft workflow. Saved expenses power the history, budgets and spending summaries. Guest exploration lets people try the interface before saving their own records.',
    decisions: ['Review before persistence: assisted entries become editable drafts.', 'Account-scoped records and budgets, with separate totals for each currency.', 'Meaningful recovery messages and manual entry when assisted capture is unavailable.', 'Responsive web UI and an Android WebView wrapper.'],
    note: 'The repository documents email sender/domain setup as pending. The Android build wraps the web app; this is not a native iOS app.',
    outcome: 'A practical personal product with a queue-based capture flow and dev, stage and production release checks.',
  },
  {
    id: 'drift', title: 'Digital Drift', category: 'web', label: 'Publishing platform',
    summary: 'A place for passing thoughts to become published stories.',
    stack: ['Node.js', 'Express', 'EJS', 'PostgreSQL'],
    source: 'https://github.com/Antagonist01/DigitalDrift_V1.000.0',
    live: 'https://digitaldrift-mu.vercel.app/auth/login',
    intro: 'A blogging application with Google and email/password sign-in, persistent sessions, and author-owned posts.',
    challenge: 'Keep a returning author connected to their work and make ownership explicit when editing or deleting posts.',
    approach: 'Server-rendered pages use PostgreSQL-backed sessions and ownership guards. The interface pairs a small publishing workflow with an editorial visual language.',
    decisions: ['Persistent sessions keep authentication separate from page rendering.', 'Edit and delete routes check the signed-in author against the post owner.', 'Post titles, content and author names are escaped in the templates.', 'The sign-in and editor design refresh lives in a separate preview branch.'],
    note: 'The current live home route requires sign-in. The refreshed design is available in the repository’s design pull request.',
    outcome: 'A small full-stack application focused on identity, publishing and keeping post ownership intact.',
  },
  {
    id: 'carbon', title: 'Personal Carbon Calculator', category: 'data', label: 'Python prototype',
    summary: 'Exploring everyday footprint inputs through a visual interface.',
    stack: ['Python', 'Streamlit', 'Pandas'],
    source: 'https://github.com/Antagonist01/Personal-Carbon-Emission-Calculator',
    live: 'https://personal-carbon-emission-calculator.streamlit.app/',
    intro: 'A Streamlit prototype for exploring how transport, energy, diet and waste inputs contribute to a personal footprint estimate.',
    challenge: 'Turn several kinds of everyday inputs and country-specific units into a readable breakdown.',
    approach: 'Python calculations feed a Streamlit interface with country/unit choices, category breakdowns and session-based calculation history.',
    decisions: ['Group inputs by the activities a visitor can recognise.', 'Expose country and unit choices alongside the input fields.', 'Use a visual breakdown to explain the composition of an estimate.'],
    note: 'An estimation prototype, not a certified emissions report. Calculation history is kept within the Streamlit session; it is not an account-backed ledger.',
    outcome: 'A hands-on exploration of Python, interactive data inputs and sustainability communication.',
  },
  {
    id: 'sales', title: 'Amazon Sales Dashboard', category: 'data', label: 'Business intelligence',
    summary: 'Sales reporting shaped around questions a business can act on.',
    stack: ['Power BI', 'DAX', 'Power Query'],
    source: 'https://github.com/Antagonist01/PowerBI-Projects',
    intro: 'A Power BI workbook exploring Amazon sales and seller performance, supported by the project’s reporting documentation.',
    challenge: 'Make regional sales, revenue and performance patterns easier to examine in a single reporting view.',
    approach: 'The repository contains an Amazon sales dashboard workbook. Its documented workflow uses data modelling, Power Query transformations and DAX measures.',
    decisions: ['Start with business questions rather than a collection of charts.', 'Model the reporting data before writing measures.', 'Use regional and seller-oriented views to organise the analysis.'],
    note: 'The public repository contains one Amazon dashboard workbook. No underlying business records are reproduced in this portfolio.',
    outcome: 'A concrete example of the data modelling and reporting side of my work.',
  },
  {
    id: 'records', title: 'Carbon Records Manager', category: 'data', label: 'Desktop prototype',
    summary: 'A structured home for emissions records and supporting documents.',
    stack: ['Python', 'Tkinter', 'JSON', 'openpyxl'],
    source: 'https://github.com/Antagonist01/Carbon-Emission-Tracking-System',
    intro: 'A public desktop prototype for entering, managing and exporting carbon-emission records with related document functions.',
    challenge: 'Replace scattered record handling with a consistent entry, editing, filtering and export workflow.',
    approach: 'A Tkinter interface works with JSON-backed records and Excel export. The repository also includes document-storage functions and a PyInstaller build specification.',
    decisions: ['Separate record management from supporting-document handling.', 'Keep common editing and filtering actions in the desktop workflow.', 'Provide Excel export for further reporting.'],
    note: 'This public JSON-backed prototype is separate from the employer MS SQL system described in my professional experience.',
    outcome: 'A practical desktop exploration of structured records, documents and reporting handoffs.',
  },
];

export const flow = {
  brief: { title: 'Start with the actual work.', text: 'Understand the workflow, the people using it, and the manual steps that get in their way.', tools: 'Requirements · workflow mapping · operational context' },
  build: { title: 'Make the useful part work.', text: 'Build focused interfaces, connect the data, and give each part of the system a clear responsibility.', tools: 'Python · JavaScript · SQL · APIs' },
  verify: { title: 'Check more than the happy path.', text: 'Validate inputs, test ownership and data boundaries, and make failures understandable and recoverable.', tools: 'UAT · data validation · regression checks' },
  ship: { title: 'Carry it through delivery.', text: 'Verify the release in its target environment and keep the result maintainable after the first deployment.', tools: 'Git · release validation · dev / stage / prod' },
};

export function filterProjects(category = 'all') {
  return category === 'all' ? projects : projects.filter(project => project.category === category);
}

export function searchPortfolio(query = '') {
  const pages = [
    { type: 'section', id: 'work', title: 'Selected work', detail: 'Projects and case studies', keywords: 'portfolio projects products' },
    { type: 'section', id: 'capabilities', title: 'Capabilities', detail: 'How I build and work with data', keywords: 'skills python javascript sql automation APIs' },
    { type: 'section', id: 'experience', title: 'Experience', detail: 'Professional work and outcomes', keywords: 'career jobs rmx gamerun' },
    { type: 'section', id: 'about', title: 'About Shivam', detail: 'Background and education', keywords: 'mca bca university delhi' },
    { type: 'section', id: 'contact', title: 'Get in touch', detail: profile.email, keywords: 'email contact linkedin hire' },
  ];
  const items = [...pages, ...projects.map(project => ({ type: 'project', id: project.id, title: project.title, detail: project.stack.join(' · '), keywords: project.summary + ' ' + project.stack.join(' ') }))];
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(item => terms.every(term => (item.title + ' ' + item.detail + ' ' + item.keywords).toLowerCase().includes(term)));
}

export function contactLink(name, message) {
  const cleanName = name.replace(/[\r\n]+/g, ' ').trim();
  return 'mailto:' + profile.email + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + cleanName) + '&body=' + encodeURIComponent('Hi Shivam,\n\n' + message.trim() + '\n\nFrom: ' + cleanName);
}
