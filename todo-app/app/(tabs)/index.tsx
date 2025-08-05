/*import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, FlatList, StyleSheet, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from '../../components/ui/TaskItem';

type Task = { text: string; done: boolean };

export default function HomeScreen() {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [task, setTask] = useState('');


  useEffect(() => {
    const loadTasks = async () => {
      const stored = await AsyncStorage.getItem('tasks');
      if (stored) setTasks(JSON.parse(stored));
    };
    loadTasks();
  }, []);

 /*const addTask = async () => {
    if (!task.trim()) return;
    const newTasks = [...tasks, { text: task, done: false }];
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
    setTasks(newTasks);
    setTask('');
  };

  const addTask = async () => {
  if (!task.trim()) {
    console.log('Champ vide');
    return;
  }
  const newTasks = [...tasks, { text: task, done: false }];
  console.log('Nouvelle tâche ajoutée:', newTasks);

  try {
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
    setTasks(newTasks);
    setTask('');
  } catch (e) {
    console.log('Erreur AsyncStorage:', e);
  }
};


  const deleteTask = async (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
  };

  const toggleDone = async (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste de Tâches</Text>
      <TextInput
        style={styles.input}
        placeholder="Ajouter une tâche..."
        value={task}
        onChangeText={setTask}
      />
      <Button title="Ajouter" onPress={addTask} />
      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TaskItem
            task={item}
            onDelete={() => deleteTask(index)}
            onToggle={() => toggleDone(index)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
});
*/


// 📁 app/index.tsx (écran principal de gestion de tâches)
/*import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet, Text } from "react-native";
import { loadTasks, saveTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";
import * as Notifications from 'expo-notifications';
/*import * as Permissions from 'expo-permissions';*/
/*import { Platform } from 'react-native';


type Task = { text: string; done: boolean };

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

useEffect(() => {
  const getPermissions = async () => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('Notifications désactivées');
      }
    } catch (error) {
      console.error('Erreur demande permission notifications:', error);
    }
  };
  getPermissions();
  loadTasks().then(setTasks).catch(console.error);
}, []);




  const addTask = async () => {
  if (!task.trim()) return;
  const newTasks = [...tasks, { text: task, done: false }];
  await saveTasks(newTasks);
  setTasks(newTasks);
  await scheduleNotification(`N'oublie pas : ${task}`);
  setTask("");
};


const scheduleNotification = async (message: string) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "📝 Rappel de tâche",
      body: message,
    },
    trigger: {
      seconds: 10, // tu peux changer à 3600 pour 1h par exemple
    },
  });
};

  const deleteTask = async (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const toggleDone = async (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const editTask = async (index: number, newText: string) => {
  const newTasks = [...tasks];
  newTasks[index].text = newText;
  await saveTasks(newTasks);
  setTasks(newTasks);
};





  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste de Tâches</Text>
      <TextInput
        style={styles.input}
        placeholder="Ajouter une tâche..."
        value={task}
        onChangeText={setTask}
      />
      <Button title="Ajouter" onPress={addTask} />
      <FlatList
  data={tasks}
  keyExtractor={(_, index) => index.toString()}
  renderItem={({ item, index }) => (
    <TaskItem
      task={item}
      onDelete={() => deleteTask(index)}
      onToggle={() => toggleDone(index)}
      onEdit={(newText: string) => editTask(index, newText)} // 👈 Ajout ici
    />
  )}
/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
});

// --- */


/*
import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet, Text } from "react-native";
import { loadTasks, saveTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";
import * as Notifications from 'expo-notifications';

type Task = { text: string; done: boolean; category: "Perso" | "Boulot" | "Urgent" };



export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<"Perso" | "Boulot" | "Urgent">("Perso");


  useEffect(() => {
    const getPermissions = async () => {
      try {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== 'granted') {
          alert('Notifications désactivées');
        }
      } catch (error) {
        console.error('Erreur demande permission notifications:', error);
      }
    };

    const init = async () => {
      await getPermissions();
      const loadedTasks = await loadTasks();
      setTasks(loadedTasks);
    };

    init();
  }, []);

  const scheduleNotification = async (message: string) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📝 Rappel de tâche",
        body: message,
      },
      trigger: {
  type: "timeInterval",
  seconds: 10,
  repeats: false, // optionnel, par défaut false
}

    });
  };

  const addTask = async () => {
    if (!task.trim()) return;
    const newTasks = [...tasks, { text: task.trim(), done: false, category }];
    await saveTasks(newTasks);
    setTasks(newTasks);
    await scheduleNotification(`N'oublie pas : ${task.trim()}`);
    setTask("");
  };

  const deleteTask = async (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const toggleDone = async (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const editTask = async (index: number, newText: string) => {
    const newTasks = [...tasks];
    newTasks[index].text = newText.trim();
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste de Tâches</Text>
      <TextInput
        style={styles.input}
        placeholder="Ajouter une tâche..."
        value={task}
        onChangeText={setTask}
      />
      <Button title="Ajouter" onPress={addTask} />
      <TextInput
              style={styles.input}
              placeholder="Rechercher une tâche..."
              value={searchQuery}
              onChangeText={setSearchQuery}

              <Text style={styles.sectionTitle}>📂 Tâches en cours</Text>
{tasks.filter(t => !t.done).map((item, index) => (
  <TaskItem
    key={index}
    task={item}
    onDelete={() => deleteTask(index)}
    onToggle={() => toggleDone(index)}
    onEdit={(newText: string) => editTask(index, newText)}
  />
))}

<Text style={styles.sectionTitle}>🎉 Tâches terminées</Text>
{tasks.filter(t => t.done).map((item, index) => (
  <TaskItem
    key={index}
    task={item}
    onDelete={() => deleteTask(index)}
    onToggle={() => toggleDone(index)}
    onEdit={(newText: string) => editTask(index, newText)}
  />
))}

/>


      <FlatList
     
         data={tasks.filter(t => t.text.toLowerCase().includes(searchQuery.toLowerCase()))}

        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TaskItem
            task={item}
            onDelete={() => deleteTask(index)}
            onToggle={() => toggleDone(index)}
            onEdit={(newText: string) => editTask(index, newText)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
});
*/

/*
import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, StyleSheet, Text } from "react-native";
import { loadTasks, saveTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";
import * as Notifications from 'expo-notifications';

type Task = { text: string; done: boolean; category: "Perso" | "Boulot" | "Urgent" };

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<"Perso" | "Boulot" | "Urgent">("Perso");

  useEffect(() => {
    const getPermissions = async () => {
      try {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== 'granted') {
          alert('Notifications désactivées');
        }
      } catch (error) {
        console.error('Erreur demande permission notifications:', error);
      }
    };

    const init = async () => {
      await getPermissions();
      const loadedTasks = await loadTasks();
      setTasks(loadedTasks);
    };

    init();
  }, []);

  const scheduleNotification = async (message: string) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📝 Rappel de tâche",
        body: message,
      },
      trigger: { type: "timeInterval", seconds: 10, repeats: false }
    });
  };

  const addTask = async () => {
    if (!task.trim()) return;
    const newTasks = [...tasks, { text: task.trim(), done: false, category }];
    await saveTasks(newTasks);
    setTasks(newTasks);
    await scheduleNotification(`N'oublie pas : ${task.trim()}`);
    setTask("");
  };

  const deleteTask = async (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const toggleDone = async (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const editTask = async (index: number, newText: string) => {
    const newTasks = [...tasks];
    newTasks[index].text = newText.trim();
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  // Filtrer les tâches en fonction de la recherche
  const filteredTasks = tasks.filter(t =>
    t.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste de Tâches</Text>

      <TextInput
        style={styles.input}
        placeholder="Ajouter une tâche..."
        value={task}
        onChangeText={setTask}
      />

      <Button title="Ajouter" onPress={addTask} />

      <TextInput
        style={styles.input}
        placeholder="Rechercher une tâche..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <Text style={styles.sectionTitle}>📂 Tâches en cours</Text>
      {filteredTasks.filter(t => !t.done).map((item, index) => (
        <TaskItem
          key={index}
          task={item}
          onDelete={() => deleteTask(index)}
          onToggle={() => toggleDone(index)}
          onEdit={(newText: string) => editTask(index, newText)}
        />
      ))}

      <Text style={styles.sectionTitle}>🎉 Tâches terminées</Text>
      {filteredTasks.filter(t => t.done).map((item, index) => (
        <TaskItem
          key={index}
          task={item}
          onDelete={() => deleteTask(index)}
          onToggle={() => toggleDone(index)}
          onEdit={(newText: string) => editTask(index, newText)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
  }
});*/



/*
import React, { useEffect, useState } from "react";
import { View, TextInput, FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";
import { loadTasks, saveTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";
import * as Notifications from 'expo-notifications';
import { useRouter } from "expo-router"; // ➕ Ajoute ce import tout en haut

type Task = { text: string; done: boolean; category: "Perso" | "Boulot" | "Urgent" };

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<"Perso" | "Boulot" | "Urgent">("Perso");
  const router = useRouter(); // ➕ à l’intérieur de HomeScreen()


  useEffect(() => {
    const getPermissions = async () => {
      try {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== 'granted') {
          alert('Notifications désactivées');
        }
      } catch (error) {
        console.error('Erreur demande permission notifications:', error);
      }
    };

    const init = async () => {
      await getPermissions();
      const loadedTasks = await loadTasks();
      setTasks(loadedTasks);
    };

    init();
  }, []);

  const scheduleNotification = async (message: string) => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "📝 Rappel de tâche",
        body: message,
      },
      trigger: { type: "timeInterval", seconds: 10, repeats: false }
    });
  };

  const addTask = async () => {
    if (!task.trim()) return;
    const newTasks = [...tasks, { text: task.trim(), done: false, category }];
    await saveTasks(newTasks);
    setTasks(newTasks);
    await scheduleNotification(`N'oublie pas : ${task.trim()}`);
    setTask("");
  };

  const deleteTask = async (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const toggleDone = async (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const editTask = async (index: number, newText: string) => {
    const newTasks = [...tasks];
    newTasks[index].text = newText.trim();
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const filteredTasks = tasks.filter(t =>
    t.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste de Tâches</Text>

      <TextInput
        style={styles.input}
        placeholder="Ajouter une tâche..."
        value={task}
        onChangeText={setTask}
      />

        <View style={styles.categorySelector}>
  {["Perso", "Boulot", "Urgent"].map((cat) => (
    <Text
      key={cat}
      onPress={() => setCategory(cat as "Perso" | "Boulot" | "Urgent")}
      style={[
        styles.categoryButton,
        category === cat && styles.activeCategory
      ]}
    >
      {cat}
    </Text>
  ))}
</View>


      
      <TouchableOpacity style={styles.addButton} onPress={addTask}>
        <Text style={styles.addButtonText}>Ajouter</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Rechercher une tâche..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <Text style={styles.sectionTitle}>📂 Tâches en cours</Text>
      {filteredTasks.filter(t => !t.done).map((item, index) => (
        <TaskItem
          key={index}
          task={item}
          onDelete={() => deleteTask(index)}
          onToggle={() => toggleDone(index)}
          onEdit={(newText: string) => editTask(index, newText)}
        />
      ))}

      <Text style={styles.sectionTitle}>🎉 Tâches terminées</Text>
      {filteredTasks.filter(t => t.done).map((item, index) => (
        <TaskItem
          key={index}
          task={item}
          onDelete={() => deleteTask(index)}
          onToggle={() => toggleDone(index)}
          onEdit={(newText: string) => editTask(index, newText)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, color: "#1a3c74" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    color: "#1a3c74",
  },
  categorySelector: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  categoryButton: {
    fontSize: 16,
    padding: 5,
    borderRadius: 5,
    fontWeight: "bold",
  },
  activeCategory: {
    color: "#1a3c74",
    textDecorationLine: "underline",
  },
  addButton: {
    backgroundColor: "#1ec94c",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});*/


import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  Keyboard,
} from "react-native";
import { loadTasks, saveTasks } from "@/utils/storage";
import TaskItem from "@/components/ui/TaskItem";
import * as Notifications from "expo-notifications";
import type { NotificationTriggerInput } from 'expo-notifications';

import { useRouter } from "expo-router";

type Category = "Perso" | "Boulot" | "Urgent";

type Task = {
  text: string;
  done: boolean;
  category: "Perso" | "Boulot" | "Urgent";
};

const categories: Category[] = ["Perso", "Boulot", "Urgent"];

export default function HomeScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<Category>("Perso");
  const [filterCategory, setFilterCategory] = useState<Category | "All">("All");

  const router = useRouter();

  useEffect(() => {
    const getPermissions = async () => {
      try {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== "granted") {
          alert("Notifications désactivées");
        }
      } catch (error) {
        console.error("Erreur permission notifications:", error);
      }
    };

    const init = async () => {
      await getPermissions();
      const loadedTasks = await loadTasks();
      
      
  const safeTasks: Task[] = (loadedTasks || []).map((task: any) => ({
    text: task.text,
    done: task.done,
    category: task.category ?? "Perso", // 💡 défaut si manquant
  }));

  setTasks(safeTasks);
};

    init();
  }, []);

  const scheduleNotification = async (message: string) => {
   await Notifications.scheduleNotificationAsync({
  content: {
    title: "Nouvelle tâche ajoutée ✅",
    body: "N'oublie pas de la faire !",
  },
  trigger: {
  type: 'timeInterval',
  seconds: 5,
  repeats: false,
} as NotificationTriggerInput

});
};

  const addTask = async () => {
    if (!task.trim()) return;

    const newTasks = [...tasks, { text: task.trim(), done: false, category }];
    await saveTasks(newTasks);
    setTasks(newTasks);
    await scheduleNotification(`N'oublie pas : ${task.trim()}`);
    setTask("");
    Keyboard.dismiss();
  };

  const deleteTask = async (index: number) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const toggleDone = async (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const editTask = async (index: number, newText: string) => {
    if (!newText.trim()) return;
    const newTasks = [...tasks];
    newTasks[index].text = newText.trim();
    await saveTasks(newTasks);
    setTasks(newTasks);
  };

  const filteredTasks = tasks.filter((t) => {
    const matchesText = t.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === "All" || t.category === filterCategory;
    return matchesText && matchesCategory;
  });

  const renderTask = ({ item, index }: { item: Task; index: number }) => (
    <TaskItem
      task={item}
      onDelete={() => deleteTask(index)}
      onToggle={() => toggleDone(index)}
      onEdit={(newText: string) => editTask(index, newText)}
    />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ma Liste de Tâches</Text>

      <TextInput
        style={styles.input}
        placeholder="Ajouter une tâche..."
        value={task}
        onChangeText={setTask}
      />

      {/* Sélection de la catégorie lors de l'ajout */}
      <View style={styles.categorySelector}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat} onPress={() => setCategory(cat)}>
            <Text
              style={[
                styles.categoryButton,
                category === cat && styles.activeCategory,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.addButton, !task.trim() && { opacity: 0.5 }]}
        onPress={addTask}
        disabled={!task.trim()}
      >
        <Text style={styles.addButtonText}>Ajouter</Text>
      </TouchableOpacity>

      {/* Bouton vers page des stats */}
      <TouchableOpacity
        onPress={() => router.push("/stats")}
        style={[styles.addButton, { backgroundColor: "#1a3c74" }]}
      >
        <Text style={styles.addButtonText}>Voir les Statistiques</Text>
      </TouchableOpacity>

      {/* Filtres de recherche */}
      <View style={styles.categorySelector}>
        {["All", ...categories].map((cat) => (
          <TouchableOpacity
            key={cat}
            onPress={() => setFilterCategory(cat as Category | "All")}
          >
            <Text
              style={[
                styles.categoryButton,
                filterCategory === cat && styles.activeCategory,
              ]}
            >
              {cat === "All" ? "Toutes" : cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="Rechercher une tâche..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Liste des tâches en cours */}
      <Text style={styles.sectionTitle}>📂 Tâches en cours</Text>
      <FlatList
        data={filteredTasks.filter((t) => !t.done)}
        keyExtractor={(_, i) => `todo-${i}`}
        renderItem={renderTask}
        ListEmptyComponent={<Text>Aucune tâche en cours</Text>}
        keyboardShouldPersistTaps="handled"
      />

      {/* Liste des tâches terminées */}
      <Text style={styles.sectionTitle}>🎉 Tâches terminées</Text>
      <FlatList
        data={filteredTasks.filter((t) => t.done)}
        keyExtractor={(_, i) => `done-${i}`}
        renderItem={renderTask}
        ListEmptyComponent={<Text>Aucune tâche terminée</Text>}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a3c74",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    color: "#1a3c74",
  },
  categorySelector: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  categoryButton: {
    fontSize: 16,
    padding: 5,
    borderRadius: 5,
    fontWeight: "bold",
    color: "#333",
  },
  activeCategory: {
    color: "#1a3c74",
    textDecorationLine: "underline",
  },
  addButton: {
    backgroundColor: "#1ec94c",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 10,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});