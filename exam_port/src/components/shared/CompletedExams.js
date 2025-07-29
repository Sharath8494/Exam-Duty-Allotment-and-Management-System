import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import axios from 'axios';
import { API_IP, API_PORT } from '@env';

const BASE_URL = `http://${API_IP}:${API_PORT}`;

const CompletedExamDates = () => {
  const [examDates, setExamDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompletedExamDates = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/api/v1/exam/exams/completed`);
        setExamDates(response.data.completedExamDates || []);
      } catch (err) {
        setError('Failed to fetch completed exam dates');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompletedExamDates();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.exam_id}</Text>
      <Text style={styles.cell}>
        {new Date(item.exam_date).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })}
      </Text>
      <Text style={styles.cell}>{item.session}</Text>
    </View>
  );

  if (loading) return <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <SafeAreaView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Completed Exam Dates</Text>

      {examDates.length === 0 ? (
        <Text style={styles.noData}>No completed exam dates found.</Text>
      ) : (
        <View>
          <View style={styles.headerRow}>
            <Text style={styles.headerCell}>Exam ID</Text>
            <Text style={styles.headerCell}>Exam Date</Text>
            <Text style={styles.headerCell}>Session</Text>
          </View>
          <FlatList
            data={examDates}
            renderItem={renderItem}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333'
  },
  loader: {
    marginTop: 20
  },
  error: {
    color: 'red',
    marginTop: 20
  },
  noData: {
    fontSize: 16,
    color: '#555',
    marginTop: 10
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#ddd',
    paddingVertical: 8
  },
  headerCell: {
    flex: 1,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8
  },
  cell: {
    flex: 1,
    textAlign: 'center'
  }
});

export default CompletedExamDates;
