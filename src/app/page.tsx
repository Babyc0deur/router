'use client'

import { useState } from 'react'
import { useTasks } from '@/hooks/useTasks'
import { Task } from '@/types/task'
import TaskList from '@/components/TaskList'
import TaskForm from '@/components/TaskForm'

export default function Home() {
  const { tasks, isLoaded, addTask, updateTask, deleteTask, toggleComplete } = useTasks()
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const handleSubmit = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData)
    } else {
      addTask(taskData)
    }
    setShowForm(false)
    setEditingTask(null)
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  const pendingCount = tasks.filter(t => !t.completed).length
  const completedCount = tasks.filter(t => t.completed).length

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
          <p className="text-gray-500 mt-1">
            {pendingCount === 0 && completedCount === 0
              ? 'Start by adding your first task'
              : `${pendingCount} pending, ${completedCount} completed`}
          </p>
        </header>

        <button
          onClick={() => setShowForm(true)}
          className="w-full py-3 px-4 mb-6 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center justify-center gap-2 font-medium"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Task
        </button>

        <TaskList
          tasks={tasks}
          onToggleComplete={toggleComplete}
          onEdit={handleEdit}
          onDelete={deleteTask}
        />

        {showForm && (
          <TaskForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            editingTask={editingTask}
          />
        )}
      </div>
    </main>
  )
}
