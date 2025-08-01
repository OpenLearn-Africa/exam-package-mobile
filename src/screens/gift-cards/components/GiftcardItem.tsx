import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Text from '@/components/Text';

export default function GiftcardItem({
  name,
  denomination,
  price,
  // icon,
  onPress,
  // backgroundColor,
  // type,
}) {
  return (
    <TouchableOpacity style={styles.productsContainer} key={name} onPress={onPress}>
      <View style={styles.productDescStyle}>
        <View style={styles.productImgContainerStyle}>
          {/* <Image
            {...(productIcons[name.split(' ')[0]]
              ? {
                  source: productIcons[name.split(' ')[0]],
                }
              : {
                  source: {
                    uri: `${productImageUrl.value}/${name.split(' ')[0]}.png`,
                  },
                })}
            resizeMode="contain"
            style={styles.productImgStyle}
          /> */}
          {/* {icon.includes('http') ? (
            <Image
              source={{
                uri: `${icon}`,
              }}
              resizeMode="contain"
              style={styles.productImgStyle}
            />
          ) : (
            <Image
              source={icon}
              style={styles.productImgStyle}
              resizeMode="contain"
            />
          )} */}
        </View>

        <View>
          <Text weight={600} style={styles.productNameStyle}>
            {name.length > 20 ? `${name.substring(0, 20)}...` : name}{' '}
          </Text>
          <Text style={styles.denomTextStyle}>Denomination</Text>
          <Text weight={600} style={styles.denomStyle}>
            {denomination}{' '}
          </Text>
        </View>
      </View>

      <View style={styles.valueStyle}>
        <Text style={styles.priceTextStyle} textAlign="right">
          Price
        </Text>
        <Text style={styles.priceStyle}>{price} </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  productsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  productDescStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImgContainerStyle: {
    width: 59,
    height: 113,
    marginRight: 20,
    borderRadius: 10,
    //   backgroundColor: theme.type === 'card' ? theme.backgroundColor : '',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImgStyle: {
    //   width: theme.type === 'card' ? 40 : 60,
    //   height: theme.type === 'card' ? 40 : 60,
    // ...(theme.type === 'card' &&
    //   theme.icon.includes('http') && {tintColor: 'white'}),
    //   ...(theme.type === 'card' && {tintColor: 'white'}),
  },
  productNameStyle: {
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  denomTextStyle: {
    marginBottom: 4,
  },
  denomStyle: {},
  priceTextStyle: {
    marginBottom: 4,
  },
  priceStyle: {},
  valueStyle: {},
});
