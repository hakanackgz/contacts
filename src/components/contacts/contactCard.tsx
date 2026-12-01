import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { ContactCardProps } from '../../models/ui/contactCardProps';
import Avatar from './avatar';
import { getFullName } from '../../utils/fuctions';
import { AppColors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../utils/routes';

const ContactCard: React.FC<ContactCardProps> = ({ contact }) => {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(AppRoutes.CONTACTDETAIL, { contactId: contact.id })
      }
      style={styles.container}
    >
      <Avatar firstName={contact.first_name} lastName={contact.last_name} />
      <View
        style={{
          flex: 1,
          paddingVertical: 10,
          borderColor: AppColors.BORDERCOLOR,
        }}
      >
        <Text style={{ fontSize: 21, marginLeft: 10 }}>
          {getFullName(contact.first_name, contact.last_name)}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    margin: 10,
  },
});

export default ContactCard;
