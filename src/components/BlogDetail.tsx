import { useBlog } from '@/hooks/useBlogs';
// import { Blog } from "@/types/blog";

interface BlogDetailProps {
  blogId: string | null;
}

export default function BlogDetail({ blogId }: BlogDetailProps) {
  const { data: blog, isLoading, error } = useBlog(blogId || '');

  if (isLoading) {
    return (
      <article className="bg-white rounded-xl border shadow-sm overflow-hidden animate-pulse">
        <div className="w-full h-64 md:h-80 bg-gray-200"></div>
        <div className="p-6 space-y-4">
          <div className="h-4 bg-gray-200 rounded w-32"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-10 bg-gray-200 rounded w-32"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      </article>
    );
  }

  if (error || !blog) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-500">
        Select a blog to read
      </div>
    );
  }

  return (
    <article className="bg-white rounded-xl border shadow-sm overflow-hidden">
      {/* Image */}
      <img
        src={blog.coverImage}
        alt={blog.title}
        className="w-full h-64 md:h-80 object-cover"
      />

      <div className="p-6 space-y-5">
        {/* Meta */}
        <div className="text-sm text-indigo-600 font-medium">
          {blog.category.join(", ")} • 5 min read
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          {blog.title}
        </h1>

        {/* Share Button */}
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm">
          Share Article
        </button>

        {/* Info */}
        <div className="grid grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg text-sm">
          <div>
            <p className="text-gray-500">Category</p>
            <p className="font-medium">{blog.category[0]}</p>
          </div>
          <div>
            <p className="text-gray-500">Read Time</p>
            <p className="font-medium">5 mins</p>
          </div>
          <div>
            <p className="text-gray-500">Date</p>
            <p className="font-medium">
              {new Date(blog.date).toDateString()}
            </p>
          </div>
        </div>

        {/* Content */}
        <p className="text-gray-700 leading-relaxed">
          {blog.content}
        </p>

        {/* Quote */}
        <blockquote className="border-l-4 border-indigo-600 bg-indigo-50 p-4 rounded italic text-gray-700">
          "The accountant of the future will be a data scientist, a storyteller,
          and a strategic partner."
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t">
          <div className="w-10 h-10 rounded-full bg-gray-300" />
          <div>
            <p className="text-sm font-medium">Arjun Mehta</p>
            <p className="text-xs text-gray-500">
              Senior Financial Analyst
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}