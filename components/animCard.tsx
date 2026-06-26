
// import React from 'react';
// import Animated, { 
//   FadeInDown, 
//   SlideInLeft,
//   Layout,
// } from 'react-native-reanimated';
// import { Text, StyleSheet } from 'react-native';
// import { NewsItem } from '../types/NewsItem';

// export const AnimatedCard = ({ item, index }: { item: NewsItem; index: number }) => {
//   return (
//     <Animated.View 
//       entering={FadeInDown.delay(index * 100).springify()} 
//       layout={Layout.springify()}
//       style={styles.card}
//     >
//       <Text style={styles.cardTitle}>{item.title}</Text>
//       <Text style={styles.cardBody}>{item.body}</Text>
//     </Animated.View>
//   );
// };

// const styles = StyleSheet.create({
//   card: { backgroundColor: '#fff', padding: 16, marginBottom: 12, borderRadius: 8 },
//   cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
//   cardBody: { fontSize: 14, color: '#555' }
// });

import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withDelay,
  Layout
} from 'react-native-reanimated';
import { NewsItem } from '../types/NewsItem';

export const AnimatedCard = React.memo(({ item, index }: { item: NewsItem; index: number }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50); 
  const scale = useSharedValue(0.8);     
  const rotate = useSharedValue('-10deg'); 

  useEffect(() => {
    const delayDuration = index * 100;

    opacity.value = withDelay(delayDuration, withSpring(1));
    translateY.value = withDelay(delayDuration, withSpring(0, { damping: 12 }));
    scale.value = withDelay(delayDuration, withSpring(1));
    rotate.value = withDelay(delayDuration, withSpring('0deg'));
  }, [index, opacity, translateY, scale, rotate]); // Добавлены зависимости для строгого соблюдения правил линтера

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: rotate.value }
      ],
    };
  });

  return (
    <Animated.View 
      layout={Layout.springify()} 
      style={[styles.card, animatedStyle]}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardBody}>{item.body}</Text>
    </Animated.View>
  );
});

export default AnimatedCard;

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#fff', 
    padding: 16, 
    marginBottom: 12, 
    borderRadius: 8,
    
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  cardBody: { fontSize: 14, color: '#555' }
});