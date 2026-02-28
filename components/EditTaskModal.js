import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { COLORS, FONT_REGULAR, FONT_BOLD } from '../constants/theme';

function EditTaskModal(props) {
  var visible = props.visible;
  var editGoalText = props.editGoalText;
  var onChangeText = props.onChangeText;
  var onSave = props.onSave;
  var onClose = props.onClose;
  var listColor = props.listColor;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalOverlay}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>✏️ Edit Task</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.modalClose}>✕</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.modalInput}
            value={editGoalText}
            onChangeText={onChangeText}
            autoFocus={true}
            placeholder="Update task..."
            placeholderTextColor={COLORS.secondary}
            onSubmitEditing={onSave}
            returnKeyType="done"
            multiline={true}
          />
          <View style={styles.modalBtnRow}>
            <TouchableOpacity style={styles.modalCancelBtn} onPress={onClose}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalSaveBtn, { backgroundColor: listColor }]}
              onPress={onSave}
            >
              <Text style={styles.modalSaveText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

var styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.modalOverlay,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 15,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: FONT_BOLD,
    color: COLORS.dark,
  },
  modalClose: {
    fontSize: 22,
    color: COLORS.modalCloseText,
    fontFamily: FONT_BOLD,
  },
  modalInput: {
    borderWidth: 2,
    borderColor: COLORS.light,
    backgroundColor: COLORS.completedBg,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    fontSize: 15,
    color: COLORS.dark,
    fontFamily: FONT_REGULAR,
  },
  modalBtnRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 10,
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: COLORS.cancelBg,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 15,
    fontFamily: FONT_BOLD,
    color: COLORS.cancelText,
  },
  modalSaveBtn: {
    flex: 1.5,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  modalSaveText: {
    fontSize: 15,
    fontFamily: FONT_BOLD,
    color: COLORS.white,
  },
});

export default EditTaskModal;
