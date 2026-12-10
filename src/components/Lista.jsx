export default function Lista({ tarefas, aoAlternar, aoRemover }) {
  if (!tarefas.length) return <p className="text-slate-600">Nenhuma tarefa cadastrada.</p>

  return (
    <ul className="space-y-2">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-start justify-between gap-3 rounded-lg bg-white p-3">
          <label className="flex min-w-0 items-start gap-2">
            <input type="checkbox" className="mt-1" checked={tarefa.concluida} onChange={() => aoAlternar(tarefa.id)} />
            <span className={`break-words ${tarefa.concluida ? 'text-slate-500 line-through' : ''}`}>{tarefa.titulo}</span>
          </label>
          <button className="text-rose-700 underline" aria-label={`Remover ${tarefa.titulo}`} onClick={() => aoRemover(tarefa.id)}>Remover</button>
        </li>
      ))}
    </ul>
  )
}
