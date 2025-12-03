import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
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

const RegisterScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { register, isLoading, error } = useAuthStore();

    const handleRegister = async () => {
        await register(name, email, password);
    };

    return (
        <Container>
            <Title>Create Account</Title>
            {error && <ErrorText>{error}</ErrorText>}
            <Input
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
            />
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
            <Button onPress={handleRegister} disabled={isLoading}>
                {isLoading ? <ActivityIndicator color="#fff" /> : <ButtonText>Sign Up</ButtonText>}
            </Button>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <LinkText>Already have an account? Login</LinkText>
            </TouchableOpacity>
        </Container>
    );
};

export default RegisterScreen;
