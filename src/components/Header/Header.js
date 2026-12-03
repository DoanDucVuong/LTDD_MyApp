import { View, Text } from 'react-native';
import styles from './styles';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to</Text>
      <Text style={styles.title}>React Native</Text>
    </View>
  );
}
