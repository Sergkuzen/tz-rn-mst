import {View, StyleSheet, Text} from "react-native";
import {FontSizes, Gaps, Margins} from "@/constants/theme";
import {OnboardingWrapper} from "@/components/onboarding-wrapper";
import {Button} from "@/components/button";
import {router} from "expo-router";

export default function Onboarding() {
  return (
    <OnboardingWrapper>
      <View style={styles.content}>
        <Text style={styles.title}>Добро пожаловать!</Text>
        <Text style={styles.subtitle}>Управляй задачами, ставь приоритеты и успевай больше каждый день</Text>
        <Button
          title="Продолжить"
          onPress={() => router.push('/onboarding/second')}
        />
      </View>
    </OnboardingWrapper>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: Gaps._4
  },
  title: {
    textAlign: 'center',
    fontSize: FontSizes._4xl,
    color: 'white',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: FontSizes.xl,
    textAlign: 'center',
    color: '#f8f8f8',
    marginBottom: Margins._3
  }
})