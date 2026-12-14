export default function PostGrid({ posts, emptyMessage, onSelect }) {
  if (posts.length === 0) {
    return <p className="text-center text-gray-500 py-16">{emptyMessage}</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-1 py-4">
      {posts.map((post) => (
        <button
          key={post._id}
          type="button"
          onClick={() => onSelect(post)}
          aria-label="Open post"
          className="group relative block aspect-square bg-gray-100 overflow-hidden"
        >
          {post.image ? (
            <img src={post.image} alt="" loading="lazy" className="w-full h-full object-cover" />
          ) : (
            <span className="w-full h-full flex items-center justify-center p-3 text-sm text-center text-gray-700 line-clamp-6">
              {post.body}
            </span>
          )}
          <span className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />
        </button>
      ))}
    </div>
  );
}
