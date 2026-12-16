
// import { useMutation, useQueryClient } from '@tanstack/react-query'
// import { useState } from 'react'
// import { Button } from "@/components/ui/button"

// async function createTodo(newTask) {
//   const response = await fetch('http://localhost:5000/api/tasks', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(newTask),
//   })

//   if (!response.ok) throw new Error('Failed to create task')

//   return response.json()
// }

// const Task = () => {
//   const [task, setTask] = useState('')

//   const queryClient= useQueryClient()

//   const mutation = useMutation({
//     mutationFn: createTodo,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey : ['tasks']})
//     }
//   })

//   const handleAdd = () => {
//     mutation.mutate({ title: task, completed: false })
//   }

//   return (
//     <div>
//       <input
//         type="text"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       {/* <button onClick={handleAdd}>Add Task</button> */}
//       <Button variant={""} size={"lg"}>Add Task</Button>
//     </div>
//   )
// }

// export default Task
