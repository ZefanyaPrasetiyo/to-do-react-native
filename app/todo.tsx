import { ScrollView, View } from "react-native";
import {
  Appbar,
  Button,
  Checkbox,
  List,
  Modal,
  Portal,
  Surface,
  Text,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function addTodo() {
    const newTodo: Todo = {
      id: Math.random().toString(),
      title: input,
      completed: false,
    };

    const updatedTodos = [newTodo, ...todos];
    setTodos(updatedTodos);
    setInput("");

    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  async function deleteTodo(id: string) {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  async function toggleTodo(id: string) {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );

    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  const [edit, setEdit] = useState(false);
  const [editText, setEditText] = useState("");
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);

  const editTodo = (todo: Todo) => {
    setSelectedTodo(todo);
    setEditText(todo.title);
    setEdit(true);
  };

  const saveEdit = async () => {
    if (!selectedTodo) return;

    const updatedTodos = todos.map((item) =>
      item.id === selectedTodo.id ? { ...item, title: editText } : item,
    );

    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));

    setEdit(false);
    setSelectedTodo(null);
    setEditText("");
  };useEffect(() => {
  loadTodos();
}, []);

async function loadTodos() {
  const stored = await AsyncStorage.getItem("todos");
  if (stored) {
    setTodos(JSON.parse(stored));
  }
}

  return (
    <SafeAreaView>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => {}} />
        <Appbar.Content title="todo" />
      </Appbar.Header>
      <View style={{ padding: 16 }}>
        <Surface style={{ padding: 16, borderRadius: 12, elevation: 4 }}>
          <TextInput
            label="new todo"
            onChangeText={setInput}
            value={input}
            mode="outlined"
            right={<TextInput.Icon icon="plus" onPress={addTodo} />}
          />
        </Surface>
        <ScrollView>
          {todos.map((todo) => {
            // const storedTodo = AsyncStorage.getItem("todos")
            // const parsed =  JSON.parse(storedTodo)
            return (
              <Surface
                key={todo.id}
                style={{
                  marginBottom: 12,
                  borderRadius: 8,
                  elevation: 2,
                  marginTop: 12,
                }}
              >
                <List.Item
                  title={() => <Text>{todo.title}</Text>}
                  right={() => (
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "flex-end",
                      }}
                    >
                      <Button
                        onPress={() => {
                          deleteTodo(todo.id);
                        }}
                      >
                        Delete
                      </Button>
                      <Button
                        onPress={() => {
                          editTodo(todo);
                        }}
                      >
                        Edit
                      </Button>
                    </View>
                  )}
                  left={() => (
                    <Checkbox
                      status={todo.completed ? "checked" : "unchecked"}
                      onPress={() => {
                        toggleTodo(todo.id);
                      }}
                    />
                  )}
                />
              </Surface>
            );
          })}
        </ScrollView>
      </View>
      <Portal>
        <Modal visible={edit} onDismiss={()=> setEdit(false)}>
          <Surface style={{padding:12, margin:20, borderRadius: 8}}>
            <Text>Edit Todo</Text>
            <TextInput
            value={editText}
            onChangeText={setEditText}
            mode="outlined"
            placeholder="Edit Judul Todo"
            />
            <View style={{flexDirection:"row", justifyContent:"flex-end", marginTop:16}}>
              <Button onPress={()=> setEdit(false)}>Batal</Button>
              <Button onPress={saveEdit}>Simpan</Button>
            </View>
          </Surface>
        </Modal>
      </Portal>
    </SafeAreaView>
  );
}
