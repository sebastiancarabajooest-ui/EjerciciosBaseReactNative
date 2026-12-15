import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>TECNICO SALESIANO</Text>
      <Text>¡Bienvenidos! Nos alegra recibirte en nuestra comunidad educativa.</Text>
      <Button
        title="Oferta académica"
        onPress={() =>
          Alert.alert(
            'Oferta académica',
            'Informatica UETS'
          )
        }
      />
      <Button
        title="Horarios"
        onPress={() =>
          Alert.alert(
            'Horarios',
            'Lunes a viernes de 07:00 a 14:30.'
          )
        }
      />
      <Button
        title="Contacto"
        onPress={() =>
          Alert.alert(
            'Contacto',
            '0992016776'
          )
        }
      />
    </View>
  );
}