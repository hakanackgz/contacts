import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Contacts from '../screens/contacts';
import { AppRoutes } from '../utils/routes';
import AddNewContact from '../screens/contacts/addNewContact';
import { AppColors } from '../theme/colors';
import CloseScreenButton from '../components/router/closeScreenButton';
import ContactDetail from '../screens/contacts/contactDetail';

const RootNavigator: React.FC = () => {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator
    screenOptions={{
      headerBackTitle:"Geri",
      headerBackButtonMenuEnabled:false
    }}
    >
      <Stack.Screen name={AppRoutes.CONTACTS} component={Contacts} />
      <Stack.Screen
        options={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: AppColors.GRAY,
          },
        }}
        name={AppRoutes.ADDNEWCONTACT}
        component={AddNewContact}
      />
        <Stack.Screen
        options={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: AppColors.GRAY,
          },
        }}
        name={AppRoutes.CONTACTDETAIL}
        component={ContactDetail}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;
