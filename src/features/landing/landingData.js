import {
  Activity,
  BarChart3,
  BrainCircuit,
  FileCheck2,
  ScanSearch,
  ShieldAlert,
} from 'lucide-react'

export const FEATURES_LIST = [
  {
    number: '01',
    id: 'local-privacy-detection',
    title: 'Local Privacy Detection',
    description:
      'Scans page text and form fields directly inside the local boundary to detect names, emails, phone numbers, credentials, and financial identifiers before external communication.',
    icon: ScanSearch,
  },
  {
    number: '02',
    id: 'sensitive-data-redaction',
    title: 'Sensitive Data Redaction',
    description:
      'Replaces identified personal and confidential values with deterministic placeholder tokens so reasoning models receive task structure without raw user data.',
    icon: ShieldAlert,
  },
  {
    number: '03',
    id: 'secure-ai-reasoning',
    title: 'Secure AI Reasoning',
    description:
      'Plans multi-step navigation and form workflows exclusively over sanitized page representations, isolating private user records from external inference calls.',
    icon: BrainCircuit,
  },
  {
    number: '04',
    id: 'validated-browser-actions',
    title: 'Validated Browser Actions',
    description:
      'Evaluates every proposed click, input, or submission against domain allowlists and action safety rules before the browser performs any interaction.',
    icon: FileCheck2,
  },
  {
    number: '05',
    id: 'real-time-monitoring',
    title: 'Real-Time Monitoring',
    description:
      'Streams structured pipeline status updates so operators can inspect active steps, pause execution, and review proposed actions as tasks unfold.',
    icon: Activity,
  },
  {
    number: '06',
    id: 'privacy-analytics',
    title: 'Privacy Analytics',
    description:
      'Aggregates redaction counts, blocked policy violations, and protected data categories into clear audit summaries for verification and oversight.',
    icon: BarChart3,
  },
]

export const WORKFLOW_STEPS = [
  {
    stepNumber: '01',
    id: 'observe',
    title: 'Observe',
    summary: 'Capture structured DOM context',
    detail:
      'Reads visible layout elements, interactive controls, and page state from the active browser session.',
    boundaryNote: 'Local DOM capture only — no external data transfer.',
  },
  {
    stepNumber: '02',
    id: 'protect',
    title: 'Protect',
    summary: 'Detect and mask sensitive fields',
    detail:
      'Identifies personal, financial, and credential strings on-device and substitutes reversible placeholder tokens.',
    boundaryNote: 'Raw PII remains isolated inside the local environment.',
  },
  {
    stepNumber: '03',
    id: 'reason',
    title: 'Reason',
    summary: 'Plan over sanitized representation',
    detail:
      'Determines the next browser step using only masked tokens and structural page metadata.',
    boundaryNote: 'Zero unredacted identifiers exposed to reasoning.',
  },
  {
    stepNumber: '04',
    id: 'validate',
    title: 'Validate',
    summary: 'Enforce domain and safety policies',
    detail:
      'Verifies target selectors, domain allowlists, and permission rules before approving execution.',
    boundaryNote: 'High-risk or out-of-scope actions are intercepted.',
  },
  {
    stepNumber: '05',
    id: 'act',
    title: 'Act',
    summary: 'Execute approved browser step',
    detail:
      'Performs the validated click, scroll, or form entry cleanly within the controlled browser context.',
    boundaryNote: 'Only policy-verified actions reach the active tab.',
  },
  {
    stepNumber: '06',
    id: 'verify',
    title: 'Verify',
    summary: 'Confirm state and log audit',
    detail:
      'Checks post-action page outcome for expected completion and records a privacy-safe audit trail.',
    boundaryNote: 'Redaction metrics and validation logs saved.',
  },
]

export const PROTECTED_TOKENS = [
  {
    id: 'email',
    field: 'Account Email',
    masked: 'a•••@enterprise.org',
    token: '[EMAIL_REDACTED]',
  },
  {
    id: 'card',
    field: 'Payment Reference',
    masked: '4532 •••• •••• 8910',
    token: '[CARD_MASKED]',
  },
  {
    id: 'secret',
    field: 'Session Credential',
    masked: 'tok_live_98x2••••',
    token: '[TOKEN_HIDDEN]',
  },
]
