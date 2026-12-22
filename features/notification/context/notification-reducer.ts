import type {
  NotificationDTO,
  NotificationPage,
} from "../types/notification";

export type NotificationStatus = "idle" | "loading" | "ready" | "error";

export interface NotificationState {
  items: NotificationDTO[];
  unreadCount: number;
  page: number;
  totalPages: number;
  totalCount: number;
  status: NotificationStatus;
  error: string | null;
  isLoadingMore: boolean;
  loadMoreError: string | null;
}

export type NotificationAction =
  | { type: "reset" }
  | { type: "fetchStart" }
  | { type: "fetchSuccess"; page: NotificationPage; replace: boolean }
  | { type: "fetchError"; message: string }
  | { type: "receive"; notification: NotificationDTO }
  | { type: "setRead"; id: string; isRead: boolean }
  | { type: "markAllRead" }
  | { type: "loadMoreStart" }
  | { type: "loadMoreError"; message: string };

export const initialNotificationState: NotificationState = {
  items: [],
  unreadCount: 0,
  page: 1,
  totalPages: 0,
  totalCount: 0,
  status: "idle",
  error: null,
  isLoadingMore: false,
  loadMoreError: null,
};

function dedupeById(notifications: NotificationDTO[]): NotificationDTO[] {
  const seen = new Set<string>();
  return notifications.filter((notification) => {
    if (seen.has(notification.id)) return false;
    seen.add(notification.id);
    return true;
  });
}

function appendUnique(
  current: NotificationDTO[],
  incoming: NotificationDTO[]
): NotificationDTO[] {
  const seen = new Set(current.map((notification) => notification.id));
  const next = [...current];

  for (const notification of incoming) {
    if (seen.has(notification.id)) continue;
    seen.add(notification.id);
    next.push(notification);
  }

  return next;
}

function applyFetchSuccess(
  state: NotificationState,
  page: NotificationPage,
  replace: boolean
): NotificationState {
  if (!replace) {
    return {
      ...state,
      items: appendUnique(state.items, page.items),
      page: Math.max(state.page, page.page),
      totalPages: page.totalPages,
      totalCount: page.totalCount,
      isLoadingMore: false,
      loadMoreError: null,
    };
  }

  return {
    ...state,
    items: dedupeById(page.items),
    unreadCount: page.unreadCount,
    page: page.page,
    totalPages: page.totalPages,
    totalCount: page.totalCount,
    status: "ready",
    error: null,
    isLoadingMore: false,
    loadMoreError: null,
  };
}

function applyReceive(
  state: NotificationState,
  notification: NotificationDTO
): NotificationState {
  if (state.items.some((item) => item.id === notification.id)) {
    return state;
  }

  const unreadIncrease = notification.isRead ? 0 : 1;

  return {
    ...state,
    items: [notification, ...state.items],
    unreadCount: state.unreadCount + unreadIncrease,
  };
}

function applySetRead(
  state: NotificationState,
  id: string,
  isRead: boolean
): NotificationState {
  const target = state.items.find((item) => item.id === id);
  if (!target || target.isRead === isRead) return state;

  const unreadDelta = isRead ? -1 : 1;

  return {
    ...state,
    items: state.items.map((item) =>
      item.id === id ? { ...item, isRead } : item
    ),
    unreadCount: Math.max(0, state.unreadCount + unreadDelta),
  };
}

function applyMarkAllRead(state: NotificationState): NotificationState {
  const hasUnreadItems = state.items.some((item) => !item.isRead);
  if (!hasUnreadItems && state.unreadCount === 0) return state;

  return {
    ...state,
    items: state.items.map((item) =>
      item.isRead ? item : { ...item, isRead: true }
    ),
    unreadCount: 0,
  };
}

export function notificationReducer(
  state: NotificationState,
  action: NotificationAction
): NotificationState {
  switch (action.type) {
    case "reset":
      return initialNotificationState;
    case "fetchStart":
      return { ...state, status: "loading", error: null };
    case "fetchSuccess":
      return applyFetchSuccess(state, action.page, action.replace);
    case "fetchError":
      return { ...state, status: "error", error: action.message };
    case "receive":
      return applyReceive(state, action.notification);
    case "setRead":
      return applySetRead(state, action.id, action.isRead);
    case "markAllRead":
      return applyMarkAllRead(state);
    case "loadMoreStart":
      return { ...state, isLoadingMore: true, loadMoreError: null };
    case "loadMoreError":
      return {
        ...state,
        isLoadingMore: false,
        loadMoreError: action.message,
      };
  }
}
