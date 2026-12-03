import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    padding: 12,
    backgroundColor: '#ffffff',
    borderWidth: 3,
    borderColor: '#ff0066',
    borderRadius: 8, // Thêm bo góc cho giao diện đẹp hơn
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingBottom: 6,
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#111111',
    flex: 1,
    marginRight: 8,
  },
  toggleButton: {
    backgroundColor: '#ff0066',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  toggleButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  contentPressable: {
    marginTop: 8,
    paddingVertical: 4,
  },
  content: { 
    fontSize: 15, 
    lineHeight: 21, 
    color: '#555555' 
  },
});

export default styles;
