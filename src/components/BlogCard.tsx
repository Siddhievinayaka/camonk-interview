import { Blog } from "@/types/blog";

export default function BlogCard({
  blog,
  onSelect,
  active,
}: {
  blog: Blog;
  onSelect: () => void;
  active?: boolean;
}) {
  return (
    <div
      onClick={onSelect}
      className={`cursor-pointer rounded-lg border p-4 transition
        ${active ? "border-indigo-600 shadow-md" : "hover:shadow"}
      `}
    >
      <div className="flex justify-between text-xs text-gray-500">
        <span className="uppercase tracking-wide">
          {blog.category[0]}
        </span>
        <span>2 min read</span>
      </div>

      <h3 className="mt-2 font-semibold text-gray-900">
        {blog.title}
      </h3>

      <p className="mt-1 text-sm text-gray-600 line-clamp-2">
        {blog.description}
      </p>

      <span className="inline-block mt-3 text-xs bg-gray-100 px-2 py-1 rounded">
        Featured
      </span>
    </div>
  );
}