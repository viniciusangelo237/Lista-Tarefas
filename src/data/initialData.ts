import { Task } from '../types/task';

// Gera datas relativas para dados de exemplo ricos
const getRelativeDate = (offsetDays: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
};

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Finalizar relatório financeiro do trimestre',
    description: 'Consolidar receitas, custos operacionais e margem líquida para apresentação de diretoria.',
    category: 'TRABALHO',
    priority: 'ALTA',
    dueDate: getRelativeDate(0), // Hoje
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'task-2',
    title: 'Estudar arquitetura de Microsserviços e mensageria',
    description: 'Assistir aos módulos 4 e 5 sobre Apache Kafka e RabbitMQ.',
    category: 'ESTUDO',
    priority: 'MEDIA',
    dueDate: getRelativeDate(1), // Amanhã
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'task-3',
    title: 'Treino funcional e corrida de 5km',
    description: 'Aquecimento dinâmico + 5km ritmo moderado no parque.',
    category: 'SAUDE',
    priority: 'MEDIA',
    dueDate: getRelativeDate(0), // Hoje
    completed: true,
    completedAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'task-4',
    title: 'Revisar orçamento mensal e investimentos',
    description: 'Ajustar alocação em renda fixa e aportes automáticos.',
    category: 'FINANCAS',
    priority: 'BAIXA',
    dueDate: getRelativeDate(3),
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'task-5',
    title: 'Comprar presentes de aniversário da família',
    description: 'Pesquisar opções e encomendar com antecedência.',
    category: 'PESSOAL',
    priority: 'ALTA',
    dueDate: getRelativeDate(2),
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'task-6',
    title: 'Atualizar documentação da API e diagramas',
    description: 'Documentar endpoints no Swagger/OpenAPI 3.0.',
    category: 'TRABALHO',
    priority: 'MEDIA',
    dueDate: getRelativeDate(-1), // Atrasada de ontem
    completed: false,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString()
  }
];
