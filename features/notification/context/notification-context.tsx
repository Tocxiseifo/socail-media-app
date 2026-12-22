"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import { toast } from "sonner";

import { useAuth } from "@/features/auth/context";
import { socket } from "@/lib/socket";
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../data.client";
import { mapNotificationToDTO } from "../mappers/notificationMapper";
import { socketNotificationSchema } from "../schemas/notification";
import {
  initialNotificationState,
  notificationReducer,
  type NotificationState,
} from "./notification-reducer";

interface NotificationActions {
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
}

const NotificationStateContext = createContext<NotificationState | undefined>(
  undefined
);
const NotificationUnreadContext = createContext<number | undefined>(undefined);
const NotificationActionsContext = createContext<
  NotificationActions | undefined
>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const userId = user?.id ?? null;
  const [state, dispatch] = useReducer(
    notificationReducer,
    initialNotificationState
  );

  const stateRef = useRef(state);
  const userIdRef = useRef(userId);
  const requestIdRef = useRef(0);
  const inFlightRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    userIdRef.current = userId;
  }, [userId]);

  const refresh = useCallback(async (): Promise<void> => {
    if (!userIdRef.current) return;
    if (inFlightRef.current) return inFlightRef.current;

    const requestId = ++requestIdRef.current;
    const request = (async () => {
      dispatch({ type: "fetchStart" });
      try {
        const page = await getNotifications(1);
        if (requestId !== requestIdRef.current) return;
        dispatch({ type: "fetchSuccess", page, replace: true });
      } catch {
        if (requestId !== requestIdRef.current) return;
        dispatch({
          type: "fetchError",
          message: "Couldn't load notifications.",
        });
      }
    })();

    inFlightRef.current = request;
    void request.finally(() => {
      if (inFlightRef.current === request) {
        inFlightRef.current = null;
      }
    });

    return request;
  }, []);

  useEffect(() => {
    if (isLoading) return;

    if (!userId) {
      requestIdRef.current += 1;
      inFlightRef.current = null;
      dispatch({ type: "reset" });
      return;
    }

    void refresh();
  }, [isLoading, userId, refresh]);

  useEffect(() => {
    const handleNotification = (payload: unknown) => {
      if (!userIdRef.current) return;

      const parsed = socketNotificationSchema.safeParse(payload);
      if (!parsed.success) return;

      dispatch({
        type: "receive",
        notification: mapNotificationToDTO(parsed.data),
      });
    };

    socket.on("notification", handleNotification);
    return () => {
      socket.off("notification", handleNotification);
    };
  }, []);

  const loadMore = useCallback(async (): Promise<void> => {
    const current = stateRef.current;
    if (current.isLoadingMore || current.page >= current.totalPages) return;

    const activeUserId = userIdRef.current;
    if (!activeUserId) return;

    dispatch({ type: "loadMoreStart" });
    try {
      const page = await getNotifications(current.page + 1);
      if (userIdRef.current !== activeUserId) return;
      dispatch({ type: "fetchSuccess", page, replace: false });
    } catch {
      dispatch({
        type: "loadMoreError",
        message: "Couldn't load more notifications.",
      });
    }
  }, []);

  const markAsRead = useCallback(async (notificationId: string) => {
    const target = stateRef.current.items.find(
      (item) => item.id === notificationId
    );
    if (!target || target.isRead) return;

    dispatch({ type: "setRead", id: notificationId, isRead: true });
    try {
      await markNotificationAsRead(notificationId);
    } catch {
      dispatch({ type: "setRead", id: notificationId, isRead: false });
      toast.error("Couldn't mark notification as read");
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    if (stateRef.current.unreadCount === 0) return;

    dispatch({ type: "markAllRead" });
    try {
      await markAllNotificationsAsRead();
    } catch {
      toast.error("Couldn't mark all notifications as read");
      void refresh();
    }
  }, [refresh]);

  const actions = useMemo<NotificationActions>(
    () => ({ refresh, loadMore, markAsRead, markAllAsRead }),
    [refresh, loadMore, markAsRead, markAllAsRead]
  );

  return (
    <NotificationActionsContext.Provider value={actions}>
      <NotificationUnreadContext.Provider value={state.unreadCount}>
        <NotificationStateContext.Provider value={state}>
          {children}
        </NotificationStateContext.Provider>
      </NotificationUnreadContext.Provider>
    </NotificationActionsContext.Provider>
  );
}

export function useNotifications(): NotificationState {
  const context = useContext(NotificationStateContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return context;
}

export function useNotificationUnreadCount(): number {
  const context = useContext(NotificationUnreadContext);
  if (context === undefined) {
    throw new Error(
      "useNotificationUnreadCount must be used within NotificationProvider"
    );
  }
  return context;
}

export function useNotificationActions(): NotificationActions {
  const context = useContext(NotificationActionsContext);
  if (!context) {
    throw new Error(
      "useNotificationActions must be used within NotificationProvider"
    );
  }
  return context;
}
