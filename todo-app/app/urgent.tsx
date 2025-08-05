import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { loadTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";

// Type de tâche (à importer si tu l’as ailleurs)
type Task = {
  text: string;
  done: boolean;
  category: "Perso" | "Boulot" | "Urgent";
};

export default function UrgentScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const allTasks: Task[] = await loadTasks();
      const urgentTasks = allTasks.filter(t => t.category === "Urgent"); // ← avec majuscule !
      setTasks(urgentTasks);
    };
    fetchTasks();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⏰ Tâches urgentes</Text>
      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TaskItem task={item} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#1a3c74" },
});
