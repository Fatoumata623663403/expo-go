import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { loadTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";

// Si tu as déjà ce type ailleurs, importe-le
type Task = {
  text: string;
  done: boolean;
  category: "Perso" | "Boulot" | "Urgent";
};

export default function PersoScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const allTasks: Task[] = await loadTasks();
      const persoTasks = allTasks.filter(t => t.category === "Perso");
      setTasks(persoTasks);
    };
    fetchTasks();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📌 Tâches personnelles</Text>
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
