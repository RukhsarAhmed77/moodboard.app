import Button from './Button'

export default function Modal({ isOpen, title, onClose, onConfirm, children }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-[#111111] rounded-2xl p-8 w-96 shadow-2xl border border-[#222222]">
        <h2 className="text-2xl font-serif font-bold text-white mb-6">{title}</h2>
        <div className="mb-8">
          {children}
        </div>
        <div className="flex gap-3 justify-end">
          <Button
            onClick={onClose}
            variant="secondary"
            size="md"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            variant="primary"
            size="md"
          >
            Create
          </Button>
        </div>
      </div>
    </div>
  )
}
