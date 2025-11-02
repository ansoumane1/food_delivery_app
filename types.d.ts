declare module "react-native-image-slider-box" {
  import { ImageStyle, ViewStyle } from "react-native";

  export interface SliderBoxProps {
    images: string[];
    autoPlay?: boolean;
    circleLoop?: boolean;
    dotColor?: string;
    inactiveDotColor?: string;
    ImageComponentStyle?: ViewStyle | ImageStyle;
    sliderBoxHeight?: number;
    onCurrentImagePressed?: (index: number) => void;
    currentImageEmitter?: (index: number) => void;
    parentWidth?: number;
    resizeMethod?: "resize" | "scale" | "auto";
    resizeMode?: "cover" | "contain" | "stretch" | "repeat" | "center";
    firstLoop?: boolean;
    autoplay?: boolean;
    loop?: boolean;
    loopClonesPerSide?: number;
    autoplayDelay?: number;
    autoplayInterval?: number;
    disableOnPress?: boolean;
    dotStyle?: ViewStyle;
    paginationBoxVerticalPadding?: number;
    paginationBoxStyle?: ViewStyle;
  }

  export const SliderBox: React.FC<SliderBoxProps>;
}
