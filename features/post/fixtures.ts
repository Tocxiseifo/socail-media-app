// TEMPORARY (mock data): delete when the post backend is fully wired.
import type { PostAuthor, PostDTO } from "./types/post";

const mockAuthors: Record<string, PostAuthor> = {
  mira: {
    _id: "0198c7a2-7b6a-7d5f-9f3e-2b1d4a6c8e10",
    username: "mira",
    displayName: "Mira Kova",
    avatarUrl: null,
  },
  jonas: {
    _id: "0198c7a2-7b6a-7d5f-9f3e-2b1d4a6c8e11",
    username: "jonas",
    displayName: "Jonas Reinholt",
    avatarUrl: null,
  },
  aiko: {
    _id: "0198c7a2-7b6a-7d5f-9f3e-2b1d4a6c8e12",
    username: "aiko",
    displayName: "Aiko Tanabe",
    avatarUrl: null,
  },
  felix: {
    _id: "0198c7a2-7b6a-7d5f-9f3e-2b1d4a6c8e13",
    username: "felix",
    displayName: "Felix Aranda",
    avatarUrl: null,
  },
};

function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

// Inline SVG so fixture posts render an image without requesting a missing file.
const FIXTURE_GRADIENT = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'>" +
    "<defs>" +
    "<linearGradient id='a' x1='0' y1='0' x2='1' y2='1'>" +
    "<stop offset='0' stop-color='#7c5cff'/>" +
    "<stop offset='0.5' stop-color='#3a2a6b'/>" +
    "<stop offset='1' stop-color='#0d0b14'/>" +
    "</linearGradient>" +
    "<radialGradient id='b' cx='0.25' cy='0.2' r='0.8'>" +
    "<stop offset='0' stop-color='#c4b5fd' stop-opacity='0.55'/>" +
    "<stop offset='1' stop-color='#c4b5fd' stop-opacity='0'/>" +
    "</radialGradient>" +
    "</defs>" +
    "<rect width='1600' height='900' fill='url(#a)'/>" +
    "<rect width='1600' height='900' fill='url(#b)'/>" +
    "</svg>"
)}`;

export const mockPosts: PostDTO[] = [
  {
    id: "0198c7a3-0000-7000-8000-000000000001",
    author: mockAuthors.aiko,
    text: "Rewatched In the Mood for Love tonight. Every frame is a painting you have to sit very still to see.",
    imageUrl: null,
    likeCount: 24,
    commentCount: 3,
    likedByMe: false,
    createdAt: minutesAgo(18),
    editedAt: null,
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000002",
    author: mockAuthors.jonas,
    text: "Hot take: the best camera is the one small enough to always be in your coat pocket. Shot this whole series on a compact.",
    imageUrl: FIXTURE_GRADIENT,
    likeCount: 132,
    commentCount: 12,
    likedByMe: true,
    createdAt: minutesAgo(95),
    editedAt: null,
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000003",
    author: mockAuthors.felix,
    text: "Uninstalled four apps from my phone this week. My attention span sent a thank-you note.",
    imageUrl: null,
    likeCount: 87,
    commentCount: 5,
    likedByMe: false,
    createdAt: minutesAgo(260),
    editedAt: minutesAgo(200),
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000004",
    author: mockAuthors.mira,
    text: "Late-night studio session. New print series is almost there — violet hour on matte paper hits different.",
    imageUrl: FIXTURE_GRADIENT,
    likeCount: 56,
    commentCount: 8,
    likedByMe: false,
    createdAt: minutesAgo(420),
    editedAt: null,
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000005",
    author: mockAuthors.jonas,
    text: "Reading rule I keep coming back to: if a book hasn't earned page 50 by page 50, it never will.",
    imageUrl: null,
    likeCount: 41,
    commentCount: 9,
    likedByMe: false,
    createdAt: minutesAgo(900),
    editedAt: null,
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000006",
    author: mockAuthors.aiko,
    text: "The city at 5am belongs to bakers, runners, and people who forgot to sleep. Tonight I was two of those.",
    imageUrl: null,
    likeCount: 73,
    commentCount: 4,
    likedByMe: true,
    createdAt: minutesAgo(1500),
    editedAt: null,
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000007",
    author: mockAuthors.felix,
    text: "Portfolio advice nobody asks for: your best work is the piece you almost didn't publish.",
    imageUrl: null,
    likeCount: 210,
    commentCount: 17,
    likedByMe: false,
    createdAt: minutesAgo(2600),
    editedAt: null,
  },
  {
    id: "0198c7a3-0000-7000-8000-000000000008",
    author: mockAuthors.mira,
    text: "Reminder that 'curated' just means caring enough to choose. Choose fewer things, better.",
    imageUrl: null,
    likeCount: 98,
    commentCount: 6,
    likedByMe: false,
    createdAt: minutesAgo(4300),
    editedAt: null,
  },
];
