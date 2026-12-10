import { useEffect, useState } from 'react'
import Formulario from './components/Formulario'
import Lista from './components/Lista'

export default function App() {
  const [tarefas, setTarefas] = useState([])
  const [segundos, setSegundos] = useState(0)
  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length
  const resumo = pendentes === 1 ? '1 tarefa pendente' : `${pendentes} tarefas pendentes`

  useEffect(() => {
    document.title = resumo
  }, [resumo])

  useEffect(() => {
    const inicio = performance.now()
    const timer = setInterval(() => {
      setSegundos(Math.floor((performance.now() - inicio) / 1000))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  function adicionar(titulo) {
    const tarefa = { id: crypto.randomUUID(), titulo, concluida: false }
    setTarefas((atual) => [...atual, tarefa])
  }

  function alternar(id) {
    setTarefas((atual) => atual.map((tarefa) =>
      tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa,
    ))
  }

  function remover(id) {
    setTarefas((atual) => atual.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <main className="mx-auto max-w-xl space-y-6 px-5 py-10">
      <header>
        <h1 className="text-4xl font-bold">Minhas tarefas</h1>
        <p className="mt-2 text-slate-600">Página aberta há {segundos} s</p>
      </header>
      <Formulario aoAdicionar={adicionar} />
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" aria-live="polite">{resumo}</h2>
        <Lista tarefas={tarefas} aoAlternar={alternar} aoRemover={remover} />
      </section>
    </main>
  )
}
