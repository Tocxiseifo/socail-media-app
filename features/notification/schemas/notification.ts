import { z } from "zod";

export const socketNotificationSchema = z.object({
  _id: z.string(),
  sender: z.object({
    _id: z.string(),
    username: z.string(),
    displayName: z.string().optional(),
    avatar: z.string().nullish(),
  }),
  targetId: z.string(),
  type: z.enum(["follow", "like", "comment"]),
  isRead: z.boolean(),
  createdAt: z.string(),
});
