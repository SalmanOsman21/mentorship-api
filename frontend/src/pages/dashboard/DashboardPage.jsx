import DashboardHeader from '@/components/dashboard/DashboardHeader'
import DashboardWelcome from '@/components/dashboard/DashboardWelcome'
import TaskForm from '@/components/task/TaskForm';
import TaskList from '@/components/task/TaskList';
import api from '@/lib/api/apiClient';
import { useQuery } from '@tanstack/react-query';
import { HandPlatter, Loader } from 'lucide-react';
import React, { useState } from 'react'

const DashboardPage = () => {

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const handleFormClose = () => {
    setShowCreateForm(false)
    setEditingTask(null)
  }

  const handleCreateTaskClick = () => {
    setShowCreateForm(true)
  }

  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: async()=>{
      const response = await api.get('/tasks');
      return response.data;
    },
    retry:1,
  })

 

  if(tasksQuery.isLoading) {
    return (
      <div className='flex h-screen items-center justify-center '>
        <Loader className='animate-spin'/>

      </div>
    )
  }

  if (tasksQuery.isError) {
        return (
            <div className='flex h-screen items-center justify-center'>
                <p className='text-red-500'>Error loading tasks: {tasksQuery.error.message}</p>
            </div>
        )
    }

  const handleEditTask = (task)=>{
    setEditingTask(task);
    setShowCreateForm(true);
    
  }

  const handleDeleteTask = (task)=>{
    // Todo: Mutation To Delete Task
  }

  const handleStatusChange= async (taskId, statusData)=>{
    //Todo mutation update task status


    //This function will be called when status of task is Changed

    
  }

  

  return (
    <div className='min h-screen bg-background'>
      {/* {header} */}

      <DashboardHeader />

      {/* main content */}
      <main className='max-w-7xl mx-auto  px-4 py-8 space-y-6'>

        {/* welcome section */}
        <DashboardWelcome
          showCreateForm={showCreateForm}
          onCreateTask={handleCreateTaskClick}
          
        />


        {/* Tasks section */}
        <div>
          <TaskList
            tasks={ tasksQuery.data || []}
            isLoading={tasksQuery.isLoading}
            onEdit= {handleEditTask}
            onDelete= {handleDeleteTask}
            onStatusChange= {handleStatusChange}
          />
        </div>
      </main>

      {/* task dialog form */}
      <TaskForm

        task = {editingTask}
        open = {showCreateForm || !!editingTask}
        onOpenChange={handleFormClose}
      />



    </div>
  )
}

export default DashboardPage