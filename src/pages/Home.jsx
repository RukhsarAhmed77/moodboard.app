import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import { useSupabase } from '../hooks/useSupabase'

export default function Home({ user, onLogout }) {
  const [boards, setBoards] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [boardName, setBoardName] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredBoards, setFilteredBoards] = useState([])
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [boardToDelete, setBoardToDelete] = useState(null)
  const navigate = useNavigate()
  const { createBoard, getBoards, deleteBoard } = useSupabase()

  useEffect(() => {
    loadBoards()
  }, [])

  useEffect(() => {
    // Filter boards based on search query
    if (searchQuery.trim()) {
      setFilteredBoards(
        boards.filter(b =>
          b.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    } else {
      setFilteredBoards(boards)
    }
  }, [searchQuery, boards])

  const loadBoards = async () => {
    try {
      const data = await getBoards()
      setBoards(data || [])
    } catch (error) {
      console.error('Error loading boards:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateBoard = async () => {
    if (!boardName.trim()) return

    try {
      const newBoard = await createBoard(boardName)
      setBoardName('')
      setShowModal(false)
      navigate(`/board/${newBoard.id}`)
    } catch (error) {
      console.error('Error creating board:', error)
    }
  }

  const handleDeleteBoard = async (id, e) => {
    e.stopPropagation()
    setBoardToDelete(id)
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = async () => {
    if (!boardToDelete) return
    try {
      await deleteBoard(boardToDelete)
      setBoards(boards.filter(b => b.id !== boardToDelete))
      setShowDeleteConfirm(false)
      setBoardToDelete(null)
    } catch (error) {
      console.error('Error deleting board:', error)
      setShowDeleteConfirm(false)
      setBoardToDelete(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="bg-[#0a0a0a] border-b border-[#222222] sticky top-0 z-40">
        <div className="max-w-full px-8 h-16 flex items-center justify-between">
          <h1 className="text-3xl font-serif font-bold">
            <span className="text-amber-500">M</span>
            <span className="text-white">oodboard</span>
          </h1>

          <div className="flex items-center gap-6">
            <span className="text-gray-400 text-sm">{user.email}</span>
            <Button
              onClick={onLogout}
              variant="ghost"
              size="md"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-24">
          <h2 className="text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Collect, Organize & Share <br />
            <span className="text-amber-500">Your Visual Ideas</span>
          </h2>
          <p className="text-xl text-gray-300 mb-4 max-w-3xl mx-auto">
            Moodboard is your creative workspace for gathering inspiration, organizing visual ideas, and bringing your vision to life. Whether you're a designer, architect, or creative professional, streamline your creative process.
          </p>
          <p className="text-base text-gray-400 mb-10 max-w-2xl mx-auto">
            Save images, arrange them freely on interactive canvases, and access your collections anytime, anywhere. Fully synchronized and always available.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your boards..."
                className="w-full px-6 py-4 bg-[#111111] border border-[#222222] rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent shadow-lg text-white placeholder-gray-600"
              />
              <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-500">
                🔍
              </span>
            </div>
          </div>

          {/* Action Button */}
          <Button
            onClick={() => setShowModal(true)}
            variant="primary"
            size="lg"
          >
            + Create Your First Board
          </Button>
        </div>

        {/* Boards Grid */}
        <div className="mb-24">
          <h3 className="text-2xl font-serif font-bold text-white mb-8">Your Boards</h3>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
            </div>
          ) : filteredBoards.length === 0 && searchQuery ? (
            <div className="text-center text-gray-500 py-12">
              <p className="text-lg">No boards found matching "{searchQuery}"</p>
            </div>
          ) : filteredBoards.length === 0 ? (
            <div className="text-center py-16 bg-[#111111] border border-[#222222] rounded-lg">
              <div className="text-6xl mb-4">📌</div>
              <p className="text-xl text-gray-300 mb-4">No boards yet</p>
              <p className="text-gray-500 mb-8">Create your first board to start collecting inspiration and organizing your ideas</p>
              <Button
                onClick={() => setShowModal(true)}
                variant="primary"
                size="md"
              >
                Create Board Now
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBoards.map((board) => (
                <div
                  key={board.id}
                  onClick={() => navigate(`/board/${board.id}`)}
                  className="card cursor-pointer hover:border-amber-500/50 hover:bg-[#1a1a1a] transition group"
                >
                  {/* Image Preview Grid */}
                  <div className={`h-48 bg-[#1a1a1a] relative overflow-hidden rounded-t-xl ${
                    board.images && board.images.length > 0
                      ? board.images.length === 1
                        ? 'flex items-center justify-center'
                        : board.images.length === 2
                        ? 'grid grid-cols-2'
                        : board.images.length === 3
                        ? 'grid grid-cols-3'
                        : 'grid grid-cols-2 grid-rows-2'
                      : 'flex items-center justify-center'
                  }`}>
                    {board.images && board.images.length > 0 ? (
                      board.images.slice(0, 4).map((img, idx) => (
                        <img
                          key={idx}
                          src={img.urls?.small || img.url}
                          alt={img.alt_description || 'preview'}
                          className={`object-cover ${
                            board.images.length === 1
                              ? 'w-full h-full'
                              : board.images.length === 2
                              ? 'w-full h-full'
                              : board.images.length === 3
                              ? 'w-full h-full'
                              : 'w-full h-full'
                          }`}
                        />
                      ))
                    ) : (
                      <span className="text-4xl">🖼️</span>
                    )}

                    {/* Delete Button */}
                    <Button
                      onClick={(e) => handleDeleteBoard(board.id, e)}
                      variant="danger"
                      size="sm"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition"
                    >
                      🗑️
                    </Button>
                  </div>

                  {/* Board Info */}
                  <div className="p-6">
                    <h2 className="text-lg font-serif font-bold text-white mb-3 group-hover:text-amber-500 transition">
                      {board.name}
                    </h2>
                    <div className="flex justify-between items-center text-sm text-gray-400">
                      <span>🖼️ {board.images?.length || 0} images</span>
                      <span className="text-xs text-gray-600">
                        {new Date(board.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="mb-24 py-16 border-y border-[#222222]">
          <h3 className="text-3xl font-serif font-bold text-white text-center mb-14">Why Choose Moodboard?</h3>
          <div className="grid grid-cols-3 gap-8">
            <div className="p-8 bg-[#111111] border border-[#222222] rounded-lg hover:border-amber-500/50 transition">
              <div className="text-5xl mb-6">🖼️</div>
              <h4 className="font-serif font-bold text-white mb-3 text-lg">Collect Inspiration</h4>
              <p className="text-gray-400">Find and save high-quality images from Unsplash. Search in real-time and add images with a single click. Build your inspiration library effortlessly.</p>
            </div>
            <div className="p-8 bg-[#111111] border border-[#222222] rounded-lg hover:border-amber-500/50 transition">
              <div className="text-5xl mb-6">✨</div>
              <h4 className="font-serif font-bold text-white mb-3 text-lg">Organize Freely</h4>
              <p className="text-gray-400">Drag and position images anywhere on your canvas. Create custom layouts that reflect your creative vision. No grids, no limits – pure creative freedom.</p>
            </div>
            <div className="p-8 bg-[#111111] border border-[#222222] rounded-lg hover:border-amber-500/50 transition">
              <div className="text-5xl mb-6">💾</div>
              <h4 className="font-serif font-bold text-white mb-3 text-lg">Save & Sync</h4>
              <p className="text-gray-400">Everything saves instantly. Access your boards from any device. Perfect for teams and solo creators. All your ideas safe in the cloud.</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-8 mb-24 text-center">
          <div>
            <p className="text-4xl font-bold text-amber-500 mb-2">∞</p>
            <p className="text-gray-300 font-medium">Unlimited Boards</p>
            <p className="text-sm text-gray-500">Create as many moodboards as you need</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-amber-500 mb-2">⚡</p>
            <p className="text-gray-300 font-medium">Instant Sync</p>
            <p className="text-sm text-gray-500">Changes appear in real-time across devices</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-amber-500 mb-2">🔒</p>
            <p className="text-gray-300 font-medium">Your Data First</p>
            <p className="text-sm text-gray-500">Enterprise-grade security and privacy</p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-24 py-16">
          <h3 className="text-3xl font-serif font-bold text-white text-center mb-14">How It Works</h3>
          <div className="space-y-12 max-w-2xl mx-auto">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500 text-white font-bold text-lg">1</div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white mb-2 text-lg">Create a Board</h4>
                <p className="text-gray-400">Click "Create New Board" and give your project a name. Boards are organized automatically and ready to use.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500 text-white font-bold text-lg">2</div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white mb-2 text-lg">Search & Add Images</h4>
                <p className="text-gray-400">Use the search panel to find images from Unsplash. Real-time results mean instant inspiration. Click to add images to your board.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500 text-white font-bold text-lg">3</div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white mb-2 text-lg">Arrange Freely</h4>
                <p className="text-gray-400">Drag images around your canvas to create the perfect layout. Double-click to select and delete unwanted images. Customize your vision.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-amber-500 text-white font-bold text-lg">4</div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white mb-2 text-lg">Save Automatically</h4>
                <p className="text-gray-400">Every change is saved instantly. No manual saves needed. Access your boards anytime from any device.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-amber-900/20 to-orange-900/20 border border-amber-500/20 rounded-lg p-12 mb-24 text-center">
          <h3 className="text-3xl font-serif font-bold text-white mb-4">Ready to Start Creating?</h3>
          <p className="text-gray-300 mb-6 max-w-xl mx-auto">Join creative professionals using Moodboard to organize their inspiration and bring their designs to life.</p>
          <Button
            onClick={() => setShowModal(true)}
            variant="primary"
            size="lg"
          >
            Create Your Moodboard Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#111111] border-t border-[#222222] py-16 mt-32">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-serif font-bold text-white mb-4">Moodboard</h4>
              <p className="text-gray-500 text-sm">Your creative workspace for inspiration and organization.</p>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4">Product</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-amber-500 transition">Features</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Pricing</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Updates</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4">Resources</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-amber-500 transition">Documentation</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Tutorials</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-amber-500 transition">About</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Privacy</a></li>
                <li><a href="#" className="hover:text-amber-500 transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#222222] pt-8">
            <p className="text-gray-500 text-center text-sm">© 2026 Moodboard. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Create Board Modal */}
      <Modal
        isOpen={showModal}
        title="Create a New Board"
        onClose={() => {
          setShowModal(false)
          setBoardName('')
        }}
        onConfirm={handleCreateBoard}
      >
        <input
          type="text"
          value={boardName}
          onChange={(e) => setBoardName(e.target.value)}
          placeholder="e.g., Travel Inspo, UI Ideas..."
          className="w-full px-5 py-3 bg-[#1a1a1a] border border-[#333333] rounded-full text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          autoFocus
          onKeyPress={(e) => e.key === 'Enter' && handleCreateBoard()}
        />
      </Modal>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        title="Delete Board"
        message="This board and all its images will be permanently deleted. This cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        isDangerous={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setShowDeleteConfirm(false)
          setBoardToDelete(null)
        }}
      />
    </div>
  )
}



