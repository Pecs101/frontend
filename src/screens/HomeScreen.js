import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import useAuthStore from '../store/authStore';

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #fff;
`;

const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
`;

const Button = styled.TouchableOpacity`
  background-color: #ff4444;
  padding: 15px 30px;
  border-radius: 8px;
`;

const ButtonText = styled.Text`
  color: #fff;
  font-size: 16px;
  font-weight: bold;
`;

const HomeScreen = ({ navigation }) => {
  const { logout, user } = useAuthStore();

  return (
    <Container>
      <Title>Welcome, {user?.name}!</Title>

      <Button onPress={() => navigation.navigate('Scan')} style={{ marginBottom: 20, backgroundColor: '#4CAF50' }}>
        <ButtonText>Scan Product</ButtonText>
      </Button>

      <Button onPress={logout}>
        <ButtonText>Logout</ButtonText>
      </Button>
    </Container>
  );
};

export default HomeScreen;
