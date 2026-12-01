import React, { useEffect } from 'react';
import RootNavigator from './src/router/rootNavigator';
import { NavigationContainer } from '@react-navigation/native';
import {
  createAdressTable,
  createContactsTable,
  createPhoneNumbersTable,
  getDBConnetion,
} from './src/utils/sqlLite';
import { Provider } from 'react-redux';
import store from './src/store/store';

const App: React.FC = () => {
  const setupDatabase = async () => {
    try {
      const db = await getDBConnetion();
      await createContactsTable(db);
      await createPhoneNumbersTable(db);
      await createAdressTable(db);
      // console.log("talolar oluşturuldu")
    } catch (error) {
      console.log('eror', error);
    }
  };
  useEffect(() => {
    setupDatabase();
  }, []);

  return (
  <Provider store={store} >
      <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  </Provider>
  );
};

export default App;
