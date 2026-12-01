import React from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { AppColors } from '../../theme/colors';
import { Add, Microphone2, SearchNormal } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../utils/routes';
import { getDBConnetion, searchContacts } from '../../utils/sqlLite';
import { groupContacts } from '../../utils/fuctions';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { setContacts } from '../../store/slice/contacts';

const ActionBar: React.FC = () => {
  const navigation = useNavigation();
  const dispatch: AppDispatch = useDispatch();
  const handleSearchContact = async (serchText: string) => {
    try {
      const db = await getDBConnetion();
      const result = await searchContacts(db, serchText);
      const groupData = await groupContacts(result);
      dispatch(setContacts(groupData));
      console.log('arama sonucu', result);
    } catch (error) {
      console.log('arama hatası', error);
    }
  };
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          padding: 10,
          borderRadius: 100,
          backgroundColor: AppColors.WHITE,
          flex: 1,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.18,
          shadowRadius: 1.0,

          elevation: 1,
        }}
      >
        <SearchNormal size={23} />
        <TextInput
          onChangeText={text => handleSearchContact(text)}
          style={styles.input}
          placeholder="Ara"
        />
        <Microphone2 size={23} />
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate(AppRoutes.ADDNEWCONTACT)}
        style={styles.button}
      >
        <Add size={30} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    bottom: 30,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    justifyContent: 'center',
  },
  input: {
    backgroundColor: AppColors.WHITE,
    fontSize: 18,
    flex: 1,
    marginHorizontal: 10,
  },
  button: {
    backgroundColor: AppColors.WHITE,
    marginLeft: 15,
    padding: 10,
    borderRadius: 100,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
});

export default ActionBar;
