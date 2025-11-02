import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Menu from "./Menu";

interface FoodItemProps {
  item: any;
}

const FoodItem = ({ item }: FoodItemProps) => {
  const data = [item];
  return (
    <View>
      {data.map((item, index) => (
        <>
          <Pressable
            key={index}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              margin: 10,
            }}
          >
            <Text>
              {item?.name} ({item?.items.length})
            </Text>
            <AntDesign name="down" size={20} color="black" />
          </Pressable>
          {item?.items?.map((item: any, idx: number) => (
            <Menu key={idx} item={item} />
          ))}
        </>
      ))}
    </View>
  );
};

export default FoodItem;

const styles = StyleSheet.create({});
