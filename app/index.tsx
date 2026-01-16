import {useEffect, useState} from "react";
import {StyleSheet, View, FlatList, Text} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {Redirect} from "expo-router";
import {FontSizes, Gaps, Margins, Paddings, Radius} from "@/constants/theme";

interface ItemProps {
  id: number,
  title: string,
  description: string,
}

const items: ItemProps[] = [
  {
    id: 1,
    title: "Сделать отчёт по проекту",
    description: "Подготовить и отправить отчёт до конца дня, включая графики и выводы",
  },
  {
    id: 2,
    title: "Обновить задачи в таск-менеджере",
    description: "Проверить все текущие задачи, поставить приоритеты и отметить выполненные",
  },
];
export default function App() {
  const [ready, setReady] = useState(false);
  const [subscribed, setSubscribed] = useState(false)
  const insets = useSafeAreaInsets()

  useEffect(() => {
    AsyncStorage.getItem('subscribed').then(value => {
      setSubscribed(value === 'true')
      setReady(true)
    })
  }, []);

  if (!ready) return null;
  if (!subscribed) return <Redirect href="/onboarding" />;

  const renderItem = ({ item }: { item: ItemProps }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDesc}>{item.description}</Text>
    </View>
  )

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  contentContainer: {
    flex: 1,
    padding: Paddings._4,
    gap: Gaps._2,
  },
  card: {
    backgroundColor: '#dfdfdf',
    padding: Paddings._4,
    borderRadius: Radius.sm
  },
  cardTitle: {
    fontSize: FontSizes.lg,
    marginBottom: Margins._2,
  },
  cardDesc: {
    color: '#333333'
  }
})