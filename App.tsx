import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Estudiante de TECNICO SALESIANO</Text>
      <Button
        title="Clases"
        onPress={() =>
          Alert.alert(
            'Clases',
            'Tienes tus clases programadas de lunes a viernes en TECNICO SALESIANO.'
          )
        }
      />
      <Button
        title="Actividades"
        onPress={() =>
          Alert.alert(
            'Actividades',
            'Revisa tus talleres, prácticas y entregas pendientes de la semana.'
          )
        }
      />
      <Button
        title="Recordatorios"
        onPress={() =>
          Alert.alert(
            'Recordatorios',
            'No olvides revisar avisos importantes y fechas de evaluación.'
          )
        }
      />
    </View>
  );
}