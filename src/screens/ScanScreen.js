import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Button, Dimensions } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import styled from 'styled-components/native';

const Container = styled.View`
  flex: 1;
  background-color: #000;
  justify-content: center;
  align-items: center;
`;

const Overlay = styled.View`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
`;

const ScanFrame = styled.View`
  width: 250px;
  height: 250px;
  border: 2px solid #4CAF50;
  border-radius: 20px;
  background-color: transparent;
`;

const InstructionText = styled.Text`
  color: #fff;
  font-size: 16px;
  margin-top: 20px;
  background-color: rgba(0,0,0,0.7);
  padding: 10px;
  border-radius: 5px;
`;

const ScanScreen = ({ navigation }) => {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        const getBarCodeScannerPermissions = async () => {
            const { status } = await BarCodeScanner.requestPermissionsAsync();
            setHasPermission(status === 'granted');
        };

        getBarCodeScannerPermissions();
    }, []);

    const handleBarCodeScanned = ({ type, data }) => {
        setScanned(true);
        // Navigate to Product Details with barcode
        navigation.navigate('ProductDetails', { barcode: data });
    };

    if (hasPermission === null) {
        return <Text>Requesting for camera permission</Text>;
    }
    if (hasPermission === false) {
        return <Text>No access to camera</Text>;
    }

    return (
        <Container>
            <BarCodeScanner
                onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
                style={StyleSheet.absoluteFillObject}
            />
            <Overlay>
                <ScanFrame />
                <InstructionText>Align barcode within the frame</InstructionText>
                {scanned && <Button title={'Tap to Scan Again'} onPress={() => setScanned(false)} />}
            </Overlay>
        </Container>
    );
};

export default ScanScreen;
