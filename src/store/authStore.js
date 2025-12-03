import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

const useAuthStore = create((set) => ({
    user: null,
    token: null,
    isLoading: false,
    error: null,

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, ...user } = response.data;

            await AsyncStorage.setItem('token', token);
            set({ user, token, isLoading: false });
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || 'Login failed'
            });
        }
    },

    register: async (name, email, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/register', { name, email, password });
            const { token, ...user } = response.data;

            await AsyncStorage.setItem('token', token);
            set({ user, token, isLoading: false });
        } catch (error) {
            set({
                isLoading: false,
                error: error.response?.data?.message || 'Registration failed'
            });
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem('token');
        set({ user: null, token: null });
    },

    loadUser: async () => {
        set({ isLoading: true });
        try {
            const token = await AsyncStorage.getItem('token');
            if (token) {
                const response = await api.get('/auth/profile');
                set({ user: response.data, token, isLoading: false });
            } else {
                set({ isLoading: false });
            }
        } catch (error) {
            set({ isLoading: false, user: null, token: null });
        }
    },
}));

export default useAuthStore;
