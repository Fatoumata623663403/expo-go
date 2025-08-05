import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { loadTasks } from "@/utils/storage";
import { useRouter } from "expo-router";

type Category = "Perso" | "Boulot" | "Urgent";

type Task = {
  text: string;
  done: boolean;
  category: Category;
};

export default function StatsScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchTasks = async () => {
      const loadedTasks = await loadTasks();
      setTasks(loadedTasks || []);
    };

    fetchTasks();
  }, []);

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.done).length;
  const pendingTasks = totalTasks - doneTasks;

  const categoryCounts: Record<Category, number> = {
    Perso: tasks.filter((t) => t.category === "Perso").length,
    Boulot: tasks.filter((t) => t.category === "Boulot").length,
    Urgent: tasks.filter((t) => t.category === "Urgent").length,
  };

  const renderBar = (count: number) => {
    const bar = "▇".repeat(Math.min(count, 20)); // Limite l'affichage
    return `${bar} (${count})`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Statistiques</Text>

      <View style={styles.statBox}>
        <Text style={styles.statText}>Total de tâches : {totalTasks}</Text>
        <Text style={styles.statText}>✅ Tâches terminées : {doneTasks}</Text>
        <Text style={styles.statText}>🕒 Tâches en cours : {pendingTasks}</Text>
      </View>

      <Text style={styles.subTitle}>Répartition par catégorie :</Text>
      <Text style={styles.barText}>🏠 Perso : {renderBar(categoryCounts.Perso)}</Text>
      <Text style={styles.barText}>💼 Boulot : {renderBar(categoryCounts.Boulot)}</Text>
      <Text style={styles.barText}>⚠️ Urgent : {renderBar(categoryCounts.Urgent)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f9fafb",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 16,
    textAlign: "center",
  },
  statBox: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  statText: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 6,
  },
  subTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1f2937",
    marginTop: 20,
    marginBottom: 12,
    textAlign: "center",
  },
  barText: {
    fontSize: 14,
    color: "#6b7280",
    fontFamily: "monospace",
    marginBottom: 4,
  },
});
