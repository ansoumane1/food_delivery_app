import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ItemProps {
  item: { id: string; name: string };
}
const Categories = () => {
  //categories
  const items = [
    {
      id: "1",
      name: "fastest delivery",
    },
    {
      id: "2",
      name: "rating 4.0+",
    },
    {
      id: "3",
      name: "offers",
    },
    {
      id: "4",
      name: "cuisines",
    },
    {
      id: "5",
      name: "MAX Safety",
    },
    {
      id: "6",
      name: "Pro",
    },
  ];
  const renderItem = ({ item }: ItemProps) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={{ marginTop: 15, marginBottom: 5 }}
      >
        <View
          style={{
            marginHorizontal: 10,
            padding: 5,
            backgroundColor: "#DB7073",
            borderRadius: 4,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 18,
              padding: 5,
              fontWeight: "500",
            }}
          >
            {item.name}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default Categories;

const styles = StyleSheet.create({});
