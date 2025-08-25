import { showMessage } from "react-native-flash-message";

export default function showToast(message, type = 'success') {
    showMessage({
      message,
      type, // 'success', 'danger', 'info'
      duration: 5000,
      position: 'bottom',
    })
  }