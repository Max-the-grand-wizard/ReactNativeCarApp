import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Animated } from 'react-native';
import { getBilar } from '../services/bilarService';  // Import
import { StatusBar } from 'expo-status-bar';

const Page1 = () => {
  const [bilar, setBilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fadeAnim] = useState(new Animated.Value(0));  
  const [scaleAnim] = useState(new Animated.Value(0));  

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getBilar();
        console.log('Fetched data:', data);
        setBilar(data);
        setLoading(false);

        // fade-in animation 
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();

        // scale-up animation 
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      } catch (error) {
        console.error('Error fetching cars:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}> Våra Bilar</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={styles.loader} />
      ) : (
        <Animated.View style={[styles.cardContainer, { opacity: fadeAnim }]}>
          <FlatList
            data={bilar}
            keyExtractor={(item) => item._id.toString()}  
            renderItem={({ item }) => (
              <Animated.View
                style={[
                  styles.card,
                  { backgroundColor: item.color || '#fff', transform: [{ scale: scaleAnim }] },
                ]}
              >
                <View style={styles.info}>
                  <Text style={styles.title}>{item.brand} {item.model}</Text>
                  <Text style={styles.color}>Färg: {item.color || 'Ej specificerat'}</Text>
                </View>
              </Animated.View>
            )}
          />
        </Animated.View>
      )}

      <StatusBar style="auto" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#37474F',  
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF7043',  
    textAlign: 'center',
    marginBottom: 20,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  cardContainer: {
    flex: 1,
  },
  card: {
    borderRadius: 12,
    padding: 0, 
    marginBottom: 15,
    flexDirection: 'column',
    alignItems: 'stretch', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
    transform: [{ scale: 0.95 }],
    marginBottom: 10,
  },
  info: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    padding: 15, 
    borderRadius: 12,
    borderWidth: 1, 
    borderColor: '#FF7043', 
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',  
  },
  color: {
    fontSize: 14,
    color: '#2196F3', 
    marginTop: 5,
    textDecorationLine: 'underline', 
    fontWeight: 'bold',
  },
});

export default Page1;
