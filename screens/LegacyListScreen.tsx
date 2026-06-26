import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { fetchNews } from "../utils/api";
import { NewsItem } from "../types/NewsItem";
import { AnimatedCard } from "../components/animCard";
import { ApiResponse } from "../types/ApiResponse";

const LegacyListScreen = () => {
  const [data, setData] = useState<ApiResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchNews()
      .then((res) => {
        setData(res);
      })
      .catch((err) => {
        console.error("error data", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: ApiResponse; index: number }) => (
      <AnimatedCard item={item} index={index} />
    ),
    [],
  );

  const keyExtractor = useCallback(
    (item: ApiResponse) => item.id.toString(),
    [],
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Новости</Text>
      <FlatList
        style={styles.list}
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  list: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    paddingBottom: 24,
  },
});

export default LegacyListScreen;
