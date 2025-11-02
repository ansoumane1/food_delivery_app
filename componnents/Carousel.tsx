import React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from "react-native";

interface ItemProps {
  id: string;
  uri: string;
}

const Carousel = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const flatlistRef = React.useRef<FlatList<any> | null>(null);

  React.useEffect(() => {
    // auto-advance every 3s; using timeout avoids stale-closure issues
    const timer = setTimeout(() => {
      const nextIndex =
        activeIndex === imageData.length - 1 ? 0 : activeIndex + 1;
      flatlistRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setActiveIndex(nextIndex);
    }, 3000);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Optimize FlatList performance by providing item layout information
  const getItemLayout = (data, index) => ({
    length: width,
    offset: width * index,
    index,
  });
  // Sample image data for the carousel
  const imageData = [
    {
      id: "1",
      uri: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "2",
      uri: "https://images.pexels.com/photos/1199959/pexels-photo-1199959.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "3",
      uri: "https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  // Get the screen width to set the width of each image
  const screenWidth = Dimensions.get("window").width;
  const width = screenWidth; // Use the full screen width for each image

  // Display each image in the carousel
  const renderItem = ({ item }: { item: ItemProps }) => {
    return (
      <View>
        <Image
          source={{ uri: item.uri }}
          style={{ height: 200, width: width }}
        />
      </View>
    );
  };

  // Handle Scroll

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    // Get the current scroll position
    const scrollPosition = event.nativeEvent.contentOffset.x;

    // Get the index of current active image
    const currentIndex = Math.round(scrollPosition / width);

    // Update the active index state
    setActiveIndex(currentIndex);
  };

  // Render Dot Indicators

  const renderDotIndicators = () => {
    return imageData.map((_, index) => {
      // Change the color of the dot based on active index
      const dotColor = index === activeIndex ? "#13274f" : "#90A4AE";
      return (
        <View
          key={index}
          style={{
            height: 20,
            width: 20,
            borderRadius: 10,
            backgroundColor: dotColor,
          }}
        ></View>
      );
    });
  };

  return (
    <View>
      <FlatList
        data={imageData}
        renderItem={renderItem}
        pagingEnabled={true}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          marginTop: 20,
          borderRadius: 6,
        }}
        onScroll={handleScroll}
        ref={flatlistRef}
        getItemLayout={getItemLayout}
      />
      <View
        style={{
          flexDirection: "row",
          marginTop: 15,
          gap: 10,
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          bottom: 10,
          alignSelf: "center",
        }}
      >
        {renderDotIndicators()}
      </View>
    </View>
  );
};

export default Carousel;

const styles = StyleSheet.create({});
