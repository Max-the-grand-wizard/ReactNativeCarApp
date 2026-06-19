import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TextInput, Button } from 'react-native';
import { getBilar } from '../services/bilarService';  // Import 
import { StatusBar } from 'expo-status-bar';

const Page2 = () => {
  const [bilar, setBilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newBid, setNewBid] = useState("");  
  const [selectedCarId, setSelectedCarId] = useState(null);  

  useEffect(() => {
    const fetchData = async () => {
      const data = await getBilar();
      console.log('Fetched data:', data);  // Log 
      setBilar(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  // bud 
  const placeBid = (carId, bidAmount) => {
    if (!bidAmount || isNaN(bidAmount) || bidAmount <= 0) {
      alert("Vänligen ange ett giltigt bud");
      return;
    }

   
    setBilar((prevBilar) => 
      prevBilar.map((bil) => 
        bil._id === carId 
        ? { ...bil, currentBid: bidAmount } // Uppdatera bud 
        : bil
      )
    );
    setNewBid(""); 
    setSelectedCarId(null);  
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Budgivning på Bilar</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        <FlatList
          data={bilar}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => {
            console.log('Rendering item:', item); 
            return (
              <View style={styles.item}>
                <Text style={styles.title}>{item.brand} {item.model}</Text>
                <Text style={styles.description}>
                  Nuvarande bud: {item.currentBid || 'Ingen budgivning än'}
                </Text>
  
                {/* Bud-knapp */}
                <Button
                  title="Lägg bud"
                  onPress={() => setSelectedCarId(item._id)}
                />
                
                {/* Visa inputfält */}
                {selectedCarId === item._id && (
                  <View style={styles.bidSection}>
                    <TextInput
                      style={styles.input}
                      placeholder="Ange ditt bud"
                      value={newBid}
                      onChangeText={setNewBid}
                      keyboardType="numeric"
                    />
                    <Button
                      title="Lägg bud"
                      onPress={() => placeBid(item._id, parseFloat(newBid))}
                    />
                  </View>
                )}
              </View>
            );
          }}
        />
      )}
      <StatusBar style="auto" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#37474F', 
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF7043', 
    textAlign: 'center',
    marginBottom: 20,
  },
  item: {
    marginBottom: 15,
    padding: 15, 
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF7043', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333', 
  },
  description: {
    fontSize: 14,
    color: '#2196F3',
    marginTop: 5,
    textDecorationLine: 'underline', 
    fontWeight: 'bold', 
  },
  bidSection: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#FF7043', 
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#FF7043',
  },
  input: {
    height: 40,
    borderColor: '#FF7043',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
  },
});

export default Page2;