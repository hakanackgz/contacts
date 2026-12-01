import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, Pressable } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { Profile, ProfileCircle, User } from 'iconsax-react-nativejs';
import { AppColors } from '../../theme/colors';
import Button from '../ui/button';

type Props = RouteType<'imageUploader'>;

const ImageUploader: React.FC<Props> = ({ navigation, route }) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={{
          backgroundColor: AppColors.PROFILE,
          borderRadius: 130,
          padding: 5,
        }}
      >
        <Profile style={{}} size={175} variant="Bold" color={AppColors.WHITE} />
      </Pressable>
      <Button
        style={{
          backgroundColor: '#e3e3e9',
          padding: 10,
          borderRadius: 100,
          paddingHorizontal: 30,
          marginVertical: 15,
        }}
        title="Fotoğraf Ekle"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
});

export default ImageUploader;
