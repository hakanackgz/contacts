import React, { useEffect } from 'react';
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
    deleteContactById,
  getAdressesById,
  getContactById,
  getContacts,
  getDBConnetion,
  getPhoneNumbersById,
  updateContactById,
} from '../../utils/sqlLite';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { resetData, setContacts, setUser } from '../../store/slice/contacts';
import Title from '../../components/ui/title';
import { groupContacts } from '../../utils/fuctions';

type Props = RouteType<'ContactDetail'>;

const ContactDetail: React.FC<Props> = ({ navigation, route }) => {
  const { user } = useSelector((state: RootState) => state.contacts);
  const contactId = route.params.contactId;
  const dispatch: AppDispatch = useDispatch();
  const getContactInfo = async () => {
    try {
      const db = await getDBConnetion();
      const userInfo = await getContactById(db, contactId);
      const phoneInfo = await getPhoneNumbersById(db, contactId);
      const adressInfo = await getAdressesById(db, contactId);
      dispatch(setUser({ userInfo, phoneInfo, adressInfo }));
    } catch (error) {}
  };
  const handleUpdateContact = async values => {
    try {
      const db = await getDBConnetion();
      await updateContactById(db, values);
      const contacts = await getContacts(db);
      const groupData = await groupContacts(contacts);
      dispatch(setContacts(groupData));
    } catch (error) {
      console.log('update error', error);
    }
  };
   const handleDeleteContact = async values => {
    try {
      const db = await getDBConnetion();
      await deleteContactById(db, contactId);
      const contacts = await getContacts(db);
      const groupData = await groupContacts(contacts);
      dispatch(setContacts(groupData));
    } catch (error) {
      console.log('update error', error);
    }
  };
  useEffect(() => {
    getContactInfo();
    return () => {
      dispatch(resetData());
    };
  }, []);
  console.log('user', user);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Formik
          enableReinitialize={true}
          initialValues={{
            id: contactId,
            first_name: user?.userInfo?.first_name,
            last_name: user?.userInfo?.last_name,
            email: user?.userInfo?.email,
            avatar_color: user?.userInfo?.avatar_color,
            phone_number: user?.phoneInfo?.phone_number
              ? String(user?.phoneInfo.phone_number)
              : '',
            phone_type: user?.phoneInfo?.phone_type,
            address_title: user?.adressInfo?.address_title,
            city: user?.adressInfo?.city,
            full_address: user?.adressInfo?.full_address,
          }}
          onSubmit={values => handleUpdateContact(values)}
        >
          {({ handleChange, handleBlur, handleSubmit, values }) => (
            <View>
              <ImageUploader />
              <Title title="Kişisel Bilgiler" />
              <View
                style={{
                  backgroundColor: AppColors.WHITE,
                  marginHorizontal: 15,
                  borderRadius: 20,
                  padding: 10,
                  marginVertical: 10,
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
              <Title title="Telefon Bilgisi" />
              <View
                style={{
                  backgroundColor: AppColors.WHITE,
                  marginHorizontal: 15,
                  borderRadius: 20,
                  padding: 10,
                  marginVertical: 10,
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
              <Title title="Adres Bilgisi" />
              <View
                style={{
                  backgroundColor: AppColors.WHITE,
                  marginHorizontal: 15,
                  borderRadius: 20,
                  padding: 10,
                  marginVertical: 10,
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
                <Button title="Kişiyi Güncelle" onPress={handleSubmit} />
                <Button
                  title="Kişiyi Sil"
                  onPress={handleDeleteContact}
                  color={'red'}
                />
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

export default ContactDetail;
