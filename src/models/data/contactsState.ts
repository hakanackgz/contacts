interface Contact {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  avatar_color: string;
  contact_id: number;
  phone_number: number;
  phone_type: string;
  address_title: string;
  city: string;
  full_address: string;
}

interface ContactsState {
  contacts: Contact[];
  user:object
}

export type { Contact, ContactsState };
