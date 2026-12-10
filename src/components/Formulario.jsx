import { useState } from 'react'

export default function Formulario({ aoAdicionar }) {
  const [texto, setTexto] = useState('')

  function enviar(event) {
    event.preventDefault()
    const titulo = texto.trim()
    if (!titulo) return
    aoAdicionar(titulo)
    setTexto('')
  }

  return (
    <form onSubmit={enviar} className="space-y-2">
      <label htmlFor="tarefa" className="block font-semibold">Nova tarefa</label>
      <div className="flex flex-wrap gap-2">
        <input id="tarefa" required value={texto} onChange={(event) => setTexto(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white p-2" />
        <button disabled={!texto.trim()} className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:bg-slate-500">Adicionar</button>
      </div>
    </form>
  )
}
