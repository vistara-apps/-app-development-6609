import React, { useState } from 'react'
import { CheckSquare, Square, Plus, Loader2, Calendar, User } from 'lucide-react'

const Checklist = ({ document, onTaskUpdate, isProcessing }) => {
  const [newTask, setNewTask] = useState('')
  const [showAddTask, setShowAddTask] = useState(false)

  const handleTaskToggle = (taskId) => {
    const task = document.checklist.find(t => t.id === taskId)
    onTaskUpdate(taskId, { 
      status: task.status === 'completed' ? 'pending' : 'completed' 
    })
  }

  const handleAddTask = () => {
    if (!newTask.trim()) return
    
    const task = {
      id: Date.now(),
      description: newTask.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      assignedToUserId: null,
      dueDate: null
    }
    
    onTaskUpdate('new', task)
    setNewTask('')
    setShowAddTask(false)
  }

  if (isProcessing) {
    return (
      <div className="card animate-slide-up">
        <div className="flex items-center space-x-3 mb-6">
          <CheckSquare className="h-6 w-6 text-accent" />
          <h3 className="text-xl font-semibold">Action Checklist</h3>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-accent mx-auto mb-4" />
            <p className="text-gray-600">Extracting action items and creating checklist...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <CheckSquare className="h-6 w-6 text-accent" />
          <h3 className="text-xl font-semibold">Action Checklist</h3>
        </div>
        <div className="text-center py-12 text-gray-500">
          Process a document to generate actionable tasks
        </div>
      </div>
    )
  }

  const completedTasks = document.checklist?.filter(task => task.status === 'completed').length || 0
  const totalTasks = document.checklist?.length || 0
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <CheckSquare className="h-6 w-6 text-accent" />
          <h3 className="text-xl font-semibold">Action Checklist</h3>
        </div>
        <button
          onClick={() => setShowAddTask(true)}
          className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span className="text-sm">Add Task</span>
        </button>
      </div>
      
      {totalTasks > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Progress</span>
            <span>{completedTasks} of {totalTasks} completed</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      )}
      
      {showAddTask && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg">
          <div className="space-y-3">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Enter new task..."
              className="input-field"
              onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
              autoFocus
            />
            <div className="flex space-x-2">
              <button
                onClick={handleAddTask}
                className="btn-primary text-sm px-4 py-2"
              >
                Add Task
              </button>
              <button
                onClick={() => {
                  setShowAddTask(false)
                  setNewTask('')
                }}
                className="btn-secondary text-sm px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="space-y-3">
        {document.checklist && document.checklist.length > 0 ? (
          document.checklist.map((task) => (
            <div
              key={task.id}
              className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${
                task.status === 'completed'
                  ? 'bg-green-50 border-green-200'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <button
                onClick={() => handleTaskToggle(task.id)}
                className="mt-1 flex-shrink-0"
              >
                {task.status === 'completed' ? (
                  <CheckSquare className="h-5 w-5 text-accent" />
                ) : (
                  <Square className="h-5 w-5 text-gray-400 hover:text-accent transition-colors" />
                )}
              </button>
              
              <div className="flex-1 min-w-0">
                <p className={`text-gray-800 ${
                  task.status === 'completed' ? 'line-through text-gray-500' : ''
                }`}>
                  {task.description}
                </p>
                
                {task.dueDate && (
                  <div className="flex items-center space-x-1 mt-1 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
                
                {task.assignedToUserId && (
                  <div className="flex items-center space-x-1 mt-1 text-xs text-gray-500">
                    <User className="h-3 w-3" />
                    <span>Assigned</span>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            No action items found in this document.
            <br />
            <button
              onClick={() => setShowAddTask(true)}
              className="text-primary hover:underline mt-2"
            >
              Add a task manually
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Checklist