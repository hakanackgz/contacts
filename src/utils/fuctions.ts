const getInitials = (name:string,surname:string) => {
    const first=name?.trim('')?.split(' ')?.map(word => word[0]?.toUpperCase())
    const second=surname?.trim('')?.split(' ')?.map(word => word[0]?.toUpperCase())
  return `${first}${second}`

};
const getFullName = (name:string,surname:string) => {
  return `${name} ${surname}`

};
  const groupContacts = async (contacts: any[]) => {
    const grouped: { [key: string]: any[] } = {};

    contacts?.forEach(item => {
      const firstLetter = item.first_name
        .trim()
        .charAt(0)
        .toLocaleUpperCase('tr-TR');

      if (!grouped[firstLetter]) {
        grouped[firstLetter] = [];
      }
      grouped[firstLetter].push(item);
    });

    // SectionList formatına çevir
    const result = Object.keys(grouped)
      .sort() // A-Z sıralama
      .map(letter => ({
        title: letter,
        data: grouped[letter],
      }));

    return result;
  };
export {
    getInitials,
    getFullName,
    groupContacts
}