import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Board from '../components/Board'
import SearchPanel from '../components/SearchPanel'
import Button from '../components/Button'
import ConfirmDialog from '../components/ConfirmDialog'
import { useSupabase } from '../hooks/useSupabase'

export default function BoardPage({ user, onLogout }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [boardName, setBoardName] = useState('')
  const [editingName, setEditingName] = useState(false)
  const [editName, setEditName] = useState('')
  const [cards, setCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [selectedCardId, setSelectedCardId] = useState(null)
  const { getBoard, updateBoard } = useSupabase()

  useEffect(() => {
    loadBoard()
  }, [id])

  const loadBoard = async () => {
    try {
      const board = await getBoard(id)
      if (board) {
        setBoardName(board.name)
        setEditName(board.name)
        setCards(board.images || [])
      }
    } catch (error) {
      console.error('Error loading board:', error)
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleAddImage = async (image) => {
    const newCard = {
      id: Date.now().toString(),
      ...image,
      x: Math.random() * 200,
      y: Math.random() * 200,
    }
    const updatedCards = [...cards, newCard]
    setCards(updatedCards)

    try {
      await updateBoard(id, { images: updatedCards })
    } catch (error) {
      console.error('Error saving image:', error)
    }
  }

  const handleUpdateCards = (updatedCards) => {
    setCards(updatedCards)
    try {
      updateBoard(id, { images: updatedCards })
    } catch (error) {
      console.error('Error updating cards:', error)
    }
  }

  const handleDeleteCard = (cardId) => {
    const updatedCards = cards.filter(card => card.id !== cardId)
    setCards(updatedCards)
    updateBoard(id, { images: updatedCards }).catch(error => {
      console.error('Error deleting card:', error)
    })
  }

  const handleRenameBoardClick = () => {
    setEditingName(true)
    setEditName(boardName)
  }

  const handleSaveNameClick = async () => {
    if (editName.trim()) {
      setBoardName(editName)
      setEditingName(false)
      try {
        await updateBoard(id, { name: editName })
      } catch (error) {
        console.error('Error renaming board:', error)
      }
    }
  }

  const handleClearAll = () => {
    setShowClearConfirm(true)
  }

  const handleConfirmClear = async () => {
    try {
      setCards([])
      await updateBoard(id, { images: [] })
      setShowClearConfirm(false)
    } catch (error) {
      console.error('Error clearing board:', error)
      setShowClearConfirm(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="flex h-screen flex-col">
        {/* Header */}
        <header className="bg-[#0a0a0a] border-b border-[#222222] p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="text-amber-500 hover:text-amber-400 font-semibold text-sm transition"
            >
              ← Moodboards
            </button>

            {editingName ? (
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onBlur={handleSaveNameClick}
                onKeyPress={(e) => e.key === 'Enter' && handleSaveNameClick()}
                autoFocus
                className="bg-[#111111] border border-[#222222] rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent font-serif font-bold text-xl"
              />
            ) : (
              <h1
                onClick={handleRenameBoardClick}
                className="text-xl font-serif font-bold text-white cursor-pointer hover:text-amber-500 transition"
                title="Click to rename"
              >
                {boardName}
              </h1>
            )}
          </div>

          <div className="flex gap-4 items-center">
            <span className="text-gray-400 text-sm">
              🖼️ {cards.length}
            </span>
            
            <Button
              onClick={() => {
                if (selectedCardId) {
                  handleDeleteCard(selectedCardId)
                  setSelectedCardId(null)
                }
              }}
              variant="success"
              size="sm"
              disabled={!selectedCardId}
              title={selectedCardId ? 'Delete selected image' : 'Select an image to delete'}
            >
              Delete
            </Button>
            
            {cards.length > 0 && (
              <Button
                onClick={handleClearAll}
                variant="danger"
                size="sm"
              >
                Clear All
              </Button>
            )}
            <span className="text-gray-600 text-sm border-l border-[#222222] pl-4">
              {user.email}
            </span>
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
            >
              Sign Out
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden">
          <Board 
            cards={cards} 
            onUpdateCards={handleUpdateCards} 
            onDeleteCard={handleDeleteCard}
            selectedCardId={selectedCardId}
            onSelectCard={setSelectedCardId}
          />
          <SearchPanel onImageSelect={handleAddImage} />
        </div>
      </div>

      <ConfirmDialog
        isOpen={showClearConfirm}
        title="Clear All Images"
        message={`This will delete all ${cards.length} image${cards.length !== 1 ? 's' : ''} from this board. This cannot be undone.`}
        confirmText="Clear All"
        cancelText="Cancel"
        isDangerous={true}
        onConfirm={handleConfirmClear}
        onCancel={() => setShowClearConfirm(false)}
      />
    </div>
  )
}

