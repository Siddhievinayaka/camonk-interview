import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BlogList from './components/BlogList';
import BlogDetail from './components/BlogDetail';
import CreateBlogForm from './components/CreateBlogForm';
import Footer from './components/Footer';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const scrollToArticles = () => {
    document.getElementById('articles-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        
        
      />
      <Hero 
        onExploreClick={scrollToArticles}
        onWriteClick={() => setShowCreateForm(true)}
      />

      <main id="articles-section" className="max-w-7xl mx-auto px-4 py-12">
        <div className="
    grid 
    grid-cols-1 
    min-[600px]:grid-cols-2 
    min-[900px]:grid-cols-12 
    gap-8
  ">
          {/* Blog List */}
          <div className="
      min-[600px]:col-span-1
      min-[900px]:col-span-4
      max-h-[500px] 
      overflow-y-auto
    ">
            <BlogList
              selectedBlogId={selectedBlogId}
              onBlogSelect={setSelectedBlogId}
            />
          </div>

          {/* Blog Detail */}
          <div className="
      min-[600px]:col-span-1
      min-[900px]:col-span-8
    ">
            <BlogDetail blogId={selectedBlogId} />
          </div>
        </div>
      </main>


      <Footer />

      {showCreateForm && (
        <CreateBlogForm onClose={() => setShowCreateForm(false)} />
      )}

      <button
        onClick={() => setShowCreateForm(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg"
      >
        +
      </button>
    </div>
  );
}

export default App;