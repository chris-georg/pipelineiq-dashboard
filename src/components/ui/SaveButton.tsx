import { useState } from 'react'
import { Check, Loader2 } from 'lucide-react'

interface SaveButtonProps {
  onSave: () => Promise<void>
}

type SaveState = 'idle' | 'saving' | 'saved'

export function SaveButton({ onSave }: SaveButtonProps) {
  const [state, setState] = useState<SaveState>('idle')

  async function handleClick() {
    setState('saving')
    await onSave()
    setState('saved')
    setTimeout(() => setState('idle'), 2000)
  }

  return (
    <button
      onClick={handleClick}
      disabled={state === 'saving'}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
        state === 'saved'
          ? 'bg-green-400/10 text-green-400 border border-green-400/30'
          : 'bg-cyan-400 text-black hover:bg-cyan-300 disabled:opacity-60'
      }`}
    >
      {state === 'saving' && <Loader2 size={15} className="animate-spin" />}
      {state === 'saved' && <Check size={15} />}
      {state === 'idle' && 'Save changes'}
      {state === 'saving' && 'Saving...'}
      {state === 'saved' && 'Saved'}
    </button>
  )
}