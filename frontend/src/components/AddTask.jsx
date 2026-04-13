import React, { useState } from 'react'
import { Card } from './ui/card'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import api from '@/lib/axios'


const AddTask = ({handleNewTaskAdded}) => {

   const [newTaskTitle, setNewTaskTitle] = useState('');
  
   const AddTask = async () => {
     if(newTaskTitle.trim()){
       try {
        await api.post("/tasks", {title: newTaskTitle});
        toast.success("Task added successfully!");
        handleNewTaskAdded();
       } catch (error) {
        console.error("Error adding task:", error);
        toast.error("Error adding task!");
       }
       setNewTaskTitle('');
     }
     else{
      toast.error("Task title cannot be empty!");
     }};

     const handleKeyPress = (event) => {
      if (event.key === 'Enter') {
        AddTask();
      }
    };

  return (
    <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
      <div className='flex flex-col gap-3 sm:flex-row'>
       <Input 
        type = "text"
        placeholder="Add task..."
        className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
        value={newTaskTitle}
        onChange={(event) => setNewTaskTitle(event.target.value)}
        onKeyPress={handleKeyPress}
        
       />

       <Button 
        variant='gradient'
        size='xl'
        className="px-6"
        onClick={AddTask}
        disabled={newTaskTitle.trim() === ''}
       > 
       <Plus className='size-5'/>
       Add
       </Button>
      </div>
    </Card>
  )
}

export default AddTask