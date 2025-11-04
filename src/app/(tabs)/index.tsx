import { selectTasks } from "@/src/features/task/selectors";
import { addTask, updateTask } from "@/src/features/task/taskSlice";
import { useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import TaskForm from "./taskForm";

const HomePage = () => {
  const tasks = useSelector(selectTasks);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const dispatch = useDispatch();

  const handleAddNote = () => {
    setEditingNoteId(null);
    setIsModalVisible(true);
  };

  const handleEditNote = (noteId: string) => {
    setEditingNoteId(noteId);
    setIsModalVisible(true);
  };

  const handleSaveNote = (
    title: string,
    status: string,
    description: string
  ) => {
    if (editingNoteId) {
      dispatch(updateTask(title, status, description));
    } else {
      addTask(title, description, status);
    }
  };

  const editingNote = editingNoteId
    ? tasks.find((task) => task.id === editingNoteId)
    : null;
  return (
    <View className="flex-1 bg-gray-50 p-5">
      <View className="inline-block">
        <View className="flex-row mb-4">
          <TextInput
            className="bg-white rounded-xl p-4 mb-3 shadow-sm w-2/3 h-16"
            placeholder="Search for a Note"
          />
          <TouchableOpacity
            onPress={handleAddNote}
            className="bg-blue-600 px-4 py-2 rounded-lg active:opacity-80 w-1/3 h-16"
          >
            <Text className="text-white font-semibold">+ Add</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row items-center mb-4">
          <TouchableOpacity className="bg-blue-100 rounded-xl w-auto h-8 items-center justify-center">
            <Text>Done</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-blue-100 rounded-xl w-auto h-8 items-center justify-center">
            <Text>In-Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-blue-100 rounded-xl w-auto h-8 items-center justify-center">
            <Text>Todo</Text>
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={tasks}
        className="pt-10"
        keyExtractor={(item) => item.id.toString()}
        // refreshControl={
        //   <RefreshControl
        //     refreshing={isRefetching}
        //     onRefresh={refetch}
        //     colors={["#2563EB"]}
        //     tintColor="#2563EB"
        //   />
        // }
        renderItem={({ item }) => (
          <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
            <View className="flex-row items-center mb-3">
              <View className="bg-blue-100 rounded-full w-8 h-8 items-center justify-center">
                <Text className="text-blue-600 font-bold text-xs">
                  {item.userId}
                </Text>
              </View>
              <Text className="ml-2 text-xs text-gray-500">{item.userId}</Text>
            </View>

            <Text className="text-lg font-semibold text-gray-900 mb-2 capitalize">
              {item.title}
            </Text>
            <Text className="text-gray-600 text-sm" numberOfLines={3}>
              {item.description}
            </Text>
            <TouchableOpacity
              onPress={() => handleEditNote(item.id)}
              activeOpacity={0.7}
            >
              <Text className="text-gray-600 mb-3">Edit</Text>
            </TouchableOpacity>

            <Text className="text-xs text-gray-400 mt-3">
              Status: {item.status}
            </Text>
          </View>
        )}
        ListFooterComponent={
          <View className="py-4 items-center">
            <Text className="text-xs text-gray-400">Pull down to refresh</Text>
          </View>
        }
      />
      <TaskForm
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSave={handleSaveNote}
        initialTitle={editingNote?.title}
        initialContent={editingNote?.content}
        mode={editingNoteId ? "edit" : "add"}
      />
    </View>
  );
};

export default HomePage;
