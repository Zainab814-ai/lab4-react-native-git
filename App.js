// Lab 4: Version Control with Git and GitHub (CS375)
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const ITEMS = [
  { id: '1', title: 'React Native', description: 'Build native mobile apps using JavaScript and React.' },
  { id: '2', title: 'Expo', description: 'A framework and platform for universal React applications.' },
  { id: '3', title: 'JavaScript', description: 'High-level programming language for web and mobile apps.' },
  { id: '4', title: 'TypeScript', description: 'Strongly typed superset of JavaScript for safer code.' },
  { id: '5', title: 'Node.js', description: 'JavaScript runtime built on Chrome V8 engine for backends.' },
  { id: '6', title: 'MongoDB', description: 'NoSQL document database for scalable modern applications.' },
];

function ListScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const [forceLandscape, setForceLandscape] = useState(null);

  const isLandscape = forceLandscape !== null ? forceLandscape : width > height;
  const numColumns = isLandscape ? 2 : 1;

  const toggleOrientation = () => {
    setForceLandscape(!isLandscape);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => navigation.navigate('ItemDetails', { item })}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle} numberOfLines={1}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.orientationBadge}>
        Mode: {isLandscape ? 'Landscape (2 Columns)' : 'Portrait (1 Column)'}
      </Text>

      <TouchableOpacity style={styles.toggleButton} onPress={toggleOrientation}>
        <Text style={styles.toggleButtonText}>
          Switch to {isLandscape ? 'Portrait (1 Column)' : 'Landscape (2 Columns)'}
        </Text>
      </TouchableOpacity>

      <FlatList
        key={numColumns}
        data={ITEMS}
        numColumns={numColumns}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

function ItemDetailsScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.detailsTitle}>{item.title}</Text>
      <Text style={styles.detailsText}>{item.description}</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Items">
        <Stack.Screen name="Items" component={ListScreen} options={{ title: 'Item List' }} />
        <Stack.Screen name="ItemDetails" component={ItemDetailsScreen} options={{ title: 'Item Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 14,
  },
  orientationBadge: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 8,
  },
  toggleButton: {
    backgroundColor: '#111',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 14,
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 18,
    margin: 6,
    borderRadius: 12,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  detailsContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  detailsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 12,
  },
  detailsText: {
    fontSize: 18,
    color: '#444',
    textAlign: 'center',
    lineHeight: 26,
  },
});
