import { useDraggable } from '@dnd-kit/core'

export default function ImageCard({ image, onDelete, isSelected, onSelect }) {
  const { setNodeRef, transform, isDragging, listeners, attributes } = useDraggable({
    id: image.id,
  })

  const style = {
    ...(transform && {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    }),
    touchAction: 'none',
  }

  const handleCardClick = (e) => {
    // Stop propagation to prevent canvas deselection
    e.stopPropagation()
  }

  const handleCardDoubleClick = (e) => {
    // Stop propagation and only select if not dragging
    e.stopPropagation()
    if (!isDragging) {
      onSelect()
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={handleCardClick}
      onDoubleClick={handleCardDoubleClick}
      {...listeners}
      {...attributes}
      className={`bg-white rounded-xl overflow-hidden shadow-lg cursor-grab active:cursor-grabbing border-2 transition w-72 group relative select-none ${
        isSelected 
          ? 'border-amber-500 shadow-amber-500/50 shadow-xl' 
          : 'border-gray-300 hover:border-amber-500 shadow-amber-500/20'
      } ${isDragging ? 'shadow-2xl z-50 opacity-95 cursor-none' : ''}`}
    >
      <div className="relative w-full h-80">
        <img
          src={image.urls?.regular || image.url}
          alt={image.alt_description || 'Board image'}
          className="w-full h-80 object-cover"
          draggable={false}
        />
      </div>

      <div className="p-4">
        <p className="text-sm text-gray-700 truncate mb-2 font-medium">
          {image.description || image.alt_description || 'Untitled'}
        </p>
        {image.user?.name && (
          <p className="text-xs text-gray-500">
            📷 {image.user.name}
          </p>
        )}
      </div>
    </div>
  )
}



