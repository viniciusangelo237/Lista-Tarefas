import { useState } from 'react';
import { TabType, Task } from './types/task';
import { useTasks } from './hooks/useTasks';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { QuickAddTask } from './components/tasks/QuickAddTask';
import { TaskFilters } from './components/tasks/TaskFilters';
import { TaskList } from './components/tasks/TaskList';
import { TaskModal } from './components/tasks/TaskModal';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { CalendarView } from './components/calendar/CalendarView';
import { Toast } from './components/ui/Toast';
import { Sparkles } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('tasks');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  const {
    tasks,
    filteredTasks,
    loading,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,
    toastMessage,
    setToastMessage,
    addTask,
    updateTask,
    toggleComplete,
    deleteTask,
    duplicateTask,
    resetTasks,
  } = useTasks();

  const handleOpenNewModal = () => {
    setTaskToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenNewModalForDate = (dateStr: string) => {
    setTaskToEdit({
      id: '',
      title: '',
      category: 'TRABALHO',
      priority: 'MEDIA',
      dueDate: dateStr,
      completed: false,
      createdAt: '',
      updatedAt: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleSaveModalTask = async (taskData: any) => {
    if (taskToEdit && taskToEdit.id) {
      await updateTask(taskToEdit.id, taskData);
    } else {
      await addTask(taskData);
    }
  };

  const handleLogout = () => {
    // Ação de logout / reset de visão
    setActiveTab('tasks');
    setToastMessage({
      id: Math.random().toString(),
      text: 'Sessão finalizada com sucesso! Seus dados continuam salvos localmente.',
      type: 'info',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/60 font-sans">
      {/* Barra de Navegação Superior */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        stats={stats}
        onLogout={handleLogout}
      />

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Banner de Boas-Vindas e Resumo Rápido */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent p-4 sm:p-5 rounded-3xl border border-indigo-100/80">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight flex items-center gap-2">
              <span>Organize seu dia com foco</span>
              <Sparkles className="w-5 h-5 text-indigo-500 shrink-0" />
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 mt-1">
              Você tem <strong className="text-indigo-700 font-bold">{stats.pending} tarefas pendentes</strong> ({stats.completionRate}% do total concluído).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-white px-3.5 py-1.5 rounded-xl border border-zinc-200/80 shadow-subtle text-right">
              <div className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider">Produtividade</div>
              <div className="text-base font-extrabold text-indigo-600">{stats.completed}/{stats.total} Feitas</div>
            </div>
          </div>
        </div>

        {/* Visualização de Abas */}
        {activeTab === 'tasks' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Bloco de Adição Rápida */}
            <QuickAddTask
              onAddTask={addTask}
              onOpenFullModal={handleOpenNewModal}
            />

            {/* Painel de Filtros e Busca */}
            <TaskFilters
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              priorityFilter={priorityFilter}
              onPriorityChange={setPriorityFilter}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              stats={stats}
            />

            {/* Lista Principal de Tarefas */}
            <TaskList
              tasks={filteredTasks}
              loading={loading}
              onToggleComplete={toggleComplete}
              onEdit={handleOpenEditModal}
              onDelete={deleteTask}
              onDuplicate={duplicateTask}
              onOpenNewModal={handleOpenNewModal}
            />
          </div>
        )}

        {activeTab === 'analytics' && (
          <AnalyticsView tasks={tasks} stats={stats} />
        )}

        {activeTab === 'calendar' && (
          <CalendarView
            tasks={tasks}
            onToggleComplete={toggleComplete}
            onEdit={handleOpenEditModal}
            onDelete={deleteTask}
            onDuplicate={duplicateTask}
            onOpenNewModalForDate={handleOpenNewModalForDate}
          />
        )}
      </main>

      {/* Rodapé */}
      <Footer onResetData={resetTasks} />

      {/* Modal de Criação/Edição */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setTaskToEdit(null);
        }}
        onSave={handleSaveModalTask}
        taskToEdit={taskToEdit}
      />

      {/* Feedback Toast */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}

export default App;
