import {create} from 'zustand';
import {Platform, ToastAndroid, Alert} from 'react-native';

// Global wishlist store
// Each item is a "vibe" object with at least: id, title, description, imageSource or image, price

const showToast = message => {
  if (!message) {
    return;
  }
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Alert.alert('', message);
  }
};

const useWishlistStore = create((set, get) => ({
  items: [],

  toggle: item => {
    if (!item || !item.id) {
      return;
    }
    const current = get().items;
    const exists = current.some(v => v.id === item.id);

    if (exists) {
      // Remove when tapped again
      set({items: current.filter(v => v.id !== item.id)});
      showToast('Removed from wishlist');
    } else {
      set({items: [...current, item]});
      showToast('Added to wishlist');
    }
  },

  isInWishlist: id => {
    if (!id) {
      return false;
    }
    return get().items.some(v => v.id === id);
  },
}));

export default useWishlistStore;
