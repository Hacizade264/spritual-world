import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';

const CommunityWallPage = () => {
  const { user } = useApp();
  const [communityPosts, setCommunityPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [newName, setNewName] = useState(user?.name || '');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Hamısı', icon: '🌟' },
    { id: 'gratitude', name: 'Təşəkkür', icon: '🙏' },
    { id: 'intention', name: 'Niyyət', icon: '✨' },
    { id: 'experience', name: 'Təcrübə', icon: '🌙' },
    { id: 'question', name: 'Sual', icon: '❓' }
  ];

  useEffect(() => {
    const savedPosts = localStorage.getItem('communityPosts');
    if (savedPosts) {
      setCommunityPosts(JSON.parse(savedPosts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('communityPosts', JSON.stringify(communityPosts));
  }, [communityPosts]);

  const submitPost = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      text: newPost,
      author: newName || 'Anonim',
      likes: 0,
      timestamp: new Date().toISOString(), // ISO formatında saxlayırıq
      category: selectedCategory === 'all' ? 'intention' : selectedCategory
    };

    setCommunityPosts(prev => [post, ...prev]);
    setNewPost('');
  };

  const likePost = (postId) => {
    setCommunityPosts(prev =>
      prev.map(post =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-white to-purple-200 pt-24">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4 animate-float">💌</div>
          <h1 className="font-cinzel text-4xl font-bold text-gray-800 mb-4">
            İcma Divarı
          </h1>
          <p className="font-inter text-gray-700 max-w-2xl mx-auto">
            Niyyətlərinizi, təşəkkürlərinizi və ruhani təcrübələrinizi icma ilə paylaşın
          </p>
        </div>
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-200 mb-8">
          <form onSubmit={submitPost}>
            <div className="mb-4">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Adınızı daxil edin..."
                className="w-full p-3 mb-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-gray-700"
              />

              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Niyyətinizi, təşəkkürünüzü və ya təcrübənizi paylaşın..."
                className="w-full p-4 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none text-gray-700"
                rows="4"
              />
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {categories.slice(1).map(category => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-sm transition-all ${
                    selectedCategory === category.id
                      ? 'bg-pink-600 text-white'
                      : 'bg-pink-50 text-gray-700 hover:bg-pink-100'
                  }`}
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-3 rounded-xl font-inter font-medium hover:shadow-lg transition-all duration-300"
            >
              Paylaş ✨
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                selectedCategory === category.id
                  ? 'bg-pink-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-pink-50 border border-pink-200'
              }`}
            >
              <span>{category.icon}</span>
              <span className="font-inter text-sm">{category.name}</span>
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {communityPosts
            .filter(post => selectedCategory === 'all' || post.category === selectedCategory)
            .map(post => (
              <div key={post.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-pink-200 animate-fade-in">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                      {post.author[0]}
                    </div>
                    <div>
                      <p className="font-inter font-medium text-gray-800">{post.author}</p>
                      <p className="font-inter text-sm text-gray-500">
                        {new Date(post.timestamp).toLocaleDateString('az-AZ')}
                      </p>
                    </div>
                  </div>
                  <span className="text-2xl">
                    {categories.find(c => c.id === post.category)?.icon || '✨'}
                  </span>
                </div>

                <p className="font-inter text-gray-700 leading-relaxed mb-4">
                  {post.text}
                </p>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => likePost(post.id)}
                    className="flex items-center space-x-2 text-pink-600 hover:text-pink-700 transition-colors"
                  >
                    <span className="text-xl">❤️</span>
                    <span className="font-inter text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors">
                    <span className="text-xl">🌿</span>
                    <span className="font-inter text-sm">Dəstək</span>
                  </button>
                </div>
              </div>
            ))}
        </div>

        {communityPosts.filter(post => selectedCategory === 'all' || post.category === selectedCategory).length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌸</div>
            <h3 className="font-cinzel text-xl text-gray-600 mb-2">Hələ paylaşım yoxdur</h3>
            <p className="font-inter text-gray-500">İlk paylaşımı siz edin!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityWallPage;
