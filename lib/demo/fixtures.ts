const DEMO_PROVIDERS = [
    { id: "google", configured: false, message: "示範版未啟用" },
    { id: "tamkang", configured: false, message: "示範版未啟用" },
    { id: "email", configured: false, message: "示範版未啟用" },
  ];

export const mockSession = {
  required: true,
  user: {
    id: "demo-user-1",
    displayName: "面試示範帳號",
    email: "demo@example.com",
    avatarUrl: null,
    identities: [],
  },
  membership: { role: "member" },
  providers: DEMO_PROVIDERS,
};

export const mockAuthGet = {
  user: mockSession.user,
  membership: mockSession.membership,
  identities: [],
  sessions: [{ id: "session-1", current: true, device: "示範裝置", createdAt: "2026-11-30T10:00:00.000Z", expiresAt: "2026-12-30T10:00:00.000Z" }],
  providers: DEMO_PROVIDERS,
};

export const mockSessions = {
  sessions: [{ id: "session-1", current: true, device: "示範裝置", createdAt: "2026-11-30T10:00:00.000Z", expiresAt: "2026-12-30T10:00:00.000Z" }]
};

export const mockMember = {
  id: "demo-member",
  email: "demo@example.com",
  role: "member",
  active: true,
  delivery: "accepted"
};

export const mockFunnel = {
  contractVersion: 1,
  asOf: "2026-11-30T10:00:00.000Z",
  degraded: false,
  stages: [
    { id: "forms", status: "wired_redacted", lane: "FACT" },
    { id: "sheets", status: "wired_redacted", lane: "INSPIRATION" },
    { id: "roster", status: "wired_redacted", lane: "FACT" },
    { id: "funnel", status: "wired_redacted", lane: "FACT" },
    { id: "attendance", status: "missing", lane: "none" }
  ],
  inspirationSheets: { registryCount: 1, lastSync: { read: 1, failed: 0, skipped: 0 } },
  redaction: { rosterRows: "omitted", formReplies: "omitted", attendanceRows: "omitted" }
};

export const mockWorkspace = {
  conversations: [
    { id: "c1", title: "示範對話：迎新企劃發想", projectId: "p1", messages: [], hermesSessionId: "session-1", createdAt: "2026-11-30T10:00:00.000Z", updatedAt: "2026-11-30T10:00:00.000Z" },
    { id: "c2", title: "示範對話：幹部訓練", projectId: "p2", messages: [], hermesSessionId: "session-2", createdAt: "2026-11-30T10:00:00.000Z", updatedAt: "2026-11-30T10:00:00.000Z" }
  ],
  projects: [
    { id: "p1", name: "示範專案 A" },
    { id: "p2", name: "示範專案 B" }
  ],
  materials: [
    { id: "m1", projectId: "p1", title: "示範活動參考資料", kind: "reference", url: null, mime: "text/plain", bytes: 1024, tags: ["企劃"], createdAt: "2026-11-30T10:00:00.000Z", rights: "user_provided", notes: "這是一份假資料" }
  ],
  imageInput: false,
  memory: { status: "available", scope: "單一工作區 namespace", share: "none" }
};

export const mockTasks = {
  tasks: [
    { id: "t1", conversationId: "c1", requestKey: "rk1", payloadHash: "hash1", state: "completed", transport: "chat", remoteId: null, input: "幫我寫新生招募文案", attachments: [], output: "示範回放，非即時生成：招募文案完成", createdAt: "2026-11-30T10:00:00.000Z", updatedAt: "2026-11-30T10:00:00.000Z", endedAt: "2026-11-30T10:01:00.000Z", error: null, observationError: null, events: [], usage: { model: "demo", inputTokens: 10, outputTokens: 50, totalTokens: 60, durationMs: 1000, providerCost: 0, toolCost: 0 }, stopSupported: false }
  ]
};

export const mockWorkflows = {
  workflows: [
    { id: "w1", projectId: "p1", title: "迎新企劃流程", status: "completed", createdAt: "2026-11-30T10:00:00.000Z", updatedAt: "2026-11-30T10:00:00.000Z" }
  ],
  artifacts: [
    { id: "a1", projectId: "p1", title: "企劃書草稿", content: "示範回放，非即時生成", createdAt: "2026-11-30T10:00:00.000Z" }
  ]
};

export const mockHealth = {
  checkedAt: "2026-11-30T10:00:00.000Z",
  reachable: true,
  credential: "valid",
  agent: "verified",
  status: "available",
  message: "示範版健康狀態良好",
  httpStatus: 200,
  features: {},
  models: ["demo-model"],
  skills: [],
  toolsets: [],
  discovery: {},
  backend: "sqlite",
  dataDir: "/tmp",
  storeReady: true,
  live: true,
  agentReady: true
};

export const mockAgents = {
  agents: [
    { id: "agent1", name: "示範助理", role: "general", status: "reachable", reachable: true, skills: [], toolsets: [], tools: [], memorySupport: true, sessionSupport: true, runsSupport: true }
  ]
};

export const mockArtifacts = {
  artifacts: mockWorkflows.artifacts
};

export const mockMaterials = {
  materials: mockWorkspace.materials
};

export const mockMemory = {
  memories: [],
  share: { scope: "none", status: "available" },
  evidence: { kind: "none", store: "demo", operation: "read", memory_write_api: false }
};

export const mockRuntime = {
  snapshot: { status: "idle", uptime: 1000 },
  stale: false
};

// 形狀對齊 components/settings/CapabilityCertification.tsx 的 CertificationReport（integrations[]）
export const mockCertification = {
  report: {
    integrations: [
      { id: "demo", name: "示範整合", overall: "unknown", notice: "示範版：未連接任何外部服務", capabilities: [
        { id: "demo-cap", name: "示範能力", status: "unknown", message: "示範版未驗證", latencyMs: null, evidence: null }
      ] }
    ]
  }
};

export const mockLearning = {
  nodes: [],
  remoteMemoryVerified: false,
  scopeVerified: false,
  notice: "示範版不連接學習資料"
};

export const mockCredentials = {
  settings: {}
};

export const mockIntegrations = {
  view: "normal",
  integrations: [],
  canva: { state: "unconfigured", configured: false, message: "示範版不連接 Canva" },
  degraded: false
};

export const mockUsage = {
  byAgent: {},
  averageDurationMs: 0
};

// 形狀對齊 lib/creative.ts 的 CopyDocument（revisions[]）＋ CopyCheck；ProjectWorkbench 會讀 revisions.at(-1) 與 check.issues
export const mockCreative = {
  activities: [],
  copies: [
    {
      id: "00000000-0000-4000-8000-000000000c01",
      projectId: "personal",
      activityId: "00000000-0000-4000-8000-000000000a01",
      selectedRevision: 1,
      revisions: [
        {
          revision: 1,
          at: "2026-11-30T10:00:00.000Z",
          actor: "hermes",
          activityRevision: 1,
          title: "示範文案草稿",
          format: "post",
          tone: "親切",
          audience: "示範受眾",
          pages: [{ title: "示範頁", body: "示範回放，非即時生成。", visual: "" }],
          materialIds: [],
          factIds: [],
        },
      ],
      check: {
        issues: [],
        checkedFacts: [],
        readyForHumanReview: true,
        automaticVerificationComplete: false,
        claims: [],
        imageText: "UNVERIFIED",
        printSpec: "UNVERIFIED",
        publishBlocked: true,
      },
    },
  ],
};

export const mockReady = {
  ready: true,
  backend: "sqlite",
  dataDir: "/tmp",
  memory_write_api: true
};

// 形狀對齊 components/knowledge/KnowledgeArchive.tsx 的 KnowledgePayload（source 物件、result.hits／conflicts）；內容全為虛構
const DEMO_KNOWLEDGE_SOURCE = { snapshotAt: "2026-11-30T10:00:00.000Z", live: false, note: "示範知識庫：虛構條目，不含任何真實社團資料" };
export const mockKnowledge = {
  source: DEMO_KNOWLEDGE_SOURCE,
  today: "2026-11-30",
  happeningToday: undefined,
  areas: [
    { id: "area1", name: "示範專區", kind: "public", indexed: true, note: "", url: "" }
  ],
  result: {
    notice: "示範版：以下為虛構條目",
    live: false,
    snapshotAt: "2026-11-30T10:00:00.000Z",
    hits: [
      { score: 1, entity: { id: "k1", kind: "activity", title: "示範活動：期初迎新", year: "2026", semester: "示範學期", claims: [{ field: "地點", value: "示範教室", status: "UNVERIFIED" }] } },
      { score: 0.8, entity: { id: "k2", kind: "activity", title: "示範活動：期末成果展", year: "2026", semester: "示範學期", claims: [{ field: "時間", value: null, status: "UNKNOWN" }] } }
    ],
    conflicts: [],
    unknowns: []
  }
};

export const mockInspiration = {
  // 形狀對齊 lib/server/inspiration.ts 的 InspirationItem；sheetsSync 給 null（InspirationBoard 讀 errors.length，null 時不渲染）
  items: [
    { id: "i1", image: null, platform: "project", sourceUrl: "#demo-1", account: null, captionExcerpt: "示範靈感圖（虛構）", media: null, hashtags: ["示範"], analysis: "示範回放，非即時生成。", borrow: ["版面留白"], fit: "示範用", risk: "無", collectedAt: "2026-11-30T10:00:00.000Z", projectId: "personal", sourceType: "user_url", saved: true },
    { id: "i2", image: null, platform: "project", sourceUrl: "#demo-2", account: null, captionExcerpt: "示範靈感設計（虛構）", media: null, hashtags: ["示範"], analysis: "示範回放，非即時生成。", borrow: ["版面留白"], fit: "示範用", risk: "無", collectedAt: "2026-11-30T10:00:00.000Z", projectId: "personal", sourceType: "user_url", saved: true }
  ],
  pack: null,
  instagram: { limit: 10, remaining: 10 },
  pinterest: { limit: 10, remaining: 10 },
  plan: { strategy: "demo" },
  providers: { default: "ok" },
  sheetsSync: null,
  visualLanguage: { fonts: [], colors: [] }
};

export const mockCopywriting = {
  simulation: true,
  method: "rule_contract",
  publish: false,
  disclaimer: "示範版",
  channels: [{ id: "ig", name: "Instagram" }],
  variants: [{ id: "v1", name: "版本 1" }],
  personas: [{ id: "demo-persona", label: "示範受眾" }],
  structure: ["HOOK", "生活場景", "活動", "為什麼來", "時間／地點", "CTA"]
};

export const mockAudience = {
  personas: [
    { id: "demo-persona-1", name: "大學新鮮人 (示範)", traits: ["好奇", "想交友"] },
    { id: "demo-persona-2", name: "大二學生 (示範)", traits: ["有經驗", "想找專案"] }
  ]
};

// 送出訊息時前端先 POST /api/conversations 取 { conversation }，再 POST /api/tasks；開啟對話時 GET /api/conversations
export const mockConversation = {
  id: "c1",
  title: "示範對話：迎新企劃發想",
  projectId: "personal",
  messages: [
    { id: "msg1", role: "user", content: "幫我想一個迎新活動標題", createdAt: "2026-11-30T10:00:00.000Z", provenance: "workspace" },
    { id: "msg2", role: "assistant", content: "示範回放，非即時生成：「一起來認識新朋友」", createdAt: "2026-11-30T10:00:05.000Z", taskId: "t1", provenance: "workspace" },
  ],
  hermesSessionId: null,
  createdAt: "2026-11-30T10:00:00.000Z",
  updatedAt: "2026-11-30T10:00:05.000Z",
};
export const mockConversationGet = {
  conversation: mockConversation,
  remoteHistory: null,
  syncStatus: "synced",
  queriedAt: "2026-11-30T10:00:05.000Z",
};
