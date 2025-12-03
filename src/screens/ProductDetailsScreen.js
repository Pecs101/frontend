import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Image } from 'react-native';
import styled from 'styled-components/native';
import api from '../services/api';

const Container = styled.ScrollView`
  flex: 1;
  background-color: #f5f5f5;
`;

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const Header = styled.View`
  padding: 20px;
  background-color: #fff;
  align-items: center;
`;

const ProductImage = styled.Image`
  width: 150px;
  height: 150px;
  resize-mode: contain;
  margin-bottom: 10px;
`;

const ProductName = styled.Text`
  font-size: 22px;
  font-weight: bold;
  text-align: center;
  color: #333;
`;

const BrandName = styled.Text`
  font-size: 16px;
  color: #666;
  margin-bottom: 10px;
`;

const ScoreCard = styled.View`
  background-color: ${props => props.score >= 7 ? '#4CAF50' : props.score >= 4 ? '#FFC107' : '#F44336'};
  padding: 10px 20px;
  border-radius: 20px;
  margin-top: 10px;
`;

const ScoreText = styled.Text`
  color: #fff;
  font-weight: bold;
  font-size: 18px;
`;

const Section = styled.View`
  background-color: #fff;
  margin-top: 15px;
  padding: 15px;
`;

const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
`;

const ListItem = styled.Text`
  font-size: 16px;
  color: #555;
  margin-bottom: 5px;
  padding-left: 10px;
`;

const ProductDetailsScreen = ({ route }) => {
    const { barcode } = route.params;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${barcode}`);
                setProduct(response.data);
            } catch (err) {
                setError('Product not found or error fetching data');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [barcode]);

    if (loading) {
        return (
            <LoadingContainer>
                <ActivityIndicator size="large" color="#4CAF50" />
                <Text>Analyzing Product...</Text>
            </LoadingContainer>
        );
    }

    if (error) {
        return (
            <LoadingContainer>
                <Text style={{ color: 'red' }}>{error}</Text>
            </LoadingContainer>
        );
    }

    const { aiAnalysis } = product;

    return (
        <Container>
            <Header>
                {product.images && product.images[0] && (
                    <ProductImage source={{ uri: product.images[0] }} />
                )}
                <ProductName>{product.name}</ProductName>
                <BrandName>{product.brand}</BrandName>
                {aiAnalysis && (
                    <ScoreCard score={aiAnalysis.score || 0}>
                        <ScoreText>Health Score: {aiAnalysis.score || 'N/A'}/10</ScoreText>
                    </ScoreCard>
                )}
            </Header>

            {aiAnalysis && (
                <>
                    <Section>
                        <SectionTitle>Summary</SectionTitle>
                        <Text style={{ fontSize: 16, color: '#555' }}>{aiAnalysis.summary}</Text>
                    </Section>

                    <Section>
                        <SectionTitle>Positives 🟢</SectionTitle>
                        {aiAnalysis.positives?.map((item, index) => (
                            <ListItem key={index}>• {item}</ListItem>
                        ))}
                    </Section>

                    <Section>
                        <SectionTitle>Negatives 🔴</SectionTitle>
                        {aiAnalysis.negatives?.map((item, index) => (
                            <ListItem key={index}>• {item}</ListItem>
                        ))}
                    </Section>

                    {aiAnalysis.substitutes?.length > 0 && (
                        <Section>
                            <SectionTitle>Healthy Substitutes 🥗</SectionTitle>
                            {aiAnalysis.substitutes.map((item, index) => (
                                <ListItem key={index}>• {item}</ListItem>
                            ))}
                        </Section>
                    )}
                </>
            )}
        </Container>
    );
};

export default ProductDetailsScreen;
