import {useState} from "react";
import {View, StyleSheet, Pressable, Text, Alert, Platform} from "react-native";
import {FontSizes, Gaps, Paddings, Radius} from "@/constants/theme";
import {Button} from "@/components/button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {router} from "expo-router";

type Plan = "month" | "year";
export default function Paywall() {
  const [selectedPlan, setSelectedPlan] = useState<Plan>();

  const handleBuy = () => {
    if (!selectedPlan) return;
    AsyncStorage.setItem('subscribed', 'true').then(_ => {
      const msgVariants = {
        month: 'месячную',
        year: 'годовую'
      }
      if (Platform.OS == 'web') {
        alert(`Вы успешно купили ${msgVariants[selectedPlan]} подписку`)
      } else {
        Alert.alert('Успешная покупка!', `Вы успешно купили ${msgVariants[selectedPlan]} подписку`)
      }
      setTimeout(function () {
        router.replace('/')
      }, 1000)
    })
  }

  return (
    <View style={styles.content}>
      <Text style={styles.title}>Полный доступ</Text>
      <Text style={styles.subtitle}>
        Разблокируй все функции и работай без ограничений
      </Text>
      <View style={styles.plans}>
        <Pressable
          style={[
            styles.plan,
            selectedPlan === "month" && styles.planSelected,
          ]}
          onPress={() => setSelectedPlan("month")}
        >
          <Text style={styles.planTitle}>1 месяц</Text>
          <Text style={styles.planPrice}>299 ₽</Text>
        </Pressable>
        <Pressable
          style={[
            styles.plan,
            styles.planBest,
            selectedPlan === "year" && styles.planSelected,
          ]}
          onPress={() => setSelectedPlan("year")}
        >
          <Text style={styles.badge}>Выгодно</Text>
          <Text style={styles.planTitle}>1 год</Text>
          <Text style={styles.planPrice}>1990 ₽</Text>
          <Text style={styles.planDiscount}>−45%</Text>
        </Pressable>
      </View>
      <Button
        title={selectedPlan ? 'Продолжить' : 'Выберите подписку'}
        color="success"
        onPress={handleBuy}
        disabled={!selectedPlan}
      />
      <Text style={styles.footer}>
        Подписку можно отменить в любое время
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    gap: Gaps._5,
    padding: Paddings._3
  },
  title: {
    textAlign: "center",
    fontSize: FontSizes._4xl,
    fontWeight: "bold",
  },
  subtitle: {
    textAlign: "center",
    fontSize: FontSizes.xl,
    opacity: 0.9,
    color: '#1c1c1c'
  },
  plans: {
    gap: Gaps._3,
  },
  plan: {
    padding: Gaps._4,
    borderRadius: Radius.lg,
    borderWidth: 2,
    borderColor: "rgba(62,62,62,0.2)",
  },
  planSelected: {
    borderColor: "#168fe4",
    backgroundColor: "#b3dffd",
  },
  planBest: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#3aa10f",
    color: "white",
    paddingHorizontal: Paddings._2,
    paddingVertical: 2,
    borderRadius: 8,
    fontSize: FontSizes.sm,
    fontWeight: "bold",
  },
  planTitle: {
    color: '#1c1c1c',
    fontSize: FontSizes.xl,
    fontWeight: "600",
  },
  planPrice: {
    fontSize: FontSizes._2xl,
    fontWeight: "bold",
  },
  planDiscount: {
    color: "#3aa10f",
    fontSize: FontSizes.lg,
    marginTop: 4,
  },
  footer: {
    textAlign: "center",
    fontSize: FontSizes.sm,
    color: "#353535",
  },
});