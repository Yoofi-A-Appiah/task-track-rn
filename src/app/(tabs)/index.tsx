import { selectTasks } from "@/src/features/task/selectors";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSelector } from "react-redux";

const HomePage = () => {
  const tasks = useSelector(selectTasks);
  return (
    <View className="flex-1 bg-gray-50 p-5">
      <View className="inline-block">
        <View className="flex-row mb-4">
          <TextInput
            className="bg-white rounded-xl p-4 mb-3 shadow-sm w-full"
            placeholder="Search for a Note"
          />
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
    </View>
  );
};

export default HomePage;
