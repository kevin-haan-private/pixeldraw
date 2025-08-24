import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { HomeScreen } from "../screens/home";
import { GameScreen } from "../screens/game";
import { GameState } from "../types/game";

export type RootStackParamList = {
  Home: undefined;
  Game: {
    player1Name: string;
    player2Name: string;
    gridSize: number;
    timeLimit: number;
  };
  GameOver: {
    gameState: GameState;
  };
};

const Stack = createStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#4A90E2",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "PixelDraw",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="Game"
          component={GameScreen}
          options={{
            title: "Spiel",
            headerBackTitle: "Zurück",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
