import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import ImageCard from './ImageCard'

export default function Board({ cards, onUpdateCards, onDeleteCard, selectedCardId, onSelectCard }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      distance: 8,
    })
  )

  const handleDragEnd = (event) => {
    const { active, delta } = event

    const updatedCards = cards.map((card) => {
      if (card.id === active.id) {
        return {
          ...card,
          x: (card.x || 0) + delta.x,
          y: (card.y || 0) + delta.y,
        }
      }
      return card
    })

    onUpdateCards(updatedCards)
  }

  const handleCanvasClick = (e) => {
    if (e.target === e.currentTarget) {
      onSelectCard(null)
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div 
        className="flex-1 relative bg-gradient-to-br from-[#0a0a0a] to-[#111111] overflow-hidden"
        onClick={handleCanvasClick}
      >
        {cards.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <p className="text-lg font-medium">Search and add images to your board</p>
              <p className="text-sm mt-2">Use the search panel on the right to find inspiration</p>
            </div>
          </div>
        ) : (
          cards.map((card) => (
            <div
              key={card.id}
              style={{
                position: 'absolute',
                left: `${card.x}px`,
                top: `${card.y}px`,
              }}
            >
              <ImageCard 
                image={card} 
                onDelete={onDeleteCard}
                isSelected={selectedCardId === card.id}
                onSelect={() => onSelectCard(card.id)}
              />
            </div>
          ))
        )}
      </div>
    </DndContext>
  )
}



