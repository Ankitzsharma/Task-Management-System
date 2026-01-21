import { Task } from "@/types";
import { format } from "date-fns";
import { CheckCircle, Circle, Trash2, Edit2 } from "lucide-react";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export const TaskItem = ({ task, onToggle, onDelete, onEdit }: TaskItemProps) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => onToggle(task.id)}
          className={`text-gray-400 hover:text-indigo-600 transition-colors ${
            task.status === "COMPLETED" ? "text-green-500" : ""
          }`}
        >
          {task.status === "COMPLETED" ? (
            <CheckCircle className="w-6 h-6" />
          ) : (
            <Circle className="w-6 h-6" />
          )}
        </button>
        <div>
          <h3
            className={`text-lg font-medium text-gray-900 ${
              task.status === "COMPLETED" ? "line-through text-gray-500" : ""
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-gray-500 text-sm mt-1">{task.description}</p>
          )}
          <span className="text-xs text-gray-400 mt-2 block">
            {format(new Date(task.createdAt), "MMM d, yyyy")}
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
        >
          <Edit2 className="w-5 h-5" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
