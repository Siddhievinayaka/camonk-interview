import { useState } from 'react';
import { useCreateBlog } from '@/hooks/useBlogs';

interface CreateBlogFormProps {
  onClose: () => void;
}

export default function CreateBlogForm({ onClose }: CreateBlogFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    coverImage: '',
    content: '',
  });

  const createBlogMutation = useCreateBlog();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const categoryArray = formData.category
      .split(',')
      .map(cat => cat.trim().toUpperCase())
      .filter(cat => cat.length > 0);

    createBlogMutation.mutate({
      title: formData.title,
      category: categoryArray,
      description: formData.description,
      coverImage: formData.coverImage,
      content: formData.content,
    }, {
      onSuccess: () => {
        onClose();
        setFormData({
          title: '',
          category: '',
          description: '',
          coverImage: '',
          content: '',
        });
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <form onSubmit={handleSubmit} className="bg-white border rounded-lg p-4 space-y-3 w-full max-w-md">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-900">Create Blog</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">×</button>
        </div>

        <input
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />

        <input
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Categories (comma-separated)"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          required
        />

        <input
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
        />

        <input
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Cover Image URL"
          value={formData.coverImage}
          onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
          required
        />

        <textarea
          className="w-full border rounded px-3 py-2 text-sm"
          placeholder="Content"
          rows={4}
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          required
        />

        <button 
          type="submit"
          disabled={createBlogMutation.isPending}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md text-sm"
        >
          {createBlogMutation.isPending ? 'Publishing...' : 'Publish'}
        </button>
      </form>
    </div>
  );
}