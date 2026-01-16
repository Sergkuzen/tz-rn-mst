import {View, StyleSheet, Text} from "react-native";
import {FontSizes, Gaps, Margins} from "@/constants/theme";
import {OnboardingWrapper} from "@/components/onboarding-wrapper";
import {Button} from "@/components/button";
import {router} from "expo-router";

export default function OnboardingSecond() {
  return (
    <OnboardingWrapper>
      <View style={styles.content}>
        <Text style={styles.title}>Возможности</Text>
        <Text style={styles.subtitle}>
          • Быстро добавлять задачи{"\n"}
          • Управлять сроками{"\n"}
          • Завершать дела вовремя
        </Text>
        <Button
          title="Перейти к покупке"
          onPress={() => router.push('/paywall')}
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
    color: '#f8f8f8',
    marginLeft: Margins._4,
    marginBottom: Margins._3
  }
})