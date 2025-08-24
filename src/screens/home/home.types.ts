import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../../navigation/types";

export type HomeScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, "Home">;
};
