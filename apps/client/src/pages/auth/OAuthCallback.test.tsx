import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { StrictMode } from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { authApi } from "../../api/auth";
import OAuthCallback from "./OAuthCallback";

vi.mock("../../api/auth", () => ({
  authApi: { me: vi.fn() },
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const map: Record<string, string> = {
        oauthIncomplete: "Sign-in did not complete. Please try again.",
        oauthAccountLoadFailed: "Could not load your account. Please sign in again.",
        backToSignIn: "Back to sign in",
        signingYouIn: "Signing you in…",
      };
      return map[key] ?? key;
    },
  }),
}));

// Mirrors the real useAuthStore API: setAuth(user, accessToken)
const mockStoreState: {
  user: unknown;
  accessToken: string | null;
  refreshToken: string | null;
  setAuth: (user: unknown, accessToken: string) => void;
  logout: () => void;
} = {
  user: null,
  accessToken: null,
  refreshToken: null,
  setAuth: (user, accessToken) => {
    mockStoreState.user = user;
    mockStoreState.accessToken = accessToken;
  },
  logout: () => {
    mockStoreState.user = null;
    mockStoreState.accessToken = null;
    mockStoreState.refreshToken = null;
  },
};

vi.mock("../../store/authStore", () => ({
  useAuthStore: Object.assign(
    (selector: (s: typeof mockStoreState) => unknown) => selector(mockStoreState),
    {
      getState: () => mockStoreState,
      setState: (
        partial:
          | Partial<typeof mockStoreState>
          | ((s: typeof mockStoreState) => Partial<typeof mockStoreState>),
      ) => {
        const next = typeof partial === "function" ? partial(mockStoreState) : partial;
        Object.assign(mockStoreState, next);
      },
    },
  ),
}));

const me = vi.mocked(authApi.me);

function installStorageMock() {
  const store = new Map<string, string>();
  const mock: Storage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    get length() {
      return store.size;
    },
  };
  vi.stubGlobal("localStorage", mock);
  return mock;
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={["/oauth/callback"]}>
      <Routes>
        <Route path="/oauth/callback" element={<OAuthCallback />} />
        <Route path="/patient" element={<div>Patient dashboard</div>} />
        <Route path="/login" element={<div>Login page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("OAuthCallback", () => {
  let storage: Storage;

  beforeEach(() => {
    storage = installStorageMock();
    window.location.hash = "";
    vi.clearAllMocks();
    mockStoreState.user = null;
    mockStoreState.accessToken = null;
    mockStoreState.refreshToken = null;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("stores tokens, calls me once, strips the fragment, and lands on /patient", async () => {
    window.location.hash = "#accessToken=acc123&refreshToken=ref456";
    me.mockResolvedValue({ id: "p1", email: "a@b.com", role: "PATIENT" } as never);

    renderPage();

    expect(me).toHaveBeenCalledTimes(1);
    expect(storage.getItem("accessToken")).toBe("acc123");
    expect(storage.getItem("refreshToken")).toBe("ref456");

    await waitFor(() => expect(screen.getByText("Patient dashboard")).toBeTruthy());
    expect(window.location.hash).toBe("");
    expect(mockStoreState.user).toMatchObject({ role: "PATIENT" });
    expect(mockStoreState.accessToken).toBe("acc123");
  });

  it("shows an error when no access token is present and never calls me", () => {
    window.location.hash = "#refreshToken=ref456";

    renderPage();

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText(/did not complete/i)).toBeTruthy();
    expect(me).not.toHaveBeenCalled();
  });

  it("shows an error when the me() call fails", async () => {
    window.location.hash = "#accessToken=acc123";
    me.mockRejectedValue(new Error("network"));

    renderPage();

    await screen.findByText(/could not load your account/i);
  });

  it("survives a StrictMode double-mount without double-consuming the fragment", async () => {
    window.location.hash = "#accessToken=acc123&refreshToken=ref456";
    let resolveMe!: (v: { id: string; email: string; role: string }) => void;
    me.mockReturnValue(new Promise((resolve) => (resolveMe = resolve)) as never);

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <StrictMode>
          <MemoryRouter initialEntries={["/oauth/callback"]}>
            <Routes>
              <Route path="/oauth/callback" element={<OAuthCallback />} />
              <Route path="/patient" element={<div>Patient dashboard</div>} />
            </Routes>
          </MemoryRouter>
        </StrictMode>,
      );
    });

    expect(me).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/did not complete/i)).toBeNull();

    await act(async () => {
      resolveMe({ id: "p1", email: "a@b.com", role: "PATIENT" });
    });
    await waitFor(() => expect(screen.getByText("Patient dashboard")).toBeTruthy());

    act(() => root.unmount());
    container.remove();
  });
});