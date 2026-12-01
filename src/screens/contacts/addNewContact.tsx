import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  ScrollView,
  View,
  Button,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/colors';
import ImageUploader from '../../components/contacts/imageUploader';
import Input from '../../components/ui/input';
import { Formik } from 'formik';
import {
  addnewFullContact,
  getContacts,
  getDBConnetion,
} from '../../utils/sqlLite';
import { Contact } from '../../models/data/contactsState';
import { AppDispatch } from '../../store/store';
import { useDispatch } from 'react-redux';
import { setContacts } from '../../store/slice/contacts';
import Title from '../../components/ui/title';
import { groupContacts } from '../../utils/fuctions';

type Props = RouteType<'addNewContact'>;

const AddNewContact: React.FC<Props> = ({ navigation, route }) => {
  const dispatch: AppDispatch = useDispatch();
  const handleAddNewContact = async (contact: Contact) => {
    try {
      const db = await getDBConnetion();
      await addnewFullContact(db, contact);
      const contacts = await getContacts(db);
        const groupData = await groupContacts(contacts);
      dispatch(setContacts(groupData));
    } catch (error) {
      console.log('hata', error);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Formik
          initialValues={{
            first_name: null,
            last_name: null,
            email: null,
            avatar_color: null,
            phone_number: null,
            phone_type: null,
            address_title: null,
            city: null,
            full_address: null,
          }}
          onSubmit={values => handleAddNewContact(values)}
        >
          {({ handleChange, handleBlur, handleSubmit, values }) => (
            <View>
              <ImageUploader />
              <Title title="Kişisel Bilgiler"/>
              <View
                style={{
                  backgroundColor: AppColors.WHITE,
                  marginHorizontal: 15,
                  borderRadius: 20,
                  padding: 10,
                  marginVertical:10
                }}
              >
                <Input
                  value={values.first_name}
                  placeholder="Ad"
                  onChangeText={handleChange('first_name')}
                />
                <Input
                  value={values.last_name}
                  placeholder="Soyad"
                  onChangeText={handleChange('last_name')}
                />
                <Input
                  value={values.email}
                  placeholder="E-Posta"
                  onChangeText={handleChange('email')}
                />
              </View>
              <Title title="Telefon Bilgisi"/>
                <View
                style={{
                  backgroundColor: AppColors.WHITE,
                  marginHorizontal: 15,
                  borderRadius: 20,
                  padding: 10,
                  marginVertical:10
                }}
              >
                <Input
                  value={values.phone_number}
                  placeholder="Telefon Numarası"
                  onChangeText={handleChange('phone_number')}
                />
                <Input
                  value={values.phone_type}
                  placeholder="Telefon Tipi"
                  onChangeText={handleChange('phone_type')}
                />
              </View>
                  <Title title="Adres Bilgisi"/>
                <View
                style={{
                  backgroundColor: AppColors.WHITE,
                  marginHorizontal: 15,
                  borderRadius: 20,
                  padding: 10,
                  marginVertical:10
                }}
              >
                <Input
                  value={values.address_title}
                  placeholder="Adres Başlığı"
                  onChangeText={handleChange('address_title')}
                />
                <Input
                  value={values.city}
                  placeholder="Şehir"
                  onChangeText={handleChange('city')}
                />
                <Input
                  value={values.full_address}
                  placeholder="Tam Adres"
                  onChangeText={handleChange('full_address')}
                />
              </View>
              <View style={{ marginTop: 30 }}>
                <Button title="Kişiyi Kaydet" onPress={handleSubmit} />
              </View>
            </View>
          )}
        </Formik>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.GRAY,
  },
});

export default AddNewContact;
