import { Router, type Request, type Response, type NextFunction } from 'express';

const router = Router();

// Array fictício de tarefas
let tarefas = [
  { id: 1, titulo: "Estudar Node.js", concluida: false },
  { id: 2, titulo: "Praticar Typescript", concluida: true },
  { id: 3, titulo: "Desenvolver projeto pessoal", concluida: false }
];
let nextId = tarefas.length + 1;

// Middleware para checar se o ID é válido
function validarId(req: Request, res: Response, next: NextFunction) {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({ message: 'ID inválido' });
  }
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) {
    return res.status(404).json({ message: 'Tarefa não encontrada' });
  }
  // Salva referência para a tarefa encontrada na request
  (req as any).tarefa = tarefa;
  next();
}

// Middleware para checar se o body possui "titulo"
function validarTitulo(req: Request, res: Response, next: NextFunction) {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ message: 'Título é obrigatório' });
  }
  next();
}

// GET todas as tarefas
router.get('/', (req: Request, res: Response) => {
  res.json(tarefas);
});

// GET tarefa por id
router.get('/:id', validarId, (req: Request, res: Response) => {
  res.json((req as any).tarefa);
});

// POST nova tarefa
router.post('/', validarTitulo, (req: Request, res: Response) => {
  const { titulo, concluida } = req.body;
  const novaTarefa = {
    id: nextId++,
    titulo: String(titulo),
    concluida: Boolean(concluida)
  };
  tarefas.push(novaTarefa);
  res.status(201).json(novaTarefa);
});

// PUT atualizar tarefa
router.put('/:id', validarId, validarTitulo, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { titulo, concluida } = req.body;
  const tarefaIndex = tarefas.findIndex(t => t.id === id);

  // Corrigindo possível undefined usando verificação
  if (tarefaIndex === -1) {
    return res.status(404).json({ message: 'Tarefa não encontrada' });
  }
  
  tarefas[tarefaIndex] = {
    id,
    titulo: String(titulo),
    concluida: concluida !== undefined
      ? Boolean(concluida)
      : (tarefas[tarefaIndex]?.concluida ?? false)
  };
  res.json(tarefas[tarefaIndex]);
});

// DELETE tarefa
router.delete('/:id', validarId, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const tarefaIndex = tarefas.findIndex(t => t.id === id);
  // Corrigindo possível undefined usando verificação
  if (tarefaIndex === -1) {
    return res.status(404).json({ message: 'Tarefa não encontrada' });
  }
  const deletada = tarefas.splice(tarefaIndex, 1)[0];
  res.json(deletada);
});

export default router;