import SQLite from 'react-native-sqlite-storage';
import { Contact } from '../models/data/contactsState';
import { Alert } from 'react-native';
SQLite.enablePromise(true);
const getDBConnetion = async () => {
  const db = await SQLite.openDatabase({
    name: 'contacts.db',
    location: 'default',
  });

  await db.executeSql('PRAGMA foreign_keys=ON');
  return db;
};

const createContactsTable = async (db: any) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS Contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT,
    avatar_color TEXT
    )
    `,
  );
};
const createPhoneNumbersTable = async (db: any) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS PhoneNumbers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        contact_id INTEGER NOT NULL,
        phone_number INTEGER,
        phone_type TEXT,
        FOREIGN KEY (contact_id) REFERENCES Contacts(id) ON DELETE CASCADE
        )
        `,
  );
};
const createAdressTable = async (db: any) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS Addresses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        contact_id INTEGER NOT NULL,
        address_title TEXT,
        city TEXT,
        full_address TEXT,
        FOREIGN KEY (contact_id) REFERENCES Contacts(id) ON DELETE CASCADE
        )
        `,
  );
};
const getContacts = async (db: any) => {
  try {
    const result = await db.executeSql(`SELECT * FROM Contacts`);
    const contacts: any = [];
    result?.forEach((result: any) => {
      for (let i = 0; i < result.rows.length; i++) {
        contacts.push(result.rows.item(i));
      }
    });
    return contacts;
  } catch (error) {
    console.log('❌ Error contacts:', error);
  }
};
const getContactById = async (db: any,contactId:number) => {
  try {
    const result = await db.executeSql('SELECT * FROM Contacts WHERE id=?', [contactId]);
    if (result[0].rows.length > 0) return result[0].rows.item(0);
  } catch (error) {
    console.log('user error', error);
  }
};
const getPhoneNumbersById = async (db: any,contactId:number) => {
  try {
    const result = await db.executeSql('SELECT * FROM PhoneNumbers WHERE contact_id=?', [contactId]);
    if (result[0].rows.length > 0) return result[0].rows.item(0);
  } catch (error) {
    console.log('user error', error);
  }
};
const getAdressesById = async (db: any,contactId:number) => {
  try {
    const result = await db.executeSql('SELECT * FROM Addresses WHERE contact_id=?', [contactId]);
    if (result[0].rows.length > 0) return result[0].rows.item(0);
  } catch (error) {
    console.log('user error', error);
  }
};
const addnewFullContact = async (db: any, contact: Contact) => {
  try {
    const result = await db.executeSql(
      'INSERT INTO Contacts(first_name,last_name,email,avatar_color) VALUES (?,?,?,?)',
      [
        contact.first_name,
        contact.last_name,
        contact.email,
        contact.avatar_color,
      ],
    );
    const constactId = result[0].insertId;
    await db.executeSql(
      `INSERT INTO PhoneNumbers(contact_id,phone_number,phone_type) VALUES (?,?,?)`,
      [constactId, contact.phone_number, contact.phone_type],
    );
    await db.executeSql(
      `INSERT INTO Addresses(contact_id,address_title,city,full_address) VALUES (?,?,?,?)`,
      [constactId, contact.address_title, contact.city, contact.full_address],
    );
    return result;
  } catch (error) {
    console.log('add user error', error);
  }
};

const updateContactById = async (db: any, contact: Contact) => {
  try {
    const resultUser = await db.executeSql(
      'UPDATE Contacts SET first_name=?, last_name=?,email=?,avatar_color=? WHERE id=?',
      [contact.first_name,contact.last_name,contact.email,contact.avatar_color,contact.id],
    );
      const resultPhone = await db.executeSql(
      'UPDATE PhoneNumbers SET phone_number=?, phone_type=? WHERE id=?',
      [contact.phone_number,contact.phone_type,contact.id],
    );
      const resultAdress = await db.executeSql(
      'UPDATE Addresses SET address_title=?, city=?,full_address=? WHERE id=?',
      [contact.address_title,contact.city,contact.full_address,contact.id],
    );
    console.log('rowsAffected USER:', resultUser[0].rowsAffected);
    console.log('rowsAffected PHONE:', resultPhone[0].rowsAffected);
    console.log('rowsAffected ADRESS:', resultAdress[0].rowsAffected);
  } catch (error) {
    console.log('❌ update Error:', error);
  }
};
const deleteContactById = async (db: any, id: number) => {
  try {
    const result = await db.executeSql('DELETE FROM Contacts WHERE id=?', [id]);
    Alert.alert('Başarılı', 'Kullanıcı silindi !');
    console.log('rowsAffected:', result[0].rowsAffected);
    return result;
  } catch (error) {
    console.log('❌ update Error:', error);
  }
};
const searchContacts=async (db:any,query:string)=>{
try {
  const result=await db.executeSql(
    `SELECT * FROM Contacts WHERE first_name LIKE ? `,
    [`${query}%`]
  )
  console.log("Veri bağlatısı",typeof db.executeSql)
  // console.log("Kullanıcılar",result)

  const data=[]
  for(let i=0;i<result[0].rows.length;i++){
    data.push(result[0].rows.item(i))
  }
  return data
} catch (error) {
  console.log('❌ Error:', error);
}
}
export {
  getDBConnetion,
  createContactsTable,
  createPhoneNumbersTable,
  createAdressTable,
  addnewFullContact,
  getContacts,
  getContactById,
  getAdressesById,
  getPhoneNumbersById,
  updateContactById,
  deleteContactById,
  searchContacts
};
