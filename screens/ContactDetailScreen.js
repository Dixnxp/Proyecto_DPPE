import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import EditContactModal from './EditContactModal';
import ConfirmModal from './ConfirmModal'; // 1. Importamos el nuevo modal

export default function ContactDetailScreen({ route, navigation, contacts, onDelete, onEdit }) {
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  
  const { contactId } = route.params;
  const contact = contacts.find(c => c.id === contactId);

  React.useEffect(() => {
    if (!contact) {
      navigation.goBack();
    }
  }, [contacts]);

  if (!contact) {
    return null;
  }

  const handleDeletePress = () => {
    setConfirmModalVisible(true);
  };
  
  const handleConfirmDelete = () => {
    setConfirmModalVisible(false); 
    onDelete(contact.id); 
  };
  
  const handleSaveChanges = (updatedContact) => {
    onEdit(updatedContact);
    setEditModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <View style={styles.detailsContainer}>
        <View style={styles.infoCard}>
          <MaterialIcons name="person" size={24} color="#9575CD" style={styles.icon} />
          <View>
            <Text style={styles.label}>Nombre</Text>
            <Text style={styles.text}>{contact.name}</Text>
          </View>
        </View>
        <View style={styles.infoCard}>
          <MaterialIcons name="phone" size={24} color="#9575CD" style={styles.icon} />
          <View>
            <Text style={styles.label}>Teléfono</Text>
            <Text style={styles.text}>{contact.phone}</Text>
          </View>
        </View>
        <View style={styles.infoCard}>
          <MaterialIcons name="email" size={24} color="#9575CD" style={styles.icon} />
          <View>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.text}>{contact.email}</Text>
          </View>
        </View>
        
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.editButton]} onPress={() => setEditModalVisible(true)}>
            <MaterialIcons name="edit" size={20} color="#9575CD" />
            <Text style={[styles.buttonText, {color: '#9575CD'}]}>Editar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDeletePress}>
            <MaterialIcons name="delete" size={20} color="#EF9A9A" />
            <Text style={[styles.buttonText, {color: '#EF9A9A'}]}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <EditContactModal
        isVisible={editModalVisible}
        contact={contact}
        onClose={() => setEditModalVisible(false)}
        onSave={handleSaveChanges}
      />
      
      <ConfirmModal
        isVisible={confirmModalVisible}
        title="Eliminar Contacto"
        message="¿Estás seguro?"
        onCancel={() => setConfirmModalVisible(false)}
        onConfirm={handleConfirmDelete}
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  detailsContainer: { padding: 20 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  icon: { marginRight: 15 },
  label: { fontSize: 14, color: '#9E9E9E' },
  text: { fontSize: 18, color: '#424242', fontWeight: '500' },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
  },
  editButton: { backgroundColor: 'transparent', borderColor: '#9575CD' },
  deleteButton: { backgroundColor: 'transparent', borderColor: '#EF9A9A' },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});