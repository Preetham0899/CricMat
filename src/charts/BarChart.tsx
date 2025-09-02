import React from 'react';
import { View } from 'react-native';
import Svg, { Rect, Text, Line } from 'react-native-svg';
import { linScale } from './scales';

export default function BarChart({ data, width = 360, height = 200, padding = 24 }) {
  if (!data?.length) return null;
  const values = data.map(d => d.value);
  const max = Math.max(1, ...values);
  const innerW = width - padding * 2;
  const slotW = innerW / data.length;
  const barW = slotW * 0.7;
  const y = linScale([0, max], [height - padding, padding]);

  return (
    <View>
      <Svg width={width} height={height}>
        <Line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="black" strokeWidth={1} />
        {data.map((d, i) => {
          const cx = padding + i * slotW + (slotW - barW) / 2;
          const barH = (height - padding) - y(d.value);
          return (
            <React.Fragment key={d.label}>
              <Rect x={cx} y={y(d.value)} width={barW} height={barH} fill="black" opacity={0.08} />
              <Text x={cx + barW / 2} y={height - padding + 12} fontSize="10" textAnchor="middle">{d.label}</Text>
              <Text x={cx + barW / 2} y={y(d.value) - 6} fontSize="10" textAnchor="middle">{String(d.value)}</Text>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}
