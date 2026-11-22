// Generates the fixtures `testdata/fixtures/large` and `testdata/fixtures/medium` (see their
// NOTES.md): an admin app with a design system, layout, shared components and features that use
// each other. Deterministic: the same seed gives the same files, byte for byte.
//
//   node tools/fixtures/generate-fixture.mjs <large|medium>    writes the folder; it must not exist yet
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';

const seed = 42;

// ---------------------------------------------------------------------------------------------
// Random numbers (mulberry32): small, fast and the same on every platform.

const createRandom = start => {
    let state = start;
    const next = () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const int = (min, max) => min + Math.floor(next() * (max - min + 1));
    const chance = probability => next() < probability;
    const pick = list => list[Math.floor(next() * list.length)];
    const sample = (list, count) => {
        const rest = [...list];
        const chosen = [];
        while (chosen.length < count && rest.length > 0) {
            chosen.push(rest.splice(Math.floor(next() * rest.length), 1)[0]);
        }
        return chosen;
    };
    /** Like `sample`, but the first entries of the list are chosen far more often. */
    const skewed = (list, count) => {
        const chosen = new Set();
        for (let tries = 0; chosen.size < Math.min(count, list.length) && tries < 200; tries++) {
            chosen.add(list[Math.floor(list.length * next() ** 2.4)]);
        }
        return [...chosen];
    };
    return { next, int, chance, pick, sample, skewed };
};

// ---------------------------------------------------------------------------------------------
// Catalogue: names and how they depend on each other.

/** Design system in three levels; a component uses components of lower levels only. */
const uiLevels = [
    ['Box', 'Stack', 'Inline', 'Grid', 'Text', 'Heading', 'Icon', 'Spinner', 'VisuallyHidden'],
    ['Divider', 'Portal', 'FocusTrap', 'Transition', 'Image', 'Link', 'Kbd', 'Code', 'Skeleton'],
    [
        'Button',
        'IconButton',
        'ButtonGroup',
        'TextInput',
        'TextArea',
        'NumberInput',
        'PasswordInput',
        'SearchField',
        'Checkbox',
        'Radio',
        'RadioGroup',
        'Switch',
        'Select',
        'Popover',
        'Combobox',
        'MultiSelect',
        'Slider',
        'DatePicker',
        'DateRangePicker',
        'TimePicker',
        'ColorPicker',
        'FileInput',
        'Label',
        'FieldError',
        'HelpText',
        'FormField',
        'Badge',
        'Tag',
        'Chip',
        'Avatar',
        'AvatarGroup',
        'Tooltip',
        'ProgressBar',
        'ProgressCircle',
        'Rating',
        'Toggle',
        'SegmentedControl',
        'CopyButton',
    ],
    [
        'CardHeader',
        'CardBody',
        'CardFooter',
        'Card',
        'ModalHeader',
        'ModalFooter',
        'Modal',
        'Drawer',
        'ConfirmDialog',
        'Alert',
        'Banner',
        'Toast',
        'ToastRegion',
        'MenuItem',
        'Menu',
        'DropdownMenu',
        'ContextMenu',
        'Tab',
        'TabPanel',
        'Tabs',
        'AccordionItem',
        'Accordion',
        'Breadcrumbs',
        'Pagination',
        'Step',
        'Stepper',
        'TableCell',
        'TableRow',
        'SortableHeader',
        'TableHead',
        'Table',
        'DataGrid',
        'ListItem',
        'List',
        'TreeItem',
        'TreeView',
        'Calendar',
        'EmptyState',
        'ErrorState',
        'Toolbar',
        'KeyValueList',
        'DescriptionList',
        'TimelineItem',
        'Timeline',
        'Sparkline',
        'StatCard',
        'Legend',
        'BarChart',
        'LineChart',
        'PieChart',
    ],
];

/** Fixed parts of composite components, on top of the random ones. */
const uiParts = {
    Text: ['Box'],
    Heading: ['Text'],
    Link: ['Text'],
    Button: ['Spinner', 'Icon'],
    IconButton: ['Icon', 'VisuallyHidden'],
    ButtonGroup: ['Button'],
    PasswordInput: ['TextInput', 'IconButton'],
    SearchField: ['TextInput', 'Icon'],
    RadioGroup: ['Radio'],
    Popover: ['Portal', 'FocusTrap'],
    Combobox: ['Popover', 'TextInput'],
    MultiSelect: ['Combobox', 'Chip'],
    DateRangePicker: ['DatePicker'],
    FormField: ['Label', 'FieldError', 'HelpText'],
    AvatarGroup: ['Avatar'],
    Tooltip: ['Popover'],
    CopyButton: ['IconButton', 'Tooltip'],
    Card: ['CardHeader', 'CardBody', 'CardFooter'],
    Modal: ['ModalHeader', 'ModalFooter', 'Portal', 'FocusTrap'],
    Drawer: ['Portal', 'IconButton'],
    ConfirmDialog: ['Modal', 'Button'],
    ToastRegion: ['Toast', 'Portal'],
    Menu: ['MenuItem'],
    DropdownMenu: ['Menu', 'Popover', 'Button'],
    ContextMenu: ['Menu', 'Portal'],
    Tabs: ['Tab', 'TabPanel'],
    Accordion: ['AccordionItem'],
    Stepper: ['Step'],
    TableRow: ['TableCell'],
    TableHead: ['SortableHeader'],
    Table: ['TableHead', 'TableRow', 'Skeleton'],
    DataGrid: ['Table', 'Pagination', 'Checkbox'],
    List: ['ListItem'],
    TreeView: ['TreeItem'],
    Timeline: ['TimelineItem'],
    StatCard: ['Card', 'Sparkline'],
    BarChart: ['Legend'],
    LineChart: ['Legend'],
    PieChart: ['Legend'],
};

/** The design system as features use it: the most used first. */
const uiByUse = [
    'Button',
    'Icon',
    'Text',
    'Stack',
    'Card',
    'Badge',
    'IconButton',
    'Tooltip',
    'Heading',
    'Inline',
    'Spinner',
    'Modal',
    'DropdownMenu',
    'Table',
    'TableRow',
    'TableCell',
    'TextInput',
    'Select',
    'Checkbox',
    'FormField',
    'Avatar',
    'Tag',
    'EmptyState',
    'Alert',
    'Tabs',
    'Pagination',
    'Skeleton',
    'Divider',
    'Link',
    'Menu',
    'Switch',
    'DatePicker',
    'Toolbar',
    'KeyValueList',
    'StatCard',
];

/** Components wrapped around a text, e.g. `<Button>Save</Button>`. */
const textComponents = new Set([
    'Button',
    'Text',
    'Heading',
    'Badge',
    'Tag',
    'Chip',
    'Link',
    'Label',
    'HelpText',
    'FieldError',
    'Alert',
    'Banner',
    'CardBody',
    'Kbd',
    'Code',
    'Tooltip',
    'MenuItem',
    'Tab',
    'ListItem',
    'Toast',
    'Toggle',
]);

/** Layout components and the layout components they render. */
const layoutParts = {
    SidebarLink: [],
    SidebarSection: ['SidebarLink'],
    WorkspaceSwitcher: [],
    Sidebar: ['SidebarSection', 'WorkspaceSwitcher'],
    SearchResultItem: [],
    SearchResults: ['SearchResultItem'],
    GlobalSearch: ['SearchResults'],
    UserMenu: [],
    NotificationBell: [],
    ThemeToggle: [],
    LanguageSwitcher: [],
    KeyboardShortcuts: [],
    HelpMenu: ['KeyboardShortcuts'],
    TopBar: ['GlobalSearch', 'UserMenu', 'NotificationBell', 'ThemeToggle', 'HelpMenu'],
    CommandItem: [],
    CommandPalette: ['CommandItem'],
    MobileNav: ['SidebarLink'],
    PageBreadcrumbs: [],
    PageHeader: ['PageBreadcrumbs'],
    PageContent: [],
    PageFooter: ['LanguageSwitcher'],
    ResizablePanel: [],
    SplitView: ['ResizablePanel'],
    AppShell: ['Sidebar', 'TopBar', 'MobileNav', 'CommandPalette', 'PageFooter'],
};

/** Layout components that wrap their children. */
const wrappers = new Set(['AppShell', 'PageContent', 'SplitView', 'ResizablePanel', 'Providers']);

/** Shared components; parts come before the components made of them. */
const sharedNames = [
    'UserAvatar',
    'UserName',
    'MoneyAmount',
    'DateLabel',
    'RelativeTime',
    'StatusBadge',
    'PriorityBadge',
    'EntityLink',
    'CopyableId',
    'TagList',
    'PhoneNumber',
    'EmailLink',
    'TrendIndicator',
    'LastUpdated',
    'SyncStatus',
    'HelpTooltip',
    'PageTitle',
    'EmptySearch',
    'LoadingOverlay',
    'ErrorBoundaryFallback',
    'PermissionGate',
    'FeatureFlag',
    'UserPicker',
    'TeamPicker',
    'CurrencySelect',
    'CountrySelect',
    'DateRangeFilter',
    'EntityPicker',
    'AddressBlock',
    'AddressForm',
    'TagEditor',
    'CommentItem',
    'CommentList',
    'CommentBox',
    'AttachmentList',
    'FileDropzone',
    'FilePreview',
    'ImageGallery',
    'RichTextEditor',
    'MarkdownView',
    'CodeBlock',
    'JsonViewer',
    'ExportButton',
    'ImportStepUpload',
    'ImportStepMapping',
    'ImportStepReview',
    'ImportWizard',
    'ColumnPicker',
    'FilterChip',
    'SavedFilters',
    'SortMenu',
    'FilterBar',
    'SelectionCheckbox',
    'BulkActionBar',
    'InfiniteList',
    'VirtualTable',
    'ActivityItem',
    'ActivityFeed',
    'AuditTrail',
    'ChangeDiff',
    'NoteEditor',
    'NotesPanel',
    'WatchButton',
    'ShareDialog',
    'InviteDialog',
    'ConfirmDelete',
    'KpiTile',
    'WidgetFrame',
    'ChartCard',
    'DashboardGrid',
    'PrintButton',
    'QrCode',
    'Barcode',
    'MapView',
    'Geocoder',
    'SignaturePad',
    'Countdown',
    'TourStep',
    'OnboardingTour',
];

const sharedParts = {
    UserPicker: ['UserAvatar', 'UserName'],
    TeamPicker: ['UserAvatar'],
    EntityPicker: ['EntityLink'],
    AddressForm: ['CountrySelect'],
    TagEditor: ['TagList'],
    CommentItem: ['UserAvatar', 'RelativeTime', 'MarkdownView'],
    CommentList: ['CommentItem'],
    CommentBox: ['RichTextEditor', 'UserAvatar'],
    AttachmentList: ['FilePreview'],
    ImportWizard: ['ImportStepUpload', 'ImportStepMapping', 'ImportStepReview'],
    ImportStepUpload: ['FileDropzone'],
    FilterBar: ['FilterChip', 'SavedFilters', 'SortMenu', 'DateRangeFilter'],
    BulkActionBar: ['SelectionCheckbox'],
    VirtualTable: ['InfiniteList', 'ColumnPicker'],
    ActivityItem: ['UserAvatar', 'RelativeTime'],
    ActivityFeed: ['ActivityItem'],
    AuditTrail: ['ActivityFeed', 'ChangeDiff'],
    NotesPanel: ['NoteEditor'],
    NoteEditor: ['RichTextEditor'],
    ShareDialog: ['UserPicker', 'CopyableId'],
    InviteDialog: ['TeamPicker'],
    KpiTile: ['TrendIndicator'],
    ChartCard: ['WidgetFrame', 'LastUpdated'],
    DashboardGrid: ['WidgetFrame', 'KpiTile'],
    OnboardingTour: ['TourStep'],
};

/** Shared components that show a list (`items`). */
const sharedLists = new Set([
    'TagList',
    'CommentList',
    'AttachmentList',
    'ImageGallery',
    'InfiniteList',
    'VirtualTable',
    'ActivityFeed',
    'AuditTrail',
]);

/**
 * Features: folder, entity and the features whose components they use. `legacy` features are
 * older code: JavaScript with class components and Redux, like many grown apps; `jsx` features are
 * function components without types.
 */
const allFeatures = [
    ['dashboard', 'Widget', 'tsx', ['orders', 'analytics', 'notifications', 'support']],
    ['orders', 'Order', 'tsx', ['customers', 'products', 'shipping', 'payments', 'invoices']],
    ['products', 'Product', 'tsx', ['catalog', 'inventory', 'pricing', 'reviews']],
    ['customers', 'Customer', 'tsx', ['orders', 'support', 'subscriptions', 'messaging']],
    ['inventory', 'StockItem', 'tsx', ['products', 'warehouses', 'suppliers']],
    ['warehouses', 'Warehouse', 'tsx', ['inventory', 'shipping']],
    ['shipping', 'Shipment', 'tsx', ['orders', 'warehouses', 'returns']],
    ['returns', 'ReturnRequest', 'tsx', ['orders', 'shipping', 'payments']],
    ['invoices', 'Invoice', 'tsx', ['orders', 'customers', 'payments']],
    ['payments', 'Payment', 'tsx', ['invoices', 'customers', 'subscriptions']],
    ['subscriptions', 'Subscription', 'tsx', ['customers', 'pricing', 'payments']],
    ['pricing', 'PriceList', 'tsx', ['products', 'promotions']],
    ['promotions', 'Promotion', 'tsx', ['products', 'pricing', 'customers']],
    ['catalog', 'Category', 'tsx', ['products']],
    ['suppliers', 'Supplier', 'legacy', ['purchasing', 'inventory']],
    ['purchasing', 'PurchaseOrder', 'legacy', ['suppliers', 'inventory', 'invoices']],
    ['reports', 'Report', 'legacy', ['analytics', 'orders']],
    ['analytics', 'Metric', 'tsx', ['dashboard', 'reports']],
    ['support', 'Ticket', 'tsx', ['customers', 'messaging', 'users']],
    ['messaging', 'Conversation', 'tsx', ['customers', 'users', 'notifications']],
    ['reviews', 'Review', 'tsx', ['products', 'customers']],
    ['users', 'Member', 'tsx', ['teams', 'permissions']],
    ['teams', 'Team', 'tsx', ['users', 'permissions']],
    ['permissions', 'Role', 'tsx', ['users', 'teams']],
    ['settings', 'Setting', 'tsx', ['integrations', 'users']],
    ['integrations', 'Integration', 'tsx', ['settings', 'audit']],
    ['notifications', 'Notification', 'tsx', ['users', 'messaging']],
    ['audit', 'AuditEntry', 'legacy', ['users', 'permissions']],
    ['files', 'Document', 'jsx', ['customers', 'support']],
    ['calendar', 'Appointment', 'jsx', ['users', 'teams', 'customers']],
].map(([key, entity, style, related]) => ({ key, entity, style, related }));

/**
 * The generated projects. `uiMax` is the most design-system components a feature component of
 * each level renders, `sharedChance` the chance per level that it renders shared components.
 */
export const presets = {
    large: {
        name: 'large',
        componentCount: 1500,
        features: allFeatures.map(feature => feature.key),
        uiMax: [3, 3, 3, 2],
        sharedChance: [0.7, 0.5, 0.4, 0.2],
    },
    medium: {
        name: 'medium',
        componentCount: 650,
        features: [
            'dashboard',
            'orders',
            'products',
            'customers',
            'inventory',
            'shipping',
            'invoices',
            'payments',
            'suppliers',
            'purchasing',
            'users',
            'files',
        ],
        uiMax: [2, 2, 2, 1],
        sharedChance: [0.5, 0.3, 0.2, 0.1],
    },
};

/** Fresh copies of the features of a preset; related features outside the preset are dropped. */
const featuresOf = preset => {
    const keys = new Set(preset.features);
    return allFeatures
        .filter(feature => keys.has(feature.key))
        .map(feature => ({ ...feature, related: feature.related.filter(key => keys.has(key)) }));
};

/** Roles of feature components: `level:folder:name:kind`, `*` stands for the entity. */
const roleSpecs = [
    '0:pages:*ListPage:page',
    '0:pages:*DetailPage:page',
    '0:pages:*EditPage:page',
    '0:pages:Create*Page:page',
    '1:components:*Table:list',
    '1:components:*Filters:form',
    '1:components:*Toolbar:bar',
    '1:components:*DetailHeader:item',
    '1:components:*Tabs:bar',
    '1:forms:*Form:form',
    '1:components:*Sidebar:item',
    '1:components:*Timeline:list',
    '1:components:*Overview:item',
    '1:components:*ActivityPanel:list',
    '1:components:*BulkActions:bar',
    '1:components:*Stats:item',
    '2:components:*Row:item',
    '2:components:*Card:item',
    '2:components:*Summary:item',
    '2:forms:*GeneralFields:form',
    '2:forms:*AdvancedFields:form',
    '2:dialogs:Delete*Dialog:dialog',
    '2:dialogs:Archive*Dialog:dialog',
    '2:dialogs:*ExportDialog:dialog',
    '2:dialogs:*ImportDialog:dialog',
    '2:components:*Notes:list',
    '2:components:*Attachments:list',
    '2:components:*History:list',
    '2:components:*Comments:list',
    '2:components:*Assignee:item',
    '2:components:*Tags:list',
    '2:components:*Preview:item',
    '2:dialogs:*QuickView:dialog',
    '2:components:*ChartPanel:item',
    '2:components:*EmptyState:plain',
    '2:components:*MetaList:item',
    '3:components:*StatusBadge:plain',
    '3:components:*PriorityIcon:plain',
    '3:components:*Link:plain',
    '3:components:*Avatar:plain',
    '3:components/cells:*IdCell:cell',
    '3:components/cells:*DateCell:cell',
    '3:components/cells:*AmountCell:cell',
    '3:components/cells:*OwnerCell:cell',
    '3:components:*ActionsMenu:bar',
    '3:components:*TagChip:plain',
    '3:components:*CommentItem:item',
    '3:components:*HistoryItem:item',
    '3:components:*AttachmentItem:item',
    '3:components:*NoteItem:item',
    '3:components:*Tooltip:plain',
    '3:components:*SkeletonRow:plain',
    '3:forms:*Picker:form',
    '3:forms:*SearchInput:form',
    '3:components:*SortSelect:form',
    '3:components:*ColumnToggle:bar',
].map(spec => {
    const [level, folder, name, kind] = spec.split(':');
    return { level: Number(level), folder, name, kind };
});

/** Feature components other features use. */
const sharedRoles = ['Card', 'Link', 'StatusBadge', 'Avatar', 'Picker', 'Preview', 'QuickView'];

const words = [
    'Save',
    'Cancel',
    'Edit',
    'Delete',
    'Archive',
    'Export',
    'Import',
    'Refresh',
    'Details',
    'Assign',
    'Share',
    'Duplicate',
    'Approve',
    'Reject',
    'Send',
    'Download',
    'Print',
    'Filter',
    'Apply',
    'Clear',
];

// ---------------------------------------------------------------------------------------------
// Inner functions. `@name` in `use` and in bodies is a reference to another member: `name` in a
// function component, `this.name` in a class component.

const fn = (name, params, body, extra = {}) => ({ name, params, body, ...extra });

const templates = [
    fn('handleOpen', ['', ''], ['setOpen(true);'], {
        needs: ['open'],
        cls: ['this.setState({ open: true });'],
        use: '<button type="button" onClick={@handleOpen}>Open</button>',
    }),
    fn('handleClose', ['', ''], ['setOpen(false);'], {
        needs: ['open'],
        cls: ['this.setState({ open: false });'],
    }),
    fn('handleToggle', ['', ''], ['setExpanded(current => !current);'], {
        needs: ['expanded'],
        cls: ['this.setState(state => ({ expanded: !state.expanded }));'],
        use: '<button type="button" aria-expanded={expanded} onClick={@handleToggle}>More</button>',
    }),
    fn('handleSearch', ['value: string', 'value'], ['setQuery(value.trim());', 'setPage(0);'], {
        needs: ['query', 'page'],
        cls: ['this.setState({ query: value.trim(), page: 0 });'],
        use: '<input type="search" value={query} onChange={event => @handleSearch(event.target.value)} />',
    }),
    fn(
        'handleSort',
        ['key: string', 'key'],
        ["setSort(current => (current === key ? '-' + key : key));"],
        {
            needs: ['sort'],
            cls: ["this.setState(state => ({ sort: state.sort === key ? '-' + key : key }));"],
            use: '<button type="button" onClick={() => @handleSort(\'name\')}>Sort: {sort}</button>',
        }
    ),
    fn('handleNextPage', ['', ''], ['setPage(current => current + 1);'], {
        needs: ['page'],
        cls: ['this.setState(state => ({ page: state.page + 1 }));'],
        use: '<button type="button" onClick={@handleNextPage}>Next</button>',
    }),
    fn('handlePreviousPage', ['', ''], ['setPage(current => Math.max(0, current - 1));'], {
        needs: ['page'],
        cls: ['this.setState(state => ({ page: Math.max(0, state.page - 1) }));'],
        use: '<button type="button" disabled={page === 0} onClick={@handlePreviousPage}>Back</button>',
    }),
    fn('handleReset', ['', ''], ["setQuery('');", 'setPage(0);'], {
        needs: ['query', 'page'],
        cls: ["this.setState({ query: '', page: 0 });"],
        use: '<button type="button" onClick={@handleReset}>Reset</button>',
    }),
    fn('handleSelect', ['id: string', 'id'], ['setSelected(id);'], {
        needs: ['selected'],
        cls: ['this.setState({ selected: id });'],
        use: '<button type="button" onClick={() => @handleSelect(\'first\')}>Select</button>',
    }),
    fn(
        'handleDraftChange',
        ['event: ChangeEvent<HTMLInputElement>', 'event'],
        ['setDraft(event.target.value);'],
        {
            needs: ['draft'],
            types: ['ChangeEvent'],
            cls: ['this.setState({ draft: event.target.value });'],
            use: '<input value={draft} onChange={@handleDraftChange} />',
        }
    ),
    fn(
        'handleSubmit',
        ['event: FormEvent', 'event'],
        [
            'event.preventDefault();',
            'if (draft.trim().length === 0) {',
            '  return;',
            '}',
            "setDraft('');",
        ],
        {
            needs: ['draft'],
            types: ['FormEvent'],
            cls: [
                'event.preventDefault();',
                'if (this.state.draft.trim().length === 0) {',
                '  return;',
                '}',
                "this.setState({ draft: '' });",
            ],
            use: '<button type="submit" onClick={@handleSubmit}>Save</button>',
        }
    ),
    fn('handleRetry', ['', ''], ['setAttempts(current => current + 1);'], {
        needs: ['attempts'],
        cls: ['this.setState(state => ({ attempts: state.attempts + 1 }));'],
        use: '<button type="button" onClick={@handleRetry}>Retry ({attempts})</button>',
    }),
    fn('handleCollapseAll', ['', ''], ['setExpanded(false);'], {
        needs: ['expanded'],
        cls: ['this.setState({ expanded: false });'],
    }),
    fn(
        'buildQuery',
        ['', ''],
        [
            'const params = new URLSearchParams();',
            'if (query) {',
            "  params.set('q', query);",
            '}',
            "params.set('page', String(page));",
            "params.set('sort', sort);",
            'return params.toString();',
        ],
        {
            needs: ['query', 'page', 'sort'],
            cls: [
                'const params = new URLSearchParams();',
                'if (this.state.query) {',
                "  params.set('q', this.state.query);",
                '}',
                "params.set('page', String(this.state.page));",
                "params.set('sort', this.state.sort);",
                'return params.toString();',
            ],
        }
    ),
    fn(
        'matchesQuery',
        ['text: string', 'text'],
        ['return text.toLowerCase().includes(query.toLowerCase());'],
        {
            needs: ['query'],
            cls: ['return text.toLowerCase().includes(this.state.query.toLowerCase());'],
        }
    ),
    fn(
        'formatDate',
        ['value: string', 'value'],
        [
            'const date = new Date(value);',
            'if (Number.isNaN(date.getTime())) {',
            "  return '–';",
            '}',
            'return date.toLocaleDateString();',
        ],
        { use: "<time>{@formatDate('2024-03-01')}</time>" }
    ),
    fn(
        'formatCount',
        ['count: number', 'count'],
        [
            'if (count === 0) {',
            "  return 'none';",
            '}',
            "return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);",
        ],
        { use: '<span className="count">{@formatCount(1250)}</span>' }
    ),
    fn(
        'formatAmount',
        ['cents: number', 'cents'],
        ['const value = cents / 100;', "return value.toFixed(2) + ' EUR';"],
        {
            use: '<strong>{@formatAmount(129900)}</strong>',
        }
    ),
    fn(
        'formatPercent',
        ['ratio: number', 'ratio'],
        ["return Math.round(ratio * 1000) / 10 + ' %';"]
    ),
    fn('isOverdue', ['dueAt: string', 'dueAt'], ['return new Date(dueAt).getTime() < Date.now();']),
    fn(
        'computeTotal',
        ['values: number[]', 'values'],
        [
            'let total = 0;',
            'for (const value of values) {',
            '  total += value;',
            '}',
            'return total;',
        ]
    ),
    fn(
        'summarize',
        ['values: number[]', 'values'],
        [
            'if (values.length === 0) {',
            '  return { min: 0, max: 0, mean: 0 };',
            '}',
            'const sum = values.reduce((total, value) => total + value, 0);',
            'return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };',
        ]
    ),
    fn(
        'groupByStatus',
        ['list: { status?: string }[]', 'list'],
        [
            '@@groups',
            'for (const entry of list) {',
            "  const key = entry.status || 'unknown';",
            '  groups[key] = groups[key] || [];',
            '  groups[key].push(entry);',
            '}',
            'return groups;',
        ],
        {
            ts: 'const groups: Record<string, { status?: string }[]> = {};',
            js: 'const groups = {};',
        }
    ),
    fn(
        'parseFilters',
        ['search: string', 'search'],
        [
            '@@filters',
            "for (const part of search.split('&')) {",
            "  const [key, value] = part.split('=');",
            '  if (key && value) {',
            '    filters[key] = decodeURIComponent(value);',
            '  }',
            '}',
            'return filters;',
        ],
        { ts: 'const filters: Record<string, string> = {};', js: 'const filters = {};' }
    ),
    fn(
        'validate',
        ['values: { name?: string }', 'values'],
        [
            '@@errors',
            'if (!values.name) {',
            "  errors.push('name.required');",
            '}',
            'if (values.name && values.name.length > 120) {',
            "  errors.push('name.tooLong');",
            '}',
            'return errors;',
        ],
        { ts: 'const errors: string[] = [];', js: 'const errors = [];' }
    ),
    fn(
        'pickColor',
        ['status: string', 'status'],
        [
            'switch (status) {',
            "  case 'open':",
            "    return 'blue';",
            "  case 'done':",
            "    return 'green';",
            "  case 'failed':",
            "    return 'red';",
            '  default:',
            "    return 'gray';",
            '}',
        ],
        { use: "<span className={'dot dot-' + @pickColor('open')} />" }
    ),
    fn('canEdit', ['role: string', 'role'], ["return role === 'admin' || role === 'owner';"]),
    fn(
        'exportCsv',
        ['rows: string[][]', 'rows'],
        [
            "const csv = rows.map(row => row.join(';')).join('\\n');",
            "return new Blob([csv], { type: 'text/csv' });",
        ]
    ),
    fn('renderEmpty', ['', ''], ['return <p className="empty">Nothing here yet.</p>;'], {
        use: '{@renderEmpty()}',
    }),
    fn(
        'renderCount',
        ['count: number', 'count'],
        ['return <span className="badge">{count}</span>;'],
        {
            use: '{@renderCount(3)}',
        }
    ),
];

const templateByName = new Map(templates.map(template => [template.name, template]));

const stateDefaults = {
    open: ['false'],
    expanded: ['false'],
    query: ["''"],
    page: ['0'],
    sort: ["'name'"],
    selected: ['null', 'string | null'],
    draft: ["''"],
    attempts: ['0'],
};

const setterOf = state => `set${state[0].toUpperCase()}${state.slice(1)}`;

/** Props of a component by its kind. */
const propsByKind = {
    page: [],
    list: ['items', 'onSelect', 'loading'],
    item: ['item', 'onSelect', 'compact'],
    form: ['value', 'onChange', 'onSubmit'],
    dialog: ['item', 'onClose', 'onConfirm'],
    bar: ['onAction', 'disabled'],
    cell: ['value'],
    plain: ['label', 'size'],
    ui: ['children', 'variant', 'size'],
    wrapper: ['children'],
    widget: ['title', 'compact'],
};

const propType = (prop, entity) => {
    const input = entity === 'Option' ? 'Record<string, string>' : `${entity}Input`;
    return {
        items: `${entity}[]`,
        item: entity,
        onSelect: '(id: string) => void',
        loading: 'boolean',
        compact: 'boolean',
        value: 'string',
        onChange: '(value: string) => void',
        onSubmit: `(values: ${input}) => void`,
        onClose: '() => void',
        onConfirm: '(id: string) => void',
        onAction: '(action: string) => void',
        disabled: 'boolean',
        label: 'string',
        size: "'small' | 'medium' | 'large'",
        children: 'ReactNode',
        variant: "'primary' | 'secondary' | 'ghost'",
        title: 'string',
    }[prop];
};

const requiredProps = new Set(['items', 'item', 'value']);

// ---------------------------------------------------------------------------------------------
// Model: components with their files and dependencies.

const extensionOf = path => path.slice(path.lastIndexOf('.') + 1);

const plural = name => {
    if (name.endsWith('y')) {
        return `${name.slice(0, -1)}ies`;
    }
    return name.endsWith('s') ? `${name}es` : `${name}s`;
};

const humanize = name => {
    const spaced = name.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
    return spaced[0].toUpperCase() + spaced.slice(1);
};

const kebab = name => name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();

const createModel = () => {
    const components = [];
    const byName = new Map();
    const add = (name, file, fields) => {
        if (byName.has(name)) {
            throw new Error(`Component name used twice: ${name}`);
        }
        const component = {
            name,
            file,
            lang: extensionOf(file),
            kind: 'function',
            exportDefault: false,
            local: false,
            deps: [],
            role: 'widget',
            size: 'medium',
            entity: 'Option',
            ...fields,
        };
        components.push(component);
        byName.set(name, component);
        return component;
    };
    const link = (component, names) => {
        for (const name of names) {
            const dep = byName.get(name);
            if (dep && dep !== component && !component.deps.includes(dep)) {
                component.deps.push(dep);
            }
        }
    };
    return { components, byName, add, link };
};

const sizeOf = (rnd, weights = [0.35, 0.45, 0.17]) => {
    const roll = rnd.next();
    if (roll < weights[0]) {
        return 'small';
    }
    if (roll < weights[0] + weights[1]) {
        return 'medium';
    }
    return roll < weights[0] + weights[1] + weights[2] ? 'large' : 'huge';
};

const forwardRefUi = new Set([
    'Button',
    'IconButton',
    'TextInput',
    'TextArea',
    'NumberInput',
    'PasswordInput',
    'SearchField',
    'Checkbox',
    'Radio',
    'Switch',
    'Select',
]);

const addUi = (model, rnd) => {
    uiLevels.forEach((names, level) => {
        const lower = uiLevels.slice(0, level).flat();
        for (const name of names) {
            const kind = forwardRefUi.has(name)
                ? 'forwardRef'
                : rnd.pick(['function', 'function', 'memo', 'arrow']);
            const component = model.add(name, `src/ui/${name}/${name}.tsx`, {
                kind,
                role: 'ui',
                size: level < 2 ? 'small' : sizeOf(rnd, [0.4, 0.45, 0.15]),
            });
            component.planned = [
                ...(uiParts[name] ?? []),
                ...(level > 0 ? rnd.skewed(lower, rnd.int(0, 2)) : []),
            ];
        }
    });
};

const addLayout = (model, rnd) => {
    for (const [name, parts] of Object.entries(layoutParts)) {
        const component = model.add(name, `src/layout/${name}.tsx`, {
            kind: rnd.pick(['function', 'arrow']),
            role: wrappers.has(name) ? 'wrapper' : 'widget',
        });
        component.planned = [...parts, ...rnd.skewed(uiByUse, rnd.int(1, 4))];
    }
};

const addShared = (model, rnd) => {
    sharedNames.forEach((name, index) => {
        const component = model.add(name, `src/shared/components/${name}.tsx`, {
            kind: rnd.pick(['function', 'arrow', 'memo']),
            role: sharedLists.has(name) ? 'list' : 'widget',
            size: sizeOf(rnd),
        });
        const earlier = rnd.chance(0.4)
            ? rnd.skewed(sharedNames.slice(0, index), rnd.int(1, 2))
            : [];
        component.planned = [
            ...(sharedParts[name] ?? []),
            ...earlier,
            ...rnd.skewed(uiByUse, rnd.int(1, 4)),
        ];
    });
    const basePage = model.add('BasePage', 'src/shared/base/BasePage.js', {
        kind: 'class',
        exportDefault: true,
        role: 'basePage',
    });
    basePage.planned = ['PageHeader', 'Spinner', 'ErrorState'];
    const baseDialog = model.add('BaseDialog', 'src/shared/base/BaseDialog.js', {
        kind: 'class',
        exportDefault: true,
        role: 'baseDialog',
    });
    baseDialog.planned = ['Modal', 'ModalHeader', 'ModalFooter', 'Button'];
};

const appParts = {
    Providers: ['ToastRegion', 'OnboardingTour'],
    RequireAuth: ['Spinner'],
    LoginPage: [
        'Card',
        'Heading',
        'TextInput',
        'PasswordInput',
        'Checkbox',
        'Button',
        'Alert',
        'Link',
    ],
    NotFoundPage: ['EmptyState', 'Button', 'Heading'],
};

const addApp = model => {
    for (const [name, parts] of Object.entries(appParts)) {
        const component = model.add(name, `src/app/${name}.tsx`, {
            role: wrappers.has(name) || name === 'RequireAuth' ? 'wrapper' : 'widget',
        });
        component.planned = parts;
    }
    model.add('ErrorBoundary', 'src/app/ErrorBoundary.tsx', { kind: 'manual' }).planned = [
        'ErrorBoundaryFallback',
    ];
    model.add('AppRoutes', 'src/app/AppRoutes.tsx', { kind: 'manual' }).planned = [
        'LoadingOverlay',
        'NotFoundPage',
    ];
    model.add('App', 'src/App.tsx', { kind: 'manual' }).planned = [
        'ErrorBoundary',
        'Providers',
        'RequireAuth',
        'LoginPage',
        'AppShell',
        'AppRoutes',
    ];
};

/** How many components each feature gets: together exactly what is left of the preset's count. */
const featureSizes = (rnd, total, features) => {
    const weights = features.map(() => 0.6 + rnd.next() * 0.8);
    const sum = weights.reduce((a, b) => a + b, 0);
    const sizes = weights.map(weight =>
        Math.max(24, Math.min(roleSpecs.length, Math.floor((weight / sum) * total)))
    );
    for (
        let index = 0;
        sizes.reduce((a, b) => a + b, 0) < total;
        index = (index + 1) % sizes.length
    ) {
        if (sizes[index] < roleSpecs.length) {
            sizes[index] += 1;
        }
    }
    for (
        let index = 0;
        sizes.reduce((a, b) => a + b, 0) > total;
        index = (index + 1) % sizes.length
    ) {
        if (sizes[index] > 24) {
            sizes[index] -= 1;
        }
    }
    return sizes;
};

/** Roles a feature has: two to four pages, the rest spread over the levels. */
const chooseRoles = (rnd, size, isFree) => {
    const free = roleSpecs.filter(isFree);
    const pages = free.filter(role => role.level === 0);
    const chosen = [...pages.slice(0, 2), ...rnd.sample(pages.slice(2), rnd.int(0, 2))];
    const rest = size - chosen.length;
    const shares = [0, 0.26, 0.36];
    for (const level of [1, 2]) {
        const count = Math.round(rest * shares[level]);
        chosen.push(
            ...rnd.sample(
                free.filter(role => role.level === level),
                count
            )
        );
    }
    const remaining = free.filter(role => !chosen.includes(role));
    chosen.push(
        ...rnd.sample(
            remaining.filter(role => role.level === 3),
            size - chosen.length
        )
    );
    chosen.push(
        ...rnd.sample(
            remaining.filter(role => role.level !== 3 && !chosen.includes(role)),
            size - chosen.length
        )
    );
    return chosen;
};

const featureKind = (rnd, feature, role) => {
    if (feature.style === 'legacy') {
        const classShare = [1, 0.6, 0.4, 0.1][role.level];
        return rnd.chance(classShare) ? 'class' : rnd.pick(['arrow', 'function']);
    }
    if (role.level === 0) {
        return 'function';
    }
    if (role.level === 3 && rnd.chance(0.25)) {
        return 'memo';
    }
    return rnd.pick(['function', 'arrow']);
};

const addFeature = (model, rnd, feature, size) => {
    const extension = feature.style === 'legacy' ? 'js' : feature.style;
    const nameOf = role => role.name.replace('*', feature.entity);
    const roles = chooseRoles(rnd, size, role => !model.byName.has(nameOf(role)));
    feature.levels = [[], [], [], []];
    for (const role of roles) {
        const name = nameOf(role);
        const kind = featureKind(rnd, feature, role);
        const component = model.add(
            name,
            `src/features/${feature.key}/${role.folder}/${name}.${extension}`,
            {
                kind,
                role: role.kind,
                level: role.level,
                feature,
                entity: feature.entity,
                exportDefault: feature.style === 'legacy' || role.level === 0,
                connected: feature.style === 'legacy' && role.level === 0,
                size:
                    role.level === 0 ? rnd.pick(['medium', 'large', 'large', 'huge']) : sizeOf(rnd),
                sharedRole: sharedRoles.some(suffix => name.endsWith(suffix)),
            }
        );
        feature.levels[role.level].push(component);
    }
};

const pickFrom = (rnd, list, min, max) => rnd.sample(list, rnd.int(min, max));

/** Components of the same feature that a component renders, by level. */
const ownDeps = (rnd, component) => {
    const { levels } = component.feature;
    const deps = [];
    const level = component.level;
    if (level === 0) {
        deps.push(...pickFrom(rnd, levels[1], 2, 5), ...pickFrom(rnd, levels[2], 0, 2));
        if (component.kind !== 'class') {
            deps.push(
                ...['PageHeader', 'PageContent', 'PageBreadcrumbs'].filter(() => rnd.chance(0.6))
            );
        }
    } else if (level === 1) {
        deps.push(...pickFrom(rnd, levels[2], 1, 4), ...pickFrom(rnd, levels[3], 0, 2));
    } else if (level === 2) {
        deps.push(...pickFrom(rnd, levels[3], 1, 3));
    } else {
        const index = levels[3].indexOf(component);
        if (rnd.chance(0.35)) {
            deps.push(...pickFrom(rnd, levels[3].slice(index + 1), 1, 1));
        }
        // Recursion over levels, e.g. a comment item that shows its replies: cycles in the graph.
        if (rnd.chance(0.03)) {
            deps.push(...pickFrom(rnd, [...levels[1], ...levels[2]], 1, 1));
        }
    }
    return deps;
};

/** Dependencies of a feature component, by level. */
const featureDeps = (rnd, component, features, preset) => {
    const { related } = component.feature;
    const level = component.level;
    const deps = ownDeps(rnd, component);
    const uiCount = preset.uiMax.map(max => rnd.int(1, max))[level];
    deps.push(...rnd.skewed(uiByUse, uiCount));
    if (rnd.chance(preset.sharedChance[level])) {
        deps.push(...rnd.skewed(sharedNames, rnd.int(1, 2)));
    }
    if (level > 0 && related.length > 0 && rnd.chance([0, 0.14, 0.12, 0.05][level])) {
        const relatedKey = rnd.pick(related);
        const other = features.find(feature => feature.key === relatedKey);
        const offered = [...other.levels[2], ...other.levels[3]].filter(
            candidate => candidate.sharedRole
        );
        deps.push(...pickFrom(rnd, offered, 1, 1));
    }
    if (component.kind === 'class' && level === 0 && rnd.chance(0.6)) {
        component.base = 'BasePage';
    } else if (component.kind === 'class' && component.role === 'dialog' && rnd.chance(0.5)) {
        component.base = 'BaseDialog';
    }
    return deps;
};

/**
 * Small leaf components that only one component of the same feature uses move into the file of
 * that component, unexported, as in most real code bases.
 */
const colocate = (rnd, model) => {
    const users = new Map();
    for (const component of model.components) {
        for (const dep of component.deps) {
            users.set(dep, [...(users.get(dep) ?? []), component]);
        }
    }
    for (const component of model.components) {
        const [host, ...others] = users.get(component) ?? [];
        const fits =
            component.level === 3 &&
            component.feature.style !== 'legacy' &&
            component.kind !== 'memo' &&
            others.length === 0 &&
            host?.feature === component.feature &&
            host.level < 3 &&
            component.deps.every(dep => dep.feature !== component.feature);
        if (fits && rnd.chance(0.3)) {
            component.local = true;
            component.exportDefault = false;
            component.file = host.file;
        }
    }
};

export const buildModel = preset => {
    const rnd = createRandom(seed);
    const model = createModel();
    const features = featuresOf(preset);
    addUi(model, rnd);
    addLayout(model, rnd);
    addShared(model, rnd);
    addApp(model);
    const sizes = featureSizes(rnd, preset.componentCount - model.components.length, features);
    features.forEach((feature, index) => {
        addFeature(model, rnd, feature, sizes[index]);
    });
    for (const component of model.components) {
        if (component.feature) {
            component.planned = featureDeps(rnd, component, features, preset).map(
                dep => dep.name ?? dep
            );
        }
        model.link(component, component.planned);
        if (component.base) {
            component.base = model.byName.get(component.base);
        }
    }
    const pages = features.flatMap(feature => feature.levels[0]);
    model.link(
        model.byName.get('AppRoutes'),
        pages.map(page => page.name)
    );
    colocate(rnd, model);
    return { model, rnd, pages, features };
};

// ---------------------------------------------------------------------------------------------
// Code of one component: first a plan (members, state, markup), then function or class syntax.

const fnCount = (rnd, size) =>
    ({ small: rnd.int(0, 1), medium: rnd.int(1, 3), large: rnd.int(4, 7), huge: rnd.int(10, 16) })[
        size
    ];

const propsFor = component => {
    if (component.role === 'page') {
        return component.kind === 'class' ? ['items', 'loading', 'error'] : [];
    }
    return propsByKind[component.role] ?? [];
};

const createPlan = (component, rnd) => {
    const plan = {
        props: propsFor(component),
        fns: [],
        needs: new Set(),
        markup: [],
        wrapper: undefined,
    };
    plan.hasItems = plan.props.includes('items') || component.role === 'page';
    for (const template of rnd.sample(templates, fnCount(rnd, component.size))) {
        addFn(plan, template);
    }
    return plan;
};

const addFn = (plan, template) => {
    if (!plan.fns.includes(template)) {
        plan.fns.push(template);
        for (const need of template.needs ?? []) {
            plan.needs.add(need);
        }
    }
};

const itemAttr = plan => {
    if (plan.props.includes('item')) {
        return ' item={item}';
    }
    return plan.hasItems ? ' item={items[0]}' : '';
};

const listAttr = plan => {
    if (plan.hasItems) {
        return ' items={items}';
    }
    return plan.props.includes('item') ? ' items={[item]}' : ' items={[]}';
};

/** Markup that renders a dependency. */
const usageOf = (dep, plan, rnd) => {
    const tag = dep.name;
    if ((dep.role === 'item' || dep.role === 'cell') && plan.hasItems && rnd.chance(0.7)) {
        const attr = dep.role === 'cell' ? 'value={item.id}' : 'item={item}';
        return ['{items.map(item => (', `  <${tag} key={item.id} ${attr} />`, '))}'];
    }
    if (dep.role === 'dialog') {
        addFn(plan, templateByName.get('handleOpen'));
        addFn(plan, templateByName.get('handleClose'));
        return [`{open && <${tag}${itemAttr(plan)} onClose={@handleClose} />}`];
    }
    if (textComponents.has(tag)) {
        const attr = rnd.pick(['', ' variant="secondary"', ' size="small"']);
        return [`<${tag}${attr}>${rnd.pick(words)}</${tag}>`];
    }
    const attrs = {
        item: () => itemAttr(plan),
        list: () => listAttr(plan),
        cell: () => (plan.props.includes('item') ? ' value={item.id}' : ' value="–"'),
        plain: () => ` label="${humanize(tag)}"`,
        ui: () => rnd.pick(['', ' size="small"', ' variant="ghost"']),
        widget: () => (rnd.chance(0.5) ? ` title="${humanize(tag)}"` : ''),
    };
    return [`<${tag}${attrs[dep.role]?.() ?? ''} />`];
};

const planMarkup = (component, plan, rnd) => {
    // Page header and breadcrumbs above the content.
    const layoutFirst = [...component.deps].sort(
        (a, b) =>
            Number(b.file.startsWith('src/layout/')) - Number(a.file.startsWith('src/layout/'))
    );
    for (const dep of layoutFirst) {
        if (dep.role === 'wrapper' && !plan.wrapper) {
            plan.wrapper = dep.name;
        } else if (dep.role !== 'page') {
            plan.markup.push(usageOf(dep, plan, rnd));
        }
    }
    for (const template of plan.fns) {
        if (template.use && rnd.chance(0.8)) {
            plan.markup.push([template.use]);
        }
    }
    if (component.size === 'huge' || (component.size === 'large' && rnd.chance(0.5))) {
        plan.markup.push(
            detailsList(rnd, component.size === 'huge' ? rnd.int(12, 30) : rnd.int(4, 8))
        );
    }
};

const detailsList = (rnd, rows) => {
    const lines = ['<dl className="details">'];
    for (let row = 0; row < rows; row++) {
        lines.push(
            `  <dt>${rnd.pick(words)} ${row + 1}</dt>`,
            `  <dd>${rnd.pick(words).toLowerCase()}</dd>`
        );
    }
    return [...lines, '</dl>'];
};

const rootTag = {
    page: 'div',
    list: 'section',
    item: 'article',
    form: 'form',
    dialog: 'div role="dialog"',
    bar: 'div role="toolbar"',
    cell: 'span',
    plain: 'span',
};

const markupLines = (component, plan, refPrefix) => {
    const open = rootTag[component.role] ?? 'div';
    const tag = open.split(' ')[0];
    const ref = component.kind === 'forwardRef' ? ' ref={ref}' : '';
    const className = ` className="${kebab(component.name)}"`;
    const inner = plan.markup.flat();
    const children = component.role === 'ui' || component.role === 'wrapper' ? ['{children}'] : [];
    let body = [...inner, ...children];
    if (plan.wrapper) {
        body = [`<${plan.wrapper}>`, ...body.map(line => `  ${line}`), `</${plan.wrapper}>`];
    }
    const lines =
        body.length === 0
            ? [`<${open}${className}${ref}>${humanize(component.name)}</${tag}>`]
            : [`<${open}${className}${ref}>`, ...body.map(line => `  ${line}`), `</${tag}>`];
    return lines.map(line => line.replace(/@(\w+)/g, `${refPrefix}$1`));
};

const indent = (lines, depth = 1) =>
    lines.map(line => (line === '' ? '' : `${'  '.repeat(depth)}${line}`));

const fnBody = (template, ts, refPrefix) =>
    template.body.flatMap(line => {
        if (line.startsWith('@@')) {
            return [ts ? template.ts : template.js];
        }
        return [line.replace(/@(\w+)/g, `${refPrefix}$1`)];
    });

const returnMarkup = lines =>
    lines.length === 1 ? [`return ${lines[0]};`] : ['return (', ...indent(lines), ');'];

const earlyReturn = (component, plan, rnd) => {
    if (component.role === 'page' && component.kind !== 'class') {
        return [
            'if (isLoading) {',
            '  return <p className="loading">Loading…</p>;',
            '}',
            'if (error) {',
            '  return <p role="alert">{error.message}</p>;',
            '}',
            '',
        ];
    }
    if (plan.props.includes('loading')) {
        return ['if (loading) {', '  return null;', '}', ''];
    }
    if (plan.props.includes('item') && rnd.chance(0.4)) {
        return ['if (!item) {', '  return null;', '}', ''];
    }
    return [];
};

const exportPrefix = component => {
    if (component.local) {
        return '';
    }
    if (component.exportDefault) {
        return component.kind === 'function' ? 'export default ' : '';
    }
    return 'export ';
};

const signature = (component, plan, ts) => {
    const props = plan.props.length > 0 ? `{ ${plan.props.join(', ')} }` : '';
    const typed = props && ts ? `${props}: ${component.name}Props` : props;
    const prefix = exportPrefix(component);
    const name = component.name;
    switch (component.kind) {
        case 'arrow':
            return [`${prefix}const ${name} = (${typed}) => {`, '};'];
        case 'memo':
            return [`${prefix}const ${name} = memo(function ${name}(${typed}) {`, '});'];
        case 'forwardRef': {
            const element = component.name.includes('Input') ? 'HTMLInputElement' : 'HTMLElement';
            const generic = ts ? `<${element}, ${name}Props>` : '';
            return [
                `${prefix}const ${name} = forwardRef${generic}((${props || '_props'}, ref) => {`,
                '});',
            ];
        }
        default:
            return [`${prefix}function ${name}(${typed}) {`, '}'];
    }
};

const propsTypeLines = (component, plan) => {
    if (plan.props.length === 0) {
        return [];
    }
    const fields = plan.props.map(prop => {
        const optional = requiredProps.has(prop) ? '' : '?';
        return `  ${prop}${optional}: ${propType(prop, component.entity)};`;
    });
    return [`type ${component.name}Props = {`, ...fields, '};', ''];
};

const stateLines = (plan, ts) =>
    [...plan.needs].map(state => {
        const [initial, type] = stateDefaults[state];
        const generic = ts && type ? `<${type}>` : '';
        return `const [${state}, ${setterOf(state)}] = useState${generic}(${initial});`;
    });

const effectLines = (component, plan, rnd) => {
    if (component.role === 'page' && rnd.chance(0.5)) {
        return [
            'useEffect(() => {',
            `  document.title = '${humanize(component.name)}';`,
            '}, []);',
            '',
        ];
    }
    if (plan.needs.has('query') && plan.needs.has('page') && rnd.chance(0.4)) {
        return [
            'useEffect(() => {',
            '  const timer = window.setTimeout(() => setPage(0), 300);',
            '  return () => window.clearTimeout(timer);',
            '}, [query]);',
            '',
        ];
    }
    return [];
};

const emitFunction = (component, plan, rnd) => {
    const ts = component.lang === 'tsx';
    const [open, close] = signature(component, plan, ts);
    const body = [];
    if (component.role === 'page') {
        const hook = `use${plural(component.entity)}`;
        body.push(`const { data, isLoading, error } = ${hook}();`, 'const items = data ?? [];');
        plan.imports.push({
            from: `src/features/${component.feature.key}/hooks/${hook}`,
            named: hook,
        });
    }
    body.push(...stateLines(plan, ts));
    if (body.length > 0) {
        body.push('');
    }
    const effects = effectLines(component, plan, rnd);
    plan.usesEffect = effects.length > 0;
    body.push(...effects);
    for (const template of plan.fns) {
        const params = template.params[ts ? 0 : 1];
        body.push(
            `const ${template.name} = (${params}) => {`,
            ...indent(fnBody(template, ts, '')),
            '};',
            ''
        );
    }
    body.push(
        ...earlyReturn(component, plan, rnd),
        ...returnMarkup(markupLines(component, plan, ''))
    );
    const typeLines = ts ? propsTypeLines(component, plan) : [];
    return [...typeLines, open, ...indent(body), close];
};

const classMethod = (template, bound) => {
    const body = template.cls ?? fnBody(template, false, 'this.');
    if (bound) {
        return [`${template.name} = (${template.params[1]}) => {`, ...indent(body), '};'];
    }
    return [`${template.name}(${template.params[1]}) {`, ...indent(body), '}'];
};

const lifecycle = (component, plan, rnd) => {
    const lines = [];
    if (component.connected) {
        lines.push('componentDidMount() {', '  this.props.onLoad();', '}', '');
        lines.push('componentWillUnmount() {', '  this.props.onUnload();', '}', '');
    }
    if (plan.hasItems && rnd.chance(0.3)) {
        plan.needs.add('page');
        const deprecated = rnd.chance(0.3);
        const [method, previous] = deprecated
            ? ['componentWillReceiveProps(nextProps)', 'nextProps.items !== this.props.items']
            : ['componentDidUpdate(prevProps)', 'prevProps.items !== this.props.items'];
        lines.push(
            `${method} {`,
            `  if (${previous}) {`,
            '    this.setState({ page: 0 });',
            '  }',
            '}',
            ''
        );
    }
    if (component.base?.name === 'BasePage') {
        lines.push('getTitle() {', `  return '${humanize(component.name)}';`, '}', '');
    }
    return lines;
};

const emitClass = (component, plan, rnd) => {
    const base = component.base ? component.base.name : 'React.Component';
    const life = lifecycle(component, plan, rnd);
    const bound = plan.fns.filter(
        template => template.name.startsWith('handle') && rnd.chance(0.5)
    );
    const members = [];
    const states = [...plan.needs].map(state => `${state}: ${stateDefaults[state][0]}`);
    if (states.length > 0 || bound.length > 0) {
        const binds = bound.map(
            template => `this.${template.name} = this.${template.name}.bind(this);`
        );
        const state = states.length > 0 ? [`this.state = { ${states.join(', ')} };`] : [];
        members.push(
            'constructor(props) {',
            '  super(props);',
            ...indent([...state, ...binds]),
            '}',
            ''
        );
    }
    members.push(...life);
    for (const template of plan.fns) {
        const arrow = template.name.startsWith('handle') && !bound.includes(template);
        members.push(...classMethod(template, arrow), '');
    }
    const render = [];
    if (plan.props.length > 0) {
        render.push(
            `const { ${plan.props.filter(prop => prop !== 'children').join(', ')} } = this.props;`
        );
    }
    if (plan.needs.size > 0) {
        render.push(`const { ${[...plan.needs].join(', ')} } = this.state;`);
    }
    render.push(...(render.length > 0 ? [''] : []), ...earlyReturn(component, plan, rnd));
    render.push(...returnMarkup(markupLines(component, plan, 'this.')));
    members.push('render() {', ...indent(render), '}');
    return [`class ${component.name} extends ${base} {`, ...indent(members), '}'];
};

// ---------------------------------------------------------------------------------------------
// Files.

const importPath = (from, to) => {
    const path = posix.relative(posix.dirname(from), to.replace(/\.(tsx?|jsx?)$/, ''));
    return path.startsWith('.') ? path : `./${path}`;
};

/** What a component needs from React: functions and, in TypeScript, types. */
const reactNames = (component, plan, ts) => {
    const named = [];
    if (component.kind !== 'class' && plan.needs.size > 0) {
        named.push('useState');
    }
    if (plan.usesEffect) {
        named.push('useEffect');
    }
    if (component.kind === 'memo' || component.kind === 'forwardRef') {
        named.push(component.kind);
    }
    if (!ts) {
        return { named, types: [] };
    }
    const types = plan.props.includes('children') ? ['ReactNode'] : [];
    if (component.kind !== 'class') {
        types.push(...plan.fns.flatMap(template => template.types ?? []));
    }
    return { named, types };
};

const reactImport = (file, components, plans) => {
    const ts = file.endsWith('.tsx');
    const named = new Set();
    const types = new Set();
    components.forEach((component, index) => {
        const used = reactNames(component, plans[index], ts);
        for (const name of used.named) {
            named.add(name);
        }
        for (const type of used.types) {
            types.add(type);
        }
    });
    const specifiers = [...[...types].map(type => `type ${type}`), ...named].sort((a, b) =>
        a.replace('type ', '').localeCompare(b.replace('type ', ''))
    );
    const needsDefault = file.endsWith('.js');
    if (specifiers.length === 0) {
        return needsDefault ? ["import React from 'react';"] : [];
    }
    const list = `{ ${specifiers.join(', ')} }`;
    return [`import ${needsDefault ? `React, ${list}` : list} from 'react';`];
};

const componentImports = (file, components, plans) => {
    const imports = new Map();
    const addImport = (from, entry) => {
        const path = importPath(file, from);
        imports.set(path, { ...imports.get(path), ...entry, path });
    };
    for (const component of components) {
        const deps = component.base ? [...component.deps, component.base] : component.deps;
        for (const dep of deps) {
            if (dep.file !== file) {
                addImport(
                    dep.file,
                    dep.exportDefault ? { default: dep.name } : { named: dep.name }
                );
            }
        }
    }
    for (const plan of plans) {
        for (const extra of plan.imports) {
            addImport(extra.from, extra);
        }
    }
    return [...imports.values()]
        .sort((a, b) => a.path.localeCompare(b.path))
        .map(entry => {
            const parts = [entry.default, entry.named ? `{ ${entry.named} }` : undefined].filter(
                Boolean
            );
            const keyword = entry.typeOnly ? 'import type' : 'import';
            return `${keyword} ${parts.join(', ')} from '${entry.path}';`;
        });
};

const legacyFooter = component => {
    if (!component.connected) {
        return [`export default ${component.name};`];
    }
    const key = component.feature.key.toUpperCase();
    return [
        `const mapStateToProps = state => ({`,
        `  ...state.${component.feature.key},`,
        '  currentUser: state.common.currentUser',
        '});',
        '',
        'const mapDispatchToProps = dispatch => ({',
        `  onLoad: () => dispatch({ type: ${key}_PAGE_LOADED, payload: api.fetchAll() }),`,
        `  onUnload: () => dispatch({ type: ${key}_PAGE_UNLOADED })`,
        '});',
        '',
        `export default connect(mapStateToProps, mapDispatchToProps)(${component.name});`,
    ];
};

const featureExtras = (component, plan) => {
    const feature = component.feature;
    if (!feature) {
        return;
    }
    const root = `src/features/${feature.key}`;
    if (component.connected) {
        const key = feature.key.toUpperCase();
        plan.imports.push(
            { from: `${root}/api.js`, default: 'api' },
            { from: `${root}/constants.js`, named: `${key}_PAGE_LOADED, ${key}_PAGE_UNLOADED` }
        );
    }
    if (
        component.lang === 'tsx' &&
        plan.props.some(prop => ['item', 'items', 'onSubmit'].includes(prop))
    ) {
        const named = plan.props.includes('onSubmit')
            ? `${feature.entity}, ${feature.entity}Input`
            : feature.entity;
        plan.imports.push({ from: `${root}/types.ts`, named, typeOnly: true });
    }
};

const usesOption = (components, plans) =>
    components.some(
        (component, index) =>
            component.lang === 'tsx' &&
            component.entity === 'Option' &&
            plans[index].props.some(prop => ['item', 'items', 'onSubmit'].includes(prop))
    );

const componentFile = (file, components, rnd) => {
    const plans = components.map(component => {
        const plan = createPlan(component, rnd);
        plan.imports = [];
        planMarkup(component, plan, rnd);
        featureExtras(component, plan);
        return plan;
    });
    const bodies = components.map((component, index) =>
        component.kind === 'class'
            ? emitClass(component, plans[index], rnd)
            : emitFunction(component, plans[index], rnd)
    );
    const main = components.at(-1);
    const header = [
        ...reactImport(file, components, plans),
        ...(main.connected ? ["import { connect } from 'react-redux';"] : []),
        ...componentImports(file, components, plans),
    ];
    const optionType = usesOption(components, plans)
        ? ['type Option = { id: string; label: string; status?: string };', '']
        : [];
    const footer =
        main.connected || (main.exportDefault && main.kind !== 'function')
            ? legacyFooter(main)
            : [];
    const sections = [header, [...optionType, ...bodies.flatMap(body => [...body, ''])], footer];
    return `${sections
        .filter(section => section.length > 0)
        .map(section => section.join('\n'))
        .join('\n\n')
        .replace(/\n{3,}/g, '\n\n')
        .trimEnd()}\n`;
};

// ---------------------------------------------------------------------------------------------
// Files without generated components: entry points, data access, hooks, tests.

const appRoutes = pages => {
    const lazy = pages.map(page => {
        const path = importPath('src/app/AppRoutes.tsx', page.file);
        return `const ${page.name} = React.lazy(() => import('${path}'));`;
    });
    const suffixes = { ListPage: '', DetailPage: '/detail', EditPage: '/edit' };
    const cases = pages.flatMap(page => {
        const suffix = page.name.startsWith('Create')
            ? '/new'
            : suffixes[page.name.replace(page.entity, '')];
        return [
            `  case '/${page.feature.key}${suffix}':`,
            `    page = <${page.name} />;`,
            '    break;',
        ];
    });
    return [
        "import React, { type ReactNode, Suspense } from 'react';",
        "import { LoadingOverlay } from '../shared/components/LoadingOverlay';",
        "import { NotFoundPage } from './NotFoundPage';",
        '',
        ...lazy,
        '',
        'type AppRoutesProps = { path: string };',
        '',
        'export function AppRoutes({ path }: AppRoutesProps) {',
        '  let page: ReactNode;',
        '  switch (path) {',
        ...indent(cases),
        '    default:',
        '      page = <NotFoundPage />;',
        '  }',
        '',
        '  return <Suspense fallback={<LoadingOverlay />}>{page}</Suspense>;',
        '}',
        '',
    ].join('\n');
};

const staticFiles = {
    'package.json': `{
  "name": "storefront-admin",
  "version": "3.14.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "test": "vitest"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-redux": "^7.2.9",
    "redux": "^4.2.1"
  },
  "devDependencies": {
    "@testing-library/react": "^16.0.0",
    "@types/react": "^18.3.3",
    "typescript": "^5.5.4",
    "vite": "^5.4.0",
    "vitest": "^2.0.5"
  }
}
`,
    'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "allowJs": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
`,
    'src/main.tsx': `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './App';
import { store } from './store';

const container = document.getElementById('root');

if (container) {
  createRoot(container).render(
    <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </StrictMode>
  );
}
`,
    'src/App.tsx': `import { useState } from 'react';
import { AppRoutes } from './app/AppRoutes';
import { ErrorBoundary } from './app/ErrorBoundary';
import { LoginPage } from './app/LoginPage';
import { Providers } from './app/Providers';
import { RequireAuth } from './app/RequireAuth';
import { AppShell } from './layout/AppShell';

export function App() {
  const [path] = useState(() => window.location.pathname);

  return (
    <ErrorBoundary>
      <Providers>
        <RequireAuth>
          <AppShell>
            <AppRoutes path={path} />
          </AppShell>
        </RequireAuth>
        {path === '/login' && <LoginPage />}
      </Providers>
    </ErrorBoundary>
  );
}
`,
    'src/app/ErrorBoundary.tsx': `import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ErrorBoundaryFallback } from '../shared/components/ErrorBoundaryFallback';

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { error: Error | null };

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return <ErrorBoundaryFallback title={this.state.error.message} />;
    }
    return this.props.children;
  }
}
`,
    'src/lib/http.ts': `type Json = Record<string, unknown>;

const request = async <T>(method: string, url: string, body?: Json): Promise<T> => {
  const response = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw new Error(method + ' ' + url + ' failed with ' + response.status);
  }
  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
};

export const http = {
  get: <T>(url: string) => request<T>('GET', url),
  post: <T>(url: string, body: Json) => request<T>('POST', url, body),
  put: <T>(url: string, body: Json) => request<T>('PUT', url, body),
  delete: (url: string) => request<void>('DELETE', url),
};
`,
    'src/lib/format.ts': `const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export const formatDate = (value: string) => dateFormat.format(new Date(value));

export const formatMoney = (cents: number, currency = 'EUR') =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(cents / 100);

export const truncate = (text: string, length: number) =>
  text.length > length ? text.slice(0, length - 1) + '…' : text;
`,
    'src/lib/permissions.ts': `export type Permission = 'read' | 'write' | 'admin';

const order: Permission[] = ['read', 'write', 'admin'];

export const allows = (granted: Permission, required: Permission) =>
  order.indexOf(granted) >= order.indexOf(required);
`,
    'src/hooks/useDebounce.ts': `import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay);
    return () => window.clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
`,
    'src/hooks/useLocalStorage.ts': `import { useState } from 'react';

export function useLocalStorage(key: string, initial: string) {
  const [value, setValue] = useState(() => window.localStorage.getItem(key) ?? initial);

  const update = (next: string) => {
    window.localStorage.setItem(key, next);
    setValue(next);
  };

  return [value, update] as const;
}
`,
    'src/hooks/useMediaQuery.ts': `import { useEffect, useState } from 'react';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
`,
};

const tsFeatureFiles = feature => {
    const { key, entity } = feature;
    const many = plural(entity);
    const root = `src/features/${key}`;
    const ext = feature.style === 'tsx' ? 'ts' : 'js';
    const ts = ext === 'ts';
    const files = {
        [`${root}/api.${ext}`]: [
            "import { http } from '../../lib/http';",
            ...(ts ? [`import type { ${entity}, ${entity}Input } from './types';`] : []),
            '',
            `export const fetch${many} = () => http.get${ts ? `<${entity}[]>` : ''}('/api/${key}');`,
            `export const fetch${entity} = (id${ts ? ': string' : ''}) => http.get${ts ? `<${entity}>` : ''}('/api/${key}/' + id);`,
            `export const save${entity} = (id${ts ? ': string' : ''}, input${ts ? `: ${entity}Input` : ''}) =>`,
            `  http.put${ts ? `<${entity}>` : ''}('/api/${key}/' + id, input);`,
            `export const delete${entity} = (id${ts ? ': string' : ''}) => http.delete('/api/${key}/' + id);`,
            '',
        ],
        [`${root}/hooks/use${many}.${ext}`]: [
            "import { useCallback, useEffect, useState } from 'react';",
            `import { fetch${many} } from '../api';`,
            ...(ts ? [`import type { ${entity} } from '../types';`] : []),
            '',
            `export function use${many}() {`,
            `  const [data, setData] = useState${ts ? `<${entity}[] | undefined>` : ''}(undefined);`,
            '  const [isLoading, setIsLoading] = useState(true);',
            `  const [error, setError] = useState${ts ? '<Error | undefined>' : ''}(undefined);`,
            '',
            '  const reload = useCallback(() => {',
            '    setIsLoading(true);',
            `    fetch${many}()`,
            '      .then(setData)',
            '      .catch(setError)',
            '      .finally(() => setIsLoading(false));',
            '  }, []);',
            '',
            '  useEffect(reload, [reload]);',
            '',
            '  return { data, isLoading, error, reload };',
            '}',
            '',
        ],
    };
    if (ts) {
        files[`${root}/types.ts`] = [
            `export type ${entity} = {`,
            '  id: string;',
            '  name: string;',
            "  status: 'open' | 'done' | 'failed';",
            '  ownerId?: string;',
            '  updatedAt: string;',
            '};',
            '',
            `export type ${entity}Input = Partial<Omit<${entity}, 'id' | 'updatedAt'>>;`,
            '',
        ];
    }
    return files;
};

const legacyFeatureFiles = feature => {
    const { key, entity } = feature;
    const upper = key.toUpperCase();
    const root = `src/features/${key}`;
    return {
        [`${root}/constants.js`]: [
            `export const ${upper}_PAGE_LOADED = '${key}/pageLoaded';`,
            `export const ${upper}_PAGE_UNLOADED = '${key}/pageUnloaded';`,
            `export const ${upper}_SAVED = '${key}/saved';`,
            '',
        ],
        [`${root}/api.js`]: [
            "import { http } from '../../lib/http';",
            '',
            'const api = {',
            `  fetchAll: () => http.get('/api/${key}'),`,
            `  fetchOne: id => http.get('/api/${key}/' + id),`,
            `  save: (id, ${entity.toLowerCase()}) => http.put('/api/${key}/' + id, ${entity.toLowerCase()})`,
            '};',
            '',
            'export default api;',
            '',
        ],
        [`${root}/reducer.js`]: [
            `import { ${upper}_PAGE_LOADED, ${upper}_PAGE_UNLOADED, ${upper}_SAVED } from './constants';`,
            '',
            'const initialState = { items: [], loading: false, error: null };',
            '',
            'export default (state = initialState, action) => {',
            '  switch (action.type) {',
            `    case ${upper}_PAGE_LOADED:`,
            '      return { ...state, items: action.payload, loading: false, error: action.error ? action.payload : null };',
            `    case ${upper}_PAGE_UNLOADED:`,
            '      return initialState;',
            `    case ${upper}_SAVED:`,
            '      return { ...state, items: state.items.map(item => (item.id === action.payload.id ? action.payload : item)) };',
            '    default:',
            '      return state;',
            '  }',
            '};',
            '',
        ],
    };
};

const storeFile = features => {
    const legacy = features.filter(feature => feature.style === 'legacy');
    return [
        "import { combineReducers, createStore } from 'redux';",
        ...legacy.map(feature => `import ${feature.key} from './features/${feature.key}/reducer';`),
        '',
        "const common = (state = { currentUser: null }, action) => (action.type === 'session/loaded' ? { ...state, currentUser: action.payload } : state);",
        '',
        `export const store = createStore(combineReducers({ common, ${legacy.map(feature => feature.key).join(', ')} }));`,
        '',
    ];
};

const testFile = (component, testPath) => {
    const path = importPath(testPath, component.file);
    const props = propsFor(component).includes('items') ? ' items={[]}' : '';
    return [
        "import { render, screen } from '@testing-library/react';",
        "import { describe, expect, it } from 'vitest';",
        `import { ${component.name} } from '${path}';`,
        '',
        `describe('${component.name}', () => {`,
        "  it('renders without data', () => {",
        `    render(<${component.name}${props} />);`,
        `    expect(screen.getByText(/${humanize(component.name)}|Nothing/)).toBeDefined();`,
        '  });',
        '});',
        '',
    ];
};

const supportFiles = (pages, features) => {
    const files = new Map(Object.entries(staticFiles));
    files.set('src/app/AppRoutes.tsx', appRoutes(pages));
    files.set('src/store.js', storeFile(features).join('\n'));
    for (const feature of features) {
        const extra =
            feature.style === 'legacy' ? legacyFeatureFiles(feature) : tsFeatureFiles(feature);
        for (const [path, lines] of Object.entries(extra)) {
            files.set(path, lines.join('\n'));
        }
        const tested = feature.levels[1].filter(
            component => !component.local && component.lang === 'tsx'
        );
        for (const component of tested.slice(0, 2)) {
            const testPath = `src/features/${feature.key}/__tests__/${component.name}.test.tsx`;
            files.set(testPath, testFile(component, testPath).join('\n'));
        }
    }
    return files;
};

/** All files of the project, sorted by path: `{ path, code }` with paths relative to its root. */
export const generateProject = preset => {
    const { model, rnd, pages, features } = buildModel(preset);
    const files = supportFiles(pages, features);
    const byFile = new Map();
    for (const component of model.components) {
        if (component.kind !== 'manual') {
            byFile.set(component.file, [...(byFile.get(component.file) ?? []), component]);
        }
    }
    for (const [file, components] of byFile) {
        // Local helpers first, the exported component last.
        const ordered = [...components.filter(c => c.local), ...components.filter(c => !c.local)];
        files.set(file, componentFile(file, ordered, rnd));
    }
    return [...files.entries()]
        .map(([path, code]) => ({ path, code }))
        .sort((a, b) => (a.path < b.path ? -1 : 1));
};

export const fixtureRoot = preset =>
    join(import.meta.dirname, '..', '..', 'testdata', 'fixtures', preset.name);

const main = () => {
    const preset = presets[process.argv[2]];
    if (!preset) {
        console.error(`Usage: node generate-fixture.mjs <${Object.keys(presets).join('|')}>`);
        process.exit(2);
    }
    const root = fixtureRoot(preset);
    if (existsSync(root)) {
        console.error(`${root} exists already; remove it first to generate it anew.`);
        process.exit(1);
    }
    const files = generateProject(preset);
    for (const { path, code } of files) {
        const target = join(root, path);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, code);
    }
    console.log(`Wrote ${files.length} files to ${root}.`);
};

if (process.argv[1] && import.meta.filename === process.argv[1]) {
    main();
}
