import type { ListTaskResponse, CreateTaskResponse, Task, DeleteTaskResponse } from "@/types/task";
import http from "@/utils/http";

export const listTaskService = async (): Promise<Task[]> => {
    // Tambahkan parameter limit yang besar untuk mengambil semua task
    const {data} = await http.get<ListTaskResponse>("/task?limit=1000");
    return data.data;
}

export const createTaskService = async (task: Task): Promise<boolean    > => {
    const {data} = await http.post<CreateTaskResponse>("/task", {
        title: task.title,
        desc: task.desc,
        label: task.label,
    });
    return data.success
}

export const deleteTaskService = async (id: string): Promise<boolean> => {
    const {data} = await http.delete<DeleteTaskResponse>(`/task/${id}`)
    return data.success
}

export const updateTaskService = async (id: string, task: Task): Promise<boolean> => {
    const {data} = await http.put<CreateTaskResponse>(`/task/${id}`, {
        title: task.title,
        desc: task.desc,
        label: task.label,
    });
    return data.success
}
