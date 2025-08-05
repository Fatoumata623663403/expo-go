/*import React from 'react';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  task: { text: string; done: boolean };
  onDelete: () => void;
  onToggle: () => void;
}

export default function TaskItem({ task, onDelete, onToggle }: Props) {
  return (
    <ItemContainer done={task.done} onPress={onToggle}>
      <TaskText>{task.text}</TaskText>
      <DeleteButton onPress={onDelete}>
        <Ionicons name="trash-outline" size={20} color="red" />
      </DeleteButton>
    </ItemContainer>
  );
}

const ItemContainer = styled.TouchableOpacity<{ done: boolean }>`
  background-color: ${({ done }) => (done ? '#d1ffd1' : '#f2f2f2')};
  padding: 12px;
  margin-vertical: 6px;
  border-radius: 8px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const TaskText = styled.Text`
  font-size: 16px;
`;

const DeleteButton = styled.TouchableOpacity``;



import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  task: { text: string; done: boolean };
  onDelete: () => void;
  onToggle: () => void;
}

export default function TaskItem({ task, onDelete, onToggle }: Props) {
  return (
    <TouchableOpacity onPress={onToggle} style={[styles.item, task.done && styles.done]}>
      <Text style={styles.text}>{task.text}</Text>
      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="trash-outline" size={20} color="red" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
  },
  done: {
    backgroundColor: '#d1ffd1',
  },
});*/

/*
// 📁 components/TaskItem.tsx
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  task: { text: string; done: boolean };
  onDelete: () => void;
  onToggle: () => void;
}



export default function TaskItem({ task, onDelete, onToggle }: Props) {
  return (
    <TouchableOpacity
      onPress={onToggle}
      style={[styles.item, task.done && styles.done]}
    >
      <Text style={styles.text}>{task.text}</Text>
      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="trash-outline" size={20} color="red" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
  },
  done: {
    backgroundColor: "#d1ffd1",
  },
});

// ---*/
/*
// 📁 components/TaskItem.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  task: { text: string; done: boolean };
  onDelete: () => void;
  onToggle: () => void;
  onEdit: (newText: string) => void;
}

export default function TaskItem({ task, onDelete, onToggle, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleEditSave = () => {
  onEdit(editedText.trim());
  setIsEditing(false);
};


  return (
    <View style={[styles.item, task.done && styles.done]}>
      {isEditing ? (
       <TextInput
  style={styles.input}
  value={editedText}
  onChangeText={setEditedText}
  onSubmitEditing={handleEditSave}
  onBlur={handleEditSave}
/>

      ) : (
        <Text style={[styles.text, task.done && styles.textDone]}>{task.text}</Text>
      )}

      <View style={styles.actions}>
        <TouchableOpacity onPress={onToggle}>
          <Ionicons name="checkmark-done" size={20} color={task.done ? "green" : "gray"} />
        </TouchableOpacity>

        {!isEditing ? (
          <TouchableOpacity onPress={() => setIsEditing(true)}>
            <Ionicons name="create-outline" size={20} color="orange" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleEditSave}>
            <Ionicons name="save-outline" size={20} color="blue" />
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={onDelete}>
          <Ionicons name="trash-outline" size={20} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  textDone: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  done: {
    backgroundColor: "#d1ffd1",
  },
  input: {
    flex: 1,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginLeft: 10,
  },
});
*/




import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  task: { text: string; done: boolean };
  onDelete: () => void;
  onToggle: () => void;
  onEdit: (newText: string) => void;
}

export default function TaskItem({ task, onDelete, onToggle, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleEditSave = () => {
    onEdit(editedText.trim());
    setIsEditing(false);
  };

  return (
    <View style={[styles.item, task.done && styles.done]}>
      {isEditing ? (
        <TextInput
          style={styles.input}
          value={editedText}
          onChangeText={setEditedText}
          onSubmitEditing={handleEditSave}
          onBlur={handleEditSave}
          autoFocus
        />
      ) : (
        <Text style={[styles.text, task.done && styles.textDone]}>{task.text}</Text>
      )}

      

      <View style={styles.actions}>
        <TouchableOpacity onPress={onToggle} accessibilityLabel="Marquer comme fait">
          <Ionicons name="checkmark-done" size={20} color={task.done ? "green" : "gray"} />
        </TouchableOpacity>

        {!isEditing ? (
          <TouchableOpacity onPress={() => setIsEditing(true)} accessibilityLabel="Modifier la tâche">
            <Ionicons name="create-outline" size={20} color="orange" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleEditSave} accessibilityLabel="Enregistrer la modification">
            <Ionicons name="save-outline" size={20} color="blue" />
          </TouchableOpacity>
        )}

        

        <TouchableOpacity onPress={onDelete} accessibilityLabel="Supprimer la tâche">
          <Ionicons name="trash-outline" size={20} color="red" />
        </TouchableOpacity>
      </View>
    </View>




  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#f2f2f2",
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    flex: 1,
  },
  textDone: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  done: {
    backgroundColor: "#d1ffd1",
  },
  input: {
    flex: 1,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginLeft: 10,
  },
});
