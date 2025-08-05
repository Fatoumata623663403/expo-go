import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { loadTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";




type Task = {
  text: string;
  done: boolean;
  category: "Perso" | "Boulot" | "Urgent";
};

export default function BoulotScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      const allTasks = await loadTasks();
      const boulotTasks = allTasks.filter((t: any) => t.category === "Boulot");
      setTasks(boulotTasks);
    };
    fetchTasks();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💼 Tâches de boulot</Text>
      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <TaskItem task={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#1a3c74" },
});
