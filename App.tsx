import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Bautiapp</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('segundo e2', 'Aquí estarán tus cursos')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('tareas', 'Aquí estarán tus tareas')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}