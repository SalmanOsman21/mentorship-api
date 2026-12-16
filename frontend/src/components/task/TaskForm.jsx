
import React, { useEffect, useState } from 'react'

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog'

import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'

import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem
} from '@/components/ui/select'

import { Loader } from 'lucide-react'

import {
    useMutation,
    useQueryClient
} from '@tanstack/react-query'

import api from '@/lib/api/apiClient'
import { Button } from '../ui/button'
import { extractErrorMessages } from '@/util/errorUtils'
import { toast } from 'sonner'


const TASK_STATUSES = [
    { value: 'pending', label: 'Pending' },
    { value: 'inProgress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
]


const TaskForm = ({
    task,
    open = true,
    onOpenChange
}) => {

    const queryClient = useQueryClient()

    const [formValues, setFormValues] = useState({
        title: '',
        description: '',
        status: 'pending',
        dueDate: ''
    })

    const [validationError, setValidationError] = useState(null)


    // Reset Form
    const resetForm = () => {
        setFormValues({
            title: '',
            description: '',
            status: 'pending',
            dueDate: ''
        })

        setValidationError(null)
    }


    // Load Task Data for Update
    useEffect(() => {

        if (task) {

            setFormValues({
                title: task.title || '',
                description: task.description || '',
                status: task.status || 'pending',
                dueDate: task.dueDate
                    ? new Date(task.dueDate).toISOString().split('T')[0]
                    : ''
            })

        } else {

            resetForm()

        }

        setValidationError(null)

    }, [task, open])


    // Handle Input Change
    const handleInputChange = (e) => {

        const { name, value } = e.target

        setFormValues(prev => ({
            ...prev,
            [name]: value
        }))

        setValidationError(null)
    }


    // Handle Status Change
    const handleStatusChange = (value) => {

        setFormValues(prev => ({
            ...prev,
            status: value
        }))

    }


    // Handle Cancel
    const handleCancel = () => {

        resetForm()
        onOpenChange?.(false)

    }




    // Create Task Mutation
    const createTaskMutation = useMutation({

        mutationFn: async (taskData) => {

            const response = await api.post('/tasks', taskData)

            return response.data

        },

        onSuccess: (data) => {

            console.log("Task created successfully:", data);
            toast.success('Task created successfully', { description: 'Your task has been created.' });
            queryClient.invalidateQueries({
                queryKey: ['tasks']
            })


            onOpenChange?.(false)
            setFormValues({
                title: '',
                description: '',
                status: 'pending',
                dueDate: ''
            });

        },

        onError: (error) => {

            console.error("Error creating task:", error);
            toast.error(`Error creating task: ${extractErrorMessages(error)}`, { description: 'Please try again.' });
            setValidationError(extractErrorMessages(error));

        }

    })


    // Update Task Mutation
    const updateTaskMutation = useMutation({

        mutationFn: async (taskData) => {

            const response = await api.put(
                `/tasks/${task._id}`,
                taskData
            )

            return response.data

        },

        onSuccess: (data) => {
            toast.success('Task updated successfully', { description: 'Your task has been updated.' });
            queryClient.invalidateQueries(['tasks']);
            onOpenChange?.(false);
            setFormValues({
                title: '',
                description: '',
                status: 'pending',
                dueDate: ''
            });
            console.log("Task updated successfully:", data);

        },

        onError: (error) => {

            console.error("Error updating task:", error);
            toast.error(`Error updating task: ${extractErrorMessages(error)}`, { description: 'Please try again.' });
            setValidationError(extractErrorMessages(error));

        }

    })


    // Handle Submit
    const handleSubmit = (e) => {

        e.preventDefault()

        setValidationError(null)

        if (!formValues.title.trim()) {

            setValidationError('Title is required')

            return

        }

        const taskData = {

            title: formValues.title.trim(),

            description: formValues.description.trim(),

            status: formValues.status,

            dueDate: formValues.dueDate
                ? new Date(formValues.dueDate).toISOString()
                : null

        }


        // Update or Create
        if (task) {

            updateTaskMutation.mutate(taskData)

        } else {

            createTaskMutation.mutate(taskData)

        }

    }


    // Loading State
    const isLoading =
        createTaskMutation.isPending ||
        updateTaskMutation.isPending


    // Display Error
    const displayError =
        validationError ||
        extractErrorMessages(createTaskMutation.error) ||
        extractErrorMessages(updateTaskMutation.error)
        
        
    return (

        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >

            <DialogContent className="sm:max-w-[500px]">

                <DialogHeader>

                    <DialogTitle className="text-lg font-semibold">

                        {task ? 'Update Task' : 'Create New Task'}

                    </DialogTitle>

                    <DialogDescription className="text-sm text-muted-foreground">

                        {task
                            ? 'Update your task details below.'
                            : 'Fill in the details below to create a new task.'
                        }

                    </DialogDescription>

                </DialogHeader>


                {/* Form */}

                <form onSubmit={handleSubmit}>

                    {/* Error Message */}

                    {displayError && (

                        <div className="mb-4 p-3 bg-destructive/10 text-destructive text-sm rounded-md">

                            {displayError}

                        </div>

                    )}


                    {/* Title */}

                    <div className="space-y-2">

                        <Label htmlFor="title">
                            Title *
                        </Label>

                        <Input
                            id="title"
                            name="title"
                            type="text"
                            value={formValues.title}
                            onChange={handleInputChange}
                            placeholder="Enter task title"
                            disabled={isLoading}
                            required
                        />

                    </div>


                    <br />


                    {/* Description */}

                    <div className="space-y-2">

                        <Label htmlFor="description">
                            Description
                        </Label>

                        <Textarea
                            id="description"
                            name="description"
                            value={formValues.description}
                            onChange={handleInputChange}
                            placeholder="Enter task description"
                            disabled={isLoading}
                        />

                    </div>


                    <br />


                    {/* Status */}

                    <div className="space-y-2">

                        <Label>
                            Status
                        </Label>

                        <Select
                            value={formValues.status}
                            onValueChange={handleStatusChange}
                            disabled={isLoading}
                        >

                            <SelectTrigger className="w-full">

                                <SelectValue placeholder="Select status" />

                            </SelectTrigger>

                            <SelectContent>

                                {TASK_STATUSES.map((status) => (

                                    <SelectItem
                                        key={status.value}
                                        value={status.value}
                                    >

                                        {status.label}

                                    </SelectItem>

                                ))}

                            </SelectContent>

                        </Select>

                    </div>


                    <br />


                    {/* Due Date */}

                    <div className="space-y-2">

                        <Label htmlFor="dueDate">
                            Due Date
                        </Label>

                        <Input
                            id="dueDate"
                            name="dueDate"
                            type="date"
                            value={formValues.dueDate}
                            onChange={handleInputChange}
                            disabled={isLoading}
                        />

                    </div>


                    {/* Footer */}

                    <DialogFooter className="flex justify-end space-x-2 mt-5">

                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCancel}
                            disabled={isLoading}
                        >

                            Cancel

                        </Button>


                        <Button
                            type="submit"
                            disabled={isLoading}
                        >

                            {isLoading ? (

                                <span className="flex items-center gap-2">

                                    <Loader
                                        size={16}
                                        className="animate-spin"
                                    />

                                    {task ? 'Updating...' : 'Creating...'}

                                </span>

                            ) : (

                                task ? 'Update Task' : 'Create Task'

                            )}

                        </Button>

                    </DialogFooter>

                </form>

            </DialogContent>

        </Dialog>

    )

}

export default TaskForm
