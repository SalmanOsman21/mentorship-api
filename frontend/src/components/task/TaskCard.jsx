
import React, { useState } from 'react'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogAction,
} from "@/components/ui/alert-dialog"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Badge } from '@/components/ui/badge'

import {
    Calendar,
    Edit2,
    Loader,
    MoreVertical,
    Trash,
} from 'lucide-react'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from "sonner"
import api from '@/lib/api/apiClient'


const STATUS_CONFIG = {
    pending: {
        variant: 'secondary',
        label: 'Pending',
        color: 'text-yellow-600'
    },
    inProgress: {
        variant: 'default',
        label: 'In Progress',
        color: 'text-blue-600'
    },
    completed: {
        variant: 'outline',
        label: 'Completed',
        color: 'text-green-600'
    }
}


const TaskCard = ({
    task,
    isLoading = false,
    onEdit,
}) => {

    const [showDeleteDialog, setShowDeleteDialog] = useState(false)

    const queryClient = useQueryClient()

    const statusConfig =
        STATUS_CONFIG[task.status] || STATUS_CONFIG.pending


    // Format Date
    const formatDate = (dateString) => {
        if (!dateString) return null

        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }


    // Check Overdue
    const isOverdue = (dueDate) => {
        if (!dueDate || task.status === 'completed') return false

        return new Date(dueDate) < new Date()
    }


    const dueDate = formatDate(task.dueDate)
    const overdue = isOverdue(task.dueDate)


    // Delete Mutation
    const deleteMutation = useMutation({

        mutationFn: async (taskId) => {
            const response = await api.delete(`/tasks/${taskId}`)
            return response.data
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['tasks']
            })

            toast.success('Task deleted successfully')
        },

        onError: (error) => {
            toast.error(
                error.response?.data?.message ||
                error.message ||
                'Error deleting task'
            )

            console.error("Error deleting task:", error)
        }

    })


    // Confirm Delete
    const handleDeleteConfirm = async () => {

        try {
            await deleteMutation.mutateAsync(task._id)

            setShowDeleteDialog(false)

        } catch (error) {
            console.error("Error confirming delete:", error)
        }

    }


    return (
        <>

            <Card className="w-full transition-shadow hover:shadow-md">

                <CardHeader className="pb-3">

                    <div className="flex items-start justify-between">

                        <CardTitle className="text-lg leading-tight">
                            {task?.title}
                        </CardTitle>

                        <div className="flex items-center gap-2">

                            <Badge
                                variant={statusConfig.variant}
                                className="shrink-0"
                            >
                                {statusConfig.label}
                            </Badge>


                            {/* Dropdown Menu */}

                            <DropdownMenu>

                                <DropdownMenuTrigger
                                    render={
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            disabled={isLoading || deleteMutation.isPending}
                                            className="h-8 w-8 p-0"
                                        >
                                            <span className="sr-only">
                                                Open menu
                                            </span>

                                            <MoreVertical className="h-4 w-4" />
                                        </Button>
                                    }
                                />

                                <DropdownMenuContent align="end">

                                    <DropdownMenuItem
                                        onClick={() => onEdit?.(task)}
                                    >
                                        <Edit2 className="mr-2 h-4 w-4" />
                                        Edit
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        onClick={() => setShowDeleteDialog(true)}
                                        className="text-red-600"
                                    >
                                        <Trash className="mr-2 h-4 w-4" />
                                        Delete
                                    </DropdownMenuItem>

                                </DropdownMenuContent>

                            </DropdownMenu>

                        </div>

                    </div>

                </CardHeader>


                <CardContent className="space-y-3">

                    {/* Description */}

                    {task.description && (

                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {task.description}
                        </p>

                    )}


                    {/* Due Date */}

                    {dueDate && (

                        <div className="flex items-center gap-2">

                            <Calendar className="h-4 w-4 text-muted-foreground" />

                            <span className="text-sm text-muted-foreground">
                                Due:
                            </span>

                            <Badge
                                variant={overdue ? "destructive" : "outline"}
                                className="text-xs"
                            >
                                {dueDate}
                                {overdue && ' (Overdue)'}
                            </Badge>

                        </div>

                    )}


                    {/* Status Indicator */}

                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">

                        <span>
                            Created: {formatDate(task.createdAt)}
                        </span>

                        <span className={statusConfig.color}>
                            {statusConfig.label}
                        </span>

                    </div>

                </CardContent>

            </Card>


            {/* Delete Confirmation Dialog */}

            <AlertDialog
                open={showDeleteDialog}
                onOpenChange={setShowDeleteDialog}
            >

                <AlertDialogContent>

                    <AlertDialogHeader>

                        <AlertDialogTitle>
                            Are you sure?
                        </AlertDialogTitle>

                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete the task "{task.title}".
                        </AlertDialogDescription>

                    </AlertDialogHeader>


                    <AlertDialogFooter>

                        <AlertDialogCancel
                            disabled={deleteMutation.isPending}
                        >
                            Cancel
                        </AlertDialogCancel>


                        <AlertDialogAction
                            onClick={(event) => {
                                event.preventDefault()
                                handleDeleteConfirm()
                            }}
                            disabled={deleteMutation.isPending}
                            className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                        >

                            {deleteMutation.isPending ? (

                                <span className="flex items-center gap-2">
                                    <Loader size={16} className="animate-spin" />
                                    Deleting...
                                </span>

                            ) : (

                                'Delete'

                            )}

                        </AlertDialogAction>

                    </AlertDialogFooter>

                </AlertDialogContent>

            </AlertDialog>

        </>
    )
}

export default TaskCard
