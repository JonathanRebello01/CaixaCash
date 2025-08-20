import React, { useEffect, useRef, useState } from "react";
import { View, Image, ScrollView, Dimensions, TouchableOpacity, Text } from "react-native";

export default function Slider({ sliderList }) {
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timer, setTimer] = useState(5);

  const screenWidth = Dimensions.get("window").width;
  const maxSliderWidth = 600; // limite máximo para telas grandes
  const sliderWidth = Math.min(screenWidth, maxSliderWidth);
  const imageWidth = sliderWidth ;
  const imageHeight = imageWidth * 9 / 16;

  const scrollToIndex = (index) => {
    scrollRef.current?.scrollTo({ x: index * sliderWidth, animated: true });
    setCurrentIndex(index);
    setTimer(5);
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % sliderList.length;
    scrollToIndex(nextIndex);
  };

  const goToPrev = () => {
    const prevIndex = (currentIndex - 1 + sliderList.length) % sliderList.length;
    scrollToIndex(prevIndex);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          goToNext();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={{ marginTop: 20, alignItems: "center" }}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        style={{ width: sliderWidth }}
      >
        {sliderList.map((item, index) => (
          <View
            key={index}
            style={{
              width: sliderWidth,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              source={{ uri: `data:image/jpeg;base64,${item.image}` }}
              style={{
                width: imageWidth,
                height: imageHeight,
                resizeMode: "stretch",
                borderRadius: 10,
                backgroundColor: "#fff",
              }}
            />
          </View>
        ))}
      </ScrollView>

      <View
        style={{
          marginTop: 8,
          backgroundColor: "rgba(0,0,0,0.3)",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 10 }}>
          Próx. imagem em {timer}s
        </Text>
      </View>

      {/* Botão Anterior */}
      <TouchableOpacity
        onPress={goToPrev}
        style={{
          position: "absolute",
          left: 10,
          top: "40%",
          transform: [{ translateY: -20 }],
          backgroundColor: "rgba(0,0,0,0.2)",
          padding: 10,
          borderRadius: 20,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 20 }}>‹</Text>
      </TouchableOpacity>

      {/* Botão Próximo */}
      <TouchableOpacity
        onPress={goToNext}
        style={{
          position: "absolute",
          right: 10,
          top: "40%",
          transform: [{ translateY: -20 }],
          backgroundColor: "rgba(0,0,0,0.2)",
          padding: 10,
          borderRadius: 20,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 20 }}>›</Text>
      </TouchableOpacity>
    </View>
  );
}
