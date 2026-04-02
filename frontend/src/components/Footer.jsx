import React from 'react'

const Footer = ({completedTasksCount =0, activeTaskCount = 0}) => {
  return <>
    {completedTasksCount + activeTaskCount > 0 && (
      <div className='text-center'>
        <p className='text-sm text-muted-foreground font-medium'>
          {
            completedTasksCount > 0 && (
              <>
              🎉Congratulate you have completed {completedTasksCount} tasks
              {
                activeTaskCount > 0 && `, just ${activeTaskCount} more to go. Keep going!💪`
              }        
              </>
            )
          }

          {completedTasksCount === 0 && activeTaskCount > 0 && (
            <>
              Let get started on your {activeTaskCount} tasks!💪
            </>
          )}
        </p>
      </div>
    )}
  </>
}

export default Footer