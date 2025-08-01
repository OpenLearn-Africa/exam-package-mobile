import Text from '@/components/Text';
import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width } = Dimensions.get('window');
const height = 300;

const CurvedTopBox = () => {
  const curveHeight = 200;
  return (
    <View style={styles.container}>
      {/* <Svg width={width} height={curveHeight} style={{ position: 'absolute', top: 0 }}>
        <Path
          d={`M0,${curveHeight} Q${width / 2},0 ${width},${curveHeight} L${width},0 L0,0 Z`}
          fill="red"
        />
      </Svg> */}

      <Svg width={width} height={curveHeight} style={{ position: 'absolute', top: 0, left: 0 }}>
        <Path
          d={`
            M42,0
            Q${width / 2}, 60 ${width}, -35
            L500,0
            L0,0
            Z
         `}
          fill="white"
        />
      </Svg>

      <View style={[styles.content, { marginTop: curveHeight }]}>
        <Text>Hello</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'orange',
    borderRadius: 40,
    overflow: 'hidden',
  },
  content: {
    padding: 20,
    height: height,
  },
});

export default CurvedTopBox;
