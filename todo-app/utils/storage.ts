// 📁 utils/storage.ts (gestion AsyncStorage)
import AsyncStorage from "@react-native-async-storage/async-storage";

type Task = { text: string; done: boolean };

export async function loadTasks(): Promise<Task[]> {
  const data = await AsyncStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
}
