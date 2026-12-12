import type { EmptyStateModule, EmptyStateTone } from '../components/EmptyState/types';

export type DatasetId = 'vespera' | 'helios';

export interface InboxMessage {
  id: string;
  sender: string;
  role: string;
  subject: string;
  preview: string;
  timestamp: string;
  priority: 'high' | 'normal';
  unread: boolean;
}

export interface AnalyticsMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down' | 'flat';
  series: number[];
}

export interface SearchRecord {
  id: string;
  title: string;
  category: string;
  owner: string;
  updatedAt: string;
  status: 'active' | 'draft' | 'archived';
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer';
  status: 'active' | 'invited';
  lastActive: string;
}

export interface BillingInvoice {
  id: string;
  number: string;
  period: string;
  amount: string;
  status: 'paid' | 'pending' | 'scheduled';
  issuedOn: string;
}

export interface ModuleCopyConfig {
  id: Exclude<EmptyStateModule, 'custom'>;
  navLabel: string;
  navSummary: string;
  tone: EmptyStateTone;
  badge: string;
  title: string;
  description: string;
  primaryLabel: string;
  secondaryLabel: string;
  errorTitle: string;
  errorMessage: string;
  errorCode: string;
  loadingLabel: string;
  keyboardHint: string;
  suggestions: { id: string; label: string; description: string }[];
}

export interface WorkspaceDataset {
  id: DatasetId;
  brandName: string;
  industry: string;
  tagline: string;
  accentLabel: string;
  modules: Record<Exclude<EmptyStateModule, 'custom'>, ModuleCopyConfig>;
  sampleData: {
    inbox: InboxMessage[];
    analytics: AnalyticsMetric[];
    search: SearchRecord[];
    team: TeamMember[];
    billing: BillingInvoice[];
  };
}

export const DATASETS: Record<DatasetId, WorkspaceDataset> = {
  vespera: {
    id: 'vespera',
    brandName: 'Vespera Ops',
    industry: 'B2B Cloud Operations',
    tagline: 'Simulated SaaS observability & workspace suite',
    accentLabel: 'Dataset A · SaaS Suite',
    modules: {
      inbox: {
        id: 'inbox',
        navLabel: 'Inbox & Triage',
        navSummary: 'Zero-unread queue & incident alerts',
        tone: 'indigo',
        badge: '0 unread',
        title: 'Your triage queue is clear',
        description:
          'All workspace mentions, incident escalations, and approval pings have been resolved. Load sample threads to test triage actions.',
        primaryLabel: 'Load sample threads',
        secondaryLabel: 'Simulate escalation',
        errorTitle: 'Unable to sync notification stream',
        errorMessage:
          'The simulated triage stream timed out while polling unread alerts. Retry to re-establish the connection.',
        errorCode: 'ERR_INBOX_SYNC_504',
        loadingLabel: 'Fetching triage threads and mention counters…',
        keyboardHint: 'Press Enter to load sample threads · Tab to move between actions',
        suggestions: [
          {
            id: 'unread-only',
            label: 'Filter: High priority',
            description: 'Load and highlight priority escalations',
          },
          {
            id: 'digest-mode',
            label: 'Preview daily digest',
            description: 'Populate sample digest notifications',
          },
        ],
      },
      analytics: {
        id: 'analytics',
        navLabel: 'Analytics & Telemetry',
        navSummary: 'Empty time-series & event ingestion',
        tone: 'sky',
        badge: 'No events in range',
        title: 'No telemetry recorded for this window',
        description:
          'Events will appear here as soon as the simulated SDK emits pageviews, latency traces, or conversion milestones.',
        primaryLabel: 'Load 7-day sample metrics',
        secondaryLabel: 'Switch to 30-day window',
        errorTitle: 'Telemetry query failed',
        errorMessage:
          'Could not aggregate metrics for the selected interval. Check your date range or retry the query.',
        errorCode: 'ERR_METRICS_AGG_422',
        loadingLabel: 'Aggregating time-series buckets and p95 percentiles…',
        keyboardHint: 'Press Enter to populate sample KPIs · Esc clears active error',
        suggestions: [
          {
            id: 'preset-7d',
            label: 'Preset: Last 7 days',
            description: 'Populate 7-day SaaS telemetry',
          },
          {
            id: 'preset-latency',
            label: 'Focus: API Latency',
            description: 'Inspect sample p95 latency trends',
          },
        ],
      },
      search: {
        id: 'search',
        navLabel: 'Search & Discovery',
        navSummary: 'Zero-result queries & filter recovery',
        tone: 'amber',
        badge: '0 matching items',
        title: 'No workspace records match your query',
        description:
          'Try broadening your keywords, clearing restrictive status filters, or selecting one of the curated workspace queries below.',
        primaryLabel: 'Reset filters & load all',
        secondaryLabel: 'Try suggested query',
        errorTitle: 'Search index temporarily unavailable',
        errorMessage:
          'The simulated search index returned a malformed cursor token. Reset the query or retry indexing.',
        errorCode: 'ERR_SEARCH_INDEX_503',
        loadingLabel: 'Scanning indexed records, owners, and tags…',
        keyboardHint: 'Use Tab to pick a quick-filter chip · Enter resets filters',
        suggestions: [
          {
            id: 'status:active',
            label: 'status:active',
            description: 'Filter for active workspace artifacts',
          },
          {
            id: 'owner:design',
            label: 'owner:Design Systems',
            description: 'Find items maintained by Design Systems',
          },
          {
            id: 'tag:q4',
            label: 'tag:release',
            description: 'Show release-tagged documents',
          },
        ],
      },
      team: {
        id: 'team',
        navLabel: 'Team & Permissions',
        navSummary: 'Empty seat roster & inline invitations',
        tone: 'emerald',
        badge: '0 collaborators',
        title: 'Invite teammates to collaborate',
        description:
          'Your workspace has no active collaborators yet. Invite a teammate by email below or load a simulated engineering roster.',
        primaryLabel: 'Load sample roster',
        secondaryLabel: 'Copy invite link',
        errorTitle: 'Could not load directory permissions',
        errorMessage:
          'Role-based access policies failed to resolve for this workspace. Retry to restore seat management.',
        errorCode: 'ERR_RBAC_LOOKUP_500',
        loadingLabel: 'Verifying workspace seats and role policies…',
        keyboardHint: 'Tab to email input · Enter submits a validated teammate invite',
        suggestions: [
          {
            id: 'add-admin',
            label: 'Quick-add: Maya Lin (Admin)',
            description: 'Add a simulated Admin member immediately',
          },
          {
            id: 'add-viewer',
            label: 'Quick-add: Devon Brooks (Viewer)',
            description: 'Add a simulated Viewer member immediately',
          },
        ],
      },
      billing: {
        id: 'billing',
        navLabel: 'Billing & Invoices',
        navSummary: 'Trial ledger & first invoice generation',
        tone: 'rose',
        badge: 'Sandbox trial',
        title: 'No invoices generated yet',
        description:
          'Your simulated workspace is currently in sandbox trial mode. Issue a sample monthly statement or test billing error recovery.',
        primaryLabel: 'Generate sample invoices',
        secondaryLabel: 'Preview annual plan',
        errorTitle: 'Payment gateway simulation failed',
        errorMessage:
          'The simulated ledger could not verify the test card token. Retry or inspect your billing profile.',
        errorCode: 'ERR_BILLING_LEDGER_402',
        loadingLabel: 'Calculating usage seats and generating PDF ledger…',
        keyboardHint: 'Press Enter to generate sample invoices · Space activates buttons',
        suggestions: [
          {
            id: 'pro-monthly',
            label: 'Simulate: Pro Monthly ($49)',
            description: 'Generate monthly Pro invoices',
          },
          {
            id: 'enterprise-annual',
            label: 'Simulate: Enterprise Annual',
            description: 'Generate annual Enterprise billing history',
          },
        ],
      },
    },
    sampleData: {
      inbox: [
        {
          id: 'msg-1',
          sender: 'Elena Rostova',
          role: 'Staff SRE',
          subject: 'Webhook retry queue stabilized below 120ms',
          preview: 'Edge workers drained the backlog after v2.14 rollout. Ready for sign-off.',
          timestamp: '4m ago',
          priority: 'high',
          unread: true,
        },
        {
          id: 'msg-2',
          sender: 'Marcus Vance',
          role: 'Design Lead',
          subject: 'Empty state illustration tokens updated',
          preview: 'Swapped neutral slate borders for softer indigo rings across card variants.',
          timestamp: '38m ago',
          priority: 'normal',
          unread: true,
        },
        {
          id: 'msg-3',
          sender: 'Aria Chen',
          role: 'Product Ops',
          subject: 'Q4 simulated release checklist',
          preview: 'Keyboard audit and responsive breakpoints passed on mobile viewports.',
          timestamp: '2h ago',
          priority: 'normal',
          unread: false,
        },
      ],
      analytics: [
        {
          id: 'met-1',
          label: 'Active Workspaces',
          value: '1,482',
          delta: '+14.2%',
          trend: 'up',
          series: [28, 34, 31, 45, 52, 60, 74],
        },
        {
          id: 'met-2',
          label: 'Median API Latency',
          value: '42 ms',
          delta: '-8.6%',
          trend: 'up',
          series: [68, 62, 59, 51, 48, 44, 42],
        },
        {
          id: 'met-3',
          label: 'Recovery Success Rate',
          value: '99.4%',
          delta: '+0.9%',
          trend: 'up',
          series: [94, 96, 97, 98, 99, 99, 99.4],
        },
      ],
      search: [
        {
          id: 'rec-1',
          title: 'Design System Token Spec v3',
          category: 'Documentation',
          owner: 'Design Systems',
          updatedAt: 'Today',
          status: 'active',
          tags: ['tokens', 'release', 'a11y'],
        },
        {
          id: 'rec-2',
          title: 'EmptyState Component Contract',
          category: 'Frontend Kit',
          owner: 'Platform UI',
          updatedAt: 'Yesterday',
          status: 'active',
          tags: ['react', 'typescript', 'release'],
        },
        {
          id: 'rec-3',
          title: 'Legacy Notification Banner RFC',
          category: 'Architecture',
          owner: 'Design Systems',
          updatedAt: '5d ago',
          status: 'draft',
          tags: ['rfc', 'notifications'],
        },
        {
          id: 'rec-4',
          title: 'Deprecated Table Pagination Helper',
          category: 'Archive',
          owner: 'Core Infra',
          updatedAt: '21d ago',
          status: 'archived',
          tags: ['legacy'],
        },
      ],
      team: [
        {
          id: 'tm-1',
          name: 'Nadia Patel',
          email: 'nadia@vespera.sim',
          role: 'Owner',
          status: 'active',
          lastActive: 'Online now',
        },
        {
          id: 'tm-2',
          name: 'Liam O’Connor',
          email: 'liam@vespera.sim',
          role: 'Admin',
          status: 'active',
          lastActive: '12m ago',
        },
        {
          id: 'tm-3',
          name: 'Sora Takahashi',
          email: 'sora@vespera.sim',
          role: 'Editor',
          status: 'invited',
          lastActive: 'Invite sent',
        },
      ],
      billing: [
        {
          id: 'inv-1',
          number: 'VSP-2026-011',
          period: 'Nov 01 – Nov 30, 2026',
          amount: '$149.00',
          status: 'paid',
          issuedOn: 'Dec 01, 2026',
        },
        {
          id: 'inv-2',
          number: 'VSP-2026-012',
          period: 'Dec 01 – Dec 31, 2026',
          amount: '$149.00',
          status: 'pending',
          issuedOn: 'Dec 12, 2026',
        },
      ],
    },
  },
  helios: {
    id: 'helios',
    brandName: 'Helios Commerce',
    industry: 'Multi-Store Retail',
    tagline: 'Second independent dataset proving zero-coupling reuse',
    accentLabel: 'Dataset B · E-Commerce',
    modules: {
      inbox: {
        id: 'inbox',
        navLabel: 'Buyer Support Queue',
        navSummary: 'Zero open storefront tickets',
        tone: 'emerald',
        badge: 'Queue empty',
        title: 'No open customer support tickets',
        description:
          'Every storefront return request and shipping inquiry has been answered. Load sample buyer threads to simulate support triage.',
        primaryLabel: 'Load buyer tickets',
        secondaryLabel: 'Simulate urgent ticket',
        errorTitle: 'Helpdesk feed disconnected',
        errorMessage:
          'Could not retrieve storefront messages from the simulated channel bridge. Retry to reconnect.',
        errorCode: 'ERR_HELPDESK_502',
        loadingLabel: 'Syncing storefront order inquiries…',
        keyboardHint: 'Press Enter to load buyer tickets · Tab navigates controls',
        suggestions: [
          {
            id: 'returns',
            label: 'Filter: Return requests',
            description: 'Load sample return inquiries',
          },
          {
            id: 'vip-orders',
            label: 'Filter: VIP buyers',
            description: 'Load high-value order threads',
          },
        ],
      },
      analytics: {
        id: 'analytics',
        navLabel: 'Checkout Funnel',
        navSummary: 'Empty storefront conversion telemetry',
        tone: 'indigo',
        badge: '0 sessions',
        title: 'No storefront sessions captured yet',
        description:
          'Once shoppers browse catalog pages or initiate checkout in this simulated store, funnel conversion metrics appear here.',
        primaryLabel: 'Load holiday traffic sample',
        secondaryLabel: 'Compare prior month',
        errorTitle: 'Storefront telemetry unavailable',
        errorMessage:
          'Unable to compute cart-to-checkout ratios for the chosen window. Try refreshing the snapshot.',
        errorCode: 'ERR_FUNNEL_TIMEOUT',
        loadingLabel: 'Computing cart conversion and average order value…',
        keyboardHint: 'Press Enter to load storefront KPIs',
        suggestions: [
          {
            id: 'black-friday',
            label: 'Preset: Holiday Peak',
            description: 'Load simulated peak conversion metrics',
          },
          {
            id: 'mobile-web',
            label: 'Segment: Mobile Web',
            description: 'Inspect mobile checkout funnel',
          },
        ],
      },
      search: {
        id: 'search',
        navLabel: 'SKU & Catalog Finder',
        navSummary: 'Empty product & inventory search',
        tone: 'amber',
        badge: '0 SKUs found',
        title: 'No products match that SKU or filter',
        description:
          'Double-check the SKU code, clear stock-status filters, or pick a popular storefront collection below.',
        primaryLabel: 'Show all catalog SKUs',
        secondaryLabel: 'Filter in-stock only',
        errorTitle: 'Inventory index out of sync',
        errorMessage:
          'Warehouse stock search could not validate the query string. Clear the search box and retry.',
        errorCode: 'ERR_SKU_QUERY_400',
        loadingLabel: 'Querying warehouse SKUs and stock counts…',
        keyboardHint: 'Tab to select a catalog tag · Enter resets SKU filters',
        suggestions: [
          {
            id: 'ceramic',
            label: 'category:Ceramics',
            description: 'Browse ceramic homeware SKUs',
          },
          {
            id: 'in-stock',
            label: 'status:active',
            description: 'Show active storefront listings',
          },
        ],
      },
      team: {
        id: 'team',
        navLabel: 'Store Staff & Roles',
        navSummary: 'Unassigned cashier & manager seats',
        tone: 'sky',
        badge: '0 staff assigned',
        title: 'Assign store managers and staff',
        description:
          'This retail location has no staff accounts configured yet. Invite a manager by email or load the sample shift roster.',
        primaryLabel: 'Load shift roster',
        secondaryLabel: 'Copy POS invite link',
        errorTitle: 'Staff directory unreachable',
        errorMessage:
          'Storefront POS permissions could not be verified right now. Retry to manage staff access.',
        errorCode: 'ERR_POS_AUTH_503',
        loadingLabel: 'Loading store staff and register permissions…',
        keyboardHint: 'Tab to staff email field · Enter sends simulated invite',
        suggestions: [
          {
            id: 'add-mgr',
            label: 'Quick-add: Priya Nair (Admin)',
            description: 'Assign a simulated Store Admin',
          },
          {
            id: 'add-cashier',
            label: 'Quick-add: Owen Grant (Editor)',
            description: 'Assign a simulated Catalog Editor',
          },
        ],
      },
      billing: {
        id: 'billing',
        navLabel: 'Merchant Payouts',
        navSummary: 'No settled payouts or statements',
        tone: 'rose',
        badge: '0 payouts',
        title: 'No merchant payouts settled yet',
        description:
          'Completed customer orders will batch into weekly merchant statements here. Generate sample payout records to preview.',
        primaryLabel: 'Load payout statements',
        secondaryLabel: 'Verify bank routing',
        errorTitle: 'Payout ledger check failed',
        errorMessage:
          'Simulated settlement provider could not confirm bank account status. Retry verification.',
        errorCode: 'ERR_PAYOUT_409',
        loadingLabel: 'Reconciling card batches and merchant fees…',
        keyboardHint: 'Press Enter to load payout statements',
        suggestions: [
          {
            id: 'weekly-batch',
            label: 'Simulate: Weekly Settlement',
            description: 'Generate sample weekly merchant payouts',
          },
        ],
      },
    },
    sampleData: {
      inbox: [
        {
          id: 'h-msg-1',
          sender: 'Claire Bennett',
          role: 'Order #HL-8821',
          subject: 'Address correction before courier pickup',
          preview: 'Could we update suite number from 2B to 4B before dispatch?',
          timestamp: '9m ago',
          priority: 'high',
          unread: true,
        },
        {
          id: 'h-msg-2',
          sender: 'Diego Morales',
          role: 'Order #HL-8804',
          subject: 'Gift receipt request for ceramic carafe',
          preview: 'Looking for a printable gift note link for my Friday delivery.',
          timestamp: '1h ago',
          priority: 'normal',
          unread: false,
        },
      ],
      analytics: [
        {
          id: 'h-met-1',
          label: 'Checkout Conversion',
          value: '4.18%',
          delta: '+0.62%',
          trend: 'up',
          series: [2.9, 3.1, 3.4, 3.6, 3.8, 4.0, 4.18],
        },
        {
          id: 'h-met-2',
          label: 'Average Order Value',
          value: '$86.40',
          delta: '+5.4%',
          trend: 'up',
          series: [72, 75, 74, 79, 82, 84, 86.4],
        },
        {
          id: 'h-met-3',
          label: 'Cart Abandonment',
          value: '31.2%',
          delta: '-3.1%',
          trend: 'up',
          series: [38, 37, 36, 34, 33, 32, 31.2],
        },
      ],
      search: [
        {
          id: 'h-rec-1',
          title: 'Matte Stoneware Pour-Over Set (SKU-401)',
          category: 'Ceramics',
          owner: 'Warehouse East',
          updatedAt: 'Today',
          status: 'active',
          tags: ['ceramics', 'bestseller'],
        },
        {
          id: 'h-rec-2',
          title: 'Linen Table Runner — Oat (SKU-219)',
          category: 'Textiles',
          owner: 'Warehouse West',
          updatedAt: '2d ago',
          status: 'active',
          tags: ['linen', 'home'],
        },
        {
          id: 'h-rec-3',
          title: 'Winter Solstice Candle Trio (SKU-902)',
          category: 'Seasonal',
          owner: 'Studio Merch',
          updatedAt: '6d ago',
          status: 'draft',
          tags: ['seasonal'],
        },
      ],
      team: [
        {
          id: 'h-tm-1',
          name: 'Hannah Park',
          email: 'hannah@helios.sim',
          role: 'Owner',
          status: 'active',
          lastActive: 'Online now',
        },
        {
          id: 'h-tm-2',
          name: 'Mateo Silva',
          email: 'mateo@helios.sim',
          role: 'Editor',
          status: 'active',
          lastActive: '25m ago',
        },
      ],
      billing: [
        {
          id: 'h-inv-1',
          number: 'PAY-2026-W49',
          period: 'Dec 01 – Dec 07, 2026',
          amount: '$4,820.50',
          status: 'paid',
          issuedOn: 'Dec 08, 2026',
        },
        {
          id: 'h-inv-2',
          number: 'PAY-2026-W50',
          period: 'Dec 08 – Dec 14, 2026',
          amount: '$1,940.00',
          status: 'scheduled',
          issuedOn: 'Dec 15, 2026',
        },
      ],
    },
  },
};

export const MODULE_ORDER: readonly Exclude<EmptyStateModule, 'custom'>[] = [
  'inbox',
  'analytics',
  'search',
  'team',
  'billing',
];

/**
 * Validates an email address for simulated team invitations.
 */
export function validateInviteEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Email address cannot be empty.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return `"${trimmed}" is not a valid email format (expected name@domain.tld).`;
  }
  return null;
}

/**
 * Validates a search query against simulated syntax constraints.
 */
export function validateSearchQuery(raw: string): string | null {
  if (raw.includes('[[') || raw.includes(']]') || raw.includes('***')) {
    return 'Unsupported wildcard sequence ("[[" or "***") in query.';
  }
  if (raw.trim().length === 1) {
    return 'Enter at least 2 characters to filter records.';
  }
  return null;
}
