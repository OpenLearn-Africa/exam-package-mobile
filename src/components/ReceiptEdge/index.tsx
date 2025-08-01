import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { StyleSheet } from 'react-native';

const ReceiptEdge = ({ width = 300, height = 20, inverted = false }) => {
  const segments = 15;
  const step = width / segments;
  const peak = height;

  let path = `M0 0`;

  for (let i = 0; i < segments; i++) {
    const x = i * step;
    const y = i % 2 === 0 ? peak : 0;
    path += ` L${x} ${y}`;
  }

  path += ` L${width} 0 L${width} ${peak} L0 ${peak} Z`;

  return (
    <Svg width={width} height={height} style={inverted && styles.inverted}>
      <Path d={path} fill="#fff" />
    </Svg>
  );
};

const styles = StyleSheet.create({
  inverted: {
    transform: [{ rotate: '180deg' }],
  },
});

export default ReceiptEdge;
