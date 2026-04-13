import AddTask from '@/components/AddTask'
import DateTimeFilter from '@/components/DateTimeFilter'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import StatsAndFilers from '@/components/StatsAndFilers'
import TaskList from '@/components/TaskList'
import TaskListPagination from '@/components/TaskListPagination'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner'
import api from '@/lib/axios'

const HomePage = () => {
  const [taskBuffer, setTaskBuffer] = useState([]);
  const [activeTaskCount, setactiveTaskCount] = useState(0);
  const [completedTaskCount, setcompletedTaskCount] = useState(0);

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  //logic
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTaskBuffer(res.data.tasks || []);
      setactiveTaskCount(res.data.activeCount || 0);
      setcompletedTaskCount(res.data.completedCount || 0);

    } catch (error) {
      console.error("Error fetching tasks:", error);
      toast.error("Error fetching tasks!");
    }
  };

   //Biến lưu danh sách task đã lọc
  const filteredTasks = taskBuffer.filter((task) => {
    switch (filter) {
      case "active":
        return task.status === "active";
      case "completed":
        return task.status === "completed";
      default:
        return true;
    }
  });

  const handleTaskChanged = () => {
    fetchTasks();
  };

  return (
    
    <div className="min-h-screen w-full relative">
  {/* Cotton Candy Sky Gradient */}
  <div
    className="absolute inset-0 z-0"
    style={{
      background: `linear-gradient(45deg, #FFB3D9 0%, #FFD1DC 20%, #FFF0F5 40%, #E6F3FF 60%, #D1E7FF 80%, #C7E9F1 100%)`,
    }}
  />
  {
        <div className='container pt-8 mx-atuo relative z-10'>
      <div className='w-full max-w-2xl p-6 mx-auto space-y-6'>

      <Header />

      <AddTask handleNewTaskAdded={handleTaskChanged}/>

      <StatsAndFilers 
      filter = {filter}
      setFilter = {setFilter}
      completedTasksCount={completedTaskCount}
      activeTaskCount={activeTaskCount}
      />

      <TaskList fitleredTasks={filteredTasks} filter={filter} handleTaskChanged={handleTaskChanged}/>

      <div className='flex flex-col itmes-center justify-between gap-6 sm:flex-row'>
        <TaskListPagination />

        <DateTimeFilter />
      </div>

      <Footer completedTasksCount={completedTaskCount}
      activeTaskCount={activeTaskCount}/>
      </div>
    </div>
  }
</div>
  )
}

export default HomePage
