import * as fixtures from "./fixtures";

export type DemoApiResult = {
  status: number;
  body?: unknown;
  headers?: Record<string, string>;
  stream?: ReadableStream<Uint8Array>;
};

const FORBIDDEN: DemoApiResult = {
  status: 403,
  body: { error: { code: "demo_disabled", message: "示範版已停用此功能" } }
};

export function demoApiResponse(pathname: string, method: string, searchParams: URLSearchParams): DemoApiResult {
  void searchParams;
  if (pathname === "/api/client-error") return { status: 204 };
  if (pathname === "/api/runtime/events") {
    return {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
      stream: new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(": demo\n\n"));
          controller.close();
        }
      })
    };
  }

  // 停用：外部登入（含 GET 轉址）、學校帳號設定、所有登入／註冊／邀請／名冊寫入。放在最前面，GET 也不可放行。
  if (
    pathname.startsWith("/api/auth/google") ||
    pathname.startsWith("/api/auth/tamkang") ||
    pathname.startsWith("/api/settings/tamkang") ||
    pathname === "/api/auth/email" ||
    pathname === "/api/auth/link"
  ) {
    return FORBIDDEN;
  }
  if (method !== "GET" && (
    pathname === "/api/auth" ||
    pathname === "/api/auth/sessions" ||
    pathname === "/api/invitations" ||
    pathname === "/api/recruitment/funnel" ||
    pathname === "/api/knowledge"
  )) {
    return FORBIDDEN;
  }

  // 連線憑證設定（各外部服務金鑰狀態）：示範版不提供，前端會顯示錯誤訊息而非崩潰
  if (pathname === "/api/settings/credentials") {
    return { status: 403, body: { error: { code: "demo_disabled", message: "示範版不提供連線與憑證設定" } } };
  }

  // 登入與 Auth 狀態
  if (pathname === "/api/auth/session" && method === "GET") return { status: 200, body: fixtures.mockSession };
  if (pathname === "/api/auth" && method === "GET") return { status: 200, body: fixtures.mockAuthGet };
  if (pathname === "/api/auth/sessions" && method === "GET") return { status: 200, body: fixtures.mockSessions };
  if (pathname.startsWith("/api/auth/logout")) return { status: 200, body: { ok: true, demo: true } };

  // 名冊、知識與招募
  if (pathname === "/api/invitations" && method === "GET") return { status: 200, body: { members: [fixtures.mockMember] } };
  if (pathname === "/api/recruitment/funnel" && method === "GET") return { status: 200, body: fixtures.mockFunnel };
  if (pathname === "/api/knowledge" && method === "GET") return { status: 200, body: fixtures.mockKnowledge };
  if (pathname === "/api/inspiration" && method === "GET") return { status: 200, body: fixtures.mockInspiration };
  if (pathname === "/api/copywriting" && method === "GET") return { status: 200, body: fixtures.mockCopywriting };
  if (pathname === "/api/audience" && method === "GET") return { status: 200, body: fixtures.mockAudience };

  // 其他主控台 GET 載入所需
  if (method === "GET") {
    if (pathname === "/api/workspace") return { status: 200, body: fixtures.mockWorkspace };
    if (pathname === "/api/conversations") return { status: 200, body: fixtures.mockConversationGet };
    if (pathname === "/api/tasks") return { status: 200, body: fixtures.mockTasks };
    if (pathname === "/api/workflows") return { status: 200, body: fixtures.mockWorkflows };
    if (pathname === "/api/health") return { status: 200, body: fixtures.mockHealth };
    if (pathname === "/api/agents") return { status: 200, body: fixtures.mockAgents };
    if (pathname === "/api/artifacts") return { status: 200, body: fixtures.mockArtifacts };
    if (pathname === "/api/materials") return { status: 200, body: fixtures.mockMaterials };
    if (pathname === "/api/memory") return { status: 200, body: fixtures.mockMemory };
    if (pathname === "/api/runtime") return { status: 200, body: fixtures.mockRuntime };
    if (pathname === "/api/certification") return { status: 200, body: fixtures.mockCertification };
    if (pathname === "/api/learning") return { status: 200, body: fixtures.mockLearning };
    if (pathname === "/api/settings/credentials") return { status: 200, body: fixtures.mockCredentials };
    if (pathname === "/api/integrations") return { status: 200, body: fixtures.mockIntegrations };
    if (pathname === "/api/usage") return { status: 200, body: fixtures.mockUsage };
    if (pathname === "/api/creative") return { status: 200, body: fixtures.mockCreative };
    if (pathname === "/api/ready") return { status: 200, body: fixtures.mockReady };

    // Group C: 其他空物件回傳
    if (
      pathname.startsWith("/api/settings/") ||
      pathname.startsWith("/api/canva") ||
      pathname.startsWith("/api/mcp") ||
      pathname.startsWith("/api/brain") ||
      pathname.startsWith("/api/publish") ||
      pathname.startsWith("/api/confirm") ||
      pathname.startsWith("/api/tool") ||
      pathname.startsWith("/api/intelligence") ||
      pathname.startsWith("/api/runtime/")
    ) {
      return { status: 200, body: {} };
    }
  }

  // 明確阻擋／停用的寫入端點
  if (
    pathname.startsWith("/api/auth/google") ||
    pathname.startsWith("/api/auth/tamkang") ||
    pathname === "/api/settings/tamkang" ||
    pathname === "/api/auth/email" ||
    pathname === "/api/auth/link" ||
    pathname === "/api/auth"
  ) {
    if (method !== "GET") return FORBIDDEN;
  }
  if (pathname === "/api/invitations" && method !== "GET") return FORBIDDEN;
  if (pathname === "/api/knowledge" && method !== "GET") return FORBIDDEN;

  // 預設兜底：未知 GET
  if (method === "GET") return { status: 200, body: { ok: true, demo: true } };

  // 預設兜底：其他 POST/PUT/PATCH/DELETE
  // 如果前端寫入時需要對應形狀的回傳值，針對特定幾條補上：
  if (pathname === "/api/workspace") return { status: 200, body: { project: fixtures.mockWorkspace.projects[0] } };
  if (pathname === "/api/conversations" && method === "POST") return { status: 201, body: { conversation: fixtures.mockConversation } };
  if (pathname === "/api/tasks") return { status: 200, body: { task: fixtures.mockTasks.tasks[0] } };
  if (pathname === "/api/inspiration") return { status: 200, body: { result: "示範結果，非即時生成", sheetsSync: null } };
  if (pathname === "/api/copywriting") return { status: 200, body: { content: "示範回放，非即時生成" } };
  if (pathname === "/api/audience") return { status: 200, body: { persona: fixtures.mockAudience.personas[0] } };

  return { status: 200, body: { ok: true, demo: true, message: "示範版：未儲存" } };
}
