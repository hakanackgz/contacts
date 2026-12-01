import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RouteType } from '../routes/RouteType';

type Props = RouteType<'title'>;

const Title: React.FC<Props> = ({ title }) => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 21,fontWeight:"500" }}> {title} </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin:10
  },
});

export default Title;
