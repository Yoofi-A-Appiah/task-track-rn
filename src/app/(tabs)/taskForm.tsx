import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface TaskFormProps {
  visible: boolean;
  onClose: () => void;
  onSave: (title: string, content: string) => void;
  initialTitle?: string;
  initialContent?: string;
  mode?: "add" | "edit";
}

const TaskForm = ({
  visible,
  onClose,
  onSave,
  initialTitle = "",
  initialContent = "",
  mode = "add",
}: TaskFormProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  // Update form when initial values change (for edit mode)
  useEffect(() => {
    if (visible) {
      setTitle(initialTitle);
      setContent(initialContent);
    }
  }, [visible, initialTitle, initialContent]);

  const handleSave = () => {
    if (title.trim() || content.trim()) {
      onSave(title.trim(), content.trim());
      setTitle("");
      setContent("");
      onClose();
    }
  };

  const handleClose = () => {
    setTitle("");
    setContent("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl h-[90%]">
            {/* Header */}
            <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-200">
              <TouchableOpacity onPress={handleClose}>
                <Text className="text-red-500 text-base font-medium">
                  Cancel
                </Text>
              </TouchableOpacity>
              <Text className="text-lg font-semibold text-gray-900">
                {mode === "add" ? "New Note" : "Edit Note"}
              </Text>
              <TouchableOpacity onPress={handleSave}>
                <Text className="text-blue-600 text-base font-semibold">
                  Save
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input Form */}
            <ScrollView className="flex-1 px-6 py-4">
              <TextInput
                placeholder="Title"
                value={title}
                onChangeText={setTitle}
                className="text-2xl font-bold text-gray-900 mb-4"
                placeholderTextColor="#9CA3AF"
                autoFocus
              />

              <TextInput
                placeholder="Start typing your note..."
                value={content}
                onChangeText={setContent}
                multiline
                textAlignVertical="top"
                className="text-base text-gray-700 min-h-[200px]"
                placeholderTextColor="#9CA3AF"
              />
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default TaskForm;
