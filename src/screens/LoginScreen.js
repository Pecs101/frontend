import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';
import useAuthStore from '../store/authStore';

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  padding: 20px;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 30px;
  color: #333;
`;

const Input = styled.TextInput`
  width: 100%;
  height: 50px;
  background-color: #fff;
  border-radius: 8px;
  padding: 0 15px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
`;

const Button = styled.TouchableOpacity`
  width: 100%;
  height: 50px;
  background-color: #4CAF50;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
`;

const ButtonText = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
`;

const LinkText = styled.Text`
  color: #007AFF;
  margin-top: 20px;
  font-size: 16px;
`;

const ErrorText = styled.Text`
  color: red;
  margin-bottom: 10px;
`;

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, isLoading, error } = useAuthStore();

    const handleLogin = async () => {
        await login(email, password);
    };

    return (
        <Container>
            <Title>NutriScan AI</Title>
            {error && <ErrorText>{error}</ErrorText>}
            <Input
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            <Input
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <Button onPress={handleLogin} disabled={isLoading}>
                {isLoading ? <ActivityIndicator color="#fff" /> : <ButtonText>Login</ButtonText>}
            </Button>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <LinkText>Don't have an account? Sign Up</LinkText>
            </TouchableOpacity>
        </Container>
    );
};

export default LoginScreen;
