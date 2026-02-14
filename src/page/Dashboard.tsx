import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Loader2, Trash2, Pencil } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

import { cn } from "@/lib/utils"
import type { Task } from '@/types/task'
import { useEffect, useState } from "react"
import { Field, FieldGroup } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createTaskService, deleteTaskService, listTaskService, updateTaskService } from "@/services/task"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

export default function Dashboard() {
  const [isDialogFormOpen, setIsDialogFormOpen] = useState<boolean>(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [creating, setCreating] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [currentTaskId, setCurrentTaskId] = useState<string>("")
  const [isDialogDeleteOpen, setIsDialogDeleteOpen] = useState<boolean>(false)
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const tasksPerPage = 5; // Ubah jadi 3 untuk testing, nanti bisa diubah ke 10

  

  const getListTasks = async () => {
    setLoading(true);
    try {
      const data = await listTaskService();
      setTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
      alert("Failed to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const createTask = async () => {
    if (!formData.title.trim()) {
      alert("Title is required");
      return;
    }

    setCreating(true);
    try {
      if (isEditing && currentTask?.id) {
        // Update existing task
        await updateTaskService(currentTask.id, {
          title: formData.title,
          desc: formData.description,
          label: currentTask.label || "todo",
          completed: currentTask.completed || ""
        });
        toast.success("Task updated successfully!");
      } else {
        // Create new task
        await createTaskService({
          title: formData.title,
          desc: formData.description,
          label: "todo",
          completed: ""
        });
        toast.success("Task created successfully!");
      }
      
      setFormData({ title: "", description: "" });
      setIsDialogFormOpen(false);
      setIsEditing(false);
      setCurrentTask(null);
      await getListTasks();
    } catch (error) {
      console.error(`Failed to ${isEditing ? 'update' : 'create'} task:`, error);
      alert(`Failed to ${isEditing ? 'update' : 'create'} task. Please try again.`);
    } finally {
      setCreating(false);
    }
  };

  const handleTaskToggle = (taskId: string) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditTask = (task: Task) => {
    setIsEditing(true);
    setCurrentTask(task);
    setFormData({
      title: task.title,
      description: task.desc || "",
    });
    setIsDialogFormOpen(true);
  };

  useEffect(() => {
    getListTasks();
  }, []);

  const handleDelete = (id: string) => {
    setCurrentTaskId(id);
    setIsDialogDeleteOpen(true)
  }
  
  const deleteTask = async () => {
    if (!currentTaskId) return;
    
    setDeleting(true);
    try {
      const isSuccess = await deleteTaskService(currentTaskId);
      if (isSuccess) {
        alert("Task berhasil dihapus!");
        await getListTasks();
        setIsDialogDeleteOpen(false);
        setCurrentTaskId("");
      } else {
        alert("Gagal menghapus task. Silakan coba lagi.");
      }
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Terjadi kesalahan saat menghapus task.");
    } finally {
      setDeleting(false);
    }
  }
  
  const taskToDelete = tasks.find(task => task.id === currentTaskId);
  
  // Pagination calculations
  const totalPages = Math.ceil(tasks.length / tasksPerPage);
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);
  
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Reset to page 1 when tasks change
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [tasks.length, currentPage, totalPages]);
  
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <Card className="@container/card m-16">
                  <CardHeader className="border-b flex flex-row">
                    <div>
                      <CardTitle>Task List</CardTitle>
                      <CardDescription>
                        {tasks.length} task{tasks.length !== 1 ? 's' : ''} total
                        {tasks.length > tasksPerPage && (
                          <> • Page {currentPage} of {totalPages}</>
                        )}
                      </CardDescription>
                    </div>
                    
                    <Button 
                      className="ml-auto my-auto" 
                      onClick={() => setIsDialogFormOpen(true)}
                    >
                      Add Task
                    </Button>
                  </CardHeader>
                  <CardContent>
                    {loading ? (
                      <div className="flex justify-center items-center py-8">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        <span className="ml-2">Loading tasks...</span>
                      </div>
                    ) : tasks.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        No tasks yet. Create your first task!
                      </div>
                    ) : (
                      <>
                        <ul className="grid gap-3">
                          {currentTasks.map((task) => {
                            const isCompleted = completedTasks.has(task.id || "");
                            return (
                              <li 
                                key={task.id} 
                                className={cn(
                                  "border p-4 rounded-md hover:bg-muted/50 transition-colors",
                                  isCompleted && "opacity-60"
                                )}
                              >
                                <div className="flex items-start gap-3">
                                  <Checkbox 
                                    checked={isCompleted}
                                    onCheckedChange={() => task.id && handleTaskToggle(task.id)}
                                    className="mt-1"
                                  />
                                  
                                  <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                      <div className="flex items-center gap-2">
                                        <h3 className={cn(
                                          "font-semibold",
                                          isCompleted && "line-through text-muted-foreground"
                                        )}>
                                          {task.title}
                                        </h3>
                                        {task.label && (
                                          <Badge variant="outline" className="text-xs">
                                            {task.label}
                                          </Badge>
                                        )}
                                      </div>
                                      
                                      <div className="flex gap-1">
                                        <Button 
                                          variant="ghost" 
                                          size="sm"
                                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                          onClick={() => handleEditTask(task)}
                                        >
                                          <Pencil className="h-4 w-4" />
                                        </Button>
                                        
                                        <Button 
                                          variant="ghost" 
                                          size="sm"
                                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                          onClick={() => task.id && handleDelete(task.id)}
                                        >
                                          <Trash2 className="h-4 w-4" />
                                        </Button>
                                      </div>
                                    </div>
                                    
                                    <p className="text-sm text-muted-foreground mb-2">
                                      {task.desc}
                                    </p>
                                    
                                    {task.createdAt && (
                                      <div className="flex items-center text-xs text-muted-foreground">
                                        <span>
                                          Created: {new Date(task.createdAt).toLocaleDateString()}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                        
                        {totalPages > 1 && (
                          <div className="mt-6">
                            <Pagination>
                              <PaginationContent>
                                <PaginationItem>
                                  <PaginationPrevious 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (currentPage > 1) handlePageChange(currentPage - 1);
                                    }}
                                    className={cn(
                                      "cursor-pointer",
                                      currentPage === 1 && "pointer-events-none opacity-50"
                                    )}
                                  />
                                </PaginationItem>
                                
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                                  // Show first page, last page, current page, and pages around current
                                  if (
                                    page === 1 ||
                                    page === totalPages ||
                                    (page >= currentPage - 1 && page <= currentPage + 1)
                                  ) {
                                    return (
                                      <PaginationItem key={page}>
                                        <PaginationLink
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handlePageChange(page);
                                          }}
                                          isActive={currentPage === page}
                                          className="cursor-pointer"
                                        >
                                          {page}
                                        </PaginationLink>
                                      </PaginationItem>
                                    );
                                  } else if (
                                    page === currentPage - 2 ||
                                    page === currentPage + 2
                                  ) {
                                    return (
                                      <PaginationItem key={page}>
                                        <PaginationEllipsis />
                                      </PaginationItem>
                                    );
                                  }
                                  return null;
                                })}
                                
                                <PaginationItem>
                                  <PaginationNext 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (currentPage < totalPages) handlePageChange(currentPage + 1);
                                    }}
                                    className={cn(
                                      "cursor-pointer",
                                      currentPage === totalPages && "pointer-events-none opacity-50"
                                    )}
                                  />
                                </PaginationItem>
                              </PaginationContent>
                            </Pagination>
                          </div>
                        )}
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
        
        <Dialog open={isDialogFormOpen} onOpenChange={(open) => {
          setIsDialogFormOpen(open);
          if (!open) {
            setIsEditing(false);
            setCurrentTask(null);
            setFormData({ title: "", description: "" });
          }
        }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{isEditing ? "Edit task" : "Add new task"}</DialogTitle>
              <DialogDescription>
                {isEditing ? "Update your task details" : "Create a new task to add to your list"}
              </DialogDescription>
            </DialogHeader>
            
            <FieldGroup>
              <Field>
                <Label htmlFor="title">Title *</Label>
                <Input 
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter task title"
                  required
                />
              </Field>
              <Field>
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter task description (optional)"
                  rows={3}
                />
              </Field>
            </FieldGroup>
                            
            <DialogFooter className="gap-2">
              <DialogClose asChild>
                <Button variant="outline" disabled={creating}>
                  Cancel
                </Button>
              </DialogClose>
              <Button 
                onClick={createTask} 
                disabled={creating || !formData.title.trim()}
              >
                {creating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isEditing ? "Updating..." : "Creating..."}
                  </>
                ) : (isEditing ? "Update Task" : "Create Task")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        
        <AlertDialog open={isDialogDeleteOpen} onOpenChange={setIsDialogDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Task</AlertDialogTitle>
              <AlertDialogDescription>
                {taskToDelete ? (
                  <>
                    Are you sure you want to delete "<span className="font-semibold">{taskToDelete.title}</span>"?
                    <br />
                    This action cannot be undone.
                  </>
                ) : (
                  "Are you sure you want to delete this task? This action cannot be undone."
                )}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={deleteTask}
                disabled={deleting}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {deleting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : "Delete Task"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        
      </SidebarInset>
    </SidebarProvider>
  );
}