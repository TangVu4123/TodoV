import React, { useState } from 'react'
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Calendar, CheckCircle2, Circle, SquarePen, Trash2 } from 'lucide-react';
import { Input } from './ui/input';
import { cn } from '@/lib/utils';
import api from '@/lib/axios';
import { toast } from 'sonner';


const TaskCard = ({task, index, handleTaskChanged}) => {
  
  const [isEditting, setIsEditting] = useState(false);
  const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "");

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      toast.success("Task deleted successfully!");
      handleTaskChanged();
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error("Error deleting task!");
    }
  };

       const handleKeyPress = (event) => {
      if (event.key === 'Enter') {
        updateTask();
      }
    };

    const updateTask = async () => {
      try {
        setIsEditting(false);
        await api.put(`/tasks/${task._id}`, { title: updateTaskTitle });
        toast.success("Task updated successfully!");
        handleTaskChanged();
      } catch (error) {
        setIsEditting(false);
        console.error("Error updating task:", error);
        toast.error("Error updating task!");
      }
    }

     const toggleTaskStatus = async () =>{
       try{
         if(task.status === 'active'){
          await api.put(`/tasks/${task._id}`, { 
            status: 'completed',
            completedAt: new Date().toISOString() // Ghi lại thời gian hoàn thành
          });
          toast.success('Task marked as completed!');
         }
         else{
          await api.put(`/tasks/${task._id}`, {
            status: 'active',
            completedAt: null // Xóa thời gian hoàn thành khi chuyển về active
          });
           toast.success('Task marked as active!');
         }
          handleTaskChanged();
       }
       catch(error){
        console.error("Error updating task:", error);
        toast.error("Error updating task!");
       }
     } 
  return (
    <Card className={cn(
      "p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
      task.status === 'completed' && 'opacity-75'
    )}
    style={{ animationDelay: `${index * 50}ms`}}
    >
      <div className='flex items-center gap-4'>
        {/* nút tròn */}
        <Button
        variant='ghost'
        size='icon'
        className={cn(
          "flex-shrink-0 size-8 rounded-full transition-all duration-200",
          task.status === 'completed' ? 'text-success hover:text-success/80' :
          'text-muted-foreground hover:text-primary'
        )}
        onClick={toggleTaskStatus}
        >

          {task.status === 'completed' ? (
            <CheckCircle2 className='size-5'></CheckCircle2>
          ) :(
            <Circle className='size-5'></Circle>
          )}
        </Button>

        {/*hiển thị chỉnh sửa tiêu đề */}
        <div className='flex-1 min-w-0'>
          {isEditting ? (

            <Input
            placeholder='Add task...'
            className="flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20"
            type='text'
            value={updateTaskTitle}
            onChange={(e) => setUpdateTaskTitle(e.target.value)}
            onKeyPress={handleKeyPress}
            onBlur={() => {
              setIsEditting(false);
              setUpdateTaskTitle(task.title || ""); // Reset về tiêu đề cũ nếu không lưu thay đổi 
            }}
            />
          ) : (
            <p className={cn(
            "text-base transition-all duration-200",
            task.status === 'completed' ? 'line-through text-muted-foreground' 
            : 'text-foreground'
           )}>
            
            {task.title}
            </p>
          )}

                  {/* ngày tạo & ngày hoàn thành  */}
        <div className=' flex items-center gap-2 mt-1'>
          <Calendar className='size-3 text-muted-foreground'/>
          <span className='text-xs text-muted-foreground'>
             <span className='text-xs text-muted-foreground'>
              {new Date(task.createdAt).toLocaleDateString('vi-VN', { 
                day: '2-digit', 
                month: '2-digit', 
                year: 'numeric' 
              })}
              <span className="mx-1">  •</span>   {/* hoặc dùng ' - ' */}
              {new Date(task.createdAt).toLocaleTimeString('vi-VN', { 
                hour: '2-digit', 
                minute: '2-digit', 
                hour12: false 
              })}
              </span>
          </span>
          {task.completedAt && (
            <>
            <span className='text-xs test-muted-foreground'> - </span>
            <Calendar className='size-3 text-muted-foreground' />
            <span className='text-xs text-muted-foreground'>
              {new Date(task.completedAt).toLocaleDateString('vi-VN', { 
                day: '2-digit', 
                month: '2-digit', 
                year: 'numeric' 
              })}
              <span className="mx-1">•</span>   {/* hoặc dùng ' - ' */}
              {new Date(task.completedAt).toLocaleTimeString('vi-VN', { 
                hour: '2-digit', 
                minute: '2-digit', 
                hour12: false 
              })}
            </span>
            </>
          )}
        </div>

        </div>


        
        {/* nút chỉnh sửa và xóa */}
        <div className='hidden gap-2 group-hover:inline-flex animate-slide-up'> 
          {/* nút chỉnh sửa */}
          <Button
          variant='ghost'
          size='icon'
          className='flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info'
          onClick={() =>{ setIsEditting(true)
                    setUpdateTaskTitle(task.title || "");
          }}
          >
            <SquarePen className='size-4 ' />
          </Button>

          {/* nút xóa */}
          <Button
          variant='ghost'
          size='icon'
          className='flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive'
          onClick={() => deleteTask(task._id)}
          >
            <Trash2 className='size-4'/>
          </Button>
        </div>



      </div>
    </Card>
  )
}

export default TaskCard;
