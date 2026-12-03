import { useState, useEffect } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import styles from './styles';

export default function Section({ order, title, content, backgroundColor }) {
  const [isVisible, setIsVisible] = useState(true);

  // Bài tập 4: useEffect ghi log mỗi khi prop title thay đổi
  useEffect(() => {
    console.log(`useEffect - Prop title thay đổi: "${title}"`);
    return () => {
      console.log(`Section "${title}" đã bị gỡ khỏi màn hình`);
    };
  }, [title]);

  const handlePress = () => {
    Alert.alert(
      'Thông báo',
      `Bạn đã click vào ${title} - ${content}`
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: backgroundColor || '#ffffff' }]}>
      {/* Header Row chứa tiêu đề và nút Ẩn/Hiện */}
      <View style={styles.headerRow}>
        {/* Bài tập 3: Hiển thị Section [order]: [title] */}
        <Text style={styles.title}>Section {order}: {title}</Text>
        
        {/* Bài tập 5 nâng cao: Tạo nút Ẩn/Hiện nội dung bằng useState */}
        <Pressable 
          onPress={() => setIsVisible(!isVisible)}
          style={({ pressed }) => [
            styles.toggleButton,
            pressed && { opacity: 0.6 }
          ]}
        >
          <Text style={styles.toggleButtonText}>
            {isVisible ? 'Ẩn' : 'Hiện'}
          </Text>
        </Pressable>
      </View>

      {/* Hiển thị nội dung nếu trạng thái isVisible là true */}
      {isVisible && (
        <Pressable
          onPress={handlePress}
          style={({ pressed }) => [
            styles.contentPressable,
            pressed && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.content}>{content}</Text>
        </Pressable>
      )}
    </View>
  );
}
