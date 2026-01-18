import { useBlogs } from '@/hooks/useBlogs';
import BlogCard from "./BlogCard";

interface BlogListProps {
  selectedBlogId: string | null;
  onBlogSelect: (id: string) => void;
}

export default function BlogList({
  selectedBlogId,
  onBlogSelect,
}: BlogListProps) {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <aside className="space-y-4 mt-11" style={{marginTop:"33px"}}>
        <h2 className="font-semibold text-gray-900">Latest Articles</h2>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-lg border p-4 animate-pulse">
              <div className="h-3 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      </aside>
    );
  }

  if (error || !blogs) {
    return (
      <aside className="space-y-4">
        <h2 className="font-semibold text-gray-900">Latest Articles</h2>
        <div className="text-red-600 text-sm">Failed to load articles</div>
      </aside>
    );
  }

  return (
    <aside className="space-y-4">
      <h2 className="font-semibold text-gray-900">
        Latest Articles
      </h2>

      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          active={blog.id === selectedBlogId}
          onSelect={() => onBlogSelect(blog.id)}
        />
      ))}
    </aside>
  );
}