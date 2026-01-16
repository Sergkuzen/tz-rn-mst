import { StyleSheet, ImageBackground, View } from 'react-native'
import {ReactNode} from "react";
import {Paddings} from "@/constants/theme";

interface Props {
  children: ReactNode
}
export function OnboardingWrapper({ children }: Props) {
  return (
    <ImageBackground
      source={require('@/assets/images/onboarding.png')}
      resizeMode="stretch"
      style={styles.container}
      imageStyle={styles.bgImage}
    >
      <View style={styles.overlay} />
      {children}
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: Paddings._3
  },
  bgImage: {
    width: '100%',
    height: '100%',
  }
})