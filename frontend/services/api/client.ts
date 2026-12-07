const readJson = async (res: Response) => res.json().catch(() => ({}));

let isRefreshing = false;
let failedQueue: {
  resolve: (value: boolean) => void;
  reject: () => void;
}[] = [];

const processQueue = (ok: boolean) => {
  failedQueue.forEach((prom) => (ok ? prom.resolve(true) : prom.reject()));
  failedQueue = [];
  isRefreshing = false;
};

const refreshToken = async () => {
  try {
    const res = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    });
    return res.ok;
  } catch {
    return false;
  }
};

const tryRefresh = async () => {
  if (isRefreshing) {
    return new Promise<boolean>((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    });
  }

  isRefreshing = true;

  const ok = await refreshToken();

  if (!ok) {
    processQueue(false);
    return false;
  }

  processQueue(true);
  return true;
};

export async function apiGet<T>(path: string): Promise<T> {
  const send = () =>
    fetch(path, {
      cache: "no-store",
      credentials: "include",
    });

  let res = await send();

  if (res.status === 401 && (await tryRefresh())) {
    res = await send();
  }

  const json = await readJson(res);
  if (!res.ok) throw new Error(json.message ?? "Lỗi server");
  return json.data;
}

export async function apiSend<T>(
  path: string,
  method: "POST" | "PUT" | "PATCH" | "DELETE",
  body?: unknown,
): Promise<T> {
  const send = () =>
    fetch(path, {
      method,
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: body ? JSON.stringify(body) : undefined,
    });

  let res = await send();

  if (res.status === 401 && (await tryRefresh())) {
    res = await send();
  }

  const json = await readJson(res);
  if (!res.ok) throw new Error(json.message ?? "Lỗi server");
  return json.data;
}
