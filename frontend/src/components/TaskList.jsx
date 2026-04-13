import React from 'react'
import TaskCard from './TaskCard';
import TaskEmptyState from './TaskEmptyState';

const TaskList = ({fitleredTasks, filter, handleTaskChanged}) => {

  if(!fitleredTasks || fitleredTasks.length === 0){
    return <TaskEmptyState filter={filter}/>
  }

  return (
    <div className='space-y-3'>
      {fitleredTasks.map((task, index) =>(
        <TaskCard
        key={task._id}
        task={task}
        index={index}
        handleTaskChanged={handleTaskChanged}
        />
      ))}
    </div>
  )
}

export default TaskList