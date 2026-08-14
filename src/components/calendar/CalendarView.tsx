import React, { useState, useMemo } from 'react';
import { Task } from '../../types/task';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus, CheckCircle2 } from 'lucide-react';
import { DEFAULT_CATEGORIES } from '../../data/categories';
import { Button } from '../ui/Button';
import { TaskCard } from '../tasks/TaskCard';

interface CalendarViewProps {
  tasks: Task[];
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onDuplicate: (task: Task) => void;
  onOpenNewModalForDate: (dateStr: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  onToggleComplete,
  onEdit,
  onDelete,
  onDuplicate,
  onOpenNewModalForDate,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Dias do mês
  const { calendarDays, monthName } = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 = Dom, 1 = Seg...
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const days: {
      dateStr: string;
      dayNumber: number;
      isCurrentMonth: boolean;
      isToday: boolean;
    }[] = [];

    const todayStr = new Date().toISOString().split('T')[0];

    // Dias do mês anterior para preencher a primeira semana
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      const prevDate = new Date(year, month - 1, day);
      const dStr = prevDate.toISOString().split('T')[0];
      days.push({
        dateStr: dStr,
        dayNumber: day,
        isCurrentMonth: false,
        isToday: dStr === todayStr,
      });
    }

    // Dias do mês atual
    for (let day = 1; day <= totalDaysInMonth; day++) {
      const curDate = new Date(year, month, day);
      const dStr = curDate.toISOString().split('T')[0];
      days.push({
        dateStr: dStr,
        dayNumber: day,
        isCurrentMonth: true,
        isToday: dStr === todayStr,
      });
    }

    // Preencher restante da grade até 35 ou 42 células
    const remaining = 35 - days.length > 0 ? 35 - days.length : 42 - days.length;
    for (let day = 1; day <= remaining; day++) {
      const nextDate = new Date(year, month + 1, day);
      const dStr = nextDate.toISOString().split('T')[0];
      days.push({
        dateStr: dStr,
        dayNumber: day,
        isCurrentMonth: false,
        isToday: dStr === todayStr,
      });
    }

    const monthFormatter = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });
    const formattedMonth = monthFormatter.format(new Date(year, month, 1));
    const capitalizedMonth = formattedMonth.charAt(0).toUpperCase() + formattedMonth.slice(1);

    return { calendarDays: days, monthName: capitalizedMonth };
  }, [year, month]);

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDateStr(today.toISOString().split('T')[0]);
  };

  // Tarefas para o dia selecionado
  const selectedDateTasks = useMemo(() => {
    return tasks.filter(t => t.dueDate === selectedDateStr);
  }, [tasks, selectedDateStr]);

  // Formatação do dia selecionado
  const formattedSelectedDate = useMemo(() => {
    const [y, m, d] = selectedDateStr.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }, [selectedDateStr]);

  const weekDayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  return (
    <div className="space-y-6 animate-fadeIn pb-8">
      {/* Cabeçalho do Calendário */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200/80 pb-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-600" />
            Visão em Calendário
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 mt-0.5">
            Visualize e programe prazos de entrega com facilidade.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Button variant="outline" size="sm" onClick={goToToday}>
            Hoje
          </Button>
          <div className="flex items-center bg-white border border-zinc-200/80 rounded-xl shadow-subtle p-1">
            <button
              onClick={prevMonth}
              className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-600 transition-colors"
              aria-label="Mês anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs sm:text-sm font-bold text-zinc-800 px-3 min-w-[140px] text-center">
              {monthName}
            </span>
            <button
              onClick={nextMonth}
              className="p-1.5 hover:bg-zinc-100 rounded-lg text-zinc-600 transition-colors"
              aria-label="Próximo mês"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid Principal do Calendário */}
      <div className="bg-white rounded-3xl border border-zinc-200/90 shadow-sm overflow-hidden p-3 sm:p-5">
        {/* Cabeçalho dos dias da semana */}
        <div className="grid grid-cols-7 gap-1 text-center font-bold text-xs text-zinc-600 mb-2 py-2 border-b border-zinc-100">
          {weekDayNames.map(d => (
            <div key={d} className="uppercase tracking-wider">
              {d}
            </div>
          ))}
        </div>

        {/* Células dos Dias */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {calendarDays.map(item => {
            const dayTasks = tasks.filter(t => t.dueDate === item.dateStr);
            const isSelected = item.dateStr === selectedDateStr;
            const hasTasks = dayTasks.length > 0;
            const allCompleted = hasTasks && dayTasks.every(t => t.completed);

            return (
              <button
                key={item.dateStr}
                type="button"
                onClick={() => setSelectedDateStr(item.dateStr)}
                className={`min-h-[70px] sm:min-h-[85px] p-1.5 sm:p-2 rounded-2xl flex flex-col items-start justify-between border transition-all text-left group ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/40 ring-2 ring-indigo-500/20 shadow-sm'
                    : item.isCurrentMonth
                    ? 'border-zinc-100 hover:border-zinc-300 hover:bg-zinc-50 bg-white'
                    : 'border-transparent text-zinc-300 bg-zinc-50/40'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                      item.isToday
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : isSelected
                        ? 'text-indigo-600 font-extrabold'
                        : item.isCurrentMonth
                        ? 'text-zinc-700'
                        : 'text-zinc-400'
                    }`}
                  >
                    {item.dayNumber}
                  </span>

                  {hasTasks && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                        allCompleted
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      {dayTasks.length}
                    </span>
                  )}
                </div>

                {/* Marcadores de Tarefas no dia */}
                <div className="w-full space-y-1 mt-1 overflow-hidden">
                  {dayTasks.slice(0, 2).map(t => {
                    const catObj = DEFAULT_CATEGORIES.find(
                      c => c.id.toUpperCase() === t.category.toUpperCase()
                    );
                    const dotColor = catObj ? catObj.dotColor : 'bg-indigo-500';

                    return (
                      <div
                        key={t.id}
                        className={`text-[10px] truncate px-1.5 py-0.5 rounded font-medium flex items-center gap-1 ${
                          t.completed
                            ? 'line-through text-zinc-400 bg-zinc-100'
                            : 'text-zinc-700 bg-zinc-100/90'
                        }`}
                        title={t.title}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColor}`} />
                        <span className="truncate">{t.title}</span>
                      </div>
                    );
                  })}
                  {dayTasks.length > 2 && (
                    <span className="text-[9px] text-zinc-400 font-medium pl-1">
                      +{dayTasks.length - 2} mais
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Painel de Tarefas do Dia Selecionado */}
      <div className="bg-white rounded-3xl p-6 border border-zinc-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-zinc-900 capitalize">
              {formattedSelectedDate}
            </h3>
            <p className="text-xs text-zinc-500">
              {selectedDateTasks.length === 0
                ? 'Nenhuma tarefa agendada para esta data.'
                : `${selectedDateTasks.length} ${
                    selectedDateTasks.length === 1 ? 'tarefa encontrada' : 'tarefas encontradas'
                  }`}
            </p>
          </div>
          <Button
            size="sm"
            onClick={() => onOpenNewModalForDate(selectedDateStr)}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            Adicionar para este dia
          </Button>
        </div>

        {selectedDateTasks.length === 0 ? (
          <div className="py-8 text-center text-zinc-400">
            <CheckCircle2 className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
            <p className="text-xs font-medium">Dia livre de compromissos cadastrados.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {selectedDateTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
                onDuplicate={onDuplicate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
