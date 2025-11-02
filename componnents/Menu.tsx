import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/app/redux/cartSlice";
import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";

const Menu = ({ item }) => {
  const [selected, setSelected] = React.useState(false);
  const [addItems, setAddItems] = React.useState(0);
  const dispatch = useDispatch();
  // console.log("image:", item.image);
  return (
    <Pressable
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 15,
        marginHorizontal: 10,
      }}
    >
      <View>
        <Text style={{ fontSize: 18, fontWeight: "600", width: 220 }}>
          {item?.name}
        </Text>
        <Text style={{ fontSize: 15, fontWeight: 500, marginTop: 4 }}>
          ${item?.price}
        </Text>
        <Text style={{ marginTop: 5, borderRadius: 4 }}>
          {[0, 0, 0, 0, 0].map((_, i) => (
            <FontAwesome
              // key={`${food.id}-${i}`}
              key={i}
              style={{ paddingHorizontal: 3 }}
              name={i < Math.floor(item.rating) ? "star" : "star-o"}
              size={15}
              color="#FFD700"
            />
          ))}
        </Text>
        <Text style={{ marginTop: 5, width: 200 }}>
          {item?.description.length > 40
            ? item?.description.substr(0, 37) + "..."
            : item?.description}
        </Text>
      </View>
      <Pressable>
        <Image
          style={{ width: 120, height: 120, borderRadius: 8 }}
          source={require("../assets/images/food.jpg")}
          resizeMode="cover"
        />
        {selected ? (
          <Pressable
            style={{
              position: "absolute",
              top: 95,
              left: 20,
              backgroundColor: "#fd5c63",
              flexDirection: "row",
              paddingHorizontal: 10,
              alignItems: "center",
              borderRadius: 5,
            }}
          >
            <Pressable
              onPress={() => {
                if (addItems == 1) {
                  dispatch(removeFromCart(item));
                  setAddItems(0);
                  setSelected(false);
                  return;
                }
                setAddItems((c) => c - 1);
                dispatch(decreaseQuantity(item));
              }}
            >
              <Text
                style={{
                  fontSize: 25,
                  color: "white",
                  paddingHorizontal: 6,
                }}
              >
                -
              </Text>
            </Pressable>

            <Pressable>
              <Text
                style={{
                  color: "white",
                  paddingHorizontal: 6,
                  fontSize: 15,
                }}
              >
                {addItems}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setAddItems((c) => c + 1);
                dispatch(increaseQuantity(item));
              }}
            >
              <Text
                style={{
                  fontSize: 17,
                  color: "white",
                  paddingHorizontal: 6,
                }}
              >
                +
              </Text>
            </Pressable>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              setSelected(true);
              if (addItems == 0) {
                setAddItems((c) => c + 1);
              }
              dispatch(addToCart(item));
            }}
            style={{
              position: "absolute",
              top: 95,
              left: 20,
              borderColor: "#E32636",
              borderWidth: 1,
              flexDirection: "row",
              paddingHorizontal: 25,
              paddingVertical: 5,
              alignItems: "center",
              backgroundColor: "white",
              borderRadius: 5,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", color: "#fd5c63" }}>
              ADD
            </Text>
          </Pressable>
        )}
      </Pressable>
    </Pressable>
  );
};

export default Menu;

const styles = StyleSheet.create({});
