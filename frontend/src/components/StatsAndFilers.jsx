import React from 'react'
import { Badge } from './ui/badge'
import { FilerterType } from '@/lib/data'
import { Button } from './ui/button'
import { Filter } from 'lucide-react'

const StatsAndFilers = ({completedTasksCount= 0, activeTaskCount= 0, filter='all', setFilter}) => {
  return (
    <div className='flex flex-col item-start justify-between gap-4 sm:flex-row sm:items-center'>
     {/* Phần thống kê */}
      <div className='flex gap-3'>
        <Badge 
          variant='secondary'
          className='bg-white/50 text-accent-foreground border-info/20'
        >
          {activeTaskCount} {FilerterType.active}
         </Badge> 

        <Badge 
          variant='secondary'
          className='bg-white/50 text-success border-success/20'
        >
          {completedTasksCount} {FilerterType.completed}
         </Badge> 

      </div>

      {/* Phần filter */}
      <div className='flex flex-col gap-2 sm:flex-row '>
        {
          Object.keys(FilerterType).map((type) =>(
            <Button
              key={type}
              variant={filter === type ? 'gradient' : 'ghost'}
              size='sm'
              className='capitalize rounded-md'
              onClick={() => setFilter(type)}
            >
              <Filter className='size-4' />
              {FilerterType[type]}
            </Button>
          ))
        }
      
      </div>
    </div>
  )
}

export default StatsAndFilers