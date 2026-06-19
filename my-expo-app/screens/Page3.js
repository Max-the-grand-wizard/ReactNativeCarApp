import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TextInput, Button, TouchableOpacity } from 'react-native';
import { getBilar } from '../services/bilarService';  
import { StatusBar } from 'expo-status-bar';

const Page3 = () => {
  const [bilar, setBilar] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [forum, setForum] = useState({}); 
  const [newPost, setNewPost] = useState(""); 
  const [selectedBil, setSelectedBil] = useState(null); 

  useEffect(() => {
    const fetchData = async () => {
      const data = await getBilar();
      console.log('Fetched data:', data);
      setBilar(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  //nytt inlägg
  const addPost = () => {
    if (!newPost.trim() || !selectedBil) return;

    setForum((prevForum) => ({
      ...prevForum,
      [selectedBil]: [...(prevForum[selectedBil] || []), newPost],
    }));
    setNewPost(""); // Nollställ input
  };

  // Ta bort inlägg 
  const deletePost = (bilId, postIndex) => {
    setForum((prevForum) => {
      const updatedPosts = prevForum[bilId].filter((_, index) => index !== postIndex); // Filtrera bort posten
      return { ...prevForum, [bilId]: updatedPosts };
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Diskutera Bilar</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" />
      ) : (
        <FlatList
          data={bilar}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.title}>{item.brand} - {item.model}</Text>
              
              {/*inläggsknapp */}
              <TouchableOpacity
                style={styles.button}
                onPress={() => setSelectedBil(item._id)}
              >
                <Text style={styles.buttonText}>Diskutera denna bil</Text>
              </TouchableOpacity>

              {/* Visa diskussioner */}
              {forum[item._id] && (
                <View style={styles.forumSection}>
                  {forum[item._id].map((post, index) => (
                    <View key={index} style={styles.postContainer}>
                      <Text style={styles.post}>{post}</Text>
                      {/* Ta bort-knapp */}
                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => deletePost(item._id, index)}
                      >
                        <Text style={styles.deleteText}>Ta bort</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}
        />
      )}

      {/* skriva ett nytt inlägg */}
      {selectedBil && (
        <View style={styles.inputSection}>
          <Text style={styles.selectedCar}>Skriver om: {bilar.find(b => b._id === selectedBil)?.brand}</Text>
          <TextInput
            style={styles.input}
            placeholder="Skriv ditt inlägg här..."
            value={newPost}
            onChangeText={setNewPost}
          />
          <Button title="Skicka" onPress={addPost} />
        </View>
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
  button: {
    backgroundColor: '#FF7043', 
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
  forumSection: {
    marginTop: 10,
    padding: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 5,
  },
  postContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  post: {
    fontSize: 14,
    color: '#333', 
    marginBottom: 5,
  },
  deleteButton: {
    backgroundColor: '#FF7043',
    padding: 5,
    borderRadius: 5,
  },
  deleteText: {
    color: '#fff', 
    fontSize: 12,
  },
  inputSection: {
    padding: 15,
    backgroundColor: '#fff', 
    borderTopWidth: 1,
    borderColor: '#FF7043', 
  },
  input: {
    borderWidth: 1,
    borderColor: '#FF7043', 
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    backgroundColor: '#FFFFFF', 
  },
  selectedCar: {
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#2196F3', 
  },
});

export default Page3;