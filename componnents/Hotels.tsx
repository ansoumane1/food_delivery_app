import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
interface HotelProps {
  item: {
    id: string;
    featured_image: string;
    name: string;
    cuisines: string;
    aggregate_rating: number;
    adress: string;
    smalladress: string;
    offer: string;
    no_of_Delivery: number;
    latitude: number;
    longitude: number;
    time: string;
  };
}
const Hotels = ({ item }: HotelProps) => {
  const router = useRouter();
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/hotel",
          params: {
            id: item?.id,
            name: item?.name,
            address: item?.adress,
            smalladdress: item?.smalladress,
            cuisines: item?.cuisines,
            aggregate_rating: item?.aggregate_rating,
          },
        })
      }
      style={{
        marginHorizontal: 6,
        marginVertical: 12,
        borderRadius: 20,
        backgroundColor: "white",
      }}
    >
      <Image
        source={{ uri: item?.featured_image }}
        style={{
          aspectRatio: 6 / 4,
          width: "100%",
          borderTopLeftRadius: 6,
          borderTopRightRadius: 6,
          resizeMode: "cover",
        }}
      />
      {/* info */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ paddingVertical: 4, paddingHorizontal: 3 }}>
          <Text
            style={{
              paddingHorizontal: 10,
              marginTop: 10,
              fontSize: 18,
              fontWeight: "600",
            }}
          >
            {item?.name}
          </Text>
          <Text
            style={{
              paddingHorizontal: 10,
              marginTop: 3,
              fontSize: 16,
              color: "gray",
              fontWeight: "500",
            }}
          >
            North Morocco - Fast Food - 160 for one
          </Text>
          <Text
            style={{
              paddingHorizontal: 10,
              marginTop: 3,
              fontSize: 14,
              fontWeight: "600",
              color: "#505050",
            }}
          >
            {item?.time}
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#006A4E",
            borderRadius: 4,
            paddingHorizontal: 4,
            paddingVertical: 4,
            marginRight: 10,

            gap: 3,
          }}
        >
          <Text style={{ color: "white", fontSize: 15, fontWeight: "500" }}>
            {item?.aggregate_rating}
          </Text>
          <Ionicons name="star" size={15} color="white" />
        </View>
      </View>
      <View
        style={{
          borderWidth: 0.5,
          borderColor: "#C8C8C8",
          marginHorizontal: 10,
          marginVertical: 4,
        }}
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 8,
          marginVertical: 5,
        }}
      >
        <MaterialCommunityIcons
          name="brightness-percent"
          size={24}
          color="#1F75FE"
        />
        <Text
          style={{
            marginLeft: 2,
            color: "#1F75FE",
            fontWeight: "600",
            fontSize: 15,
          }}
        >
          {" "}
          20% OFF up to Rs 100
        </Text>
      </View>
    </Pressable>
  );
};

export default Hotels;

const styles = StyleSheet.create({});
