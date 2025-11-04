import { Stack } from "expo-router";
import { Provider } from "react-redux";
import "../../global.css";
import { store } from "../store/configureStore";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack />
    </Provider>
  );
}
