import React, { useEffect } from 'react';
import { View, StyleSheet, Text, SectionList } from 'react-native';
import ActionBar from '../../components/ui/actionBar';
import { AppColors } from '../../theme/colors';
import { getContacts, getDBConnetion } from '../../utils/sqlLite';
import ContactCard from '../../components/contacts/contactCard';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store/store';
import { setContacts } from '../../store/slice/contacts';
import { groupContacts } from '../../utils/fuctions';

const Contacts: React.FC = () => {
  const { contacts } = useSelector((state: RootState) => state.contacts);
  const dispatch: AppDispatch = useDispatch();
  const loadContacts = async () => {
    const db = await getDBConnetion();
    const contacts = await getContacts(db);
    const groupData = await groupContacts(contacts);
    dispatch(setContacts(groupData));
  };
  useEffect(() => {
    loadContacts();
  }, []);
  return (
    <View style={styles.container}>
      <SectionList
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom:150
      }}
        sections={contacts}
        renderItem={({ item }) => <ContactCard contact={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <View
            style={{
              paddingVertical: 10,
              borderBottomColor: AppColors.BORDERCOLOR,
              borderBottomWidth: 0.5,
              backgroundColor:AppColors.WHITE
            }}
          >
            <Text
              style={{
                fontSize: 18,
                color: AppColors.PROFILE,
                fontWeight: '500',
              }}
            >
              {title}
            </Text>
          </View>
        )}
      />

      <ActionBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE,
    paddingHorizontal: 15,
  },
});

export default Contacts;
