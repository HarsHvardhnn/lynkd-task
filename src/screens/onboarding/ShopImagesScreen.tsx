import React, { useState, useEffect } from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  View,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import * as ImagePicker from 'expo-image-picker';

type ShopImagesNavProp = NativeStackNavigationProp<RootStackParamList, 'ShopImages'>;

type ImageSlotProps = {
  label: string;
  imageUri: string | null;
  onPress: () => void;
};

const ImageSlot: React.FC<ImageSlotProps> = ({ label, imageUri, onPress }) => {
  return (
    <TouchableOpacity style={styles.imageSlot} onPress={onPress}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.selectedImage} />
      ) : (
        <>
          <Text style={styles.imageIcon}>＋</Text>
          <Text style={styles.imageLabel}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const ShopImagesScreen: React.FC = () => {
  const navigation = useNavigation<ShopImagesNavProp>();
  const [images, setImages] = useState({
    shopFront: null as string | null,
    shopInside: null as string | null,
    products: null as string | null,
    banner: null as string | null,
  });
  console.log('Shop Images Screen');

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        alert('Permission to access media library is required!');
      }
    })();
  }, []);

  const pickImage = async (key: keyof typeof images) => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImages(prev => ({ ...prev, [key]: result.assets[0].uri }));
      console.log(`IMAGE SELECTED for ${key}:`, result.assets[0].uri);
    }
  };
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Shop Images</Text>
        <Text style={styles.subtitle}>
          Upload clear images to attract more customers
        </Text>

        {/* Image Slots */}
        <ImageSlot
          label="Shop Front"
          imageUri={images.shopFront}
          onPress={() => pickImage('shopFront')}
        />
        <ImageSlot
          label="Shop Inside"
          imageUri={images.shopInside}
          onPress={() => pickImage('shopInside')}
        />
        <ImageSlot
          label="Products / Shelves"
          imageUri={images.products}
          onPress={() => pickImage('products')}
        />
        <ImageSlot
          label="Banner / Branding"
          imageUri={images.banner}
          onPress={() => pickImage('banner')}
        />

        {/* Finish */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            console.log('FINISH BUTTON PRESSED');
            console.log('FINISH: Images selected', images);
            navigation.navigate('VendorHome');
            console.log('NAVIGATION TO VENDOR HOME COMPLETED');
          }}
        >
          <Text style={styles.buttonText}>Finish & Go Live</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ShopImagesScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    color: '#aaa',
    marginBottom: 32,
    fontSize: 14,
  },
  imageSlot: {
    height: 120,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#444',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  imageIcon: {
    fontSize: 32,
    color: '#FFD600',
    marginBottom: 6,
  },
  imageLabel: {
    color: '#ccc',
    fontSize: 14,
  },
  selectedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  button: {
    backgroundColor: '#FFD600',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
