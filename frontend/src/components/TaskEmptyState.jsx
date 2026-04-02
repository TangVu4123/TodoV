import React from 'react'
import { Card } from './ui/card'
import { CheckCircle2, Circle } from 'lucide-react'

const TaskEmptyState = (filter) => {
  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md"
    >
        <div className='space-y-3'>
            <Circle className='size-12 mx-auto text-muted-foreground' >
                <CheckCircle2 className='size-10 '></CheckCircle2>
            </Circle>
            <div>

                <h3 className='font-medium text-foreground'>
                    {
                        filter === 'active' ?
                        "No active tasks." :
                        filter === 'completed' ?
                        "No completed tasks." :
                        "No tasks."
                    }
                </h3>
              <p className='text-sm text-muted-foreground'>
  { filter === "all"
      ? "Add new task to get started!"
      : `Switch to "All" to view tasks ${filter === 'active' ? 'complete' : 'active'}`
  }
</p> 
            </div>
        </div>
    </Card>
  )
}

export default TaskEmptyState