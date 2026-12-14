// Every post list lives under ["posts"], so invalidating that key refreshes
// the feed, profile grids, bookmarks and post details together.
export const queryKeys = {
  posts: {
    all: ["posts"],
    feed: () => ["posts", "feed"],
    detail: (postId) => ["posts", "detail", postId],
    byUser: (userId) => ["posts", "user", userId],
    bookmarks: () => ["posts", "bookmarks"],
  },
  comments: (postId) => ["comments", postId],
  profile: {
    all: ["profile"],
    me: () => ["profile", "me"],
    byId: (userId) => ["profile", userId],
  },
};
